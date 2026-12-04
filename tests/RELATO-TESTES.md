# Relatório da atividade — Implementação e testes automatizados da Patolícia

## 1. Implementação da funcionalidade

Foi desenvolvida uma funcionalidade de carrinho de compras interativo para a landing page da Patolícia, permitindo que os visitantes adicionem as opções de caixas de bolinhos ao pedido.

A implementação foi realizada no frontend, utilizando React, JavaScript e CSS Modules, respeitando a arquitetura MVVM já adotada no projeto. O carrinho permite adicionar produtos, incrementar e diminuir quantidades, remover itens individualmente e visualizar os valores atualizados do pedido. Também foi prevista uma etapa de finalização simulada, sem integração com pagamentos ou backend.

## 2. Especificação da funcionalidade

A funcionalidade foi descrita por meio de um prompt em linguagem natural, estabelecendo os comportamentos esperados para o carrinho, a utilização dos preços já existentes no projeto e a preservação das tecnologias e funcionalidades anteriores.

## 3. Criação dos testes automatizados

Foi solicitado à IA que criasse o arquivo `tests/novos-pedidos.spec.js`, utilizando Playwright para validar o fluxo de pedidos.

O teste foi elaborado para verificar a navegação até a seção de encomendas, a presença dos botões de adicionar produtos, a abertura do carrinho, a identificação de um produto, a existência dos controles de quantidade e a presença do botão de finalização do pedido.

## 4. Primeira execução dos testes

Foi executado o comando:

```bash
npx playwright test tests/novos-pedidos.spec.js
```

O Playwright identificou um teste, iniciou sua execução, mas apresentou uma falha logo no início:

```text
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL

Call log:
- navigating to "/", waiting until "load"

at tests/novos-pedidos.spec.js:4:14
await page.goto('/')
```

O erro ocorreu porque o teste tentou acessar o caminho relativo `/` sem que uma URL-base estivesse configurada no Playwright. Dessa forma, o navegador não conseguiu determinar o endereço completo para abrir a aplicação.

É importante destacar que essa falha não indica necessariamente um problema na funcionalidade do carrinho. O teste foi interrompido durante a navegação inicial, antes de executar as demais verificações.

## 5. Análise do resultado

A primeira execução demonstrou a necessidade de configurar corretamente o ambiente de testes. Para permitir a navegação utilizando `page.goto('/')`, é necessário definir uma `baseURL` no arquivo de configuração do Playwright ou utilizar um endereço completo no teste.

Como a execução foi interrompida na primeira etapa, ainda não foi possível confirmar se todos os comportamentos do carrinho estão funcionando corretamente por meio dos testes automatizados.

## 6. Conclusão

A funcionalidade de carrinho foi implementada e o teste automatizado foi criado com o objetivo de validar seu fluxo principal. Entretanto, a primeira execução apresentou um problema de configuração relacionado à URL utilizada na navegação.

O próximo passo é corrigir a configuração da URL-base, executar novamente os testes e analisar os resultados. Após obter uma execução funcional, será possível realizar a alteração intencional no código para demonstrar que os testes conseguem identificar falhas na implementação.