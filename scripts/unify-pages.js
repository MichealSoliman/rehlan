const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

const pages = [
  { file: 'index.html', id: 'home', depth: 0 },
  { file: 'about/index.html', id: 'about', depth: 1 },
  { file: 'services/index.html', id: 'services-hub', depth: 1 },
  { file: 'furniture-packing-jeddah/index.html', id: 'packing', depth: 1 },
  { file: 'furniture-storage-jeddah/index.html', id: 'storage', depth: 1 },
  { file: 'furniture-disassembly-installation-jeddah/index.html', id: 'disassembly', depth: 1 },
  { file: 'dyna-furniture-moving-jeddah/index.html', id: 'dyna', depth: 1 },
  { file: 'furniture-moving-inside-jeddah/index.html', id: 'inside', depth: 1 },
  { file: 'furniture-moving-outside-jeddah/index.html', id: 'outside', depth: 1 },
  { file: 'furniture-moving-prices-jeddah/index.html', id: 'prices', depth: 1 },
  { file: 'furniture-moving-al-safa-jeddah/index.html', id: 'al-safa', depth: 1 },
  { file: 'furniture-moving-al-rawdah-jeddah/index.html', id: 'al-rawdah', depth: 1 },
  { file: 'furniture-moving-al-hamra-jeddah/index.html', id: 'al-hamra', depth: 1 },
  { file: 'furniture-moving-al-salamah-jeddah/index.html', id: 'al-salamah', depth: 1 },
  { file: 'furniture-moving-al-marwah-jeddah/index.html', id: 'al-marwah', depth: 1 },
  { file: 'jeddah-to-riyadh-furniture-moving/index.html', id: 'jeddah-to-riyadh', depth: 1 },
  { file: 'jeddah-to-dammam-furniture-moving/index.html', id: 'jeddah-to-dammam', depth: 1 },
  { file: 'jeddah-to-makkah-furniture-moving/index.html', id: 'jeddah-to-makkah', depth: 1 },
  { file: 'jeddah-to-madinah-furniture-moving/index.html', id: 'jeddah-to-madinah', depth: 1 }
];

