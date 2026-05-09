// Voyageur - Luxury Travel Script
document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const checkReveal = () => {
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < window.innerHeight - 100) {
                el.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // Active Link
    const currentPage = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Form Handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = 'Processing request...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = 'Thank you. We will contact you shortly.';
                submitBtn.style.background = '#064e3b';
                form.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 4000);
            }, 2000);
        });
    });

    // Mobile Menu (Demo)
    const menuIcon = document.getElementById('menu-icon');
    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
            alert('The exclusive mobile menu is reserved for our distinguished guests.');
        });
    }
});
