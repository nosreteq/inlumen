#!/usr/bin/env node
/* Lista em JSON as cenas das histórias de um idioma (padrão pt-BR), para ferramentas externas
 * como scripts/gerar-narracao.py. Saída: [{ livro, cap, cena, texto }] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const idioma = process.argv[2] || 'pt-BR';
const RAIZ = path.resolve(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js/livros.js'), 'utf8'), ctx);
const { BIBLIA, CONTEUDO } = ctx;
const cenas = [];
for (const l of BIBLIA.livros.filter((x) => x.idiomas.includes(idioma))) {
  vm.runInContext(fs.readFileSync(path.join(RAIZ, `conteudo/${idioma}/${l.id}.js`), 'utf8'), ctx);
  const dados = CONTEUDO.obter(l.id, idioma);
  for (const [cap, c] of Object.entries(dados.capitulos)) {
    c.cenas.forEach((cn, i) => cenas.push({ livro: l.id, cap: +cap, cena: i + 1, texto: cn.texto }));
  }
}
process.stdout.write(JSON.stringify(cenas));
