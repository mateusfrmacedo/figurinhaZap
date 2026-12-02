#!/bin/zsh
set -e
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
  echo 'Instale Node.js 24 LTS em https://nodejs.org.'
  read -r 'reply?Pressione Enter para fechar.'
  exit 1
fi
if [[ ! -d node_modules ]]; then npm ci; fi
npm start
