const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

// 1. Root files
const rootFiles = ['index.html', '404.html'];
rootFiles.forEach(file => {
  const filePath = path.join(rootDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/(src|href)=["']\/?assets\//g, '$1="./assets/');
    content = content.replace(/(src|href)=["']\/?config\//g, '$1="./config/');
    content = content.replace(/href=["']\/?favicon\.svg["']/g, 'href="./favicon.ico"');
    content = content.replace(/href=["']\/?site\.webmanifest["']/g, 'href="./site.webmanifest"');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated root file: ${file}`);
  }
});

// 2. All 16 subdirectories (all are now 1-level deep)
const subdirs = [
  'about',
  'furniture-packing-jeddah',
  'furniture-storage-jeddah',
  'furniture-disassembly-installation-jeddah',
  'furniture-moving-prices-jeddah',
  'dyna-furniture-moving-jeddah',
  'furniture-moving-inside-jeddah',
  'furniture-moving-outside-jeddah',
  'furniture-moving-al-safa-jeddah',
  'furniture-moving-al-rawdah-jeddah',
  'furniture-moving-al-hamra-jeddah',
  'furniture-moving-al-salamah-jeddah',
  'furniture-moving-al-marwah-jeddah',
  'jeddah-to-riyadh-furniture-moving',
  'jeddah-to-dammam-furniture-moving',
  'jeddah-to-makkah-furniture-moving',
  'jeddah-to-madinah-furniture-moving'
];

subdirs.forEach(dir => {
  const filePath = path.join(rootDir, dir, 'index.html');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Replace any /assets/ or ../../assets/ or ./assets/ with ../assets/
    content = content.replace(/(src|href)=["'](?:\.\.\/)*\/?assets\//g, '$1="../assets/');
    content = content.replace(/(src|href)=["'](?:\.\.\/)*\/?config\//g, '$1="../config/');
    content = content.replace(/href=["'](?:\.\.\/)*\/?favicon\.svg["']/g, 'href="../favicon.ico"');
    content = content.replace(/href=["'](?:\.\.\/)*\/?site\.webmanifest["']/g, 'href="../site.webmanifest"');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated subpage: ${dir}/index.html`);
  } else {
    console.warn(`WARNING: File not found: ${filePath}`);
  }
});

console.log('Path normalization completed!');
