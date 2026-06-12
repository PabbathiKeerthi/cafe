// --- Mobile Hamburger Menu Control ---
const navbar = document.querySelector('.navbar');
const menuBtn = document.querySelector('#menu-btn');

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Close mobile navbar on window scrolling
window.onscroll = () => {
    navbar.classList.remove('active');
    
    // Smooth Active Section Styling Link Highlight during scrolling
    let scrollPos = window.scrollY || document.documentElement.scrollTop;
    document.querySelectorAll('section').forEach(section => {
        if (scrollPos >= section.offsetTop - 150 && scrollPos < section.offsetTop + section.offsetHeight - 150) {
            document.querySelectorAll('.navbar a').forEach(link => {
                link.classList.remove('active');
                if (section.getAttribute('id') === link.getAttribute('href').substr(1)) {
                    link.classList.add('active');
                }
            });
        }
    });
};

// --- Interactive Category Filtering System ---
const tabButtons = document.querySelectorAll('.tab-btn');
const menuItems = document.querySelectorAll('.menu-item');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Toggle Active Tab state visually
        document.querySelector('.tab-btn.active').classList.remove('active');
        button.classList.add('active');

        const targetedGroup = button.getAttribute('data-target');

        // Dynamic element showing/hiding filter execution
        menuItems.forEach(item => {
            const itemGroup = item.getAttribute('data-category');
            if (targetedGroup === 'all' || itemGroup === targetedGroup) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// --- Simple Contact Submission Feedback Mock ---
document.getElementById('contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Vanakkam! Your message has been received by Neelimegha Café.');
    event.target.reset();
});