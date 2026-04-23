document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!menuToggle || !nav) {
        return;
    }

    function toggleMenu() {
        const isOpen = nav.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Smooth scrolling for navigation links
    const navLinks = nav.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close menu after clicking on mobile
                if (nav.classList.contains('open')) {
                    toggleMenu();
                }
            }
        });
    });

    // Project filtering
    function filterProjects(category) {
        const projects = document.querySelectorAll('.project');
        projects.forEach(project => {
            if (category === 'all' || project.dataset.category === category) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Filter projects
            const category = this.dataset.filter;
            filterProjects(category);
        });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768 && nav.classList.contains('open')) {
            nav.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        }
    });

    // Lightbox functionality
    function openLightbox(src, alt) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.style.display = 'block';
    }

    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.style.display = 'none';
    }

    // Add event listeners to project images
    const projectImages = document.querySelectorAll('.project img');
    projectImages.forEach(img => {
        img.addEventListener('click', function () {
            openLightbox(this.src, this.alt);
        });
    });

    // Close lightbox when clicking the close button
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }

    // Close lightbox when clicking outside the image
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Form validation
    function validateName() {
        const name = document.getElementById('name').value.trim();
        const error = document.getElementById('name-error');
        if (name === '') {
            error.textContent = 'Name is required.';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    function validateEmail() {
        const email = document.getElementById('email').value.trim();
        const error = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            error.textContent = 'Email is required.';
            return false;
        } else if (!emailRegex.test(email)) {
            error.textContent = 'Please enter a valid email address.';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    function validateMessage() {
        const message = document.getElementById('message').value.trim();
        const error = document.getElementById('message-error');
        if (message === '') {
            error.textContent = 'Message is required.';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    // Real-time validation
    document.getElementById('name').addEventListener('blur', validateName);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('message').addEventListener('blur', validateMessage);

    // Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMessageValid = validateMessage();
            if (!isNameValid || !isEmailValid || !isMessageValid) {
                e.preventDefault();
                alert('Please correct the errors before submitting.');
            }
        });
    }
});
