document.addEventListener('DOMContentLoaded', () => {
    initUpdateNotice();
    initNavigation();
    initFunFacts();
    initCharacterInteractions();
    initStars();
});

function initUpdateNotice() {
    const notice = document.getElementById('updateNotice');
    if (!notice) return;

    const storageKey = 'site-update-notice-2026-11';
    try {
        if (localStorage.getItem(storageKey) === 'dismissed') return;
    } catch (error) {
        console.warn('Could not read update notice preference:', error);
    }

    notice.addEventListener('close', () => {
        try {
            localStorage.setItem(storageKey, 'dismissed');
        } catch (error) {
            console.warn('Could not save update notice preference:', error);
        }
    });
    notice.showModal();
}

function initStars(){
    const svg = document.querySelector('.stars-bg');
    if (!svg) return;

    const STAR_COUNT = 50;
    const SIZES = [1, 1.5, 2, 2.5];
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const fragment = document.createDocumentFragment();

    // Stars are static when reduced motion is requested (CSS also disables the animation)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    for (let i = 0; i < STAR_COUNT; i++) {
        const star = document.createElementNS(SVG_NS, 'circle');
        star.setAttribute('cx', `${(Math.random() * 100).toFixed(1)}%`);
        star.setAttribute('cy', `${(Math.random() * 90).toFixed(1)}%`);
        star.setAttribute('r', SIZES[Math.floor(Math.random() * SIZES.length)]);
        star.setAttribute('class', 'star');
        if (!reducedMotion.matches) {
            star.style.animationDelay = `${(Math.random() * 3).toFixed(1)}s`;
        }
        fragment.appendChild(star);
    }

    svg.appendChild(fragment);
};

/**
 * Module: Navigation
 * Handles Hamburger menu toggling and closing on outside clicks or link clicks.
 */
function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    if (!hamburgerBtn || !navMenu) return;

    const setOpen = (open) => {
        navMenu.classList.toggle('active', open);
        hamburgerBtn.textContent = open ? 'Close' : 'Menu';
        hamburgerBtn.setAttribute('aria-expanded', String(open));
    };

    hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!navMenu.classList.contains('active'));
    });

    window.addEventListener('click', (e) => {
        if (!e.target.closest('nav')) setOpen(false);
    });

    navMenu.addEventListener('click', (e) => {
        if (e.target.closest('a')) setOpen(false);
    });
}

/**
 * Module: Fun Facts
 * Loads a random fact from the array into the aside element.
 * 
 */
function initFunFacts() {
    const factElement = document.getElementById('funFactText');
    
    if (factElement) {
        const facts = [
            // Intentionally empty: add fact strings here.
            "The original season was animated using Macromedia Flash, but after it became obsolete, Adobe Animate was more used.",
            "There is an official BFDI Character Guide published by Scholastic.",
            "Marker used to look like a gangster in the early-recommended-character days and wore a tattoo.",
            "Most of the dozens of BFDI characters were recommended by viewers.",
            "Book and Nickel were also recommended characters in Inanimate Insanity.",
            "Official BFDI episodes normally rise to a million views in around a day.",
            "The algebraliens (Four, X, One, etc) originated from an animation made by the Huang twins for school homework 18 years ago.",
            "The first  instance of BFDI characters are drawn with a pencil on a comic back in the early 2000s.",
            "David is the first contestant to have his own nation (Davidland).",
            "David is the first contestant to be voted for elimination right after his debut.",
            "The show repeatedly makes jokes about money and finance, like Pen's debt crisis and, most notably, about budget cuts.",
            "Dora babbles on literal paragraphs, which are written by hand and can be read if you look closely.",
            "BFDI 5b is not an episode, but a video game on the Huang Twins' site.",
            "A red block named Lego Brick is an official character on the show, but never appears in any video.",
            "The Huang twins are also programmers who attended Stanford University.",
            "The final and 25th episode of BFDIA, 'She Deserves This', played in theaters for one night in the UK, Canada, and across the US. It was the first time an episode was seen in theaters internationally.",
            "BFDI's first ever episode was released in January 1st and amassed more views than South Korea's population.",
            "IDFB is the 3rd season of BFDI, although it has only one (and uncompleted) episode.",
            "BFDIA is the second season and continuation of BFDI, which ended after 14 years and a hiatus that lasted around a decade.",
            "The Number Playground Chronicle! or The Num13312 Playground Chronicle! is a fake hand-drawn newspaper about the Algebraliens, featuring Polygons, made by the Huang twins in 2009. "
        ];

        if (facts.length) {
            factElement.textContent = facts[Math.floor(Math.random() * facts.length)];
        } else {
            factElement.closest('aside')?.querySelector('h2')?.setAttribute('hidden', '');
            factElement.hidden = true;
        }
    }
}

/**
 * Module: Character Interactions
 * Handles the "One" character hover effect.
 */
function initCharacterInteractions() {
    const charOne = document.querySelector('.char-one');
    const moonImg = document.querySelector('.moon-img');

    if (charOne && moonImg) {
        // Preload the image
        const imgPreload = new Image();
        imgPreload.src = '../../api/img_pack/cracked_moon.png';

        charOne.addEventListener('mouseenter', () => {
            moonImg.src = '../../api/img_pack/cracked_moon.png';
        });

        charOne.addEventListener('mouseleave', () => {
            moonImg.src = '../../api/img_pack/closed_moon.png';
        });
    }
}


