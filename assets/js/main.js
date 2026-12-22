/**
 * الموقع الرسمي لشركة رحلان لنقل العفش بجدة
 * Rahlan Furniture Moving - Core JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. إدارة القائمة المتنقلة للجوال (Mobile Drawer Navigation)
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');

  function openMobileMenu() {
    if (mobileDrawer && mobileDrawerOverlay) {
      mobileDrawer.classList.add('active');
      mobileDrawerOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    }
  }

  function closeMobileMenu() {
    if (mobileDrawer && mobileDrawerOverlay) {
      mobileDrawer.classList.remove('active');
      mobileDrawerOverlay.classList.remove('active');
      document.body.style.overflow = '';
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }
  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMobileMenu);
  }
  if (mobileDrawerOverlay) {
    mobileDrawerOverlay.addEventListener('click', closeMobileMenu);
  }

  // إغلاق القائمة عند الضغط على زر Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  // 2. إدارة أسئلة وأجوبة الأكورديون (FAQ Accordion)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((button) => {
    button.addEventListener('click', () => {
      const parentItem = button.closest('.faq-item');
      const answer = parentItem.querySelector('.faq-answer');
      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      // إغلاق باقي الأسئلة للحفاظ على مظهر مرتب
      document.querySelectorAll('.faq-item').forEach((item) => {
        if (item !== parentItem) {
          item.classList.remove('active');
          const itemBtn = item.querySelector('.faq-question');
          if (itemBtn) itemBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // تبديل حالة العنصر الحالي
      if (isExpanded) {
        parentItem.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
      } else {
        parentItem.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. تأثير شريط التنقل العلوي عند التمرير (Sticky Header Shadow)
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // 4. حاسبة تقدير تكلفة النقل التفاعلية (Quote & Moving Estimator)
  const quoteForm = document.getElementById('quickQuoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const moveType = document.getElementById('moveType')?.value || 'شقة سكنية';
      const fromLoc = document.getElementById('fromLocation')?.value || 'داخل جدة';
      const toLoc = document.getElementById('toLocation')?.value || 'داخل جدة';
      const needPacking = document.getElementById('packingService')?.checked ? 'نعم' : 'لا';
      const needCarpentry = document.getElementById('carpentryService')?.checked ? 'نعم' : 'لا';
      const customerNotes = document.getElementById('customerNotes')?.value || 'لا يوجد ملاحظات إضافية';

      // تجهيز رسالة الواتساب المهنية
      const message = `السلام عليكم ورحمة الله وبركاته،\nأرغب في الحصول على عرض سعر نقل عفش من شركة رحلان:\n\n` +
        `• نوع السكن: ${moveType}\n` +
        `• من: ${fromLoc}\n` +
        `• إلى: ${toLoc}\n` +
        `• خدمة التغليف: ${needPacking}\n` +
        `• خدمة الفك والتركيب: ${needCarpentry}\n` +
        `• ملاحظات: ${customerNotes}\n\n` +
        `أرجو تزويدي بالموعد المتاح وعرض السعر المناسب. شكراً لكم.`;

      // رقم واتساب الشركة من الإعدادات المركزية (يمكن تخصيصه)
      const whatsappNumber = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.contact?.whatsappNumber) ?
        SITE_CONFIG.contact.whatsappNumber : '966548298200';

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      // فتح محادثة الواتساب
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
