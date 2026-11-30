// =====================================================
// GSAP
// =====================================================

gsap.registerPlugin(
    Flip,
    ScrollTrigger
);


// =====================================================
// Load
// =====================================================

window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const videoFrame = document.getElementById('videoFrame');
    const video = document.getElementById('heroVideo');
    const heroSection = document.getElementById('heroSection');
    const heroContent = document.getElementById('heroContent');
    const loadingText = document.getElementById('loadingText');
    // =====================================================
    // video
    // =====================================================

    video.play().catch(() => {});


    // =====================================================
    // 初回判定
    // =====================================================

    const visited = sessionStorage.getItem('hero-loading');


    // =====================================================
    // 初回のみ loading
    // =====================================================

    if (!visited) {

        sessionStorage.setItem('hero-loading', 'true');


        // floating

        const floatingAnim = gsap.to(loadingText, {

            y: -10,

            duration: 1.8,

            repeat: -1,

            yoyo: true,

            ease: "power1.inOut"

        });


        // main timeline

        const tl = gsap.timeline();


        tl

        // reveal

        .to(videoFrame, {

            opacity: 1,

            filter: "grayscale(0) brightness(1)",

            duration: 2.0,

            ease: "power2.inOut"

        })


        // text out

        .to(loadingText, {

            opacity: 0,

            y: 15,

            duration: .7,

            ease: "power2.in",

            onComplete: () => {
                floatingAnim.kill();
            }

        })


        // flip

        .add(() => {

            const state = Flip.getState(videoFrame);


            heroSection.prepend(videoFrame);


            Flip.from(state, {

                duration: 1.5,

                ease: "expo.inOut",

                absolute: true,

                onStart: () => {

                    gsap.to(loadingScreen, {

                        autoAlpha: 0,

                        duration: 1

                    });

                },

                onComplete: () => {

                    gsap.set(videoFrame, {

                        position: "fixed",

                        inset: 0,

                        width: "100vw",

                        height: "100vh",

                        zIndex: 1

                    });

                }

            });


            // slight scale

            gsap.fromTo(video,

                {
                    scale: 1.25
                },

                {
                    scale: 1,

                    duration: 1.8,

                    ease: "expo.out"
                }

            );

        })


        // hero content

       .fromTo(heroContent,

            {
                opacity: 0,
                y: 40,
                filter: "blur(10px)"
            },

            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",

                duration: 1.2,

                ease: "power3.out"
            },

            "+=1.6"

        );
    }


    // =====================================================
    // 2回目以降
    // =====================================================

    else {

        loadingScreen.style.display = 'none';


        heroSection.prepend(videoFrame);


        gsap.set(videoFrame, {

            position: "fixed",

            inset: 0,

            width: "100vw",

            height: "100vh",

            zIndex: 1,

            opacity: 1,

            filter: "grayscale(0) brightness(1)"

        });


        gsap.set(heroContent, {
            opacity: 1
        });

    }


    // =====================================================
    // story text
    // =====================================================

    gsap.utils.toArray('.story-text').forEach((text) => {

        gsap.to(text, {

            opacity: 1,

            y: 0,

            filter: "blur(0px)",

            ease: "none",

            scrollTrigger: {
                trigger: text,
                start: "top 85%",
                end: "top 45%",
                scrub: 1.2

            }

        });

    });

});