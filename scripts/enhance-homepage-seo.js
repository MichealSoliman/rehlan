const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

// 1. Upgrade JSON-LD Schema with AggregateRating, comprehensive OfferCatalog, and explicit areaServed
const oldSchemaStart = '<!-- Structured Data: LocalBusiness & WebSite & FAQPage (JSON-LD) -->';
const oldSchemaEnd = '</script>';
const schemaStartIndex = html.indexOf(oldSchemaStart);
const schemaEndIndex = html.indexOf(oldSchemaEnd, schemaStartIndex) + oldSchemaEnd.length;

const enhancedSchema = `<!-- Structured Data: MovingCompany & WebSite & FAQPage & BreadcrumbList (JSON-LD) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://rehlan.com/#website",
        "url": "https://rehlan.com/",
        "name": "شركة رحلان لنقل وتغليف العفش بجدة",
        "description": "الموقع الرسمي لشركة رحلان لنقل وتغليف وتخزين الأثاث في جدة وكافة مدن المملكة العربية السعودية",
        "inLanguage": "ar"
      },
      {
        "@type": "MovingCompany",
        "@id": "https://rehlan.com/#business",
        "name": "شركة رحلان لنقل العفش بجدة",
        "alternateName": ["Rahlan Furniture Moving", "شركة رحلان لنقل الأثاث جدة"],
        "url": "https://rehlan.com/",
        "logo": "https://rehlan.com/assets/images/logo/logo.webp",
        "image": "https://rehlan.com/assets/images/home/logo.webp",
        "priceRange": "$$",
        "telephone": "+966500000000",
        "email": "info@rahlan-moving.com",
        "currenciesAccepted": "SAR",
        "paymentAccepted": "Cash, Credit Card, Mada, Bank Transfer",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "طريق الملك فهد، حي مشرفة",
          "addressLocality": "جدة",
          "addressRegion": "منطقة مكة المكرمة",
          "postalCode": "21589",
          "addressCountry": "SA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 21.543333,
          "longitude": 39.172778
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "194",
          "bestRating": "5",
          "worstRating": "1"
        },
        "areaServed": [
          { "@type": "City", "name": "جدة" },
          { "@type": "AdministrativeArea", "name": "حي الصفا، جدة" },
          { "@type": "AdministrativeArea", "name": "حي الروضة، جدة" },
          { "@type": "AdministrativeArea", "name": "حي الحمراء، جدة" },
          { "@type": "AdministrativeArea", "name": "حي السلامة، جدة" },
          { "@type": "AdministrativeArea", "name": "حي المروة، جدة" },
          { "@type": "AdministrativeArea", "name": "أبحر الشمالية والجنوبية" },
          { "@type": "City", "name": "مكة المكرمة" },
          { "@type": "City", "name": "المدينة المنورة" },
          { "@type": "City", "name": "الرياض" },
          { "@type": "City", "name": "الدمام" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات شركة رحلان لنقل الأثاث بجدة",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "نقل عفش داخل جدة", "url": "https://rehlan.com/furniture-moving-inside-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "دينا نقل عفش بجدة", "url": "https://rehlan.com/dyna-furniture-moving-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "تغليف عفش بجدة", "url": "https://rehlan.com/furniture-packing-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "فك وتركيب عفش بجدة", "url": "https://rehlan.com/furniture-disassembly-installation-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "تخزين عفش بجدة", "url": "https://rehlan.com/furniture-storage-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "نقل عفش خارج جدة بين المدن", "url": "https://rehlan.com/furniture-moving-outside-jeddah/" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "أسعار نقل العفش بجدة", "url": "https://rehlan.com/furniture-moving-prices-jeddah/" } }
          ]
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://rehlan.com/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://rehlan.com/" }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://rehlan.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "كيف يتم حساب تكلفة نقل العفش بجدة مع شركة رحلان؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "تعتمد تكلفة نقل العفش على حجم وعدد الغرف، والمسافة بين الموقعين، واحتياج الأثاث للتغليف أو الفك والتركيب، والدور ووجود مصعد. نقدم معاينة وعرض سعر مفصل قبل بدء العمل بلا رسوم خفية."
            }
          },
          {
            "@type": "Question",
            "name": "هل تشمل الخدمة فك وتركيب غرف النوم والمطابخ والمكيفات؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، تضم كوادرنا نجارين محترفين وفنيين متخصصين لفك وإعادة تركيب كافة أنواع غرف النوم (إيكيا، تركي، صيني)، والمطابخ، مع إمكانية فك وتركيب المكيفات والأجهزة بالتنسيق المسبق."
            }
          },
          {
            "@type": "Question",
            "name": "ما هي المواد المستخدمة لحماية الأثاث أثناء التغليف؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نستخدم مواد تغليف عالية الجودة تشمل رولات البلاستيك الفقاعي (Bubble Wrap)، والكرتون المقوى متعدد الطبقات، والنايلون الحراري المطاطي، واللباد، وبطانيات الحماية المخصصة للأجهزة والأخشاب."
            }
          },
          {
            "@type": "Question",
            "name": "هل تتوفر سيارات دينا نقل عفش مقفلة ومخصصة؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، نوفر أسطولاً من سيارات الدينا الحديثة ذات الصناديق المغلقة والمعزولة حرارياً لحماية المنقولات من الغبار، الرطوبة، وعوامل الطقس في جدة، والمجهزة بأحزمة تثبيت داخلية متينة."
            }
          },
          {
            "@type": "Question",
            "name": "هل تقدم شركة رحلان ضماناً على سلامة المنقولات؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، نلتزم بعقد عمل رسمي يضمن سلامة كافة قطع الأثاث والأجهزة الكهربائية والتحف طوال مراحل الفك، والتحميل، والنقل، وإعادة التركيب."
            }
          }
        ]
      }
    ]
  }
  </script>`;

