# Fila de Anotação

Priorize amostras para revisão humana pela incerteza de um classificador multiclasse.

[**Abrir demonstração**](https://danielbosco5.github.io/fila-de-anotacao/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Use a ordem das classes para informar as probabilidades de cada item. Cada linha deve somar um. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Para revisão | 3
Itens | 5
Classes | 3

## Como funciona

A entropia de Shannon é dividida pelo logaritmo do número de classes. A ordenação prioriza a maior entropia e usa a menor diferença entre as duas melhores probabilidades como desempate. O orçamento limita quantas amostras são marcadas para revisão.

Entropia normalizada perto de 100% indica uma distribuição quase uniforme. Margem pequena indica disputa entre as duas primeiras classes.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
