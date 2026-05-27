document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Efeito de Scroll da Navbar ---
    const navbar = document.getElementById('main-navbar');
    const handleNavbarScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Executa no carregamento inicial para estados prévios de scroll

    // --- 2. Intersection Observer (Revelação Suave Scroll Reveal) ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px', // Ativa um pouco antes do elemento entrar em foco total
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Para de observar após a primeira ativação
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // --- 3. FAQ Acordeão Inteligente e Suave ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Fecha outros FAQs abertos para foco visual limpo
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                }
            });

            // Alterna estado do FAQ clicado
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = null;
            } else {
                item.classList.add('active');
                // Atribuição de maxHeight dinâmica baseada no scrollHeight real do conteúdo interno
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // --- 4. Rolagem Suave dos Âncoras com Compensação de Navbar ---
    const navAnchorLinks = document.querySelectorAll('a[href^="#"]');

    navAnchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const navHeight = navbar.offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                    const offsetPosition = elementPosition - navHeight - 16; // 16px extra de respiração visual

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- 5. Otimização do Toque no Carrossel Marquee ---
    const track = document.getElementById('feedbacks-carousel-track');
    
    if (track) {
        track.addEventListener('touchstart', () => {
            track.style.animationPlayState = 'paused';
        }, { passive: true });

        track.addEventListener('touchend', () => {
            setTimeout(() => {
                track.style.animationPlayState = 'running';
            }, 800); // Retoma animação suavemente
        }, { passive: true });
    }

    // --- 6. Efeito Magnético Sutil / Micro-interações Dinâmicas nos Botões de Conversão ---
    const magneticButtons = document.querySelectorAll('.btn-wa, .nav-cta-whatsapp, .social-btn');

    // Desativa em celulares para evitar bugs de hover fixo no toque
    if (window.innerWidth > 991) {
        magneticButtons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const bounding = button.getBoundingClientRect();
                
                // Calcula a distância entre o cursor e o centro do botão
                const mouseX = e.clientX - bounding.left - bounding.width / 2;
                const mouseY = e.clientY - bounding.top - bounding.height / 2;
                
                // Movimento sutil magnético (máximo 12px de deslocamento no botão, 6px nos ícones)
                button.style.transform = `translate3d(${mouseX * 0.28}px, ${mouseY * 0.28}px, 0) scale(1.03)`;
                button.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
            });

            button.addEventListener('mouseleave', () => {
                // Restaura o botão à posição original com transição spring-like
                button.style.transform = 'translate3d(0, 0, 0) scale(1)';
                button.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    }

    // --- 7. Lógica do botão 'Ver +' no mobile ---
    const btnVerMais = document.getElementById('btn-ver-mais');
    if (btnVerMais) {
        btnVerMais.addEventListener('click', () => {
            const hiddenCards = document.querySelectorAll('.hidden-mobile');
            let isShowing = false;
            
            hiddenCards.forEach(card => {
                card.classList.toggle('show');
                if (card.classList.contains('show')) {
                    isShowing = true;
                }
            });
            
            if (isShowing) {
                btnVerMais.innerText = 'Ver menos';
            } else {
                btnVerMais.innerText = 'Ver + especialidades';
            }
        });
    }

    // --- 8. Lógica do Menu Mobile Hambúrguer ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbarLinksMenu = document.getElementById('navbar-links-menu');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (mobileMenuBtn && navbarLinksMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navbarLinksMenu.classList.toggle('active');
        });

        // Fechar menu ao clicar em algum link
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 767) {
                    navbarLinksMenu.classList.remove('active');
                }
            });
        });
    }
});
