@authentication
Feature: Autenticacao de usuarios
  Como usuario da SauceDemo
  Quero acessar o sistema com minhas credenciais
  Para visualizar o catalogo de produtos disponivel

  Background:
    Given que o usuario acessa a pagina de autenticacao

  @smoke @regression
  Scenario: Login realizado com sucesso usando usuario valido
    When realiza login com credenciais validas
    Then deve visualizar o catalogo de produtos

  @regression
  Scenario: Tentativa de login utilizando credenciais invalidas
    When tenta realizar login com credenciais invalidas
    Then deve visualizar uma mensagem informando que usuario ou senha sao invalidos

  @regression
  Scenario: Tentativa de login utilizando usuario bloqueado
    When tenta realizar login com usuario bloqueado
    Then deve visualizar uma mensagem informando que o usuario esta bloqueado
