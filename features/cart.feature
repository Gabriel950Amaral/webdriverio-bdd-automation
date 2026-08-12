@cart
Feature: Carrinho de compras
  Como usuario autenticado
  Quero adicionar produtos ao carrinho
  Para revisar os itens antes do checkout

  Background:
    Given que o usuario esta autenticado

  @smoke @regression
  Scenario: Adicionar produto ao carrinho e visualizar atualizacao do badge
    When adiciona o produto "Sauce Labs Backpack" ao carrinho
    Then o badge do carrinho deve exibir "1"

  @regression
  Scenario: Produto correto esta presente no carrinho
    When adiciona o produto "Sauce Labs Backpack" ao carrinho
    And acessa o carrinho
    Then deve visualizar o produto "Sauce Labs Backpack" no carrinho
