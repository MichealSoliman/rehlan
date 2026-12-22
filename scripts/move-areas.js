const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const areasDir = path.join(rootDir, 'areas');

if (fs.existsSync(areasDir)) {
  const dirs = fs.readdirSync(areasDir);
  dirs.forEach(dir => {
    const src = path.join(areasDir, dir);
    const dest = path.join(rootDir, dir);
    if (!fs.existsSync(dest)) {
      fs.renameSync(src, dest);
      console.log(`Moved ${dir} to root.`);
    }
  });
  
  try {
    fs.rmdirSync(areasDir);
    console.log('Removed empty areas/ directory.');
  } catch (err) {
    console.log('Could not remove areas directory:', err.message);
  }
} else {
  console.log('areas/ directory does not exist.');
}
