#!/bin/bash
set -e

# Garante que estamos na main
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
  echo "Erro: Você precisa estar na branch 'main' para gerar a tag oficial."
  exit 1
fi

echo "🔄 Atualizando a main local e limpando referências..."
git pull -p

# Lê a versão atual definida no package.json
VERSION=$(node -p "require('./package.json').version")
TAG_NAME="v$VERSION"
BRANCH_NAME="chore/release-$VERSION"

echo "🧹 Removendo a branch temporária ($BRANCH_NAME) local..."
git branch -D $BRANCH_NAME 2>/dev/null || true

echo "🏷️ Criando a tag oficial $TAG_NAME..."

# Cria a tag no commit atual da main
git tag $TAG_NAME

# Envia a tag para disparar o Github Actions
git push origin --tags

echo ""
echo "🚀 Tag $TAG_NAME criada e enviada com sucesso!"
echo "O workflow de Release Oficial deve estar rodando agora no GitHub."
