'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function analisar({classes,orcamento,itens}) {
  exigir(lista(classes,'Classes',100).every(texto) && classes.length >= 2 && new Set(classes).size === classes.length,'Use pelo menos duas classes distintas.');
  lista(itens,'Itens',10000);
  exigir(Number.isInteger(orcamento) && orcamento >= 0 && orcamento <= itens.length,'Revise o orçamento de revisão.');
  const fila = itens.map(({id,p}) => {
    exigir(texto(id) && Array.isArray(p) && p.length === classes.length && p.every(v => Number.isFinite(v) && v >= 0 && v <= 1)
      && Math.abs(p.reduce((s,v) => s + v,0) - 1) < 1e-6,'Revise as probabilidades de cada item.');
    const ordem = p.slice().sort((a,b) => b - a);
    const entropia = -p.reduce((s,v) => v ? s + v * Math.log(v) : s,0) / Math.log(p.length);
    return {id,classe:classes[p.indexOf(ordem[0])],entropia:Math.max(0,entropia),margem:ordem[0] - ordem[1]};
  }).sort((a,b) => b.entropia - a.entropia || a.margem - b.margem);
  return {
    indicadores:[['Para revisão',orcamento],['Itens',fila.length],['Classes',classes.length]],
    barras:fila.slice(0,6).map(item => [item.id,item.entropia,porcentagem(item.entropia)]),
    colunas:['Item','Previsão','Entropia','Margem','Revisar'],
    linhas:fila.map((item,i) => [item.id,item.classe,porcentagem(item.entropia),porcentagem(item.margem),i < orcamento ? 'Sim' : 'Não'])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
