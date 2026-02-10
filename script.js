// -----> IP
gsap.registerPlugin(CustomEase, SplitText);

document.addEventListener("DOMContentLoaded", () => {
    CustomEase.create("hop", "0.9, 0, 0.1, 1");

    const createSplit = (selector, type, className) => {
        return SplitText.create(selector, {
            type: type,
            [type + "Class"]: className,
            mask: type,
        });
    };

    const splitPreloaderHeader = createSplit(
        ".preloader-header a",
        "chars",
        "char"
    );
    const splitPreloaderCopy = createSplit(".preloader-copy h3", "lines", "line");
    const splitHeader = createSplit(".header-row h1", "lines", "line");

    const chars = splitPreloaderHeader.chars;
    const lines = splitPreloaderCopy.lines;
    const headerLines = splitHeader.lines;
    const initialChar = chars[0];
    const lastChar = chars[chars.length - 1];

    chars.forEach((char, index) => {
        gsap.set(char, { yPercent: index % 2 == 0 ? -100 : 100 });
    });

    gsap.set(lines, { yPercent: 100 });
    gsap.set(headerLines, { yPercent: 100 });

    const preloaderImages = gsap.utils.toArray(".preloader-images .img");
    const preloaderImagesInner = gsap.utils.toArray(".preloader-images .img img");

    const tl = gsap.timeline({ delay: 0.25 });

    tl.to(".progress-bar", {
        scaleX: 1,
        duration: 4,
        ease: "power3.inOut",
    })
    .set(".progress-bar", { transformOrigin: "right" })
    .to(".progress-bar", {
        scaleX: 0,
        duration: 1,
        ease: "power3.in",
    });

    preloaderImages.forEach((preloaderImg, index) => {
        tl.to(
            preloaderImg,
        {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%",
            duration: 1,
            ease: "hop",
            delay: index * 0.75,
        },
        "-=5"
    );
    });

    preloaderImagesInner.forEach((preloaderImageInner, index) => {
        tl.to(
            preloaderImageInner,
            {
                scale: 1,
                duration: 1.5,
                ease: "hop",
                delay: index * 0.75,
            },
            "-=5.25"
        );
    });

    tl.to(
        lines,
        {
            yPercent: 0,
            duration: 2,
            ease: "hop",
            stagger: 0.1,
        },
        "-=5.5"
    );

    tl.to(
        chars,
        {
            yPercent: 0,
            duration: 1,
            ease: "hop",
            stagger: 0.025,
        },
        "-=5"
    );

    tl.to(
        ".preloader-images",
        {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
            ease: "hop",
        },
        "-=1.5"
    );

    tl.to(
        lines,
        {
            y: "-125%",
            duration: 2,
            ease: "hop",
            stagger: 0.1,
        },
        "-=2"
    );

    tl.to(
        chars,
        {
            yPercent: (index) => {
                if (index == 0 || index == chars.length -1) {
                    return 0;
                }
                return index % 2 == 0 ? 100 : -100;
            },
            duration: 1,
            ease: "hop",
            stagger: 0.025,
            delay: 0.5,
            onStart: () => {
                const initialCharMask = initialChar.parentElement;
                const lastCharMask = lastChar.parentElement;

                if (
                    initialCharMask &&
                    initialCharMask.classList.contains("char-mask")
                ) {
                    initialCharMask.style.overflow = "visible";
                }

                if (lastCharMask && lastCharMask.classList.contains("char-mask")) {
                    lastCharMask.style.overflow = "visible";
                }

                const viewportWidth = window.innerWidth;
                const centerX = viewportWidth / 2;
                const initialCharRect = initialChar.getBoundingClientRect();
                const lastCharRect = lastChar.getBoundingClientRect();

                gsap.to([initialChar, lastChar], {
                    duration: 1,
                    ease: "hop",
                    delay: 0.5,
                    x: (i) => {
                        if (i == 0) {
                            return centerX - initialCharRect.left - initialCharRect.width;
                        } else {
                            return centerX - lastCharRect.left;
                        }
                    },
                    onComplete: () => {
                        gsap.set(".preloader-header", { mixBlendMode: "normal" });
                        gsap.to(".preloader-header", {
                            y: "2rem",
                            scale: 0.35,
                            duration: 1.75,
                            ease: "hop",
                            opacity: 0,
                        });
                    },
                });
            },
        },
        "-=2.5"
    );

    tl.to(
        ".preloader",
        {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1.75,
            ease: "hop",
        },
        "-=0.5"
    );

    tl.to(
        ".header-row .line",
        {
            yPercent: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
        },
        "-=0.75"
    );

    tl.to(
        ".divider",
        {
            scaleX: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
        },
        "<"
    );
tl.to({}, {
    duration: 0.1,
    onComplete: () => {
        const nav = document.querySelector(".nav-veloire");
        gsap.to(nav, {
            duration: 1,
            y: 0,
            opacity: 1,
            ease: "power3.out"
        });
    }
});

});

