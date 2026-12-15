document.addEventListener('DOMContentLoaded', function () {

    const detailHeader =
        document.getElementById('detailHeader');

    const appOverview =
        document.getElementById('appOverview');

    const shareButton =
        document.getElementById('shareButton');

    const detailToast =
        document.getElementById('detailToast');

    const ratingButtons =
        document.querySelectorAll('[data-rating]');

    const ratingFeedback =
        document.getElementById('ratingFeedback');

    let toastTimer;


    /* ========================================
       HEADER THU GỌN KHI CUỘN
    ======================================== */

    function updateHeader() {

        if (!detailHeader || !appOverview) {

            return;

        }

        const overviewPosition =
            appOverview.getBoundingClientRect();

        const headerPosition =
            detailHeader.getBoundingClientRect();

        const isCompact =
            overviewPosition.bottom <= headerPosition.bottom;

        detailHeader.classList.toggle(
            'compact',
            isCompact
        );

    }

    window.addEventListener(
        'scroll',
        updateHeader,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        updateHeader
    );

    updateHeader();


    /* ========================================
       XEM THÊM VÀ THU GỌN NỘI DUNG
    ======================================== */

    document.querySelectorAll('[data-expand]').forEach(function (button) {

        const content =
            document.getElementById(button.dataset.expand);

        if (!content) {

            return;

        }

        button.addEventListener('click', function () {

            const isExpanded =
                content.classList.toggle('expanded');

            button.textContent =
                isExpanded ? 'thu gọn' : 'thêm';

            button.setAttribute(
                'aria-expanded',
                String(isExpanded)
            );

        });

    });


    /* ========================================
       HIỂN THỊ THÔNG BÁO
    ======================================== */

    function showToast(message) {

        if (!detailToast) {

            return;

        }

        clearTimeout(toastTimer);

        detailToast.textContent = message;

        detailToast.hidden = false;

        toastTimer = setTimeout(function () {

            detailToast.hidden = true;

        }, 2000);

    }


    /* ========================================
       NÚT CHIA SẺ
    ======================================== */

    shareButton?.addEventListener(
        'click',
        async function () {

            if (!navigator.share) {

                showToast('Thiết bị chưa hỗ trợ chia sẻ.');

                return;

            }

            try {

                await navigator.share({

                    title: 'Crypto UI — Bài tập mô phỏng',

                    text: 'Giao diện học tập độc lập, không phải ứng dụng chính thức.',

                    url: window.location.href

                });

            } catch (error) {

                if (error.name !== 'AbortError') {

                    showToast('Không thể chia sẻ.');

                }

            }

        }
    );


    /* ========================================
       CHẠM ĐỂ XẾP HẠNG DEMO
    ======================================== */

    ratingButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const rating =
                Number(button.dataset.rating);

            ratingButtons.forEach(function (star) {

                const selected =
                    Number(star.dataset.rating) <= rating;

                star.textContent =
                    selected ? '★' : '☆';

                star.setAttribute(
                    'aria-pressed',
                    String(selected)
                );

            });

            if (ratingFeedback) {

                ratingFeedback.textContent =
                    'Bạn đã chọn ' + rating + '/5 sao (demo).';

            }

        });

    });


    /* ========================================
       XỬ LÝ KHI THIẾU HÌNH ẢNH
    ======================================== */

    document.querySelectorAll('.preview-img').forEach(function (img) {

        function useFallback() {

            img.hidden = true;

        }

        if (img.complete && img.naturalWidth === 0) {

            useFallback();

        } else {

            img.addEventListener(
                'error',
                useFallback,
                { once: true }
            );

        }

    });


    /* ========================================
       CÁC NÚT TƯƠNG TÁC DEMO
    ======================================== */

    document.querySelectorAll('.demo-action').forEach(function (button) {

        button.addEventListener('click', function () {

            showToast('Đây là chức năng minh họa.');

        });

    });

});