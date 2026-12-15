
// ========================================
// CHỜ HTML TẢI HOÀN TẤT
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    const copyAddress = document.querySelector('#copyAddress');

    const walletAddress = document.querySelector('#walletAddress');

    const copyToast = document.querySelector('#copyToast');

    const accountButton = document.querySelector('#accountButton');

    const accountName = document.querySelector('#accountName');

    const accountSheet = document.querySelector('#accountSheet');

    const sheetOverlay = document.querySelector('#sheetOverlay');

    const accountOptions = document.querySelectorAll('.account-option');

    const phone = document.querySelector('.phone');

    const qrModal = document.querySelector('#qrModal');

    const modalTitle = document.querySelector('#modalTitle');

    const modalMessage = document.querySelector('#modalMessage');

    const moreButton = document.querySelector('#moreButton');

    const addressInfo = document.querySelector('#addressInfo');

    const contractButton = document.querySelector('#contractButton');

    let toastTimer;


    // ========================================
    // HIỂN THỊ TOAST
    // ========================================

    function showToast(message) {

        clearTimeout(toastTimer);

        copyToast.textContent = message;

        copyToast.classList.add('active');

        toastTimer = setTimeout(function () {

            copyToast.classList.remove('active');

        }, 1800);

    }


    // ========================================
    // SAO CHÉP ĐỊA CHỈ MẪU
    // ========================================

    copyAddress.addEventListener('click', async function () {

        const address = walletAddress.textContent.trim();

        try {

            await navigator.clipboard.writeText(address);

            showToast('Đã sao chép địa chỉ mẫu');

        } catch (error) {

            showToast('Không thể sao chép');

        }

    });


    // ========================================
    // MỞ BOTTOM SHEET
    // ========================================

    function openAccountSheet() {

        accountSheet.inert = false;

        accountSheet.classList.add('active');

        sheetOverlay.classList.add('active');

        accountSheet.setAttribute('aria-hidden', 'false');

        document.body.classList.add('sheet-open');

        accountButton.setAttribute('aria-expanded', 'true');

        accountSheet.querySelector('.selected').focus();

        phone.inert = true;

    }


    // ========================================
    // ĐÓNG BOTTOM SHEET
    // ========================================

    function closeAccountSheet() {

        phone.inert = false;

        accountButton.focus();

        accountSheet.classList.remove('active');

        sheetOverlay.classList.remove('active');

        accountSheet.setAttribute('aria-hidden', 'true');

        document.body.classList.remove('sheet-open');

        accountButton.setAttribute('aria-expanded', 'false');

        accountSheet.inert = true;

    }


    // Nhấn chọn tài khoản
    accountButton.addEventListener('click', openAccountSheet);


    // Nhấn bên ngoài để đóng
    sheetOverlay.addEventListener('click', closeAccountSheet);


    // ========================================
    // CHỌN LOẠI TÀI KHOẢN
    // ========================================

    accountOptions.forEach(function (option) {

        option.addEventListener('click', function () {

            const selectedAccount = option.dataset.account;

            accountName.textContent = selectedAccount;

            accountOptions.forEach(function (item) {

                item.classList.remove('selected');

            });

            option.classList.add('selected');

            closeAccountSheet();

        });

    });


    // ========================================
    // MODAL THÔNG TIN
    // ========================================

    function showModal(title, message) {

        modalTitle.textContent = title;

        modalMessage.textContent = message;

        if (!qrModal.open) {

            qrModal.showModal();

        }

    }


    // ========================================
    // THÔNG TIN TỪNG DANH MỤC
    // ========================================

    const information = {

        minimum: {

            title: 'Tiền nạp tối thiểu',

            message: '1 USDT là giá trị minh họa trong giao diện bài tập.'

        },

        arrival: {

            title: 'Thời gian nhận tiền',

            message: 'Thời gian hiển thị là dữ liệu mô phỏng.'

        },

        withdraw: {

            title: 'Thời gian có thể rút',

            message: 'Thời gian hiển thị không đại diện cho giao dịch thật.'

        }

    };


    document.querySelectorAll('[data-info]').forEach(function (button) {

        button.addEventListener('click', function () {

            const item = information[button.dataset.info];

            if (item) {

                showModal(item.title, item.message);

            }

        });

    });


    // ========================================
    // THÔNG TIN ĐỊA CHỈ
    // ========================================

    addressInfo.addEventListener('click', function () {

        showModal(
            'Địa chỉ mẫu',
            'Địa chỉ và mã QR chỉ phục vụ mô phỏng, không thể nhận tiền.'
        );

    });


    // ========================================
    // HỢP ĐỒNG TOKEN
    // ========================================

    contractButton.addEventListener('click', function () {

        showModal(
            'Hợp đồng token',
            'Thông tin hợp đồng trong trang này là dữ liệu mẫu.'
        );

    });


    // ========================================
    // NÚT BA CHẤM
    // ========================================

    moreButton.addEventListener('click', function () {

        showModal(
            'Tùy chọn',
            'Trang nạp USDT mô phỏng phục vụ bài tập lập trình.'
        );

    });


    // ========================================
    // ĐÓNG MODAL KHI NHẤN BÊN NGOÀI
    // ========================================

    qrModal.addEventListener('click', function (event) {

        if (event.target === qrModal) {

            qrModal.close();

        }

    });


    // ========================================
    // NHẤN ESC ĐỂ ĐÓNG BOTTOM SHEET
    // ========================================

    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            accountSheet.classList.contains('active')
        ) {

            closeAccountSheet();

        }

    });


    console.log('Trang QR đã tải thành công.');

});
