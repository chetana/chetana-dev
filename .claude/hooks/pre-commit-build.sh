#!/bin/bash
# Block git commits if the Nuxt build fails

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty')
CWD=$(echo "$INPUT" | jq -r '.cwd // empty')

# Projet protégé : ce dépôt (le script vit dans .claude/hooks/), pas la variable d'environnement (parfois vide).
PROJECT_DIR=$(cd "$(dirname "$0")/../.." && pwd -P)

# Ne réagir qu'à une vraie commande de commit Git (début de commande ou après ; && || |),
# pas à du texte (message, argument d'un autre outil) qui contiendrait ces mots.
if ! echo "$COMMAND" | grep -Eq '(^|[;&|(])[[:space:]]*git([[:space:]]+-C[[:space:]]+[^[:space:]]+)?[[:space:]]+commit([[:space:]]|$)'; then
  exit 0
fi

# Ne contrôler que les commits de CE dépôt : option -C ou répertoire courant de la session.
TARGET=$(echo "$COMMAND" | grep -Eo 'git[[:space:]]+-C[[:space:]]+[^[:space:]]+[[:space:]]+commit' | head -1 | awk '{print $3}')
TARGET="${TARGET:-$CWD}"
if [ -n "$TARGET" ]; then
  ROOT=$(git -C "$TARGET" rev-parse --show-toplevel 2>/dev/null)
  ROOT=${ROOT:+$(cd "$ROOT" && pwd -P)}
  if [ -n "$ROOT" ] && [ "$ROOT" != "$PROJECT_DIR" ]; then
    exit 0
  fi
fi

echo "Running build check before commit..." >&2

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

cd "$PROJECT_DIR" || exit 0

# Nuxt ne charge pas .env.production automatiquement — injecter GOOGLE_CLIENT_ID
if [ -f ".env.production" ]; then
  export GOOGLE_CLIENT_ID=$(grep 'GOOGLE_CLIENT_ID=' .env.production | sed 's/GOOGLE_CLIENT_ID="\(.*\)"/\1/')
fi

if ! npm run build > /dev/null 2>&1; then
  echo "Build failed. Fix errors before committing." >&2
  exit 2
fi

echo "Build passed." >&2
exit 0