function generateHeader(id, depth) {
  const logoPath = depth === 0 ? './assets/images/logo/logo.webp' : '../assets/images/logo/logo.webp';

  const isHome = id === 'home';
  const isAbout = id === 'about';
  const isServices = ['packing', 'storage', 'disassembly', 'dyna', 'inside', 'outside'].includes(id);
  const isPrices = id === 'prices';
  const isAreas = ['al-safa', 'al-rawdah', 'al-hamra', 'al-salamah', 'al-marwah'].includes(id);
  const isRoutes = ['jeddah-to-riyadh', 'jeddah-to-dammam', 'jeddah-to-makkah', 'jeddah-to-madinah'].includes(id);

  const homeClass = isHome ? 'text-brand-800 border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800 transition-colors';
  const aboutClass = isAbout ? 'text-brand-800 border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800 transition-colors';
  const servicesBtnClass = isServices ? 'text-brand-800 font-extrabold border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800';
  const pricesClass = isPrices ? 'text-brand-800 border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800 transition-colors';
  const areasBtnClass = isAreas ? 'text-brand-800 font-extrabold border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800';
  const routesBtnClass = isRoutes ? 'text-brand-800 font-extrabold border-b-2 border-brand-800 pb-1' : 'hover:text-brand-800';

  const getSubClass = (currentId, targetId) => currentId === targetId ? 'bg-brand-50 text-brand-800 font-bold' : 'text-slate-700 hover:bg-slate-50 hover:text-brand-800';
  const getDrawerClass = (currentId, targetId) => currentId === targetId ? 'p-2.5 rounded-lg bg-brand-50 text-brand-800 font-bold' : 'p-2.5 rounded-lg hover:bg-slate-50 text-slate-700';

  return `  <!-- شريط الإعلان والتواصل العلوي -->
  <div class="bg-brand-900 text-slate-200 text-xs py-2.5 border-b border-brand-800/80">
    <div class="container mx-auto flex flex-wrap items-center justify-between gap-3">
      <span class="flex items-center gap-1.5 font-medium">
        ⭐ شركة رحلان لنقل وتغليف الأثاث والعفش بجدة | خدمة 24 ساعة وضمان سلامة المنقولات
      </span>
      <div class="flex items-center gap-5 text-slate-300">
        <span class="hidden sm:inline">🕒 خدمة متواصلة 24/7 طوال الأسبوع</span>
        <a href="tel:+966500000000" class="hover:text-gold-400 font-bold text-white transition-colors flex items-center gap-1.5" aria-label="رقم الهاتف المباشر">
          <svg class="w-3.5 h-3.5 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z"></path></svg>
          <span>050XXXXXXX</span>
        </a>
      </div>
    </div>
  </div>

  <!-- رأس الصفحة والتنقل الرئيسي الموحد (Main Header) -->
  <header class="site-header">
    <div class="container mx-auto flex items-center justify-between py-3.5">
      <!-- الشعار -->
      <a href="/" class="flex items-center gap-3" aria-label="الصفحة الرئيسية - شركة رحلان لنقل العفش بجدة">
        <img src="${logoPath}" alt="شعار شركة رحلان لنقل العفش بجدة" width="220" height="55" class="h-11 sm:h-13 w-auto">
      </a>

      <!-- روابط القائمة لشاشات الكمبيوتر -->
      <nav class="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-700">
        <a href="/" class="${homeClass}">الرئيسية</a>
        <a href="/about/" class="${aboutClass}">من نحن</a>
        
        <!-- قائمة الخدمات المنسدلة -->
        <div class="relative group py-2">
          <button type="button" class="flex items-center gap-1 ${servicesBtnClass} focus:outline-none cursor-pointer">
            <span>خدماتنا</span>
            <svg class="w-4 h-4 text-slate-400 group-hover:text-brand-800 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div class="absolute right-0 top-full hidden group-hover:block w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2.5 z-50">
            <a href="/furniture-packing-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'packing')}">تغليف عفش بجدة</a>
            <a href="/furniture-storage-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'storage')}">تخزين عفش بجدة</a>
            <a href="/furniture-disassembly-installation-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'disassembly')}">فك وتركيب عفش بجدة</a>
            <a href="/dyna-furniture-moving-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'dyna')}">دينا نقل عفش بجدة</a>
            <a href="/furniture-moving-inside-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'inside')}">نقل عفش داخل جدة</a>
            <a href="/furniture-moving-outside-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'outside')}">نقل عفش خارج جدة</a>
          </div>
        </div>

        <!-- أسعار النقل -->
        <a href="/furniture-moving-prices-jeddah/" class="${pricesClass}">أسعار النقل</a>

        <!-- قائمة أحياء جدة المنسدلة -->
        <div class="relative group py-2">
          <button type="button" class="flex items-center gap-1 ${areasBtnClass} focus:outline-none cursor-pointer">
            <span>أحياء جدة</span>
            <svg class="w-4 h-4 text-slate-400 group-hover:text-brand-800 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div class="absolute right-0 top-full hidden group-hover:block w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2.5 z-50">
            <a href="/furniture-moving-al-safa-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'al-safa')}">حي الصفا</a>
            <a href="/furniture-moving-al-rawdah-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'al-rawdah')}">حي الروضة</a>
            <a href="/furniture-moving-al-hamra-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'al-hamra')}">حي الحمراء</a>
            <a href="/furniture-moving-al-salamah-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'al-salamah')}">حي السلامة</a>
            <a href="/furniture-moving-al-marwah-jeddah/" class="block px-4 py-2 ${getSubClass(id, 'al-marwah')}">حي المروة</a>
          </div>
        </div>

        <!-- قائمة النقل بين المدن المنسدلة -->
        <div class="relative group py-2">
          <button type="button" class="flex items-center gap-1 ${routesBtnClass} focus:outline-none cursor-pointer">
            <span>نقل بين المدن</span>
            <svg class="w-4 h-4 text-slate-400 group-hover:text-brand-800 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div class="absolute right-0 top-full hidden group-hover:block w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2.5 z-50">
            <a href="/jeddah-to-riyadh-furniture-moving/" class="block px-4 py-2 ${getSubClass(id, 'jeddah-to-riyadh')}">من جدة إلى الرياض</a>
            <a href="/jeddah-to-dammam-furniture-moving/" class="block px-4 py-2 ${getSubClass(id, 'jeddah-to-dammam')}">من جدة إلى الدمام</a>
            <a href="/jeddah-to-makkah-furniture-moving/" class="block px-4 py-2 ${getSubClass(id, 'jeddah-to-makkah')}">من جدة إلى مكة المكرمة</a>
            <a href="/jeddah-to-madinah-furniture-moving/" class="block px-4 py-2 ${getSubClass(id, 'jeddah-to-madinah')}">من جدة إلى المدينة المنورة</a>
          </div>
        </div>

        <a href="/#contact" class="hover:text-brand-800 transition-colors">اتصل بنا</a>
      </nav>

      <!-- أزرار الإجراء السريع -->
      <div class="hidden sm:flex items-center gap-3">
        <a href="https://wa.me/966500000000?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%86%D9%82%D9%84%20%D8%A7%D9%84%D8%B9%D9%81%D8%B4%20%D9%85%D8%B9%20%D8%B4%D8%B1%D9%83%D8%A9%20%D8%B1%D8%AD%D9%84%D8%A7%D9%86" target="_blank" rel="noopener noreferrer" class="btn-whatsapp text-sm py-2.5 px-4" aria-label="محادثة عبر واتساب">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
          <span>واتساب</span>
        </a>
        <a href="tel:+966500000000" class="btn-primary text-sm py-2.5 px-4" aria-label="اتصال هاتفي مباشر">
          <svg class="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z"></path></svg>
          <span>اتصل الآن</span>
        </a>
      </div>

      <!-- زر فتح قائمة الجوال -->
      <button id="mobileMenuBtn" type="button" class="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none" aria-label="فتح قائمة الموقع" aria-expanded="false">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>
    </div>
  </header>

  <!-- قائمة الجوال المنزلقة الموحدة (Mobile Navigation Drawer) -->
  <div id="mobileDrawerOverlay" class="mobile-drawer-overlay"></div>
  <aside id="mobileDrawer" class="mobile-drawer" aria-label="قائمة الجوال">
    <div>
      <div class="flex items-center justify-between pb-4 border-b border-slate-100">
        <img src="${logoPath}" alt="شركة رحلان" width="160" height="40" class="h-9 w-auto">
        <button id="closeMenuBtn" type="button" class="p-2 text-slate-500 hover:text-slate-800" aria-label="إغلاق القائمة">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <nav class="flex flex-col gap-1 py-4 text-base font-bold text-slate-800">
        <a href="/" class="${getDrawerClass(id, 'home')}">الرئيسية</a>
        <a href="/about/" class="${getDrawerClass(id, 'about')}">من نحن</a>
        
        <div class="pt-2 pb-1 px-2.5 text-xs font-bold text-slate-400 uppercase">خدمات نقل العفش</div>
        <a href="/furniture-packing-jeddah/" class="${getDrawerClass(id, 'packing')} pr-4">تغليف عفش بجدة</a>
        <a href="/furniture-storage-jeddah/" class="${getDrawerClass(id, 'storage')} pr-4">تخزين عفش بجدة</a>
        <a href="/furniture-disassembly-installation-jeddah/" class="${getDrawerClass(id, 'disassembly')} pr-4">فك وتركيب عفش بجدة</a>
        <a href="/dyna-furniture-moving-jeddah/" class="${getDrawerClass(id, 'dyna')} pr-4">دينا نقل عفش بجدة</a>
        <a href="/furniture-moving-inside-jeddah/" class="${getDrawerClass(id, 'inside')} pr-4">نقل عفش داخل جدة</a>
        <a href="/furniture-moving-outside-jeddah/" class="${getDrawerClass(id, 'outside')} pr-4">نقل عفش خارج جدة</a>
        <a href="/furniture-moving-prices-jeddah/" class="${getDrawerClass(id, 'prices')} pr-4">أسعار نقل العفش بجدة</a>

        <div class="pt-2 pb-1 px-2.5 text-xs font-bold text-slate-400 uppercase">أحياء جدة المخدومة</div>
        <a href="/furniture-moving-al-safa-jeddah/" class="${getDrawerClass(id, 'al-safa')} pr-4">حي الصفا</a>
        <a href="/furniture-moving-al-rawdah-jeddah/" class="${getDrawerClass(id, 'al-rawdah')} pr-4">حي الروضة</a>
        <a href="/furniture-moving-al-hamra-jeddah/" class="${getDrawerClass(id, 'al-hamra')} pr-4">حي الحمراء</a>
        <a href="/furniture-moving-al-salamah-jeddah/" class="${getDrawerClass(id, 'al-salamah')} pr-4">حي السلامة</a>
        <a href="/furniture-moving-al-marwah-jeddah/" class="${getDrawerClass(id, 'al-marwah')} pr-4">حي المروة</a>

        <div class="pt-2 pb-1 px-2.5 text-xs font-bold text-slate-400 uppercase">نقل بين المدن</div>
        <a href="/jeddah-to-riyadh-furniture-moving/" class="${getDrawerClass(id, 'jeddah-to-riyadh')} pr-4">من جدة إلى الرياض</a>
        <a href="/jeddah-to-dammam-furniture-moving/" class="${getDrawerClass(id, 'jeddah-to-dammam')} pr-4">من جدة إلى الدمام</a>
        <a href="/jeddah-to-makkah-furniture-moving/" class="${getDrawerClass(id, 'jeddah-to-makkah')} pr-4">من جدة إلى مكة المكرمة</a>
        <a href="/jeddah-to-madinah-furniture-moving/" class="${getDrawerClass(id, 'jeddah-to-madinah')} pr-4">من جدة إلى المدينة المنورة</a>
      </nav>
    </div>

    <div class="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
      <a href="tel:+966500000000" class="btn-primary w-full text-center py-3 text-sm">اتصال هاتفي مباشر</a>
      <a href="https://wa.me/966500000000?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85" target="_blank" rel="noopener noreferrer" class="btn-whatsapp w-full text-center py-3 text-sm">محادثة واتساب سريعة</a>
    </div>
  </aside>`;
}

