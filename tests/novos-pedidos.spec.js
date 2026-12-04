const { test, expect } = require('@playwright/test')

test('fluxo de novos pedidos - carrinho', async ({ page }) => {
  await page.goto('/')

  // 2. clicar em 'Quero experimentar' na seção Encomende agora
  const queroBtn = page.getByRole('button', { name: /Quero experimentar/i })
  await expect(queroBtn).toBeVisible()
  await queroBtn.click()

  // 3. verificar se os botões de adicionar estão presentes nas opções de caixas
  // Os botões em Offer.jsx usam label "Adicionar <nome> ao carrinho"
  const caixas = [
    'Caixa pequena',
    'Caixa média',
    'Caixa grande',
    'Caixa especial'
  ]

  for (const nome of caixas) {
    const addBtn = page.getByRole('button', { name: new RegExp(`Adicionar ${nome} ao carrinho`, 'i') })
    await expect(addBtn).toBeVisible()
  }

  // 4. clicar em 'Confirmar encomenda' - este botão está no Header ou em OrderModal dependendo da implementação
  // Procuramos por um botão com esse texto
  const confirmar = page.getByRole('button', { name: /Confirmar encomda|Confirmar encomenda/i })
  if (await confirmar.count() > 0) {
    await confirmar.first().click()
  }

  // 5. No botão do carrinho, validar se o pedido exato está presente e existe opção de aumentar/diminuir
  // Abrir o carrinho
  const abrirCarrinho = page.getByRole('button', { name: /Abrir carrinho|Carrinho/i })
  await expect(abrirCarrinho).toBeVisible()
  await abrirCarrinho.click()

  // Validar presença do item (adicionaremos um produto para garantir)
  // Adiciona uma caixa pequena
  const addSmall = page.getByRole('button', { name: /Adicionar Caixa pequena ao carrinho/i })
  await addSmall.click()

  // Abrir novamente o carrinho se necessário
  await abrirCarrinho.click()

  // Verifica item no drawer
  const itemName = page.getByText(/Caixa pequena/i)
  await expect(itemName).toBeVisible()

  // Verifica botões de aumentar/diminuir por rótulos ARIA
  const diminuir = page.getByRole('button', { name: /Diminuir Caixa pequena/i })
  const aumentar = page.getByRole('button', { name: /Aumentar Caixa pequena/i })
  await expect(diminuir).toBeVisible()
  await expect(aumentar).toBeVisible()

  // 6. Validar existência do botão 'Finalizar o pedido'
  const finalizar = page.getByRole('button', { name: /Finalizar pedido|Finalizar o pedido/i })
  await expect(finalizar).toBeVisible()
})
