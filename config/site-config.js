/**
 * إعدادات موقع شركة رحلان لنقل العفش بجدة
 * Rahlan Furniture Moving - Site Configuration
 * 
 * ملاحظة هامة لصاحب الموقع والمطور:
 * قم بتعديل هذا الملف لتحديث بيانات التواصل، الروابط، وأكواد التتبع مركزياً.
 */

const SITE_CONFIG = {
  // النطاق الأساسي للموقع (بدون شرطة مائلة في النهاية)
  // يتم استبداله بالدومين الفعلي المحجوز عند الرفع إلى الاستضافة (مثال: https://rahlan.com.sa)
  siteUrl: "https://rehlan.com",

  // بيانات الهوية التجارية
  companyNameAr: "شركة رحلان لنقل العفش بجدة",
  companyNameEn: "Rahlan Furniture Moving",
  shortName: "رحلان",
  tagline: "خدمات نقل، فك، تركيب، وتغليف الأثاث باحترافية وأمان في جدة وكافة مدن المملكة",

  // بيانات التواصل (تم تحديث الرقم الرسمي للشركة)
  contact: {
    // رقم الهاتف المباشر للاتصال
    phoneDisplay: "0548298200", // الرقم الفعلي للشركة
    phoneTel: "+966548298200",   // الرابط الفعلي لبروتوكول tel:

    // رقم الواتساب الرسمي
    whatsappDisplay: "0548298200",
    whatsappNumber: "966548298200", // بالصيغة الدولية بدون علامة + أو أصفار بادئة
    whatsappDefaultMessage: "السلام عليكم، أرغب بالاستفسار عن خدمة نقل العفش مع شركة رحلان",

    // البريد الإلكتروني الرسمي
    email: "",

    // العنوان الفعلي ونطاق الخدمة
    cityAr: "جدة",
    cityEn: "Jeddah",
    regionAr: "منطقة مكة المكرمة",
    countryAr: "المملكة العربية السعودية",
    countryCode: "SA",
    postalCode: "21589",
    streetAddress: "طريق الملك فهد، جدة، المملكة العربية السعودية",

    // أوقات العمل
    workingHoursAr: "على مدار 24 ساعة - طوال أيام الأسبوع",
    openingHoursSchema: "Mo-Su 00:00-24:00"
  },

  // إعدادات محركات البحث والتحليلات (اتركها فارغة حتى توفر الأكواد الفعلية)
  analytics: {
    googleSearchConsoleVerification: "", // رمز التحقق الخاص بـ Search Console (meta tag)
    googleAnalytics4Id: "",              // معرف القياس GA4 مثال: G-XXXXXXXXXX
    googleTagManagerId: ""               // معرف GTM مثال: GTM-XXXXXXX
  },

  // قائمة الخدمات الرئيسية وروابطها
  services: [
    { title: "تغليف عفش بجدة", url: "/furniture-packing-jeddah/" },
    { title: "تخزين عفش بجدة", url: "/furniture-storage-jeddah/" },
    { title: "فك وتركيب عفش بجدة", url: "/furniture-disassembly-installation-jeddah/" },
    { title: "أسعار نقل العفش بجدة", url: "/furniture-moving-prices-jeddah/" },
    { title: "دينا نقل عفش بجدة", url: "/dyna-furniture-moving-jeddah/" },
    { title: "نقل عفش داخل جدة", url: "/furniture-moving-inside-jeddah/" },
    { title: "نقل عفش خارج جدة", url: "/furniture-moving-outside-jeddah/" }
  ],

  // قائمة أحياء جدة المستهدفة
  neighborhoods: [
    { name: "حي الصفا", url: "/furniture-moving-al-safa-jeddah/" },
    { name: "حي الروضة", url: "/furniture-moving-al-rawdah-jeddah/" },
    { name: "حي الحمراء", url: "/furniture-moving-al-hamra-jeddah/" },
    { name: "حي السلامة", url: "/furniture-moving-al-salamah-jeddah/" },
    { name: "حي المروة", url: "/furniture-moving-al-marwah-jeddah/" }
  ],

  // قائمة مسارات النقل بين المدن
  routes: [
    { name: "من جدة إلى الرياض", url: "/jeddah-to-riyadh-furniture-moving/" },
    { name: "من جدة إلى الدمام", url: "/jeddah-to-dammam-furniture-moving/" },
    { name: "من جدة إلى مكة المكرمة", url: "/jeddah-to-makkah-furniture-moving/" },
    { name: "من جدة إلى المدينة المنورة", url: "/jeddah-to-madinah-furniture-moving/" }
  ]
};

// إتاحة الكائن في بيئة المتصفح وNode.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONFIG;
}
