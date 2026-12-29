document.addEventListener("DOMContentLoaded", function () {
    const heroTestBtn = document.getElementById("heroTestBtn");
    const footerTestBtn = document.getElementById("footerTestBtn");
    const testMessage = document.getElementById("testMessage");
    const ctaMessage = document.getElementById("ctaMessage");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const successText = "نجح اختبار الموقع الكامل!";

    if (heroTestBtn && testMessage) {
        heroTestBtn.addEventListener("click", function () {
            testMessage.textContent = successText;
        });
    }

    if (footerTestBtn && ctaMessage) {
        footerTestBtn.addEventListener("click", function () {
            ctaMessage.textContent = successText;
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }
});
