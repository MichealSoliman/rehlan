# الموقع الرسمي لشركة رحلان لنقل العفش بجدة
## Rahlan Furniture Moving — Official Production Website

موقع متكامل وجاهز للنشر لشركة **رحلان لنقل وتغليف الأثاث في جدة**، مبني بأحدث معايير الويب باستخدام **HTML5**، **Tailwind CSS v3**، **Vanilla JavaScript**، وبيانات منظمة **Schema.org JSON-LD**، ومُهيأ لمحركات البحث (Google SEO) والتوافق التام مع اتجاه الكتابة من اليمين إلى اليسار (RTL).

---

## 📁 هيكل المشروع والصفحات (Project Structure)

```text
Rehlan/
├── index.html                                 # الصفحة الرئيسية (شركة نقل عفش جدة)
├── about/
│   └── index.html                             # من نحن (شركة رحلان لنقل العفش بجدة)
├── furniture-packing-jeddah/
│   └── index.html                             # خدمة: تغليف عفش بجدة
├── furniture-storage-jeddah/
│   └── index.html                             # خدمة: تخزين عفش بجدة
├── furniture-disassembly-installation-jeddah/
│   └── index.html                             # خدمة: فك وتركيب عفش بجدة
├── furniture-moving-prices-jeddah/
│   └── index.html                             # خدمة: أسعار نقل العفش بجدة
├── dyna-furniture-moving-jeddah/
│   └── index.html                             # خدمة: دينا نقل عفش بجدة
├── furniture-moving-inside-jeddah/
│   └── index.html                             # خدمة: نقل عفش داخل جدة
├── furniture-moving-outside-jeddah/
│   └── index.html                             # خدمة: نقل عفش خارج جدة
├── furniture-moving-al-safa-jeddah/
│   └── index.html                             # حي: نقل عفش حي الصفا جدة
├── furniture-moving-al-rawdah-jeddah/
│   └── index.html                             # حي: نقل عفش حي الروضة جدة
├── furniture-moving-al-hamra-jeddah/
│   └── index.html                             # حي: نقل عفش حي الحمراء جدة
├── furniture-moving-al-salamah-jeddah/
│   └── index.html                             # حي: نقل عفش حي السلامة جدة
├── furniture-moving-al-marwah-jeddah/
│   └── index.html                             # حي: نقل عفش حي المروة جدة
├── jeddah-to-riyadh-furniture-moving/
│   └── index.html                             # مسار: نقل عفش من جدة إلى الرياض
├── jeddah-to-dammam-furniture-moving/
│   └── index.html                             # مسار: نقل عفش من جدة إلى الدمام
├── jeddah-to-makkah-furniture-moving/
│   └── index.html                             # مسار: نقل عفش من جدة إلى مكة المكرمة
├── jeddah-to-madinah-furniture-moving/
│   └── index.html                             # مسار: نقل عفش من جدة إلى المدينة المنورة
├── 404.html                                   # صفحة الخطأ 404 المخصصة
├── robots.txt                                 # تعليمات زواحف محركات البحث
├── sitemap.xml                                # خريطة الموقع الـ 18 صفحة المعتمدة
├── site.webmanifest                          # ملف تطبيقات الويب PWA
├── favicon.ico                                # أيقونة الموقع للمتصفحات الحديثة
├── .htaccess                                  # إعدادات خادم Apache و Hostinger
├── package.json                               # إعدادات وبناء المشروع
├── tailwind.config.js                         # إعدادات Tailwind CSS
├── config/
│   └── site-config.js                         # ملف الإعدادات المركزي للبيانات والروابط
├── assets/
│   ├── css/
│   │   └── style.css                          # ملف التنسيقات النهائي المجمع
│   ├── js/
│   │   └── main.js                            # السكربت البرمجي للتفاعل والقوائم
│   └── images/
│       ├── logo/                              # شعارات الشركة (ملون وأبيض)
│       ├── home/                              # رسومات الصفحة الرئيسية
│       ├── services/                          # رسومات الخدمات السبع
│       ├── neighborhoods/                     # خرائط ورسوم الأحياء
│       └── routes/                            # رسومات المسارات بين المدن
├── seo/
│   ├── keyword-map.md                         # خريطة الكلمات المفتاحية ومنع التضارب
│   ├── internal-linking-map.md                # خريطة الربط الداخلي
│   └── schema-validation.md                   # تقرير البيانات المنظمة JSON-LD
├── content/
│   ├── content-review.md                      # قائمة مراجعة البيانات قبل النشر
│   └── future-content-plan.md                 # خطة المقالات والتوسع المستقبلي
└── SEO_LAUNCH_CHECKLIST.md                    # دليل الإطلاق والأرشفة في Search Console
```

---

## ⚙️ طريقة التشغيل والتعديل (How to Run & Customize)

### 1. المعاينة والتشغيل المحلي
الموقع مبني بملفات HTML/CSS/JS ثابتة خفيفة، ويمكن معاينته مباشرة:
- بفتح أي ملف `index.html` في المتصفح مباشرة.
- أو عبر خادم محلي خفيف مثل:
  ```bash
  npx serve .
  ```

### 2. التعديل المركزي للبيانات
جميع أرقام الهواتف، روابط الواتساب، العناوين، وساعات العمل مربوطة بملف مركزي:
`config/site-config.js`
قم بتعديل القيم فيه لتنعكس فوراً أو تتبع المتغيرات.

### 3. إعادة بناء CSS (عند الحاجة لتطوير أنماط إضافية)
إذا أردت تعديل ملف `src/input.css`، يمكنك تشغيل أمر البناء:
```bash
npm run build:css
```

---

## 🚀 النشر والاستضافة (Deployment Guide)

الموقع جاهز للرفع المباشر إلى أي استضافة ويب تدعم الملفات الثابتة:
1. **استضافة Hostinger / cPanel / Apache:**
   - ارفع كافة ملفات ومجلدات المشروع إلى مجلد `public_html`.
   - ملف `.htaccess` المرفق سيقوم تلقائياً بتفعيل التشفير HTTPS، وضغط الملفات، وإعادة توجيه 404، والتخزين المؤقت.
2. **استضافات Cloudflare Pages / Vercel / Netlify / GitHub Pages:**
   - يمكن ربط المستودع مباشرة وسيعمل الموقع بكفاءة فورية وسرعة فائقة على شبكات CDN العالمية.

---

## 📈 مزايا SEO والأداء
- **100% Mobile Friendly:** تصميم متجاوب Mobile First.
- **Single H1 per page:** بنية هرمية واضحة تمنع حشو الكلمات.
- **Self-referencing Canonical:** على جميع الصفحات لمنع تكرار المحتوى.
- **Structured Data JSON-LD:** بيانات منظمة معتمدة (MovingCompany, Service, FAQPage, BreadcrumbList).
- **Core Web Vitals Optimized:** صور SVG متجهة خفيفة، نصوص بديلة كاملة، وحجم ملفات مدمج.
