const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

// 1. Add Google Fonts preconnect & stylesheet in head if not already present
if (!html.includes('fonts.googleapis.com/css2?family=Tajawal')) {
  const fontLinks = `  <!-- Google Fonts: Tajawal -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap" rel="stylesheet">
`;
  html = html.replace('<!-- Stylesheet -->', `${fontLinks}\n  <!-- Stylesheet -->`);
}

// 2. Replace heavy font-black & font-extrabold with elegant font-semibold / font-medium
html = html.replace(/\bfont-black\b/g, 'font-semibold');
html = html.replace(/\bfont-extrabold\b/g, 'font-medium');

// 3. In buttons and CTA links, replace font-bold with font-medium
html = html.replace(/class="([^"]*)\bbtn-primary\b([^"]*)\bfont-bold\b([^"]*)"/g, 'class="$1btn-primary$2font-medium$3"');
html = html.replace(/class="([^"]*)\bbtn-accent\b([^"]*)\bfont-bold\b([^"]*)"/g, 'class="$1btn-accent$2font-medium$3"');
html = html.replace(/class="([^"]*)\bbtn-whatsapp\b([^"]*)\bfont-bold\b([^"]*)"/g, 'class="$1btn-whatsapp$2font-medium$3"');

// 4. Refine oversized button paddings in hero and sections
html = html.replace(/py-4 px-8 text-base sm:text-lg/g, 'py-3 px-6 sm:px-7 text-sm sm:text-base font-medium');
html = html.replace(/py-4 px-8/g, 'py-3 px-6 sm:px-7 text-sm sm:text-base font-medium');
html = html.replace(/text-lg py-4 px-8/g, 'text-sm sm:text-base py-3 px-6 sm:px-7 font-medium');

// 5. In Header navigation, ensure clean medium weights
html = html.replace(/class="([^"]*)\btext-sm font-bold text-slate-700\b([^"]*)"/g, 'class="$1text-sm font-medium text-slate-700$2"');
html = html.replace(/class="([^"]*)\bfont-bold text-brand-800\b([^"]*)"/g, 'class="$1font-medium text-brand-800$2"');

// 6. Polish badges to be medium instead of bold
html = html.replace(/\bfont-bold\b(?=.*badge)/g, 'font-medium');

// 7. Add direct links to /areas/ and /cities/ hub pages in the respective sections if missing
if (!html.includes('href="/areas/" class="inline-flex items-center gap-2 text-brand-800')) {
  html = html.replace(
    /<\/p>\s*<\/div>\s*<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">/g,
    '</p>\n        <div class="mt-4">\n          <a href="/areas/" class="inline-flex items-center gap-2 text-brand-800 font-medium text-sm hover:text-brand-900 hover:underline">\n            <span>استكشف كافة تفاصيل دليل أحياء جدة</span>\n            <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>\n          </a>\n        </div>\n      </div>\n\n      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">'
  );
}

if (!html.includes('href="/cities/" class="inline-flex items-center gap-2 text-brand-800')) {
  html = html.replace(
    /<\/p>\s*<\/div>\s*<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">/g,
    '</p>\n        <div class="mt-4">\n          <a href="/cities/" class="inline-flex items-center gap-2 text-brand-800 font-medium text-sm hover:text-brand-900 hover:underline">\n            <span>استكشف كافة مسارات الشحن بين مدن المملكة</span>\n            <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>\n          </a>\n        </div>\n      </div>\n\n      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">'
  );
}

fs.writeFileSync(filePath, html, 'utf8');
console.log('index.html polished successfully with refined typography, sleek buttons, and balanced spacing!');
