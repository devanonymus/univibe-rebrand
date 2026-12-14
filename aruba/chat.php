<?php
declare(strict_types=1);
ini_set('display_errors', '0');
define('UNIVIBE_API', true);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function unavailable(): void {
    respond(503, ['error'=>'UVI non è disponibile. Contatta il team.']);
}
function quota(string $key): void {
    // Solo contatori numerici, nessun messaggio o indirizzo in chiaro.
    $path = __DIR__.'/private/quota.php';
    $file = @fopen($path, 'c+');
    if (!$file || !flock($file, LOCK_EX)) unavailable();
    $prefix = "<?php exit; ?>\n";
    $buf = stream_get_contents($file);
    $prev = $buf ? json_decode(substr($buf,strlen($prefix)),true,16,JSON_THROW_ON_ERROR) : [];
    $minute = intdiv(time(),60);
    $tag = hash_hmac('sha256', $minute.'|'.($_SERVER['REMOTE_ADDR'] ?? 'local'),$key);
    $peers = (($prev['minute']??0)===$minute) ? $prev['peers'] : [];
    if (($peers[$tag]??0)>=6 || array_sum($peers)>=18) {
        fclose($file);
        header('Retry-After: 60');
        respond(429,['error'=>'Riprova tra un minuto.']);
    }
    $peers[$tag]=($peers[$tag]??0)+1;
    $new = $prefix.json_encode(['minute'=>$minute,'peers'=>$peers],JSON_THROW_ON_ERROR);
    rewind($file);
    if (!ftruncate($file,0) || fwrite($file,$new)!==strlen($new) || !fflush($file)) unavailable();
    fclose($file);
}
function askOpenAI(string $key, array $request): string {
    $curl = curl_init('https://api.openai.com/v1/responses');
    curl_setopt_array($curl,[
        CURLOPT_RETURNTRANSFER=>true, CURLOPT_POST=>true,
        CURLOPT_HTTPHEADER=>['Authorization: Bearer '.$key,'Content-Type: application/json'],
        CURLOPT_POSTFIELDS=>json_encode($request,JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
        CURLOPT_CONNECTTIMEOUT=>5, CURLOPT_TIMEOUT=>25, CURLOPT_FOLLOWLOCATION=>false,
        CURLOPT_SSL_VERIFYPEER=>true, CURLOPT_SSL_VERIFYHOST=>2
    ]);
    $raw = curl_exec($curl);
    if (!is_string($raw) || curl_getinfo($curl,CURLINFO_HTTP_CODE)!==200) unavailable();
    return $raw;
}
try {
    $method = $_SERVER['REQUEST_METHOD'] ?? '';
    if (!in_array($method,['GET','POST'],true)) {
        header('Allow: GET, POST');
        respond(405,['error'=>'Metodo non valido.']);
    }
    if ($method==='POST' && ($_SERVER['HTTP_ORIGIN']??'')!=='https://www.univibegroup.it') {
        respond(403,['error'=>'Origine non valida.']);
    }
    $key = getenv('OPENAI_API_KEY') ?: '';
    $config = __DIR__.'/private/config.php';
    if (!$key && is_file($config)) $key = require $config;
    $ready = is_string($key) && preg_match('/^sk-[a-zA-Z0-9_-]{20,}$/D',$key)===1
        && function_exists('curl_init') && is_readable(__DIR__.'/private/instructions.php')
        && is_writable(__DIR__.'/private');
    if ($method==='GET') respond(200,['ready'=>$ready,'version'=>'univibe-aruba-2026-12']);
    if (!$ready) unavailable();
    if (strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE']??'')[0]))!=='application/json') {
        respond(415,['error'=>'Formato non supportato.']);
    }
    $raw = file_get_contents('php://input',false,null,0,48001);
    if (!is_string($raw) || strlen($raw)>48000) respond(413,['error'=>'Richiesta troppo grande.']);
    $body = json_decode($raw,true,20);
    $profiles = require __DIR__.'/private/instructions.php';
    $profile = $body['assistant']??null;
    $messages = $body['messages']??null;
    if (!is_string($profile) || !isset($profiles[$profile]) || !is_array($messages)
        || count($messages)<1 || count($messages)>14 || array_keys($messages)!==range(0,count($messages)-1)) {
        respond(400,['error'=>'Conversazione non valida.']);
    }
    $input = [];
    foreach ($messages as $m) {
        $role=$m['role']??'';
        $text=$m['content']??'';
        if (!in_array($role,['user','assistant'],true) || !is_string($text)
            || trim($text)==='' || !preg_match('/^.{1,1800}$/usD',$text)) {
            respond(400,['error'=>'Messaggio non valido.']);
        }
        $input[]=['role'=>$role,'content'=>trim($text)];
    }
    if ($role!=='user') respond(400,['error'=>'Manca la domanda.']);
    quota($key);
    $answer = askOpenAI($key,[
        'model'=>'gpt-5-mini','instructions'=>$profiles[$profile],'input'=>$input,
        'reasoning'=>['effort'=>'low'],'text'=>['verbosity'=>'low'],'max_output_tokens'=>800,'store'=>false
    ]);
    $json=json_decode($answer,true,64,JSON_THROW_ON_ERROR);
    $texts=[];
    foreach (($json['output']??[]) as $item) {
        if (($item['type']??'')!=='message') continue;
        foreach (($item['content']??[]) as $part) {
            if (($part['type']??'')==='output_text' && is_string($part['text']??null)) $texts[]=$part['text'];
        }
    }
    $reply=trim(implode(' ',$texts));
    if ($reply==='' || !preg_match('/^.{1,1800}/us',$reply,$matches)) unavailable();
    respond(200,['reply'=>$matches[0]]);
} catch (Throwable $err) {
    unavailable();
}
