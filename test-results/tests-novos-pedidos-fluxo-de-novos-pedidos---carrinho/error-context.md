# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\novos-pedidos.spec.js >> fluxo de novos pedidos - carrinho
- Location: tests\novos-pedidos.spec.js:3:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test')
  2  | 
  3  | test('fluxo de novos pedidos - carrinho', async ({ page }) => {
> 4  |   await page.goto('/')
     |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  5  | 
  6  |   // 2. clicar em 'Quero experimentar' na seção Encomende agora
  7  |   const queroBtn = page.getByRole('button', { name: /Quero experimentar/i })
  8  |   await expect(queroBtn).toBeVisible()
  9  |   await queroBtn.click()
  10 | 
  11 |   // 3. verificar se os botões de adicionar estão presentes nas opções de caixas
  12 |   // Os botões em Offer.jsx usam label "Adicionar <nome> ao carrinho"
  13 |   const caixas = [
  14 |     'Caixa pequena',
  15 |     'Caixa média',
  16 |     'Caixa grande',
  17 |     'Caixa especial'
  18 |   ]
  19 | 
  20 |   for (const nome of caixas) {
  21 |     const addBtn = page.getByRole('button', { name: new RegExp(`Adicionar ${nome} ao carrinho`, 'i') })
  22 |     await expect(addBtn).toBeVisible()
  23 |   }
  24 | 
  25 |   // 4. clicar em 'Confirmar encomenda' - este botão está no Header ou em OrderModal dependendo da implementação
  26 |   // Procuramos por um botão com esse texto
  27 |   const confirmar = page.getByRole('button', { name: /Confirmar encomda|Confirmar encomenda/i })
  28 |   if (await confirmar.count() > 0) {
  29 |     await confirmar.first().click()
  30 |   }
  31 | 
  32 |   // 5. No botão do carrinho, validar se o pedido exato está presente e existe opção de aumentar/diminuir
  33 |   // Abrir o carrinho
  34 |   const abrirCarrinho = page.getByRole('button', { name: /Abrir carrinho|Carrinho/i })
  35 |   await expect(abrirCarrinho).toBeVisible()
  36 |   await abrirCarrinho.click()
  37 | 
  38 |   // Validar presença do item (adicionaremos um produto para garantir)
  39 |   // Adiciona uma caixa pequena
  40 |   const addSmall = page.getByRole('button', { name: /Adicionar Caixa pequena ao carrinho/i })
  41 |   await addSmall.click()
  42 | 
  43 |   // Abrir novamente o carrinho se necessário
  44 |   await abrirCarrinho.click()
  45 | 
  46 |   // Verifica item no drawer
  47 |   const itemName = page.getByText(/Caixa pequena/i)
  48 |   await expect(itemName).toBeVisible()
  49 | 
  50 |   // Verifica botões de aumentar/diminuir por rótulos ARIA
  51 |   const diminuir = page.getByRole('button', { name: /Diminuir Caixa pequena/i })
  52 |   const aumentar = page.getByRole('button', { name: /Aumentar Caixa pequena/i })
  53 |   await expect(diminuir).toBeVisible()
  54 |   await expect(aumentar).toBeVisible()
  55 | 
  56 |   // 6. Validar existência do botão 'Finalizar o pedido'
  57 |   const finalizar = page.getByRole('button', { name: /Finalizar pedido|Finalizar o pedido/i })
  58 |   await expect(finalizar).toBeVisible()
  59 | })
  60 | 
```