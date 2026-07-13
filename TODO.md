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

_Nenhuma tarefa pendente no momento._
