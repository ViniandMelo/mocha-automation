# Automation Mocha

Projeto de testes automatizados usando **Mocha** e **Chai**.

## Descrição

Este projeto contém testes automatizados para validar comportamentos de strings e outros tipos de dados usando as bibliotecas Mocha (framework de testes) e Chai (biblioteca de assertions).

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm

## Instalação

1. Clone ou baixe o repositório:
```bash
git clone https://github.com/ViniandMelo/mocha-automation.git
cd automation-mocha
```

2. Instale as dependências:
```bash
npm install
```

## Executando os Testes

Para rodar os testes, execute:

```bash
npx mocha
```

Ou com um relatório mais detalhado:

```bash
npx mocha --reporter spec
```

## Dependências

- **mocha** (^11.7.6): Framework de testes
- **chai** (^6.2.2): Biblioteca de assertions para testes

## Estrutura do Projeto

```
automation-mocha/
├── test.js          # Arquivo com os testes
├── package.json     # Configuração do projeto
└── README.md        # Este arquivo
```

## Exemplos de Testes

O arquivo `test.js` contém exemplos de testes usando diferentes estilos de assertions do Chai:

- **BDD Style** (`should`)
- **BDD Style** (`expect`)
- **TDD Style** (`assert`)

## Funções Úteis do Mocha e Chai

### Mocha

#### `describe(name, callback)`
Agrupa testes relacionados:
```javascript
describe('String', function () {
    // testes aqui
})
```

#### `it(name, callback)`
Define um teste individual:
```javascript
it('should be of type string', function(){
    expect(name).to.be.a('string')
})
```

#### `it.skip(name, callback)`
Pula um teste sem executá-lo:
```javascript
it.skip('should be skipped', function(){
    // Este teste não será executado
})
```

#### `it.only(name, callback)`
Executa apenas este teste (ignora os demais):
```javascript
it.only('should run only this test', function(){
    expect(name).to.be.a('string')
})
```

### Chai

#### Assertions com `expect()`
```javascript
expect(value).to.be.a('string')
expect(value).to.equal('Vini')
expect(value).to.be.undefined
expect(value).to.exist
```

#### Assertions com `should()`
```javascript
name.should.be.a('string')
name.should.equal('Vini')
value.should.be.null
```

#### Assertions com `assert()`
```javascript
assert.typeOf(name, 'string')
assert.equal(name, 'Vini')
assert.isNotNull(value)
```

### Hooks (Configuração de Testes)

#### `before(callback)`
Executa uma única vez **antes** de todos os testes do bloco:
```javascript
describe('String', function () {
    before(function(){
        console.log('Executado uma vez antes de todos os testes')
        // Setup inicial
    })
    
    it('test 1', function(){
        // testes
    })
})
```

#### `after(callback)`
Executa uma única vez **depois** de todos os testes do bloco:
```javascript
after(function(){
    console.log('Executado uma vez após todos os testes')
    // Limpeza
})
```

#### `beforeEach(callback)`
Executa **antes de cada** teste:
```javascript
beforeEach(function(){
    console.log('Executado antes de cada teste')
    // Reset de dados ou estado
})
```

#### `afterEach(callback)`
Executa **depois de cada** teste:
```javascript
afterEach(function(){
    console.log('Executado após cada teste')
    // Limpeza após cada teste
})
```

#### Exemplo Completo com Hooks
```javascript
describe('Exemplo com Hooks', function () {
    before(function(){
        console.log('1. Antes de TODOS os testes')
    })
    
    beforeEach(function(){
        console.log('2. Antes de CADA teste')
    })
    
    it('Teste 1', function(){
        console.log('3. Executando Teste 1')
        expect(true).to.be.true
    })
    
    it('Teste 2', function(){
        console.log('3. Executando Teste 2')
        expect(true).to.be.true
    })
    
    afterEach(function(){
        console.log('4. Depois de CADA teste')
    })
    
    after(function(){
        console.log('5. Depois de TODOS os testes')
    })
})
```

**Ordem de execução**: `before` → `beforeEach` → `it` → `afterEach` → `before` → `beforeEach` → `it` → `afterEach` → `after`

## Autores

Vini

## Licença

ISC