//-----> Text Paragraph Animation on Scroll
const selector = {
    paragraph: Splitting({
        by: "words",
    }),
    image: document.querySelector(".hero-background"),
    navItems: document.querySelectorAll(".nav-item"),
};

const initLenis = () => {
    const lenis = new Lenis({
        lerp: 0.05,
        smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    initScroll();
};

const initScroll = () => {
    gsap.set(selector.image, { autoAlpha: 1, scale: 1, yPercent: 0});

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero-texto",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
        },
    });

    tl.to(".word", {
        duration: 0.5,
        autoAlpha: 1,
        stagger: 0.2,
    })
    .to(selector.image, {
        duration: 20,
        scale: 0.95,
        autoAlpha: 0,
        yPercent: -5,
    },
    0
    )
    .to([selector.navItems[1], selector.navItems[2]], {
        duration: 20,
        yPercent: -100,
        autoAlpha: 0,
    },
    0
    );
};

window.addEventListener("DOMContentLoaded", initLenis);

//Audio
const audio = document.querySelector('audio'),
    songLength = document.getElementById('SongLength'),
    currentTime = document.getElementById('CurrentSongTime');

const calculateTime = (secs) =>{
    const minutes = Math.floor(secs / 60),
        seconds = Math.floor(secs % 60),
        returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
        return `${minutes}:${returnedSeconds}`;
}

const displayDuration = () =>{
    songLength.innerHTML = calculateTime(audio.duration);
}

if(audio.readyState > 0){
    displayDuration();
    currentTime.innerHTML = calculateTime(audio.currentTime);
}else{
    audio.addEventListener('loadedmetadata', () =>{
        displayDuration();
    })
}

audio.ontimeupdate = function(){
    currentTime.innerHTML = calculateTime(audio.currentTime);
    setProgress();
}

function setProgress(){
    let percentage = (audio.currentTime / audio.duration) * 100;
    document.querySelector('.progress').style.width = percentage + '%'; 
}

//Audio Controls
const playPause = document.getElementById('PlayPause'),
    plus10 = document.getElementById('Plus10'),
    back10 = document.getElementById('Back10');

playPause.addEventListener('click', ()=>{
    if(audio.paused){
        playPause.src = 'pause.svg';
        audio.play();
    }else{
        playPause.src = 'Play.svg';
        audio.pause();
    }
})

plus10.addEventListener('click', ()=>{
    audio.currentTime +=10;
})

back10.addEventListener('click', ()=>{
    audio.currentTime -=10;
})

//Three.js
import { vertexShader, fragmentShader } from "./shaders.js";

import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger, SplitText);

const lenis = new Lenis();
function raf(time) {
    lenis.raf(time);
    ScrollTrigger.update();
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
lenis.on("scroll", ScrollTrigger.update);

const CONFIG = {
    color: "#cf5366",
    spread: 0.5,
    speed: 1.8,
};

const canvas = document.querySelector(".section-2-canvas");
const hero = document.querySelector(".section-2-hero");

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
});

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
    }
    : { r: 0.89, g: 0.89, b: 0.89 };
}

