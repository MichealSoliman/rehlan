const tailwindcss = require('tailwindcss');
const postcss = require('postcss');
const fs = require('fs');
const path = require('path');

const inputCss = fs.readFileSync(path.join(__dirname, '../src/input.css'), 'utf8');

postcss([
  tailwindcss(path.join(__dirname, '../tailwind.config.js'))
])
.process(inputCss, {
  from: path.join(__dirname, '../src/input.css'),
  to: path.join(__dirname, '../assets/css/style.css')
})
.then(result => {
  fs.writeFileSync(path.join(__dirname, '../assets/css/style.css'), result.css);
  console.log('Successfully compiled CSS! Length:', result.css.length);
  const hasHidden = result.css.includes('.hidden');
  const hasFlex = result.css.includes('.flex');
  console.log('Includes .hidden?', hasHidden);
  console.log('Includes .flex?', hasFlex);
})
.catch(err => {
  console.error('Error during compilation:', err);
});
