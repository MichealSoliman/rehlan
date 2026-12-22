const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const allHtmlFiles = [
  'index.html',
  'about/index.html',
  '404.html',
  'furniture-packing-jeddah/index.html',
  'furniture-storage-jeddah/index.html',
  'furniture-disassembly-installation-jeddah/index.html',
  'furniture-moving-prices-jeddah/index.html',
  'dyna-furniture-moving-jeddah/index.html',
  'furniture-moving-inside-jeddah/index.html',
  'furniture-moving-outside-jeddah/index.html',
  'areas/index.html',
  'areas/furniture-moving-al-safa-jeddah/index.html',
  'areas/furniture-moving-al-rawdah-jeddah/index.html',
  'areas/furniture-moving-al-hamra-jeddah/index.html',
  'areas/furniture-moving-al-salamah-jeddah/index.html',
  'areas/furniture-moving-al-marwah-jeddah/index.html',
  'cities/index.html',
  'cities/jeddah-to-riyadh-furniture-moving/index.html',
  'cities/jeddah-to-dammam-furniture-moving/index.html',
  'cities/jeddah-to-makkah-furniture-moving/index.html',
  'cities/jeddah-to-madinah-furniture-moving/index.html'
];

const floatingButtonsHtml = `  <!-- أزرار التواصل العائمة (الاتصال المباشر والواتساب) -->
  <div class="fixed bottom-20 left-4 sm:bottom-7 sm:left-7 z-50 flex flex-col gap-3 pointer-events-auto" aria-label="أزرار التواصل السريع">
    <!-- زر اتصال مباشر عائم -->
    <a href="tel:+966548298200" class="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-brand-800 hover:bg-brand-900 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-brand-400/40" aria-label="اتصال هاتفي مباشر 0548298200">
      <span class="absolute right-full mr-3 px-3 py-1.5 bg-brand-950/90 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md hidden sm:block">
        اتصل الآن: 0548298200
      </span>
      <svg class="w-5 h-5 sm:w-6 sm:h-6 text-gold-400 group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z"></path>
      </svg>
    </a>

    <!-- زر واتساب عائم -->
    <a href="https://wa.me/966548298200?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%86%D9%82%D9%84%20%D8%A7%D9%84%D8%B9%D9%81%D8%B4%20%D9%85%D8%B9%20%D8%B4%D8%B1%D9%83%D8%A9%20%D8%B1%D8%AD%D9%84%D8%A7%D9%86" target="_blank" rel="noopener noreferrer" class="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-400/40" aria-label="محادثة واتساب سريعة">
      <span class="absolute right-full mr-3 px-3 py-1.5 bg-brand-950/90 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md hidden sm:block">
        واتساب: 0548298200
      </span>
      <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
      </span>
      <svg class="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
      </svg>
    </a>
  </div>`;

allHtmlFiles.forEach(relPath => {
  const filePath = path.join(rootDir, relPath);
  if (!fs.existsSync(filePath)) return;

  let html = fs.readFileSync(filePath, 'utf8');

  // 1. Replace all variations of the placeholder phone number
  html = html.replace(/050XXXXXXX/g, '0548298200');
  html = html.replace(/\+966500000000/g, '+966548298200');
  html = html.replace(/966500000000/g, '966548298200');

  // 2. Remove old desktop-whatsapp-float if present
  html = html.replace(/<!-- زر واتساب العائم على الديسكتوب -->[\s\S]*?<\/a>/g, '');
  html = html.replace(/<a [^>]*class="[^"]*desktop-whatsapp-float[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');

  // 3. Insert or update the two floating buttons before closing </body>
  if (html.includes('<!-- أزرار التواصل العائمة')) {
    html = html.replace(/<!-- أزرار التواصل العائمة[\s\S]*?<\/div>/, floatingButtonsHtml);
  } else {
    html = html.replace('</body>', `${floatingButtonsHtml}\n\n</body>`);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated phone number & floating buttons in: ${relPath}`);
});

console.log('Done updating all files!');