const rgb = hexToRgb(CONFIG.color);
const geometry = new THREE.PlaneGeometry(2, 2);
const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
        uProgress: { value: 0 },
        uResolution: {
            value: new THREE.Vector2(hero.offsetWidth, hero.offsetHeight), 
        },
        uColor: { value: new THREE.Vector3(rgb.r, rgb.g, rgb.b) },
        uSpread: { value: CONFIG.spread },
    },
    transparent: true,
    depthWrite: false, //Esto
    depthTest: false, //Esto
});

function resize() {
    const width = hero.offsetWidth;
    const height = hero.offsetHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    material.uniforms.uResolution.value.set(width, height);
}

resize();
window.addEventListener("resize", resize);

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

let scrollProgress = 0;

function animate() {
    material.uniforms.uProgress.value = scrollProgress;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

lenis.on("scroll", ({ scroll }) => {
    const heroRect = hero.getBoundingClientRect();
    const heroTop = window.scrollY + heroRect.top;
    const heroHeight = hero.offsetHeight;
    const windowHeight = window.innerHeight;

    const speedFactor = 1;

    const progress = (scroll - heroTop + windowHeight) / heroHeight;
    scrollProgress = Math.min(Math.max(progress * speedFactor, 0), 1);
});

window.addEventListener("resize", () => {
    material.uniforms.uResolution.value.set(hero.offsetWidth, hero.offsetHeight);
});


//Cronometro
const days = document.getElementById("days"), hours = document.getElementById("hours"), min = document.getElementById("min"), sec = document.getElementById("sec");

const tagDate = new Date("March 22, 2026 20:00:00").getTime();

setInterval(() => {

let hoy = new Date().getTime()

let tiempoRest = tagDate - hoy;

//Conversion de Ms a dias, horas, min, sec

let dias = Math.floor(tiempoRest/86400000), horas = Math.floor(tiempoRest/3600000) % 24, minutos = Math.floor(tiempoRest/60000) % 60, segundos = Math.floor(tiempoRest/1000) % 60;

//Mostrar los resultados en pantalla

days.innerHTML = dias;
hours.innerHTML = horas;
min.innerHTML = minutos;
sec.innerHTML = segundos;

}, 1000);

//Cronometro 2
const dayss = document.getElementById("days-2"), hourss = document.getElementById("hours-2"), minn = document.getElementById("min-2"), secc = document.getElementById("sec-2");

const tagDatee = new Date("March 22, 2026 20:00:00").getTime();

setInterval(() => {

let hoyy = new Date().getTime()

let tiempoRest = tagDatee - hoyy;

//Conversion de Ms a dias, horas, min, sec

let diass = Math.floor(tiempoRest/86400000), horass = Math.floor(tiempoRest/3600000) % 24, minutoss = Math.floor(tiempoRest/60000) % 60, segundoss = Math.floor(tiempoRest/1000) % 60;

//Mostrar los resultados en pantalla

dayss.innerHTML = diass;
hourss.innerHTML = horass;
minn.innerHTML = minutoss;
secc.innerHTML = segundoss;

}, 1000);

document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    function splitTextIntoSpans(selector) {
        const element = document.querySelector(selector);

        const text = element.innerText;
        element.innerHTML = text
            .split("")
            .map(char => `<span>${char === " " ? "&nbsp;" : char}</span>`)
            .join("");
    }

    splitTextIntoSpans(".footer-logo")

gsap.to(".text-header h1 span", {
        y: 0,
        duration: 1.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
            trigger: ".text-header-container",
            start: "top 99%",
            toggleActions: "play reverse play reverse"
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {

    const textElements = document.querySelectorAll(
".animate-text"
);


    textElements.forEach((el) => {
        const split = new SplitText(el, { type: "words" });

        gsap.set(split.words, { opacity: 0, y: 20 });

        gsap.to(split.words, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.05,
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
                refreshPriority: -1
            },
        });
    });
});


lenis.on("scroll", ScrollTrigger.update);


document.addEventListener("DOMContentLoaded", () => {

    const textElements = document.querySelectorAll(".animate-text-play");

    textElements.forEach((el) => {
        const split = new SplitText(el, { type: "words" });

        gsap.set(split.words, { opacity: 0, y: 20 });

        gsap.to(split.words, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.05,
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play reverse play reverse",
            },
        });
    });
});


lenis.on("scroll", ScrollTrigger.update);