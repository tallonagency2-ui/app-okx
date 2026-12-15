
// ========================================
// CHỜ HTML TẢI HOÀN TẤT
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    // Khai báo danh sách mạng
    const networkItems = document.querySelectorAll('.network-item');

    // Khai báo nút tìm hiểu thêm
    const learnMore = document.querySelector('#learnMore');

    // Khai báo Modal
    const networkModal = document.querySelector('#networkModal');

    const modalTitle = document.querySelector('#modalTitle');

    const modalMessage = document.querySelector('#modalMessage');


    // ========================================
    // HÀM HIỂN THỊ MODAL
    // ========================================

    function showModal(title, message) {

        if (!networkModal || !modalTitle || !modalMessage) {

            return;

        }

        modalTitle.textContent = title;

        modalMessage.textContent = message;

        if (!networkModal.open) {

            networkModal.showModal();

        }

    }


    // ========================================
    // XỬ LÝ KHI CHỌN MẠNG
    // ========================================

    networkItems.forEach(function (item) {

        item.addEventListener('click', function () {

            const networkName = item.dataset.network;

            showModal(
                networkName,
                'Bạn đã chọn mạng ' + networkName +
                '. Đây là giao diện mô phỏng phục vụ bài tập.'
            );

        });

    });


    // ========================================
    // TÌM HIỂU THÊM
    // ========================================

    if (learnMore) {

        learnMore.addEventListener('click', function () {

            showModal(
                'Hướng dẫn chọn mạng',
                'Mạng lưới gửi và nhận phải trùng khớp. ' +
                'Chọn sai mạng có thể dẫn đến mất tài sản. ' +
                'Trang này chỉ dùng để mô phỏng giao diện.'
            );

        });

    }


    // ========================================
    // ĐÓNG MODAL KHI NHẤN BÊN NGOÀI
    // ========================================

    if (networkModal) {

        networkModal.addEventListener('click', function (event) {

            if (event.target === networkModal) {

                networkModal.close();

            }

        });

    }


    // ========================================
    // KIỂM TRA JAVASCRIPT
    // ========================================

    console.log('Trang chọn mạng đã tải thành công.');

});
networkItems.forEach(function (item) {

    item.addEventListener('click', function () {

        const networkName = item.dataset.network;

        if (networkName === 'Tron (TRC20)') {

            window.location.href = './qr.html';

            return;

        }

        showModal(
            networkName,
            'Bạn đã chọn mạng ' + networkName
        );

    });

});