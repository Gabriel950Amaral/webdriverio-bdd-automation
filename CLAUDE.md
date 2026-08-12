# Diretrizes do Projeto

Este projeto deve evoluir como uma suite profissional de automacao E2E com WebdriverIO, TypeScript e Cucumber, mantendo simplicidade e qualidade tecnica.

## Regras de Automacao

- Nao utilizar `browser.pause()` ou sleeps fixos.
- Priorizar locators resilientes, especialmente atributos `data-test`.
- Evitar XPath, `nth-child`, classes frageis e seletores acoplados ao layout.
- Manter cenarios independentes e sem dependencia de ordem de execucao.
- Preparar o estado necessario dentro do proprio cenario ou background.
- Considerar impacto de execucao paralela antes de compartilhar estado.
- Reportar possiveis fontes de flakiness ao alterar fluxos sensiveis.

## BDD e Gherkin

- Manter Feature Files orientados ao comportamento de negocio.
- Evitar passos que descrevam cliques, preenchimento de campos ou detalhes tecnicos.
- Utilizar `Background`, `Scenario Outline` e tags apenas quando houver justificativa real.
- Nao esconder etapas importantes do comportamento dentro de hooks.

## Page Objects

- Page Objects devem concentrar locators, navegacao, interacoes e leitura de dados da tela.
- Evitar regras de negocio complexas dentro dos Page Objects.
- Manter validacoes nos step definitions quando representarem resultado esperado.
- Preferir metodos pequenos e nomes claros.

## Codigo e Manutencao

- Evitar duplicacao.
- Evitar abstracoes prematuras, factories ou helpers sem uso real.
- Nao adicionar dependencias sem necessidade objetiva.
- Usar tipagem TypeScript de forma consistente.
- Evitar `any` sem justificativa.
- Remover codigo morto e comentarios obvios.
- Manter imports organizados.

## Validacao

- Executar `npm run typecheck` apos alteracoes em TypeScript.
- Executar a suite relevante apos alterar testes, steps, Page Objects ou configuracao.
- Considerar execucao em CI antes de mudar timeouts, capabilities ou scripts.
- Validar geracao do Allure quando alterar reporters ou hooks.
