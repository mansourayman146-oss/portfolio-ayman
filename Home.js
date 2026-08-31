
/*elemnts */

const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");


/*MOBILE MENU*/

if (menuBtn && mobileNav) {

    // OPEN / CLOSE MOBILE MENU
    menuBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        mobileNav.classList.toggle("show");

        document.body.classList.toggle(
            "menu-open",
            mobileNav.classList.contains("show")
        );

    });


    // CLOSE WHEN CLICKING A LINK
    mobileNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            mobileNav.classList.remove("show");

            document.body.classList.remove("menu-open");

        });

    });


    // CLOSE WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (e) {

        if (
            mobileNav.classList.contains("show") &&
            !mobileNav.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {

            mobileNav.classList.remove("show");

            document.body.classList.remove("menu-open");

        }

    });

}


/*
   ACTIVE NAVIGATION
   DESKTOP + MOBILE
 */

const sections = document.querySelectorAll("section[id]");

const desktopLinks = document.querySelectorAll(
    ".nav-links a"
);

const mobileLinks = document.querySelectorAll(
    ".mobile-nav > a:not(.mobile-hire)"
);


function updateActiveLinks() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {

            currentSection =
                section.getAttribute("id");

        }

    });


    /*  DESKTOP  */

    desktopLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });


    /*MOBILE */

    mobileLinks.forEach(function (link) {

        link.classList.remove("mobile-active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("mobile-active");

        }

    });

}


/* تشغيل أول مرة */

updateActiveLinks();


/* تحديث أثناء الـ Scroll */

window.addEventListener(
    "scroll",
    updateActiveLinks
);


/*CONTACT FORM */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();

            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            if (!name || !email || !message) {
                return;
            }


            alert(
                `Thanks ${name}! Your message has been received.`
            );


            contactForm.reset();

        }
    );

}


/*DARK / LIGHT MODE*/

const themeToggle =
    document.getElementById("themeToggle");


if (themeToggle) {

    const themeIcon =
        themeToggle.querySelector("i");


    /*  LOAD SAVED THEME  */

    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        if (themeIcon) {

            themeIcon.classList.remove("fa-sun");

            themeIcon.classList.add("fa-moon");

        }

    }


    /* TOGGLE THEME */

    themeToggle.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light-mode"
            );


            const isLight =
                document.body.classList.contains(
                    "light-mode"
                );


            if (isLight) {

                if (themeIcon) {

                    themeIcon.classList.remove(
                        "fa-sun"
                    );

                    themeIcon.classList.add(
                        "fa-moon"
                    );

                }

                localStorage.setItem(
                    "theme",
                    "light"
                );

            } else {

                if (themeIcon) {

                    themeIcon.classList.remove(
                        "fa-moon"
                    );

                    themeIcon.classList.add(
                        "fa-sun"
                    );

                }

                localStorage.setItem(
                    "theme",
                    "dark"
                );

            }

        }
    );

}

/* 
   MOBILE MENU HOVER
   LIGHT MODE
   BLACK -> ORANGE
 */

if (mobileNav) {

    const menuItems = mobileNav.querySelectorAll(
        "a:not(.mobile-hire)"
    );

    menuItems.forEach(function (link) {

        // عند الوقوف بالماوس
        link.addEventListener("mouseenter", function () {

            if (document.body.classList.contains("light-mode")) {

                this.style.setProperty(
                    "color",
                    "#000000",
                    "important"
                );

                this.style.setProperty(
                    "color",
                    "#ff9d4d",
                    "important"
                );

            }

        });


        // عند خروج الماوس
        link.addEventListener("mouseleave", function () {

            if (document.body.classList.contains("light-mode")) {

                this.style.setProperty(
                    "color",
                    "#000000",
                    "important"
                );

            }

        });

    });

}