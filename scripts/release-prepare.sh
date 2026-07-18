#!/bin/bash
set -e

BUMP_TYPE=$1
PREID=$2

if [[ "$BUMP_TYPE" == "prerelease" ]]; then
  if [[ ! "$PREID" =~ ^(rc|beta)$ ]]; then
    echo "Erro: Para prerelease, informe rc ou beta. Ex: npm run release:prepare prerelease rc"
    exit 1
  fi
  echo "📦 Preparando bump de prerelease ($PREID)..."
  NEW_VERSION=$(npm version prerelease --preid=$PREID --no-git-tag-version)
else
  if [[ ! "$BUMP_TYPE" =~ ^(patch|minor|major)$ ]]; then
    echo "Erro: Forneça um tipo válido. Ex: npm run release:prepare patch"
    exit 1
  fi
  echo "📦 Preparando bump de versão ($BUMP_TYPE)..."
  NEW_VERSION=$(npm version $BUMP_TYPE --no-git-tag-version)
fi
BRANCH_NAME="chore/release-${NEW_VERSION}"

# 2. Cria a branch
git checkout -b $BRANCH_NAME

# 3. Commita as mudanças geradas pelo npm version
git commit -am "chore(release): bump version to $NEW_VERSION"

# 4. Envia a branch para o GitHub
git push --set-upstream origin $BRANCH_NAME

# 5. Abre o PR automaticamente
gh pr create \
  --title "chore(release): bump para $NEW_VERSION" \
  --body "Esta PR prepara o pacote para a versão \`$NEW_VERSION\` atualizando os manifestos.

**Próximos passos:**
1. Aprove e faça o merge desta PR na \`main\`.
2. Volte para a \`main\` no seu terminal.
3. Rode \`npm run release:tag\` para finalizar e publicar."

echo ""
echo "✅ PR criada com sucesso! Aprove-a no GitHub e depois rode 'npm run release:tag' na main."
