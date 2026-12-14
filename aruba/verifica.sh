#!/bin/bash
# Controlli in sola lettura. Eseguire con bash su macOS o Linux.
set -euo pipefail
domain=www.univibegroup.it
base="https://$domain"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
options=(-sS --connect-timeout 8 --max-time 25)
if [[ -n "${1:-}" ]];then
  [[ "$1" =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]] || { echo 'Indica solo l’indirizzo IPv4 mostrato nel pannello Aruba.'; exit 1; }
  options+=(--resolve "$domain:443:$1")
  echo "Prova diretta su $1 con certificato per $domain"
else
  echo "Controllo pubblico di $domain"
fi
check() {
 local code
 code="$(curl "${options[@]}" -o "$tmp/body" -w '%{http_code}' "$base$1")"
 if [[ "$code" != "$2" ]];then echo "Errore HTTP $code su $1. Atteso $2";exit 1;fi
 if [[ -n "${3:-}" ]] && ! grep -Fq -- "$3" "$tmp/body";then echo "Contenuto inatteso su $1";exit 1;fi
 echo "OK $code $1"
}
check / 200 'software-promo'
check /soluzioni/digital-engineering 200 'Software'
check /bandi 200 'MiniPIA'
check /bandi/microprestito-puglia 200 'Microprestito Puglia'
check /soluzioni/sistemi-hardware 200 'hardware'
check /contatti 200 'info@univibegroup.it'
check /privacy-policy 200 'hosting Aruba'
check /servizi/software-engineering 301
check /robots.txt 200 'https://www.univibegroup.it/sitemap.xml'
check /sitemap.xml 200 '<urlset'
count="$(grep -o '<loc>' "$tmp/body"|wc -l|tr -d ' ')"
[[ "$count" = 76 ]] || { echo "Sitemap inattesa, URL trovati $count";exit 1; }
check /api/private/instructions.php 403
check /api/chat.php 200 '"version":"univibe-aruba-2026-12"'
if grep -Fq '"ready":true' "$tmp/body";then
 echo 'Configurazione UVI rilevata. Il test non invia messaggi a OpenAI.'
else
 echo 'Chat UVI in attesa di configurazione. La guida ai servizi è disponibile.'
fi
