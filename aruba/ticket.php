<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex');
header('X-Content-Type-Options: nosniff');

function result(int $code, array $response = []): void {
    http_response_code($code);
    echo json_encode($response ?: ['accepted'=>false]);
    exit;
}
function saveState($handle, array $state): void {
    $content = "<?php exit; ?>\n".json_encode($state, JSON_THROW_ON_ERROR);
    rewind($handle);
    if (!ftruncate($handle, 0) || fwrite($handle, $content)!==strlen($content) || !fflush($handle)) result(503);
}
try {
    if ($_SERVER['REQUEST_METHOD']==='GET') result(200,['version'=>'univibe-ticket-v1']);
    if ($_SERVER['REQUEST_METHOD']!=='POST') result(405);
    if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://www.univibegroup.it','https://univibegroup.it'],true)) result(403);
    if (strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE'] ?? '')[0]))!=='application/json') result(415);
    if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0)>8192) result(413);
    $input = file_get_contents('php://input',false,null,0,8193);
    if ($input===false || strlen($input)>8192) result(413);
    $data = json_decode($input,true,4);
    if (!is_array($data)) result(400);
    foreach (['id','topic','email','name','message','website'] as $field) {
        if (!isset($data[$field]) || !is_string($data[$field])) result(422);
    }
    $id=$data['id'];
    $name=trim($data['name']);
    $email=trim($data['email']);
    $message=trim($data['message']);
    $topic=$data['topic'];
    $topics=['Assistenza tecnica','Software e gestionali','Server, reti e hardware','Siti web e marketing','Bandi e incentivi','Altre richieste'];
    if ($data['website']!=='' || !preg_match('/^UV-[A-F0-9]{12}$/D',$id) ||
        !in_array($topic,$topics,true) || !preg_match('/^[^\x00-\x1F\x7F]{2,70}$/uD',$name) ||
        !preg_match('/^.{10,600}$/usD',$message) || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/',$message) ||
        !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($email)>120 || preg_match('/[\r\n]/',$data['email'])) result(422);

    // Keep only short-lived counters and digests. Never save the ticket text here.
    $fh=@fopen(__DIR__.'/private/tickets.php','c+');
    if (!$fh || !flock($fh, LOCK_EX)) result(503);
    $raw=stream_get_contents($fh);
    $state=$raw ? json_decode(substr($raw,strlen("<?php exit; ?>\n")),true,10,JSON_THROW_ON_ERROR) : [];
    $now=time();
    if (($state['until'] ?? 0)<=$now) {
        $state=['until'=>$now+600,'salt'=>bin2hex(random_bytes(24)),'counts'=>[],'sent'=>[]];
    }
    $peer=hash_hmac('sha256',$_SERVER['REMOTE_ADDR'] ?? 'unknown',$state['salt']);
    $key=hash_hmac('sha256',json_encode([$id,$email,$name,$topic,$message]),$state['salt']);
    $ok=['accepted'=>true,'id'=>$id];
    if (isset($state['sent'][$key])) result(200,$ok);
    if (($state['counts'][$peer] ?? 0)>=5 || array_sum($state['counts'])>=60) {
        header('Retry-After: '.($state['until']-$now));
        result(429);
    }
    $state['counts'][$peer]=($state['counts'][$peer] ?? 0)+1;
    saveState($fh,$state);
    $inbox='info@univibegroup.it';
    $headers=['From'=>'Univibe Group <'.$inbox.'>', 'Reply-To'=>$email,
              'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'base64'];
    $body="Ticket $id\r\nArea: $topic\r\nNome: $name\r\nEmail: $email\r\n\r\n$message";
    if (!function_exists('mail') || !@mail($inbox,"[$id] $topic",chunk_split(base64_encode($body)),$headers)) result(503);
    $state['sent'][$key]=true;
    saveState($fh,$state);
    fclose($fh);
    result(200,$ok);
} catch (Throwable $e) {
    result(503);
}
