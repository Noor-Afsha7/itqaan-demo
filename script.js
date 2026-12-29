
(function () {
    const hero = document.getElementById('front-page');

    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lockup = hero.querySelector('.lockup');
    const name = hero.querySelector('.name');
    const bag = hero.querySelector('.hero-img');
    const tagline = hero.querySelector('.tagline');
    const description = hero.querySelector('.description');

    if (!lockup || !name || !bag || !tagline || !description) return;

    lockup.animate(
        [
            {
                transform: 'translateX(-120vw) skewX(-14deg)',
                filter: 'blur(18px)',
                opacity: 0
            },
            {
                opacity: 1,
                offset: 0.25
            },
            {
                transform: 'translateX(0) skewX(0deg)',
                filter: 'blur(0px)',
                opacity: 1
            }
        ],
        {
            duration: 1500,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards'
        }
    );

    bag.animate(
        [
            {
                opacity: 0,
                transform: 'translate(35px, -12px) scale(0.94)'
            },
            {
                opacity: 1,
                transform: 'translate(0, 0) scale(1)'
            }
        ],
        {
            duration: 1100,
            delay: 450,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards'
        }
    );

    tagline.animate(
        [
            { opacity: 0, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ],
        {
            duration: 750,
            delay: 1050,
            easing: 'ease-out',
            fill: 'backwards'
        }
    );

    description.animate(
        [
            { opacity: 0, transform: 'translateY(15px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ],
        {
            duration: 750,
            delay: 1300,
            easing: 'ease-out',
            fill: 'backwards'
        }
    );

    hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();

        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        name.style.setProperty('--dx', (-x * 0.03).toFixed(4) + 'em');
        name.style.setProperty('--dy', (0.008 - y * 0.03).toFixed(4) + 'em');

        lockup.style.transform = `translate(${-x * 10}px, ${-y * 8}px)`;
    });
})();


(function () {
    const story = document.getElementById('our-story');

    if (!story) return;

    const title = story.querySelector('.our-story-title');
    const blocks = story.querySelectorAll('.story-block');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        title?.classList.add('story-visible');
        blocks.forEach(block => block.classList.add('story-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('story-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    if (title) observer.observe(title);

    blocks.forEach(block => observer.observe(block));
})();


(function () {
    const athletes = document.getElementById('our-athletes');

    if (!athletes) return;

    const header = athletes.querySelector('.athletes-header');
    const cards = athletes.querySelectorAll('.athlete-card');
    const quote = athletes.querySelector('.athletes-quote');

    const elements = [header, ...cards, quote].filter(Boolean);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach(element => element.classList.add('athletes-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('athletes-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach((element, index) => {
        if (element.classList.contains('athlete-card')) {
            element.style.transitionDelay = `${(index - 1) % 4 * 100}ms`;
        }

        observer.observe(element);
    });
})();


(function () {
    const work = document.getElementById('our-work');

    if (!work || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heading = work.querySelector('.seminar-heading');
    const description = work.querySelector('.seminar-description');
    const feedback = work.querySelector('.feedback-section');

    const elements = [heading, description, feedback].filter(Boolean);

    work.classList.add('motion-ready');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('work-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(element => observer.observe(element));
})();


(function () {
    const contact = document.getElementById('join-us');

    if (!contact) return;

    const header = contact.querySelector('.contact-header');
    const form = contact.querySelector('.contact-form-section');
    const info = contact.querySelector('.contact-info-section');

    const elements = [header, form, info].filter(Boolean);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach(element => element.classList.add('contact-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('contact-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(element => observer.observe(element));
})();
