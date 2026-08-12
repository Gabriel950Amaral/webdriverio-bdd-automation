@checkout
Feature: Checkout
  Como usuario autenticado
  Quero finalizar uma compra
  Para concluir o pedido dos produtos selecionados

  @smoke @regression
  Scenario: Realizar checkout com sucesso
    Given que o usuario esta autenticado
    And possui o produto "Sauce Labs Backpack" no carrinho
    When finaliza o checkout com dados validos
    Then deve visualizar a confirmacao do pedido
