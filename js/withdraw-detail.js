
// ========================================
// CHỜ HTML TẢI HOÀN TẤT
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    const copyButtons = document.querySelectorAll('.copy-button');

    const copyToast = document.querySelector('#copyToast');

    const priceInfo = document.querySelector('#priceInfo');

    const explorerButton = document.querySelector('#explorerButton');

    const supportButton = document.querySelector('#supportButton');

    const detailModal = document.querySelector('#detailModal');

    const modalTitle = document.querySelector('#modalTitle');

    const modalMessage = document.querySelector('#modalMessage');

    let toastTimer;


    // ========================================
    // BIỂU TƯỢNG COPY
    // ========================================

    const copyIcon = `

        <svg viewBox="0 0 24 24">

            <rect
                x="8"
                y="8"
                width="12"
                height="12"
            />

            <path d="M16 8V4H4V16H8"/>

        </svg>

    `;


    // Hiển thị icon sao chép
    copyButtons.forEach(function (button) {

        button.innerHTML = copyIcon;

    });


    // ========================================
    // HIỂN THỊ THÔNG BÁO TOAST
    // ========================================

    function showToast(message) {

        clearTimeout(toastTimer);

        copyToast.textContent = message;

        copyToast.classList.add('active');

        toastTimer = setTimeout(function () {

            copyToast.classList.remove('active');

        }, 1600);

    }


    // ========================================
    // CHỨC NĂNG SAO CHÉP
    // ========================================

    copyButtons.forEach(function (button) {

        button.addEventListener('click', async function () {

            const value = button.dataset.copy;

            try {

                await navigator.clipboard.writeText(value);

                showToast('Đã sao chép');

            } catch (error) {

                showToast('Không thể sao chép');

            }

        });

    });


    // ========================================
    // HÀM HIỂN THỊ MODAL
    // ========================================

    function showModal(title, message) {

        modalTitle.textContent = title;

        modalMessage.textContent = message;

        if (!detailModal.open) {

            detailModal.showModal();

        }

    }


    // ========================================
    // THÔNG TIN GIÁ
    // ========================================

    priceInfo.addEventListener('click', function () {

        showModal(
            'Thông tin giá',
            'Giá USDT hiển thị là dữ liệu minh họa phục vụ bài tập.'
        );

    });


    // ========================================
    // BLOCKCHAIN EXPLORER
    // ========================================

    explorerButton.addEventListener('click', function () {

        showModal(
            'Blockchain explorer',
            'Đây là giao dịch mô phỏng, không có giao dịch tương ứng trên blockchain.'
        );

    });


    // ========================================
    // HỖ TRỢ GIAO DỊCH
    // ========================================

    supportButton.addEventListener('click', function () {

        showModal(
            'Thông tin giao dịch',
            'Giao dịch blockchain thật cần được xác nhận trên mạng lưới. Trang này chỉ minh họa giao diện chi tiết rút tiền.'
        );

    });


    // ========================================
    // ĐÓNG MODAL
    // ========================================

    detailModal.addEventListener('click', function (event) {

        if (event.target === detailModal) {

            detailModal.close();

        }

    });

});
