lucide.createIcons();

gsap.registerPlugin(ScrollTrigger);

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const header = document.getElementById('header');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('shadow-sm', 'py-0');
    } else {
        header.classList.remove('shadow-sm', 'py-0');
    }
});

const revealElements = document.querySelectorAll('.gs-reveal');

revealElements.forEach((element) => {
    gsap.fromTo(element, 
        {
            y: 40,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});
