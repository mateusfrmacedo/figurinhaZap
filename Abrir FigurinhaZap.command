#!/bin/zsh
set -e
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null || ! node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22 || a===22 && b>=9 ? 0:1)'; then
  echo 'Instale o Node.js 24 LTS em https://nodejs.org e abra este arquivo novamente.'
  read -r 'reply?Pressione Enter para fechar.'
  exit 1
fi
if [[ ! -d node_modules ]]; then npm ci; fi
npm run desktop
