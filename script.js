/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navLinks = document.querySelectorAll('.nav__link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
    });
}

// Close menu when a link is clicked
function linkAction() {
    navMenu.classList.remove('show-menu');
}
navLinks.forEach(n => n.addEventListener('click', linkAction));


/*=============== CHANGE BACKGROUND HEADER ===============*/
function scrollHeader() {
    const header = document.getElementById('header');
    if (this.scrollY >= 50) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);


/*=============== FAQ ACCORDION ===============*/
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach((item) => {
    const faqHeader = item.querySelector('.faq__header');

    faqHeader.addEventListener('click', () => {
        const openItem = document.querySelector('.faq__item.open');

        // Close already open item if it's not the current one
        if (openItem && openItem !== item) {
            openItem.classList.remove('open');
        }

        // Toggle the current item
        item.classList.toggle('open');
    });
});


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58; // 58px offset for header
        const sectionId = current.getAttribute('id');
        const currentLang = document.documentElement.lang;

        const navLink = document.querySelector(`.nav__menu a[href*=${sectionId}][data-lang=${currentLang}]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);


/*=============== LANGUAGE SWITCHER ===============*/
const langSwitcher = document.getElementById('lang-switcher');
const htmlEl = document.documentElement;

const translations = {
    en: {
        switchTo: '🇮🇷 فارسی',
        dir: 'ltr',
        lang: 'en'
    },
    fa: {
        switchTo: '🇬🇧 English',
        dir: 'rtl',
        lang: 'fa'
    }
};

langSwitcher.addEventListener('click', () => {
    const currentLang = htmlEl.lang === 'en' ? 'fa' : 'en';
    setLanguage(currentLang);
});

function setLanguage(lang) {
    htmlEl.lang = translations[lang].lang;
    htmlEl.dir = translations[lang].dir;
    langSwitcher.textContent = translations[lang].switchTo;

    // Show/hide all elements with data-lang attribute
    document.querySelectorAll('[data-lang]').forEach(el => {
        if (el.dataset.lang === lang) {
            el.style.display = ''; // Show element
        } else {
            el.style.display = 'none'; // Hide element
        }
    });
    
    // Ensure nav links are correctly displayed after language switch
    document.querySelectorAll('.nav__link').forEach(el => {
        if (el.dataset.lang === lang) {
            el.style.display = ''; 
        } else {
            el.style.display = 'none'; 
        }
    });
    
    // Re-run the active link function to update highlights
    scrollActive();
}

// Set initial language
document.addEventListener('DOMContentLoaded', () => {
    setLanguage('en'); // Default to English
});
