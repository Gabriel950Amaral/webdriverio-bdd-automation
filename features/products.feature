@products
Feature: Catalogo de produtos
  Como usuario autenticado
  Quero visualizar e organizar os produtos
  Para escolher itens de compra com confianca

  Background:
    Given que o usuario esta autenticado

  @smoke @regression
  Scenario: Usuario autenticado visualiza o catalogo de produtos
    Then deve visualizar o catalogo de produtos

  @regression
  Scenario: Produto exibido contem nome e preco esperados
    Then deve visualizar o produto "Sauce Labs Backpack" com preco "$29.99"

  @regression
  Scenario: Ordenacao dos produtos por nome em ordem decrescente
    When ordena os produtos por "Name (Z to A)"
    Then os produtos devem ser exibidos em ordem alfabetica decrescente
