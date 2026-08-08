/*========================================
AGARWAL'S DENTAL HAIR & COSMETIC CENTRE
MAIN JAVASCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", function () {


    /*========================================
    VARIABLES
    ========================================*/

    const header =
        document.querySelector(".header");

    const menuBtn =
        document.querySelector(".menu-btn");

    const nav =
        document.querySelector("nav");

    const appointmentForm =
        document.getElementById("appointmentForm");

    const backToTop =
        document.getElementById("backToTop");


    /*========================================
    CLINIC WHATSAPP NUMBER
    ========================================*/

    const clinicWhatsApp =
        "917014831907";


    /*========================================
    MOBILE MENU
    ========================================*/

    if (menuBtn && nav) {

        menuBtn.addEventListener(
            "click",
            function (e) {

                e.stopPropagation();

                nav.classList.toggle("open");

                const icon =
                    menuBtn.querySelector("i");

                if (
                    nav.classList.contains("open")
                ) {

                    if (icon) {

                        icon.classList.remove(
                            "fa-bars"
                        );

                        icon.classList.add(
                            "fa-xmark"
                        );

                    }

                } else {

                    if (icon) {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );

                    }

                }

            }
        );


        /* Close menu after clicking link */

        const navLinks =
            document.querySelectorAll(
                "nav a"
            );

        navLinks.forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        nav.classList.remove(
                            "open"
                        );

                        const icon =
                            menuBtn.querySelector("i");

                        if (icon) {

                            icon.classList.remove(
                                "fa-xmark"
                            );

                            icon.classList.add(
                                "fa-bars"
                            );

                        }

                    }
                );

            }
        );

    }


    /*========================================
    CLOSE MENU OUTSIDE CLICK
    ========================================*/

    document.addEventListener(
        "click",
        function (e) {

            if (
                !nav ||
                !menuBtn
            ) return;


            if (
                nav.classList.contains("open") &&
                !nav.contains(e.target) &&
                !menuBtn.contains(e.target)
            ) {

                nav.classList.remove(
                    "open"
                );


                const icon =
                    menuBtn.querySelector("i");


                if (icon) {

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );

                }

            }

        }
    );


    /*========================================
    STICKY HEADER
    ========================================*/

    function handleHeader() {

        if (!header) return;


        if (window.scrollY > 30) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }


    window.addEventListener(
        "scroll",
        handleHeader
    );

    handleHeader();


    /*========================================
    SMOOTH SCROLL
    ========================================*/

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function (e) {

                        const targetId =
                            this.getAttribute(
                                "href"
                            );


                        if (
                            !targetId ||
                            targetId === "#"
                        ) {

                            return;

                        }


                        const target =
                            document.querySelector(
                                targetId
                            );


                        if (!target) return;


                        e.preventDefault();


                        const headerHeight =
                            header
                                ? header.offsetHeight
                                : 0;


                        const targetPosition =
                            target.getBoundingClientRect()
                                .top +
                            window.pageYOffset -
                            headerHeight -
                            10;


                        window.scrollTo({

                            top:
                                targetPosition,

                            behavior:
                                "smooth"

                        });

                    }
                );

            }
        );


    /*========================================
    ACTIVE NAVIGATION
    ========================================*/

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navigationLinks =
        document.querySelectorAll(
            "nav ul li a"
        );


    function updateActiveNav() {

        let currentSection = "";


        const scrollPosition =
            window.scrollY + 180;


        sections.forEach(
            function (section) {

                const top =
                    section.offsetTop;

                const bottom =
                    top +
                    section.offsetHeight;


                if (
                    scrollPosition >= top &&
                    scrollPosition < bottom
                ) {

                    currentSection =
                        section.id;

                }

            }
        );


        navigationLinks.forEach(
            function (link) {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute(
                        "href"
                    ) ===
                    "#" + currentSection
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            }
        );

    }


    window.addEventListener(
        "scroll",
        updateActiveNav
    );

    updateActiveNav();


    /*========================================
    FAQ ACCORDION
    ========================================*/

    const faqItems =
        document.querySelectorAll(
            ".faq-item"
        );


    faqItems.forEach(
        function (item) {

            const question =
                item.querySelector(
                    ".faq-question"
                );

            const answer =
                item.querySelector(
                    ".faq-answer"
                );


            if (
                !question ||
                !answer
            ) return;


            question.addEventListener(
                "click",
                function () {

                    const isOpen =
                        item.classList.contains(
                            "active"
                        );


                    /* Close all FAQs */

                    faqItems.forEach(
                        function (otherItem) {

                            otherItem.classList.remove(
                                "active"
                            );


                            const otherAnswer =
                                otherItem.querySelector(
                                    ".faq-answer"
                                );


                            if (otherAnswer) {

                                otherAnswer.style.maxHeight =
                                    null;

                            }

                        }
                    );


                    /* Open selected FAQ */

                    if (!isOpen) {

                        item.classList.add(
                            "active"
                        );


                        answer.style.maxHeight =
                            answer.scrollHeight +
                            "px";

                    }

                }
            );

        }
    );


    /*========================================
    APPOINTMENT DATE
    MINIMUM = TODAY
    ========================================*/

    const appointmentDate =
        document.getElementById(
            "appointmentDate"
        );


    if (appointmentDate) {

        const today =
            new Date();


        const year =
            today.getFullYear();


        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");


        const day =
            String(
                today.getDate()
            ).padStart(2, "0");


        appointmentDate.min =
            `${year}-${month}-${day}`;

    }


    /*========================================
    PHONE INPUT
    ========================================*/

    const patientPhone =
        document.getElementById(
            "patientPhone"
        );


    if (patientPhone) {

        patientPhone.addEventListener(
            "input",
            function () {

                this.value =
                    this.value.replace(
                        /[^0-9+ ]/g,
                        ""
                    );

            }
        );

    }


    /*========================================
    APPOINTMENT FORM
    SEND DETAILS TO WHATSAPP
    ========================================*/

    if (appointmentForm) {

        appointmentForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();


                /*--------------------------------
                GET VALUES
                --------------------------------*/

                const name =
                    document
                        .getElementById(
                            "patientName"
                        )
                        ?.value
                        .trim();


                const phone =
                    document
                        .getElementById(
                            "patientPhone"
                        )
                        ?.value
                        .trim();


                const date =
                    document
                        .getElementById(
                            "appointmentDate"
                        )
                        ?.value;


                const time =
                    document
                        .getElementById(
                            "appointmentTime"
                        )
                        ?.value;


                const treatment =
                    document
                        .getElementById(
                            "treatmentRequired"
                        )
                        ?.value;


                const message =
                    document
                        .getElementById(
                            "patientMessage"
                        )
                        ?.value
                        .trim();


                /*--------------------------------
                BASIC VALIDATION
                --------------------------------*/

                if (!name) {

                    alert(
                        "Please enter your name."
                    );

                    return;

                }


                if (!phone) {

                    alert(
                        "Please enter your phone number."
                    );

                    return;

                }


                const cleanPhone =
                    phone.replace(
                        /\D/g,
                        ""
                    );


                if (
                    cleanPhone.length < 10
                ) {

                    alert(
                        "Please enter a valid 10-digit phone number."
                    );

                    return;

                }


                if (!date) {

                    alert(
                        "Please select your preferred date."
                    );

                    return;

                }


                if (!treatment) {

                    alert(
                        "Please select the service you need."
                    );

                    return;

                }


                /*--------------------------------
                FORMAT DATE
                --------------------------------*/

                let formattedDate =
                    "Not specified";


                if (date) {

                    const dateObject =
                        new Date(
                            date +
                            "T00:00:00"
                        );


                    formattedDate =
                        dateObject.toLocaleDateString(
                            "en-IN",
                            {
                                day:
                                    "2-digit",

                                month:
                                    "long",

                                year:
                                    "numeric"
                            }
                        );

                }


                /*--------------------------------
                FORMAT TIME
                --------------------------------*/

                let formattedTime =
                    "Not specified";


                if (time) {

                    const [
                        hours,
                        minutes
                    ] =
                        time.split(":");


                    const hour =
                        parseInt(
                            hours,
                            10
                        );


                    const suffix =
                        hour >= 12
                            ? "PM"
                            : "AM";


                    const displayHour =
                        hour % 12 || 12;


                    formattedTime =
                        `${displayHour}:${minutes} ${suffix}`;

                }


                /*--------------------------------
                WHATSAPP MESSAGE
                --------------------------------*/

                const whatsappMessage =

`Hello Agarwal's Dental Hair & Cosmetic Centre,

I would like to book an appointment.

━━━━━━━━━━━━━━━━━━

PATIENT DETAILS

Name: ${name}

Phone: ${phone}

Preferred Date: ${formattedDate}

Preferred Time: ${formattedTime}

Service Required: ${treatment}

Message:
${message || "No additional message"}

━━━━━━━━━━━━━━━━━━

Please contact me regarding my appointment.

Thank you.`;


                /*--------------------------------
                WHATSAPP URL
                --------------------------------*/

                const whatsappURL =
                    "https://wa.me/" +
                    clinicWhatsApp +
                    "?text=" +
                    encodeURIComponent(
                        whatsappMessage
                    );


                /*--------------------------------
                OPEN WHATSAPP
                --------------------------------*/

                window.open(
                    whatsappURL,
                    "_blank"
                );


                /*--------------------------------
                RESET FORM
                --------------------------------*/

                appointmentForm.reset();

            }
        );

    }


    /*========================================
    COUNTER ANIMATION
    ========================================*/

    const counters =
        document.querySelectorAll(
            ".counter"
        );


    let countersStarted =
        false;


    function startCounters() {

        if (countersStarted) return;

        if (!counters.length) return;


        const statsSection =
            document.querySelector(
                ".stats"
            );


        if (!statsSection) return;


        const sectionTop =
            statsSection
                .getBoundingClientRect()
                .top;


        if (
            sectionTop >
            window.innerHeight - 100
        ) {

            return;

        }


        countersStarted = true;


        counters.forEach(
            function (counter) {

                const target =
                    parseInt(
                        counter.dataset.target,
                        10
                    );


                if (
                    isNaN(target)
                ) return;


                const duration =
                    1600;


                const startTime =
                    performance.now();


                function animate(
                    currentTime
                ) {

                    const progress =
                        Math.min(
                            (
                                currentTime -
                                startTime
                            ) /
                            duration,
                            1
                        );


                    const easing =
                        1 -
                        Math.pow(
                            1 - progress,
                            3
                        );


                    const value =
                        Math.floor(
                            target *
                            easing
                        );


                    counter.textContent =
                        value.toLocaleString(
                            "en-IN"
                        );


                    if (
                        progress < 1
                    ) {

                        requestAnimationFrame(
                            animate
                        );

                    } else {

                        counter.textContent =
                            target.toLocaleString(
                                "en-IN"
                            );

                    }

                }


                requestAnimationFrame(
                    animate
                );

            }
        );

    }


    window.addEventListener(
        "scroll",
        startCounters
    );

    startCounters();


    /*========================================
    SCROLL REVEAL
    ========================================*/

    const revealElements =
        document.querySelectorAll(
            ".speciality-card, " +
            ".service-card, " +
            ".doctor-single, " +
            ".process-card, " +
            ".gallery-item, " +
            ".review-card, " +
            ".contact-card"
        );


    revealElements.forEach(
        function (element) {

            element.style.opacity =
                "0";

            element.style.transform =
                "translateY(25px)";

            element.style.transition =
                "opacity .65s ease, " +
                "transform .65s ease";

        }
    );


    if (
        "IntersectionObserver"
        in window
    ) {

        const observer =
            new IntersectionObserver(
                function (
                    entries,
                    observerInstance
                ) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.style.opacity =
                                    "1";

                                entry.target.style.transform =
                                    "translateY(0)";


                                observerInstance.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold:
                        0.12
                }
            );


        revealElements.forEach(
            function (element) {

                observer.observe(
                    element
                );

            }
        );

    } else {

        revealElements.forEach(
            function (element) {

                element.style.opacity =
                    "1";

                element.style.transform =
                    "translateY(0)";

            }
        );

    }


    /*========================================
    BACK TO TOP
    ========================================*/

    if (backToTop) {

        window.addEventListener(
            "scroll",
            function () {

                if (
                    window.scrollY > 500
                ) {

                    backToTop.classList.add(
                        "show"
                    );

                } else {

                    backToTop.classList.remove(
                        "show"
                    );

                }

            }
        );


        backToTop.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /*========================================
    ESC KEY
    ========================================*/

    document.addEventListener(
        "keydown",
        function (e) {

            if (
                e.key === "Escape" &&
                nav
            ) {

                nav.classList.remove(
                    "open"
                );


                if (menuBtn) {

                    const icon =
                        menuBtn.querySelector(
                            "i"
                        );


                    if (icon) {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );

                    }

                }

            }

        }
    );


    /*========================================
    RESIZE
    ========================================*/

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 850 &&
                nav
            ) {

                nav.classList.remove(
                    "open"
                );


                if (menuBtn) {

                    const icon =
                        menuBtn.querySelector(
                            "i"
                        );


                    if (icon) {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );

                    }

                }

            }


            /* Recalculate open FAQ */

            const activeFaq =
                document.querySelector(
                    ".faq-item.active .faq-answer"
                );


            if (activeFaq) {

                activeFaq.style.maxHeight =
                    activeFaq.scrollHeight +
                    "px";

            }

        }
    );


    /*========================================
    LOGO CLICK
    ========================================*/

    const logo =
        document.querySelector(
            ".logo"
        );


    if (logo) {

        logo.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /*========================================
    IMAGE ERROR HANDLING
    ========================================*/

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(
        function (image) {

            image.addEventListener(
                "error",
                function () {

                    console.warn(
                        "Image not found:",
                        image.getAttribute(
                            "src"
                        )
                    );

                }
            );

        }
    );


    /*========================================
    PAGE LOADED
    ========================================*/

    console.log(
        "Agarwal's Dental Hair & Cosmetic Centre website loaded successfully."
    );

});
