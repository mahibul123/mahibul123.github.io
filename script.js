document.addEventListener('DOMContentLoaded', () => {
    
    // --- DARK MODE TOGGLE ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        themeToggle.innerText = savedTheme === 'dark' ? '☀️' : '🌙';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.innerText = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // --- MOBILE MENU ---
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.classList.toggle('active-mobile');
    });

    // --- SEARCH FILTERING (Tools) ---
    const searchInput = document.getElementById('global-search');
    const toolCards = document.querySelectorAll('.tool-card');

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        
        toolCards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const desc = card.querySelector('p').innerText.toLowerCase();
            
            if (title.includes(term) || desc.includes(term)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // --- BACK TO TOP BUTTON ---
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- ACCORDION (FAQ) ---
    const accordionItems = document.querySelectorAll('.accordion-title');
    
    accordionItems.forEach(item => {
        item.addEventListener('click', () => {
            const content = item.nextElementSibling;
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        });
    });

    // --- TOOL CATEGORY FILTERING ---
    window.filterTools = (category) => {
        // In a real Blogger site, this could redirect to a specific page 
        // or filter a tool list on the current page.
        console.log("Filtering tools by: " + category);
        // Example logic:
        // window.location.href = '/search/label/Tools-' + category;
    };

    // --- SKELETON LOADING SIMULATION ---
    // This removes loading placeholders once Blogger content is ready
    const blogFeed = document.getElementById('blog-feed');
    if (blogFeed && blogFeed.children.length > 0) {
        blogFeed.classList.add('loaded');
    }
});

// --- GOOGLE ANALYTICS / ADSENSE HELPER ---
// Place logic here to ensure ads only load when user scrolls or after delay 
// to improve PageSpeed Insights score.
window.onload = () => {
    setTimeout(() => {
        console.log("Lazy loading secondary scripts...");
    }, 3000);
}; 