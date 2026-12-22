const fg = require('tailwindcss/node_modules/fast-glob') || require('fast-glob');
console.log('Resolving globs...');
try {
  const fg = require('fast-glob');
  const files = fg.sync(['./*.html', './**/*.html'], { ignore: ['**/node_modules/**'] });
  console.log('Found files:', files.length, files.slice(0, 5));
} catch (e) {
  console.error(e);
}
