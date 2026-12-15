
// ========================================
// CHỜ HTML TẢI HOÀN TẤT
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    // Khai báo phần tử
    const coinSearch = document.querySelector('#coinSearch');

    const clearSearch = document.querySelector('#clearSearch');

    const recentDeposit = document.querySelector('#recentDeposit');

    const coinItems = document.querySelectorAll('.coin-item');

    const recentCoins = document.querySelectorAll('.recent-coin');

    const emptyResult = document.querySelector('#emptyResult');

    const helpButton = document.querySelector('#helpButton');

    const historyButton = document.querySelector('#historyButton');

    const coinModal = document.querySelector('#coinModal');

    const modalTitle = document.querySelector('#modalTitle');

    const modalMessage = document.querySelector('#modalMessage');


    // ========================================
    // TÌM KIẾM CRYPTO
    // ========================================

    function filterCoins() {

        const keyword = coinSearch.value.trim().toLowerCase();

        let totalResult = 0;


        coinItems.forEach(function (item) {

            const symbol = item.dataset.symbol.toLowerCase();

            const name = item.dataset.name.toLowerCase();

            const isMatch =
                symbol.includes(keyword) ||
                name.includes(keyword);

            item.hidden = !isMatch;

            if (isMatch) {

                totalResult++;

            }

        });


        // Ẩn mục gần đây khi tìm kiếm
        recentDeposit.hidden = keyword.length > 0;


        // Hiển thị nút xóa
        clearSearch.hidden = keyword.length === 0;


        // Hiển thị khi không có kết quả
        emptyResult.hidden = totalResult > 0;

    }


    // Nhập nội dung tìm kiếm
    coinSearch.addEventListener('input', filterCoins);


    // ========================================
    // XÓA NỘI DUNG TÌM KIẾM
    // ========================================

    clearSearch.addEventListener('click', function () {

        coinSearch.value = '';

        filterCoins();

        coinSearch.focus();

    });


    // ========================================
    // HÀM MỞ THÔNG BÁO
    // ========================================

    function showModal(title, message) {

        modalTitle.textContent = title;

        modalMessage.textContent = message;

        coinModal.showModal();

    }


    // ========================================
    // CHỌN TÀI SẢN
    // ========================================
function selectCoin(symbol) {

    if (symbol === 'USDT') {

        window.location.href = './inter.html';

        return;

    }

    showModal(
        'Đã chọn ' + symbol,
        'Đây là chức năng lựa chọn tài sản mô phỏng.'
    );

}


    // Nhấn vào danh sách coin
    coinItems.forEach(function (item) {

        item.addEventListener('click', function () {

            const symbol = item.dataset.symbol;

            selectCoin(symbol);

        });

    });


    // Nhấn vào coin gần đây
    recentCoins.forEach(function (item) {

        item.addEventListener('click', function () {

            const symbol = item.dataset.symbol;

            selectCoin(symbol);

        });

    });


    // ========================================
    // NÚT TRỢ GIÚP
    // ========================================

    helpButton.addEventListener('click', function () {

        showModal(
            'Trợ giúp',
            'Bạn có thể tìm kiếm và lựa chọn tài sản trong danh sách crypto.'
        );

    });


    // ========================================
    // NÚT LỊCH SỬ
    // ========================================

    historyButton.addEventListener('click', function () {

        showModal(
            'Lịch sử',
            'Lịch sử giao dịch mô phỏng.'
        );

    });


    // ========================================
    // ĐÓNG MODAL KHI NHẤN BÊN NGOÀI
    // ========================================

    coinModal.addEventListener('click', function (event) {

        if (event.target === coinModal) {

            coinModal.close();

        }

    });

});
