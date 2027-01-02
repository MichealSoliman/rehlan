/**
 * سكربت الفحص الآلي الشامل لصفحات ومكونات SEO في موقع شركة رحلان
 * Automated SEO & Quality Assurance Validator
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// قائمة الصفحات الـ 20 الأساسية
const pages = [
  { file: 'index.html', url: 'https://rehlan.com/' },
  { file: 'about/index.html', url: 'https://rehlan.com/about/' },
  { file: 'services/index.html', url: 'https://rehlan.com/services/' },
  { file: 'furniture-packing-jeddah/index.html', url: 'https://rehlan.com/furniture-packing-jeddah/' },
  { file: 'furniture-storage-jeddah/index.html', url: 'https://rehlan.com/furniture-storage-jeddah/' },
  { file: 'furniture-disassembly-installation-jeddah/index.html', url: 'https://rehlan.com/furniture-disassembly-installation-jeddah/' },
  { file: 'furniture-moving-prices-jeddah/index.html', url: 'https://rehlan.com/furniture-moving-prices-jeddah/' },
  { file: 'dyna-furniture-moving-jeddah/index.html', url: 'https://rehlan.com/dyna-furniture-moving-jeddah/' },
  { file: 'furniture-moving-inside-jeddah/index.html', url: 'https://rehlan.com/furniture-moving-inside-jeddah/' },
  { file: 'furniture-moving-outside-jeddah/index.html', url: 'https://rehlan.com/furniture-moving-outside-jeddah/' },
  { file: 'areas/index.html', url: 'https://rehlan.com/areas/' },
  { file: 'areas/furniture-moving-al-safa-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-safa-jeddah/' },
  { file: 'areas/furniture-moving-al-rawdah-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-rawdah-jeddah/' },
  { file: 'areas/furniture-moving-al-hamra-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-hamra-jeddah/' },
  { file: 'areas/furniture-moving-al-salamah-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-salamah-jeddah/' },
  { file: 'areas/furniture-moving-al-marwah-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-marwah-jeddah/' },
  { file: 'areas/furniture-moving-al-rayyan-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-rayyan-jeddah/' },
  { file: 'areas/furniture-moving-al-rehab-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-rehab-jeddah/' },
  { file: 'areas/furniture-moving-madain-al-fahd-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-madain-al-fahd-jeddah/' },
  { file: 'areas/furniture-moving-bryman-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-bryman-jeddah/' },
  { file: 'areas/furniture-moving-taibah-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-taibah-jeddah/' },
  { file: 'cities/index.html', url: 'https://rehlan.com/cities/' },
  { file: 'cities/jeddah-to-riyadh-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-riyadh-furniture-moving/' },
  { file: 'cities/jeddah-to-dammam-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-dammam-furniture-moving/' },
  { file: 'cities/jeddah-to-makkah-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-makkah-furniture-moving/' },
  { file: 'cities/jeddah-to-madinah-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-madinah-furniture-moving/' },
  { file: 'areas/furniture-moving-al-rabwah-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-rabwah-jeddah/' },
  { file: 'blog/appliances-moving-preparation/index.html', url: 'https://rehlan.com/blog/appliances-moving-preparation/' },
  { file: 'areas/furniture-moving-al-rawabi-jeddah/index.html', url: 'https://rehlan.com/areas/furniture-moving-al-rawabi-jeddah/' },
  { file: 'cities/jeddah-to-yanbu-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-yanbu-furniture-moving/' },
  { file: 'cities/jeddah-to-abha-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-abha-furniture-moving/' },
  { file: 'cities/jeddah-to-qassim-furniture-moving/index.html', url: 'https://rehlan.com/cities/jeddah-to-qassim-furniture-moving/' },
  { file: 'blog/index.html', url: 'https://rehlan.com/blog/' },
  { file: 'blog/bedroom-moving-jeddah/index.html', url: 'https://rehlan.com/blog/bedroom-moving-jeddah/' }
];

console.log('=====================================================');
console.log('🚀 بدء الفحص الآلي لصفحات موقع شركة رحلان لنقل العفش بجدة');
console.log('=====================================================\n');

let totalErrors = 0;
let totalWarnings = 0;
const seenTitles = new Map();
const seenDescriptions = new Map();

pages.forEach((pageInfo) => {
  const filePath = path.join(rootDir, pageInfo.file);
  console.log(`🔍 فحص الصفحة: ${pageInfo.file}`);

  if (!fs.existsSync(filePath)) {
    console.error(`  ❌ خطأ: الملف غير موجود (${pageInfo.file})`);
    totalErrors++;
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  // 1. فحص DOCTYPE و lang و dir
  if (!content.includes('<!DOCTYPE html>')) {
    console.error('  ❌ نقص: <!DOCTYPE html> مفقود');
    totalErrors++;
  }
  if (!content.includes('lang="ar"')) {
    console.error('  ❌ نقص: lang="ar" غير محدد');
    totalErrors++;
  }
  if (!content.includes('dir="rtl"')) {
    console.error('  ❌ نقص: dir="rtl" غير محدد');
    totalErrors++;
  }

  // 2. فحص العنوان Title
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    console.error('  ❌ خطأ: وسم <title> مفقود');
    totalErrors++;
  } else {
    const title = titleMatch[1].trim();
    if (seenTitles.has(title)) {
      console.error(`  ❌ خطأ: تكرار العنوان مع صفحة ${seenTitles.get(title)}`);
      totalErrors++;
    } else {
      seenTitles.set(title, pageInfo.file);
    }
  }

  // 3. فحص الوصف Description
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!descMatch) {
    console.error('  ❌ خطأ: وسم <meta name="description"> مفقود');
    totalErrors++;
  } else {
    const desc = descMatch[1].trim();
    if (seenDescriptions.has(desc)) {
      console.error(`  ❌ خطأ: تكرار الوصف مع صفحة ${seenDescriptions.get(desc)}`);
      totalErrors++;
    } else {
      seenDescriptions.set(desc, pageInfo.file);
    }
  }

  // 4. فحص الرابط الكنسي Canonical
  const canonMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonMatch) {
    console.error('  ❌ خطأ: وسم canonical مفقود');
    totalErrors++;
  } else if (canonMatch[1] !== pageInfo.url) {
    console.error(`  ❌ خطأ في Canonical: المتوقع ${pageInfo.url} والموجود ${canonMatch[1]}`);
    totalErrors++;
  }

  // 5. فحص عنوان H1 واحد
  const h1Matches = content.match(/<h1[\s>]/gi);
  if (!h1Matches) {
    console.error('  ❌ خطأ: لا يوجد عنوان <h1> في الصفحة');
    totalErrors++;
  } else if (h1Matches.length > 1) {
    console.error(`  ❌ خطأ: تم العثور على ${h1Matches.length} وسوم <h1> (المسموح وسم واحد فقط)`);
    totalErrors++;
  }

  // 6. فحص عدم وجود noindex غير مقصود
  if (content.includes('noindex')) {
    console.error('  ❌ خطأ: تم العثور على noindex في صفحة أساسية');
    totalErrors++;
  }

  // 7. فحص صحة Schema.org JSON-LD
  const jsonLdRegex = /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi;
  let match;
  let hasSchema = false;
  while ((match = jsonLdRegex.exec(content)) !== null) {
    hasSchema = true;
    try {
      JSON.parse(match[1]);
    } catch (e) {
      console.error(`  ❌ خطأ في بناء كود JSON-LD: ${e.message}`);
      totalErrors++;
    }
  }
  if (!hasSchema) {
    console.error('  ❌ خطأ: لا يوجد كود JSON-LD في الصفحة');
    totalErrors++;
  }

  console.log(`  ✅ فحص الصفحة مكتمل وناجح.`);
});

// فحص كود الإحصائيات في كل صفحات HTML (بما فيها أي صفحة جديدة)
const trackingTag = '<script src="https://panel.deraalharam.com/t.js" data-site="eb25e2edad8a56a9" async></script>';
const findHtml = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  if (entry.name === 'node_modules' || entry.name.startsWith('.')) return [];
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return findHtml(full);
  return entry.name.endsWith('.html') ? [full] : [];
});
findHtml(rootDir).forEach((file) => {
  if (fs.readFileSync(file, 'utf8').split(trackingTag).length !== 2) {
    console.error(`❌ كود الإحصائيات مفقود أو مكرر: ${path.relative(rootDir, file)}`);
    totalErrors++;
  }
});

// فحص sitemap.xml
console.log('\n🔍 فحص ملف sitemap.xml...');
const sitemapPath = path.join(rootDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('❌ خطأ: ملف sitemap.xml غير موجود');
  totalErrors++;
} else {
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  pages.forEach(p => {
    if (!sitemapContent.includes(p.url)) {
      console.error(`❌ نقص في sitemap.xml: الرابط مفقود (${p.url})`);
      totalErrors++;
    }
  });
  console.log(`✅ sitemap.xml يحتوي على كافة الروابط المعتمدة (${pages.length}).`);
}

// فحص robots.txt
console.log('\n🔍 فحص ملف robots.txt...');
const robotsPath = path.join(rootDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  console.error('❌ خطأ: ملف robots.txt غير موجود');
  totalErrors++;
} else {
  const robotsContent = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsContent.includes('sitemap.xml')) {
    console.error('❌ خطأ: رابط sitemap.xml غير مذكور في robots.txt');
    totalErrors++;
  }
  console.log('✅ robots.txt سليم وموجه بشكل صحيح.');
}

// فحص صفحة 404
console.log('\n🔍 فحص صفحة 404.html...');
const p404Path = path.join(rootDir, '404.html');
if (!fs.existsSync(p404Path)) {
  console.error('❌ خطأ: صفحة 404.html غير موجودة');
  totalErrors++;
} else {
  const p404Content = fs.readFileSync(p404Path, 'utf8');
  if (!p404Content.includes('noindex')) {
    console.error('❌ خطأ: يجب أن تحتوي صفحة 404 على وسم noindex');
    totalErrors++;
  }
  console.log('✅ صفحة 404.html سليمة.');
}

console.log('\n=====================================================');
if (totalErrors === 0) {
  console.log('🎉 تهانينا! جميع الاختبارات اجتازت الفحص بنجاح 100%!');
  console.log('الموقع جاهز تماماً للنشر والفهرسة في Google.');
} else {
  console.error(`⚠️ تم العثور على ${totalErrors} أخطاء تحتاج إلى معالجة.`);
  process.exit(1);
}
console.log('=====================================================\n');