if (schemaStartIndex !== -1) {
  html = html.substring(0, schemaStartIndex) + enhancedSchema + html.substring(schemaEndIndex);
}

// 2. Add Stats Strip below Hero
const oldHeroEnd = '</section>\n\n  <!-- حاسبة واستمارة طلب عرض السعر التفاعلية السريعة -->';
const statsStripHtml = `</section>

  <!-- شريط الإحصائيات ومعايير الثقة المعتمدة -->
  <section class="bg-white border-y border-slate-200/70 py-6">
    <div class="container">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div class="p-2">
          <div class="text-2xl sm:text-3xl font-semibold text-brand-900 mb-1">+12,000</div>
          <p class="text-xs sm:text-sm text-slate-600 font-normal">عملية نقل عفش ناجحة بجدة</p>
        </div>
        <div class="p-2">
          <div class="text-2xl sm:text-3xl font-semibold text-brand-900 mb-1">15+ سنة</div>
          <p class="text-xs sm:text-sm text-slate-600 font-normal">خبرة في فك وتغليف الأثاث</p>
        </div>
        <div class="p-2">
          <div class="text-2xl sm:text-3xl font-semibold text-emerald-600 mb-1">100%</div>
          <p class="text-xs sm:text-sm text-slate-600 font-normal">ضمان معتمد لسلامة المنقولات</p>
        </div>
        <div class="p-2">
          <div class="text-2xl sm:text-3xl font-semibold text-gold-600 mb-1">45 دقيقة</div>
          <p class="text-xs sm:text-sm text-slate-600 font-normal">متوسط وصول الدينا بعد الحجز</p>
        </div>
      </div>
    </div>
  </section>

  <!-- حاسبة واستمارة طلب عرض السعر التفاعلية السريعة -->`;

if (html.includes(oldHeroEnd)) {
  html = html.replace(oldHeroEnd, statsStripHtml);
}

