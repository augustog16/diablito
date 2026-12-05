// Arma datos.js a partir de datos/frases.txt y datos/citas.txt
// Uso: node build.js   (hay que correrlo cada vez que se edite un .txt)
// Misma regla que la app: una frase por línea; las vacías y las que empiezan con # se ignoran.
const fs = require('fs');
const limpiar = (t) => t.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
const frases = limpiar(fs.readFileSync('datos/frases.txt', 'utf8'));
const citas = limpiar(fs.readFileSync('datos/citas.txt', 'utf8'));
const out = '// Generado por build.js: no editar a mano (editar datos/*.txt y correr "node build.js").\n' +
  'window.AskTheDevil = ' + JSON.stringify({ frases, citas }, null, 1) + ';\n';
fs.writeFileSync('datos.js', out);
console.log('frases:', frases.length, '| citas:', citas.length);
