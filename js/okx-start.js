document.addEventListener('DOMContentLoaded', function () {

    const splash =
        document.querySelector('.okx-start-phone');

    if (!splash) {

        return;

    }


    /* ========================================
       THỜI GIAN HIỂN THỊ LOGO
    ======================================== */

    const splashDuration = 2000;

    const transitionDuration =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 0
            : 350;


    /* ========================================
       TỰ ĐỘNG CHUYỂN TRANG
    ======================================== */

    setTimeout(function () {

        splash.classList.add('splash-exit');

        setTimeout(function () {

            window.location.replace('./home-okx.html');

        }, transitionDuration);

    }, splashDuration);

});