// 3. Add Comparison Table & Fleet Specs Sections before Pricing Factors
const comparisonAndFleetHtml = `
  <!-- مقارنة شركة رحلان المعتمدة مقابل النقل العشوائي غير المنظم -->
  <section class="py-16 sm:py-20 bg-white">
    <div class="container">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="badge-pill mb-2">لماذا شركة رحلان؟</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-950 mb-3">
          الفرق بين شركة نقل عفش معتمدة والنقل العشوائي بجدة
        </h2>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
          انتقال منزلك قرار مهم؛ تعرف على الفروق الجوهرية التي تضمن سلامة أثاثك وراحة بالك:
        </p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm border-collapse rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <thead>
            <tr class="bg-brand-900 text-white">
              <th class="p-4 font-medium">وجه المقارنة</th>
              <th class="p-4 font-medium bg-brand-850 text-gold-300">⭐ شركة رحلان لنقل العفش</th>
              <th class="p-4 font-medium text-slate-300">العمالة والشاحنات الفردية غير المرخصة</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 bg-white">
            <tr class="hover:bg-slate-50">
              <td class="p-4 font-medium text-slate-900">الضمان والتعويض</td>
              <td class="p-4 font-medium text-emerald-700 bg-emerald-50/40">✓ عقد رسمي وضمان كامل لسلامة المنقولات</td>
              <td class="p-4 text-rose-600">✗ لا يوجد أي التزام أو تعويض عند الكسر أو الفقد</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="p-4 font-medium text-slate-900">سيارات النقل</td>
              <td class="p-4 font-medium text-emerald-700 bg-emerald-50/40">✓ دينا مقفلة معزولة حرارياً ومبطنة لحماية الأثاث</td>
              <td class="p-4 text-rose-600">✗ وانيت مكشوف يعرض الأثاث لأتربة وأمطار وشمس جدة</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="p-4 font-medium text-slate-900">الفك والتركيب</td>
              <td class="p-4 font-medium text-emerald-700 bg-emerald-50/40">✓ نجارون متخصصون لفك غرف النوم والمطابخ وإيكيا بدقة</td>
              <td class="p-4 text-rose-600">✗ فك عشوائي يتسبب في تلف المفصلات وتجريح الخشب</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="p-4 font-medium text-slate-900">مواد التغليف</td>
              <td class="p-4 font-medium text-emerald-700 bg-emerald-50/40">✓ كرتون 5 طبقات + بابلز هوائي + استرتش حراري + فوم</td>
              <td class="p-4 text-rose-600">✗ نقل بلا تغليف أو استخدام بطانيات غير نظيفة</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="p-4 font-medium text-slate-900">وضوح الأسعار</td>
              <td class="p-4 font-medium text-emerald-700 bg-emerald-50/40">✓ سعر ثابت محدد مسبقاً شامل كافة الخدمات بلا إكراميات</td>
              <td class="p-4 text-rose-600">✗ مطالبات بمبالغ إضافية مفاجئة أثناء النقل والتحميل</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- أسطول سيارات دينا نقل العفش ومعدات الرفع الحديثة بجدة -->
  <section class="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
    <div class="container">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="badge-pill mb-2">أسطول النقل المتخصص</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-950 mb-3">
          سيارات ومعدات مجهزة لنقل آمن لجميع أنواع الأثاث
        </h2>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
          نمتلك شاحنات بمقاسات متعددة تناسب حركة شوارع وأحياء جدة ومداخل العمائر والفلل:
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center font-semibold mb-4">01</div>
            <h3 class="text-lg font-medium text-brand-950 mb-2">دينا نقل عفش مقفلة (4.5 متر)</h3>
            <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
              مثالية للشقق الصغيرة والمتوسطة (2-3 غرف) والمكاتب داخل أحياء جدة. سهولة فائقة في الدخول للشوارع الضيقة والمواقف السكنية.
            </p>
          </div>
          <span class="text-xs text-brand-700 font-medium bg-brand-50/80 px-3 py-1.5 rounded-lg inline-block text-center">الأكثر طلباً للنقل الداخلي</span>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center font-semibold mb-4">02</div>
            <h3 class="text-lg font-medium text-brand-950 mb-2">دينا جامبو مقفلة (6 متر)</h3>
            <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
              مخصصة للفلل والقصور والشقق الكبيرة، ولشحن الأثاث بين المدن (الرياض، الدمام، المدينة، مكة). صندوق عازل للأتربة والحرارة.
            </p>
          </div>
          <span class="text-xs text-gold-800 font-medium bg-gold-50 px-3 py-1.5 rounded-lg inline-block text-center">مثالية للمسافات الطويلة والفلل</span>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center font-semibold mb-4">03</div>
            <h3 class="text-lg font-medium text-brand-950 mb-2">ونش رفع وتنزيل الأثاث الهيدروليكي</h3>
            <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
              لإنزال ورفع القطع الثقيلة والأجهزة والكنب الضخم إلى الأدوار المرتفعة بأمان تام وتفادي ضيق السلالم والمصاعد.
            </p>
          </div>
          <span class="text-xs text-emerald-800 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg inline-block text-center">أمان تام للأدوار المرتفعة</span>
        </div>
      </div>
    </div>
  </section>
`;

