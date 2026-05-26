const chai = require('chai')
, assert = chai.assert
, expect = chai.expect
, should = chai.should()

describe('String', function () {
    beforeEach(function (){
        console.log('Before start my tests')
    });

    after(function() {
        console.log('All the tests finished.')
    });

    let name = 'Vini'
    it('should be of type string', function(){
         name.should.be.a('string')
         expect(name).to.be.a('string')
         assert.typeOf(name, 'string')
    })

    it('should contains a string', function (){
        name.should.equal('Vini')
        expect(name).to.equal('Vini')
        assert.equal(name, 'Vini')
    })

    let something = 35235
    it('should not tests', function (){
        something.should.not.equal('Vini')
        expect(something).not.to.equal('Vini')
        assert.notEqual(something, 'Vini')
    })

})

// # Mocha e Cypress

// O Cypress usa o Mocha internamente.

// ## Mocha
// Framework de testes JavaScript responsável por:
// - describe()
// - it()
// - beforeEach()
// - afterEach()

// Ele organiza e estrutura os testes.

// ## Cypress
// Framework de automação E2E que:
// - abre navegador
// - interage com elementos
// - faz automação
// - usa comandos "cy"

// Exemplos:
// - cy.visit()
// - cy.get()
// - cy.click()

// ## Outras libs usadas pelo Cypress

// ### Chai
// Responsável pelas assertions:
// - expect()
// - should()

// ### Sinon
// Responsável por:
// - mocks
// - stubs
// - spies

// ## Resumo rápido

// Mocha = estrutura do teste  
// Cypress = automação do navegador  
// Chai = validações  
// Sinon = mocks e spies