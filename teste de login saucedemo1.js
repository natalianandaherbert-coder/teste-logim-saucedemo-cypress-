//Cenário de teste 
describe('teste de login', () => {

  //caso de teste
  it("login com sucesso", () => {
  cy.visit("https://www.saucedemo.com/v1/index.html")
  cy.wait(2000)

  //preencher username
  cy.get('[data-test="username"]').type("standard_user")
  cy.wait(2000)

  //Prencher a password
  cy.get('[data-test="password"]').type("secret_sauce")
  cy.wait(2000)

  //Clicar no botão login
  cy.get('#login-button')

  })

  //caso de teste
  it("login com username inválido", () => {
  cy.visit('https://www.saucedemo.com/v1/index.html')
  cy.wait(2000)

  //preencher username
  cy.get('[data-test="username"]').type("4567")

  //preencher com a password
  cy.get('[data-test="password"]').type("secret_sauce")
  cy.wait(2000)

  //clicar no botao logim
  cy.get('#login-button').click()

  })
  //Caso de teste 
  it("login com a password inválida",() => {
  cy.visit('https://www.saucedemo.com/v1/index.html')


  //preencher com a password invalida
  cy.get('[data-test="username"]').type("standard_user")
  cy.get('[data-test="password"]').type("4567")
  cy.wait(2000)

  //Clicar no botão login
  cy.get('#login-button').click()

  })

 it("login com o username por preencher",() => {
  cy.visit('https://www.saucedemo.com/v1/index.html')

  //preencher a password
  cy.get('[data-test="password"]').type("secret_sauce")
  cy.wait(2000)

  //Clicar no botáo
   cy.get('#login-button').click()

  })

   it("login com a password por preencher",() => {
  cy.visit('https://www.saucedemo.com/v1/index.html')


  //preenche com username
  cy.get('[data-test="username"]').type("standard_use")
  cy.wait(2000)

  //Clicar no botáo
   cy.get('#login-button').click()
   })
   })

   //Cenário de teste 2
describe("Add ao carrinho", () => {

  //caso de teste
  it("Add um item ao carrinho", () => {
  cy.visit("https://www.saucedemo.com/v1/index.html")
  cy.wait(2000)

  //preencher username
  cy.get('[data-test="username"]').type("standard_user")
  cy.wait(2000)

  //Prencher a password
  cy.get('[data-test="password"]').type("secret_sauce")
  cy.wait(2000)

  //Clicar no botão login
  cy.get('#login-button').click()
 
 //Clicar no botão do produto
  cy.get(':nth-child(1) > .pricebar > .btn_primary').click()
 cy.wait(2000)

 })

 //caso de teste 2 remover item do carrinho
  it("remover um item do carrinho", () => {
  cy.visit("https://www.saucedemo.com/v1/index.html")
  cy.wait(2000)

  cy.get('[data-test="username"]').type("standard_user")
  cy.get('[data-test="password"]').type("secret_sauce")
  cy.get('#login-button').click()
  cy.wait(2000)
   // add item ao carrinho 
   cy.get(':nth-child(1) > .pricebar > .btn_primary').click()
  cy.wait(2000)
  // remover item no carrinho
 cy.get('.btn_secondary.btn_inventory').click()
  cy.wait(2000)

  })

//caso de teste 3 checkout
  it("checkout com sucesso", () => {
  cy.visit("https://www.saucedemo.com/v1/index.html")
  cy.wait(2000)


  })
})


