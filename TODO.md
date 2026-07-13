# 📋 TODO — Backlog e Próximas Tarefas

Este arquivo consolida as anotações, débitos técnicos e melhorias mapeadas para os próximos ciclos de desenvolvimento do **Pestto** (pós-`v0.4.3`).

Quando for iniciar qualquer tarefa abaixo, lembre-se das regras do repositório (`AGENTS.md`):

1. **Nunca** commitar diretamente na branch `main`.
2. Criar uma branch de trabalho descritiva (`chore/...`, `feat/...` ou `fix/...`).
3. Executar `npm run lint`, `npm run format:check` e `npm test` antes de commitar e abrir PR.

---

## 🚀 Backlog Priorizado

### 1. [x] Atualização e Alinhamento do `README.md`

- [x] **Contagem de Testes:** Corrigir a menção no `README.md` de _"22 testes unitários"_ para a quantidade real atual (**25 testes unitários** rodando e aprovados no Vitest).
- [x] **Exemplos de Versão:** Atualizar os exemplos da seção de versionamento de SemVer (`0.3.0-rc.4` / `0.3.0`) para usar `0.4.3` como referência.

---

### 2. [ ] Resolução de Casos de Borda (`src/converter.js` — Issue #18)

- [ ] **Problema Mapeado:** Expressões numéricas/exponenciais com asteriscos colados como `2**3 + 4**2` são convertidas atualmente para `2*3 + 4*2`, o que o WhatsApp renderiza como texto normal (ou perde o sentido exponencial). _(Consulte `tests/casos_de_teste.md - nota [^4]` e [Issue #18](https://github.com/axmbo/pestto/issues/18))._
- [ ] **Objetivo:** Criar branch (`fix/converter-issue-18`), adicionar testes de regressão em `tests/converter.test.js` e ajustar a expressão regular de negrito/itálico em `src/converter.js` para não quebrar esses padrões numéricos.

---

### 3. [ ] Expansão da Cobertura de Testes (`src/content.js`)

- [ ] **Objetivo:** Adicionar mais testes unitários na suíte `tests/content.test.js` para simular cenários de intercessão do DOM e proteger contra regressão:
  - [ ] Teste para colagem de itens mistos (`kind='file'` acompanhado ou não de texto - ver nota de passthrough de imagens).
  - [ ] Teste para verificação de bloqueio ao colar na barra lateral (`#side`) e em elementos não editáveis.