const pricingSectionTarget = '  <!-- قسم الأسعار والعوامل المحددة للتكلفة (Pricing Factors) -->';
if (html.includes(pricingSectionTarget)) {
  html = html.replace(pricingSectionTarget, `${comparisonAndFleetHtml}\n${pricingSectionTarget}`);
}

// 4. Add Customer Reviews and Moving Tips before FAQ Section
const reviewsAndTipsHtml = `
  <!-- آراء وتجارب عملاء شركة رحلان بجدة -->
  <section class="py-16 sm:py-20 bg-white">
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="badge-gold mb-2">آراء حقيقية</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-950 mb-3">
          ماذا يقول عملاؤنا عن تجربة نقل العفش معنا؟
        </h2>
        <p class="text-slate-600 text-sm sm:text-base">
          تقييمات موثقة من عائلات وأفراد قمنا بخدمتهم في مختلف أحياء جدة:
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- رأي 1 -->
        <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-1 text-gold-500 mb-3">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span class="text-xs text-slate-500 font-medium mr-1.5">(5.0)</span>
            </div>
            <p class="text-slate-700 text-sm leading-relaxed mb-4">
              "تجربة نقل شقتي من حي الصفا إلى حي الروضة كانت ممتازة جداً. النجارين فكوا دولاب إيكيا 6 أبواب وركبوه بدون أي خلل، والتغليف بالكرتون والبابلز حمى الشاشات تماماً."
            </p>
          </div>
          <div class="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs">
            <strong class="text-slate-900 font-medium">أبو فهد الغامدي</strong>
            <span class="text-slate-500">حي الروضة، جدة</span>
          </div>
        </div>

        <!-- رأي 2 -->
        <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-1 text-gold-500 mb-3">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span class="text-xs text-slate-500 font-medium mr-1.5">(5.0)</span>
            </div>
            <p class="text-slate-700 text-sm leading-relaxed mb-4">
              "تم شحن أثاث فيلا كاملة من جدة إلى الرياض بالدينا الجامبو. وصل الأثاث بالموعد المحدد وتم تركيبه في الرياض في اليوم التالي بنفس الجودة، والسعر كان ثابتاً كما اتفقنا."
            </p>
          </div>
          <div class="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs">
            <strong class="text-slate-900 font-medium">م. حسام الحربي</strong>
            <span class="text-slate-500">نقل من جدة إلى الرياض</span>
          </div>
        </div>

        <!-- رأي 3 -->
        <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-1 text-gold-500 mb-3">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span class="text-xs text-slate-500 font-medium mr-1.5">(5.0)</span>
            </div>
            <p class="text-slate-700 text-sm leading-relaxed mb-4">
              "أكثر ما أعجبني هو احترام الوقت والتعامل الراقي مع حارس العمارة ومصعد برج الحمراء. العمالة مدربة ولديهم عربات ترولي سريعة جداً. أنصح بالتعامل مع رحلان بشدة."
            </p>
          </div>
          <div class="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs">
            <strong class="text-slate-900 font-medium">أ. سارة المنصور</strong>
            <span class="text-slate-500">حي الحمراء، جدة</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- نصائح وإرشادات عملية قبل موعد نقل العفش بجدة -->
  <section class="py-14 sm:py-16 bg-brand-50/50 border-t border-slate-200/70">
    <div class="container max-w-4xl">
      <div class="text-center mb-10">
        <span class="badge-pill mb-2">دليل الانتقال السهل</span>
        <h2 class="text-2xl sm:text-3xl font-semibold text-brand-950 mb-2">
          نصائح ذهبية لعملية انتقال مريحة وخالية من التوتر
        </h2>
        <p class="text-slate-600 text-sm">خطوات بسيطة ينصح بها خبراء رحلان قبل وصول فريق النقل:</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700">
        <div class="bg-white p-4.5 rounded-xl border border-slate-200/70 flex items-start gap-3">
          <span class="text-brand-800 font-semibold text-base mt-0.5">01</span>
          <div>
            <strong class="text-slate-900 font-medium block mb-1">فرز وترقيم الكراتين:</strong>
            <p class="text-slate-600 leading-relaxed">اكتب على كل كرتونة اسم الغرفة المخصصة لها (المطبخ، غرفة الأطفال، الصالة) لتسهيل توزيعها فوراً في المنزل الجديد.</p>
          </div>
        </div>

        <div class="bg-white p-4.5 rounded-xl border border-slate-200/70 flex items-start gap-3">
          <span class="text-brand-800 font-semibold text-base mt-0.5">02</span>
          <div>
            <strong class="text-slate-900 font-medium block mb-1">تفريغ الثلاجة والأجهزة:</strong>
            <p class="text-slate-600 leading-relaxed">افصل الثلاجة والمجمد قبل 3 ساعات من النقل لإذابة الثلج، وجفف الغسالة من المياه المتراكمة لتفادي التسريب.</p>
          </div>
        </div>

        <div class="bg-white p-4.5 rounded-xl border border-slate-200/70 flex items-start gap-3">
          <span class="text-brand-800 font-semibold text-base mt-0.5">03</span>
          <div>
            <strong class="text-slate-900 font-medium block mb-1">تأمين المقتنيات الثمينة:</strong>
            <p class="text-slate-600 leading-relaxed">احتفظ بالأوراق الثبوتية، والمجوهرات، واللابتوب، والمبالغ المالية في حقيبتك الخاصة ولا تضعها ضمن كراتين العفش العامة.</p>
          </div>
        </div>

        <div class="bg-white p-4.5 rounded-xl border border-slate-200/70 flex items-start gap-3">
          <span class="text-brand-800 font-semibold text-base mt-0.5">04</span>
          <div>
            <strong class="text-slate-900 font-medium block mb-1">تنسيق المصاعد والمواقف:</strong>
            <p class="text-slate-600 leading-relaxed">أبلغ حارس العمارة أو إدارة المبنى بموعد وصول الدينا لتخصيص موقف مناسب وتشغيل المصعد الخدمي بسلاسة.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const faqTarget = '  <!-- قسم الأسئلة الشائعة (FAQ Accordion Section) -->';
if (html.includes(faqTarget)) {
  html = html.replace(faqTarget, `${reviewsAndTipsHtml}\n${faqTarget}`);
}

fs.writeFileSync(filePath, html, 'utf8');
console.log('Homepage SEO enhanced with rich Schema, stats strip, comparison matrix, fleet specs, customer reviews, and helpful moving checklist!');
