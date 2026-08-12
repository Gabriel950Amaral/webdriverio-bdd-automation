# webdriverio-bdd-automation

Projeto de automacao E2E com WebdriverIO, TypeScript e Cucumber, criado como portfolio tecnico para demonstrar uma estrutura BDD simples, sustentavel e proxima de um projeto real.

## Objetivo

Automatizar fluxos essenciais da aplicacao publica [SauceDemo](https://www.saucedemo.com/) com foco em:

- comportamento de usuario descrito em Gherkin;
- separacao entre regra de negocio e implementacao tecnica;
- Page Object Model enxuto;
- execucao local e em CI;
- relatorios com Allure;
- prevencao de flakiness por meio de locators estaveis e sincronizacao adequada.

## Tecnologias

- Node.js
- npm
- WebdriverIO
- TypeScript
- Cucumber
- Gherkin
- Page Object Model
- expect-webdriverio
- Allure Report
- GitHub Actions

## Arquitetura

```text
.
|-- .github/
|   `-- workflows/
|       `-- webdriverio.yml
|-- data/
|   `-- testData.ts
|-- features/
|   |-- authentication.feature
|   |-- cart.feature
|   |-- checkout.feature
|   |-- products.feature
|   `-- step-definitions/
|       |-- authentication.steps.ts
|       |-- cart.steps.ts
|       |-- checkout.steps.ts
|       `-- products.steps.ts
|-- pages/
|   |-- CartPage.ts
|   |-- CheckoutPage.ts
|   |-- LoginPage.ts
|   `-- ProductsPage.ts
|-- support/
|   `-- hooks.ts
|-- package.json
|-- tsconfig.json
`-- wdio.conf.ts
```

## BDD e Cucumber

Os arquivos `.feature` descrevem comportamentos de negocio em portugues, evitando passos acoplados a cliques, campos ou detalhes de implementacao. Os step definitions traduzem esses comportamentos para interacoes com a interface usando Page Objects.

## Cenarios Automatizados

### Autenticacao

- Login realizado com sucesso usando usuario valido.
- Tentativa de login utilizando credenciais invalidas.
- Tentativa de login utilizando usuario bloqueado.

### Catalogo

- Usuario autenticado visualiza o catalogo de produtos.
- Produto exibido contem nome e preco esperados.
- Ordenacao dos produtos por nome em ordem decrescente.

### Carrinho

- Adicionar produto ao carrinho e visualizar atualizacao do badge.
- Produto correto esta presente no carrinho.

### Checkout

- Realizar checkout com sucesso.

## Estrategia de Testes

A suite inicial cobre fluxos criticos da jornada de compra: autenticacao, visualizacao de catalogo, ordenacao, inclusao no carrinho e checkout. Os cenarios sao independentes e preparam o proprio estado necessario, reduzindo dependencia de ordem de execucao.

## Tags

Tags disponiveis:

- `@smoke`
- `@regression`
- `@authentication`
- `@products`
- `@cart`
- `@checkout`

## Page Object Model

Os Page Objects concentram locators, navegacao, interacoes e leitura de informacoes da tela. As validacoes ficam nos step definitions quando representam resultado esperado do comportamento.

## Pre-requisitos

- Node.js 22 ou superior
- npm
- Google Chrome instalado
- Java Runtime configurado no `PATH` ou via `JAVA_HOME` para gerar/abrir o Allure Report

## Instalacao

```bash
npm ci
```

Para uma instalacao inicial sem lockfile:

```bash
npm install
```

## Execucao

Executar toda a suite:

```bash
npm test
```

Executar smoke:

```bash
npm run test:smoke
```

Executar regressao:

```bash
npm run test:regression
```

Executar por tag customizada:

```bash
npx cross-env TAGS="@authentication" wdio run wdio.conf.ts
```

## Allure Report

Depois de executar os testes, gerar o relatorio:

```bash
npm run allure:generate
```

Abrir o relatorio:

```bash
npm run allure:open
```

Os resultados sao gerados em `allure-results/` e o relatorio HTML em `allure-report/`.

O Allure Commandline depende de Java. Caso o comando de geracao falhe com erro de `JAVA_HOME` ou `java` nao encontrado, instale/configure o Java antes de executar os scripts de relatorio.

## CI/CD

O workflow `.github/workflows/webdriverio.yml` executa em push, pull request e manualmente via `workflow_dispatch`.

Etapas principais:

- checkout do repositorio;
- configuracao do Node.js 22;
- instalacao com `npm ci`;
- execucao da suite com `npm test`;
- upload de `allure-results` como artifact, mesmo em caso de falha.

No CI, o Chrome roda em modo headless por meio da configuracao condicional em `wdio.conf.ts`.

## Boas Praticas Aplicadas

- Cenários independentes.
- Locators baseados em `data-test`.
- Ausencia de `browser.pause()` e sleeps fixos.
- Dados reutilizaveis centralizados em `data/testData.ts`.
- Page Objects com responsabilidade limitada.
- Tags organizadas por objetivo de execucao e area funcional.
- Screenshot anexado ao Allure em caso de falha.
- Ordenacao validada por copia do array esperado, evitando falso positivo por mutacao.

## Proximas Evolucoes

- Adicionar validacoes negativas do checkout.
- Incluir execucao agendada no GitHub Actions.
- Publicar o relatorio Allure em GitHub Pages.
- Avaliar execucao em Firefox caso agregue valor ao portfolio.
- Integrar evidencias adicionais apenas quando houver necessidade real de diagnostico.

## Autor

Gabriel Amaral
