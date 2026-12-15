
// ========================================
// DANH SÁCH BIỂU TƯỢNG SVG
// ========================================

const paths = {

    eye: `
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/>
        <circle cx="12" cy="12" r="3"/>
    `,

    shield: `
        <path d="M12 2 21 6v6c0 5-5 9-9 10-4-1-9-5-9-10V6Z"/>
        <path d="m12 5 6 3v4c0 3-3 6-6 7-3-1-6-4-6-7V8Z"/>
    `,

    history: `
        <path d="M13 21H4V3h13v5M7 7h6M7 11h3"/>
        <circle cx="17" cy="16" r="5"/>
        <path d="M17 13v3l2 1"/>
    `,

    deposit: `
        <path d="M12 2v13m-5-5 5 5 5-5M4 7a10 10 0 1 0 16 0"/>
    `,

    withdraw: `
        <path d="M12 16V3m-5 5 5-5 5 5M4 7a10 10 0 1 0 16 0"/>
    `,

    transfer: `
        <path d="M3 8h17l-5-5M21 16H4l5 5"/>
    `,

    earn: `
        <path d="M12 21V10C12 5 17 4 21 4v6c0 4-4 6-9 6"/>
        <path d="M12 17C5 17 3 14 3 9h4c3 0 5 2 5 5"/>
    `,

    sliders: `
        <path d="M2 6h20M2 18h20"/>
        <circle cx="15" cy="6" r="3" fill="white"/>
        <circle cx="8" cy="18" r="3" fill="white"/>
    `,

    fund: `
        <path d="M8 3h8l-3 5c5 2 7 7 6 12H5c-1-5 1-10 6-12Z"/>
        <circle cx="12" cy="14" r="2"/>
    `,

    logo: `
        <path
            fill="currentColor"
            stroke="none"
            d="M2 2h7v7H2zM15 2h7v7h-7zM9 9h6v6H9zM2 15h7v7H2zM15 15h7v7h-7z"
        />
    `,

    compass: `
        <path
            fill="currentColor"
            stroke="none"
            d="m2 2 15 5 5 15-15-5Z"
        />

        <path
            fill="white"
            stroke="none"
            d="m9 9 5 2-3 4Z"
        />
    `,

    orbit: `
        <circle
            cx="12"
            cy="12"
            r="8"
            fill="currentColor"
            stroke="none"
        />

        <ellipse
            cx="12"
            cy="12"
            rx="14"
            ry="4"
            transform="rotate(-45 12 12)"
            stroke="white"
        />

        <circle
            cx="21"
            cy="3"
            r="4"
            fill="#df5651"
            stroke="white"
        />
    `,

    pie: `
        <path
            fill="currentColor"
            stroke="none"
            d="M11 1a11 11 0 1 0 11 13H11Z M14 1v10h10A11 11 0 0 0 14 1Z"
        />
    `

};


// ========================================
// CHỜ HTML TẢI HOÀN TẤT
// ========================================

