# 📋 TODO — Backlog e Próximas Tarefas

Este arquivo consolida as anotações, débitos técnicos e melhorias mapeadas para os próximos ciclos de desenvolvimento do **Pestto**.

## 🎯 Finalidade

O objetivo deste documento é manter um registro claro e priorizado de tarefas futuras, facilidades de manutenção e propostas de evolução do projeto, garantindo que qualquer desenvolvedor ou agente de IA saiba exatamente o que precisa ser feito e qual o contexto de cada item.

## 📌 Como Usar Este Arquivo

- **Adicionar Tarefas:** Documente novas melhorias ou débitos técnicos adicionando uma nova seção sob o backlog com um título descritivo e uma lista de verificação (`- [ ]`).
- **Concluir Tarefas:** Marque os itens como concluídos (`- [x]`) durante o desenvolvimento. Tarefas totalmente finalizadas e integradas à `main` devem ser limpas deste arquivo periodicamente.
- **Cuidados com Descrições e Comandos:** Ao redigir descrições de tarefas, mensagens de commit ou descrições de Pull Requests no terminal, evite utilizar trechos entre crases/backticks não escapados dentro de aspas duplas, pois o shell (bash/zsh) pode interpretá-los como subcomandos e executá-los indevidamente. Sempre escape as crases (ex.: `\`arquivo.md\``) ou utilize aspas simples no shell.

## ⚙️ Como Executar as Tarefas

Antes de iniciar qualquer tarefa listada neste arquivo, consulte e siga estritamente as regras de fluxo de trabalho do repositório, documentadas em **`AGENTS.md`**:

1. **Proteção da `main`:** **Nunca** faça commits diretamente na branch `main`. Sempre verifique a branch atual antes de qualquer ação (`git branch --show-current`).
2. **Branches de Trabalho:** Crie uma branch própria e descritiva a partir da `main` para cada tarefa (ex.: `chore/...`, `feat/...` ou `fix/...`). Nunca crie uma branch a partir de outra sem confirmação explícita.
3. **Validação de Qualidade:** Antes de realizar o commit e abrir o Pull Request, execute obrigatoriamente as ferramentas de verificação e testes do projeto:
   - `npm run lint` — Verificação de conformidade de código.
   - `npm run format:check` — Verificação de formatação (Prettier).
   - `npm test` — Execução da suíte completa de testes unitários (Vitest).
4. **Pull Requests:** Submeta as alterações e abra Pull Request exclusivamente a partir da sua branch de trabalho.

---

## 🚀 Backlog Priorizado

### 📝 1. Reescrita e Simplificação dos Testes Manuais (`tests/casos_de_teste.md`)

- [ ] Reestruturar os roteiros e fluxos de teste em `tests/casos_de_teste.md` para serem mais simples, objetivos e de fácil compreensão para o testador manual.
- [ ] Substituir frases complexas ou longas por strings claras e auto-explicativas (ex.: `**negrito** e *itálico*` ou `~~tachado~~ e _itálico_`).
- [ ] Simplificar o "Fluxo 5 - Casos de Borda Consolidados", separando ou enxugando as entradas para que a validação visual seja direta e sem sobrecarga cognitiva.

### 📚 2. Correção de Inconsistências na Documentação e Arquivos Legados

- [ ] Corrigir a contagem total de testes automatizados em `README.md` (linha 53) e `.github/PROJECT_SUMMARY.md` (linha 112) de 33 para o número real atual (31 testes unitários na suíte Vitest).
- [ ] Remover o arquivo legado redundante `version.js` localizado na raiz do projeto (`Pestto v0.2.4`), mantendo apenas `src/version.js`, que é o arquivo oficialmente listado no `manifest.json` e empacotado no ZIP de build.
- [ ] Atualizar ou automatizar a sincronização de `src/version.js` durante o build local para que reflita a versão real do `package.json` (`v0.4.3`) em vez de strings defasadas (`v0.3.0`).

### 🧪 3. Aprimoramento e Cobertura da Suíte de Testes Automatizados

- [ ] Remover ou unificar testes unitários redundantes em `tests/converter.test.js` (os testes das linhas 25 e 42 sobre proteção de código inline verificam cenários praticamente idênticos).
- [ ] Adicionar cobertura para casos de borda em `tests/converter.test.js`: pontuação colada a tokens (`**negrito**!`, `(*itálico*)`), emojis adjacentes sem separação e fechamento incompleto em marcações múltiplas (`***texto**`).
- [ ] Adicionar testes em `tests/content.test.js` para validar a robustez de `handlePaste` quando `clipboardData.getData('text/plain')` retornar string vazia ou nulo, ou quando `clipboardData.types` estiver indisponível/vazio.

### 🧹 4. Auditoria de Issues, Pull Requests e Branches Stale via CLI (`gh`)

- [ ] Verificar pelo terminal (via `gh issue list` e `gh pr list`) se há issues abertas que já foram implementadas e integradas à `main` (ex.: confirmar o encerramento da Issue #18 referente ao ZWNBSP/`U+FEFF`).
- [ ] Realizar auditoria e poda de branches remotas obsoletas (_stale branches_) no remote `origin` (como `axmbo-patch-1`, `cherry-pick-183d6be` e resquícios do `pr-13`), mantendo o repositório limpo e restrito à branch `main` e às branches ativas de trabalho.
