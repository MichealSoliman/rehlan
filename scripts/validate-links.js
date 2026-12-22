/**
 * فحص الروابط والصور والأصول المضمنة في صفحات HTML
 * Link & Asset Integrity Checker
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const htmlFiles = [
  'index.html',
  'about/index.html',
  'services/index.html',
  'furniture-packing-jeddah/index.html',
  'furniture-storage-jeddah/index.html',
  'furniture-disassembly-installation-jeddah/index.html',
  'furniture-moving-prices-jeddah/index.html',
  'dyna-furniture-moving-jeddah/index.html',
  'furniture-moving-inside-jeddah/index.html',
  'furniture-moving-outside-jeddah/index.html',
  'areas/furniture-moving-al-safa-jeddah/index.html',
  'areas/furniture-moving-al-rawdah-jeddah/index.html',
  'areas/furniture-moving-al-hamra-jeddah/index.html',
  'areas/furniture-moving-al-salamah-jeddah/index.html',
  'areas/furniture-moving-al-marwah-jeddah/index.html',
  'cities/jeddah-to-riyadh-furniture-moving/index.html',
  'cities/jeddah-to-dammam-furniture-moving/index.html',
  'cities/jeddah-to-makkah-furniture-moving/index.html',
  'cities/jeddah-to-madinah-furniture-moving/index.html',
  '404.html'
];

console.log('🔍 فحص سلامة مسارات الصور والملفات المضمنة...\n');

let missingAssets = 0;
let totalChecked = 0;

function resolveAssetPath(fileDir, assetUrl) {
  if (assetUrl.startsWith('http://') || assetUrl.startsWith('https://') || assetUrl.startsWith('data:') || assetUrl.startsWith('#') || assetUrl.startsWith('tel:') || assetUrl.startsWith('mailto:')) {
    return null; // External
  }
  if (assetUrl.startsWith('/')) {
    return path.join(rootDir, assetUrl.replace(/^\//, ''));
  }
  return path.resolve(fileDir, assetUrl);
}

htmlFiles.forEach(file => {
  const filePath = path.join(rootDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ ملف HTML غير موجود: ${file}`);
    missingAssets++;
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const fileDir = path.dirname(filePath);

  // استخراج مسارات الصور <img src="...">
  const imgMatches = content.matchAll(/<img[^>]+src=["']([^"']+)["']/gi);
  for (const match of imgMatches) {
    const src = match[1];
    const targetPath = resolveAssetPath(fileDir, src);
    if (targetPath) {
      totalChecked++;
      if (!fs.existsSync(targetPath)) {
        console.error(`❌ صورة مفقودة في ${file}: ${src} -> ${targetPath}`);
        missingAssets++;
      }
    }
  }

  // استخراج ملفات CSS و JS <link href="..."> و <script src="...">
  const cssMatches = content.matchAll(/<link[^>]+href=["']([^"']+)["']/gi);
  for (const match of cssMatches) {
    const href = match[1];
    if (href.includes('assets/') || href.includes('favicon') || href.includes('manifest')) {
      const targetPath = resolveAssetPath(fileDir, href);
      if (targetPath) {
        totalChecked++;
        if (!fs.existsSync(targetPath)) {
          console.error(`❌ ملف CSS أو أيقونة مفقودة في ${file}: ${href} -> ${targetPath}`);
          missingAssets++;
        }
      }
    }
  }

  const jsMatches = content.matchAll(/<script[^>]+src=["']([^"']+)["']/gi);
  for (const match of jsMatches) {
    const src = match[1];
    const targetPath = resolveAssetPath(fileDir, src);
    if (targetPath) {
      totalChecked++;
      if (!fs.existsSync(targetPath)) {
        console.error(`❌ ملف JavaScript مفقود في ${file}: ${src} -> ${targetPath}`);
        missingAssets++;
      }
    }
  }
});

console.log(`تم فحص ${totalChecked} أصلاً بنجاح عبر ${htmlFiles.length} صفحة.`);
if (missingAssets === 0) {
  console.log('✅ جميع الصور وملفات CSS و JavaScript والأيقونات موجودة وسليمة 100%!');
} else {
  console.error(`⚠️ تم العثور على ${missingAssets} أصول مفقودة.`);
  process.exit(1);
}
