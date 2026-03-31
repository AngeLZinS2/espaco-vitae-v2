document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden-element').forEach((el) => {
        observer.observe(el);
    });

    // Stat Counter Animation
    const statsSection = document.querySelector('.stats');
    let counted = false;

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting && !counted) {
                counted = true;
                const counters = document.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
            }
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // Gallery Carousel Slider
    const track = document.querySelector('.gallery-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const carouselWrapper = document.querySelector('.carousel-wrapper');

    if (track && prevBtn && nextBtn && carouselWrapper) {
        const itemWidth = () => track.querySelector('.gallery-item').offsetWidth + 24; // 24 extends the flex gap

        const scrollNext = () => {
            // Check if we hit the end
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
                // Reset to start
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: itemWidth(), behavior: 'smooth' });
            }
        };

        const scrollPrev = () => {
            if (track.scrollLeft <= 0) {
                track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: -itemWidth(), behavior: 'smooth' });
            }
        };

        nextBtn.addEventListener('click', scrollNext);
        prevBtn.addEventListener('click', scrollPrev);

        // Auto scroll every 3.5 seconds
        let autoScrollInterval = setInterval(scrollNext, 3500);

        // Pause on user interaction
        const pauseAutoScroll = () => clearInterval(autoScrollInterval);
        const resumeAutoScroll = () => {
            clearInterval(autoScrollInterval); // Clear just in case
            autoScrollInterval = setInterval(scrollNext, 3500);
        };

        carouselWrapper.addEventListener('mouseenter', pauseAutoScroll);
        carouselWrapper.addEventListener('mouseleave', resumeAutoScroll);
        carouselWrapper.addEventListener('touchstart', pauseAutoScroll);
        carouselWrapper.addEventListener('touchend', resumeAutoScroll);
    }

    // Lightbox / Image Modal Logic
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-modal');

    if (modal && modalImg && closeBtn) {
        // Obter todas as imagens expansíveis (Cursos, Serviços e Galeria)
        const clickableImages = document.querySelectorAll('.service-img-wrap img, .gallery-item img');
        
        clickableImages.forEach(img => {
            img.addEventListener('click', function() {
                modal.style.display = "flex";
                // Delay minúsculo para garantir a animação CSS de display:none para flex
                setTimeout(() => modal.classList.add('show'), 10);
                modalImg.src = this.src;
                document.body.style.overflow = 'hidden'; // Travar rolagem do fundo
            });
        });

        const closeModal = () => {
            modal.classList.remove('show');
            setTimeout(() => { 
                modal.style.display = "none"; 
                document.body.style.overflow = 'auto'; // Retornar rolagem
            }, 300); // Tempo sincronizado com CSS transition
        };

        closeBtn.addEventListener('click', closeModal);
        
        // Fechar ao clicar fora da imagem no fundo preto
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Fechar com a tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
    }

    // EmailJS Setup
    const contactForm = document.getElementById('contactForm');
    if (contactForm && typeof emailjs !== 'undefined') {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Enviando...';
            btn.disabled = true;
            
            emailjs.sendForm('service_8wz489a', 'template_ivikp2t', this)
                .then(function(response) {
                    console.log('Email enviado com sucesso!', response.status, response.text);
                    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                    contactForm.reset();
                }, function(error) {
                    console.error('Erro ao enviar o email:', error);
                    alert('Erro ao enviar a mensagem. Tente novamente mais tarde.');
                })
                .finally(function() {
                    btn.innerText = originalText;
                    btn.disabled = false;
                });
        });
    }
});