document.addEventListener('DOMContentLoaded', function () {


    // ========================================
    // HIỂN THỊ BIỂU TƯỢNG SVG
    // ========================================

    document.querySelectorAll('[data-icon]').forEach(function (el) {

        const iconName = el.dataset.icon;

        const iconPath = paths[iconName];

        if (!iconPath) {

            return;

        }

        el.innerHTML = `

            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">

                ${iconPath}

            </svg>

        `;

    });


    // ========================================
    // ẨN VÀ HIỆN SỐ DƯ
    // ========================================

    const privacy = document.querySelector('#privacy');

    let hidden = false;

    if (privacy) {

        privacy.addEventListener('click', function () {

            hidden = !hidden;

            document.querySelectorAll('[data-money]').forEach(function (el) {

                el.textContent = hidden
                    ? '••••'
                    : el.dataset.money;

            });

            privacy.setAttribute(
                'aria-label',
                hidden ? 'Hiện số dư' : 'Ẩn số dư'
            );

        });

    }


    // ========================================
    // THU GỌN DANH SÁCH CRYPTO
    // ========================================

    const collapse = document.querySelector('#collapse');

    const crypto = document.querySelector('#crypto');

    const chevron = document.querySelector('#chevron');

    if (collapse && crypto && chevron) {

        collapse.addEventListener('click', function () {

            crypto.hidden = !crypto.hidden;

            chevron.textContent = crypto.hidden
                ? '⌄'
                : '⌃';

            collapse.setAttribute(
                'aria-expanded',
                String(!crypto.hidden)
            );

        });

    }


    // ========================================
    // BOTTOM SHEET NẠP TIỀN
    // ========================================

    const openDeposit = document.querySelector('#openDeposit');

    const depositSheet = document.querySelector('#depositSheet');

    const depositOverlay = document.querySelector('#depositOverlay');

    const depositHandle = document.querySelector('#depositHandle');

    const phone = document.querySelector('.phone');


    // Kiểm tra các phần tử HTML
    if (
        !openDeposit ||
        !depositSheet ||
        !depositOverlay ||
        !depositHandle
    ) {

        console.error('Không tìm thấy HTML Bottom Sheet.');

        return;

    }


    // ========================================
    // HÀM MỞ BOTTOM SHEET
    // ========================================

    function showDepositSheet() {

        depositSheet.inert = false;

        depositSheet.classList.add('active');

        depositOverlay.classList.add('active');

        document.body.classList.add('deposit-open');

        depositSheet.setAttribute('aria-hidden', 'false');

        openDeposit.setAttribute('aria-expanded', 'true');

        const firstItem = depositSheet.querySelector('.deposit-item');

        if (firstItem) {

            firstItem.focus({
                preventScroll: true
            });

        }

        if (phone) {

            phone.inert = true;

        }

    }


    // ========================================
    // HÀM ĐÓNG BOTTOM SHEET
    // ========================================

    function hideDepositSheet() {

        if (phone) {

            phone.inert = false;

        }

        openDeposit.focus({
            preventScroll: true
        });

        depositSheet.classList.remove('active');

        depositOverlay.classList.remove('active');

        document.body.classList.remove('deposit-open');

        depositSheet.setAttribute('aria-hidden', 'true');

        openDeposit.setAttribute('aria-expanded', 'false');

        depositSheet.inert = true;

        depositSheet.style.transform = '';

    }


    // ========================================
    // NHẤN NÚT NẠP ĐỂ MỞ
    // ========================================

    openDeposit.addEventListener('click', function (event) {

        event.preventDefault();

        showDepositSheet();

    });


    // ========================================
    // NHẤN NỀN TỐI ĐỂ ĐÓNG
    // ========================================

    depositOverlay.addEventListener('click', function () {

        hideDepositSheet();

    });


    // ========================================
    // NHẤN ESC ĐỂ ĐÓNG
    // ========================================

    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            depositSheet.classList.contains('active')
        ) {

            hideDepositSheet();

        }

    });


    // ========================================
    // VUỐT XUỐNG ĐỂ ĐÓNG BOTTOM SHEET
    // ========================================

    let depositStartY = 0;

    let depositCurrentY = 0;

    let depositDragging = false;


    // Bắt đầu kéo
    depositHandle.addEventListener('touchstart', function (event) {

        depositStartY = event.touches[0].clientY;

        depositCurrentY = depositStartY;

        depositDragging = true;

        depositSheet.style.transition = 'none';

    }, { passive: true });


    // Di chuyển ngón tay
    depositHandle.addEventListener('touchmove', function (event) {

        if (!depositDragging) {

            return;

        }

        depositCurrentY = event.touches[0].clientY;

        const distance = Math.max(
            0,
            depositCurrentY - depositStartY
        );

        depositSheet.style.transform =
            `translate(-50%, ${distance}px)`;

    }, { passive: true });


    // Kết thúc thao tác kéo
    depositHandle.addEventListener('touchend', function () {

        if (!depositDragging) {

            return;

        }

        depositDragging = false;

        const distance = depositCurrentY - depositStartY;

        depositSheet.style.transition = '';

        if (distance > 80) {

            hideDepositSheet();

        }

        depositSheet.style.transform = '';

    });


    // Khi thao tác bị gián đoạn
    depositHandle.addEventListener('touchcancel', function () {

        depositDragging = false;

        depositSheet.style.transition = '';

        depositSheet.style.transform = '';

    });


    // ========================================
    // KIỂM TRA JAVASCRIPT
    // ========================================

    console.log('JavaScript đã tải thành công.');

    console.log('Bottom Sheet đã sẵn sàng.');

});
