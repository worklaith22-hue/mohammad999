// دالة مساعدة لحفظ الإعدادات
function saveZoom(value) {
  try {
    localStorage.setItem('siteZoom', value);
  } catch(e) {
    // إذا فشل localStorage، لا نعمل شيء
  }
}

function getZoom() {
  try {
    return parseInt(localStorage.getItem('siteZoom')) || 100;
  } catch(e) {
    return 100;
  }
}

// استعادة حجم الصفحة المحفوظ أو تعيين الحجم الافتراضي
var currentZoom = getZoom();
document.body.style.zoom = currentZoom + '%';

// دالة تكبير
function zoomIn() {
  if (currentZoom < 200) {
    currentZoom += 10;
    document.body.style.zoom = currentZoom + '%';
    saveZoom(currentZoom);
  }
}

// دالة تصغير
function zoomOut() {
  if (currentZoom > 50) {
    currentZoom -= 10;
    document.body.style.zoom = currentZoom + '%';
    saveZoom(currentZoom);
  }
}

// ======= الوضع المظلم (Dark Mode) =======

// دالة حفظ إعداد الوضع المظلم
function saveDarkMode(isDark) {
  try {
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
  } catch(e) {}
}

// دالة جلب إعداد الوضع المظلم
function getDarkMode() {
  try {
    return localStorage.getItem('darkMode') === 'true';
  } catch(e) {
    return false;
  }
}

// دالة toggle للوضع المظلم
function toggleDarkMode() {
  var body = document.body;
  var isDark = body.classList.contains('dark-mode');
  
  if (isDark) {
    body.classList.remove('dark-mode');
    saveDarkMode(false);
  } else {
    body.classList.add('dark-mode');
    saveDarkMode(true);
  }
}

// استعادة إعداد الوضع المظلم عند تحميل الصفحة
if (getDarkMode()) {
  document.body.classList.add('dark-mode');
}

// ======= العودة للأعلى =======

function saveScrollPosition() {
  try {
    localStorage.setItem('scrollPosition', window.pageYOffset);
  } catch(e) {}
}

function getScrollPosition() {
  try {
    return parseInt(localStorage.getItem('scrollPosition')) || 0;
  } catch(e) {
    return 0;
  }
}

// زر العودة للأعلى
var backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
  // إظهار الزر عند التمرير
  window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
    saveScrollPosition();
  };
  
  // عند النقر، نعود للأعلى
  backToTopBtn.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };
}

// استعادة موضع التمرير
window.onload = function() {
  var pos = getScrollPosition();
  if (pos > 0) {
    window.scrollTo(0, pos);
  }
};

// صوت النقر عند الضغط على الروابط
var links = document.querySelectorAll("div a");
var sound = document.getElementById("Sound");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function(event) {
    event.preventDefault(); // نوقف التنقل مؤقتا

    var href = this.getAttribute("href"); // ناخد رابط الصفحة

    sound.play(); // نشغل الصوت

    // لما يخلص الصوت ننتقل للرابط
    sound.onended = function() {
      window.location.href = href;
    };
  });
}

// ======= تأثيرات الأنيميشن عند التمرير =======

// دالة لإضافة فئة التحريك للعناصر
function animateOnScroll() {
  var sections = document.querySelectorAll('section');
  var images = document.querySelectorAll('section img');
  
  // تأثير الأقسام
  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var position = section.getBoundingClientRect().top;
    var screenPosition = window.innerHeight / 1.3;
    
    if (position < screenPosition) {
      section.classList.add('visible');
    }
  }
  
  // تأثير الصور
  for (var j = 0; j < images.length; j++) {
    var img = images[j];
    var imgPosition = img.getBoundingClientRect().top;
    var imgScreenPosition = window.innerHeight / 1.3;
    
    if (imgPosition < imgScreenPosition) {
      img.classList.add('visible');
    }
  }
}

// تشغيل التأثير عند تحميل الصفحة وعند التمرير
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