pages.forEach(p => {
  const filePath = path.join(rootDir, p.file);
  if (!fs.existsSync(filePath)) {
    console.warn('File not found:', p.file);
    return;
  }

  let html = fs.readFileSync(filePath, 'utf8');

  let splitMarker = '';
  if (p.id === 'home') {
    splitMarker = '<!-- القسم الترحيبي الرئيسي (Hero Section) -->';
  } else {
    splitMarker = '<div class="bg-brand-50/60';
  }

  const bodyTagMatch = html.match(/<body[^>]*>/i);
  if (!bodyTagMatch) return;

  const bodyTag = bodyTagMatch[0];
  const bodyIdx = html.indexOf(bodyTag) + bodyTag.length;
  const markerIdx = html.indexOf(splitMarker);

  if (markerIdx === -1) {
    console.error('Could not find splitMarker in', p.file);
    return;
  }

  const beforeHeader = html.substring(0, bodyIdx);
  const afterHeader = html.substring(markerIdx);

  const newHeader = '\n' + generateHeader(p.id, p.depth) + '\n\n  ';
  let finalHtml = beforeHeader + newHeader + afterHeader;

  fs.writeFileSync(filePath, finalHtml, 'utf8');
  console.log(`Cleaned unified header in: ${p.file}`);
});

console.log('Done!');
