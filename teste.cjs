const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const dados = {classes:['a','b'],orcamento:1,itens:[{id:'1',p:[1,0]},{id:'2',p:[0.5,0.5]}]};
  assert.equal(analisar(dados).linhas[0][0],'2');
  assert.equal(analisar(dados).barras[0][1],1);
  assert.throws(() => analisar({...dados,orcamento:3}));
});
