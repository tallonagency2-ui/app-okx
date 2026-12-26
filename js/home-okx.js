const paths = {
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 2 21 6v6c0 5-5 9-9 10-4-1-9-5-9-10V6Z"/><path d="m12 5 6 3v4c0 3-3 6-6 7-3-1-6-4-6-7V8Z"/>',
    history: '<path d="M13 21H4V3h13v5M7 7h6M7 11h3"/><circle cx="17" cy="16" r="5"/><path d="M17 13v3l2 1"/>',
    deposit: '<path d="M12 2v13m-5-5 5 5 5-5M4 7a10 10 0 1 0 16 0"/>',
    withdraw: '<path d="M12 16V3m-5 5 5-5 5 5M4 7a10 10 0 1 0 16 0"/>',
    transfer: '<path d="M3 8h17l-5-5M21 16H4l5 5"/>',
    earn: '<path d="M12 21V10C12 5 17 4 21 4v6c0 4-4 6-9 6M12 17C5 17 3 14 3 9h4c3 0 5 2 5 5"/>',
    sliders: '<path d="M2 6h20M2 18h20"/><circle cx="15" cy="6" r="3" fill="white"/><circle cx="8" cy="18" r="3" fill="white"/>',
    fund: '<path d="M8 3h8l-3 5c5 2 7 7 6 12H5c-1-5 1-10 6-12Z"/><circle cx="12" cy="14" r="2"/>',
    logo: '<path fill="currentColor" stroke="none" d="M2 2h7v7H2zM15 2h7v7h-7zM9 9h6v6H9zM2 15h7v7H2zM15 15h7v7h-7z"/>',
    compass: '<path fill="currentColor" stroke="none" d="m2 2 15 5 5 15-15-5Z"/><path fill="white" stroke="none" d="m9 9 5 2-3 4Z"/>',
    orbit: '<circle cx="12" cy="12" r="8" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="14" ry="4" transform="rotate(-45 12 12)" stroke="white"/><circle cx="21" cy="3" r="4" fill="#df5651" stroke="white"/>',
    pie: '<path fill="currentColor" stroke="none" d="M11 1a11 11 0 1 0 11 13H11Z M14 1v10h10A11 11 0 0 0 14 1Z"/>',
    menu: '<path fill="currentColor" stroke="none" d="M2 2h4v4H2zM10 2h4v4h-4zM18 2h4v4h-4zM2 10h4v4H2zM10 10h4v4h-4zM18 10h4v4h-4zM2 18h4v4H2zM10 18h4v4h-4zM18 18h4v4h-4z"/>',
    panel: '<rect x="3" y="6" width="18" height="12"/><path d="M12 6v12"/>',
    card: '<path d="M3 8h18M9 19H3V3h18v16h-6M12 23V13m-3 3 3-3 3 3"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    scan: '<path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M6 12h12"/>'
};

// ==============================
// BIỂU TƯỢNG SVG
// ==============================

function renderIcons() {
    document.querySelectorAll('[data-icon]').forEach(element => {
        element.innerHTML = `
            <svg viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true">
                ${paths[element.dataset.icon] || ''}
            </svg>
        `;
    });
}

// ==============================
// DANH SÁCH COIN
// CHỈNH SỬA TỪNG IMG TẠI ĐÂY
// Dữ liệu minh họa, không phải giá trực tiếp
// ==============================

const coins = [
    // Bitcoin
    {
        name: 'BTC',
        img: '../img/btc.png',
        volume: '$171,43 Tr',
        price: '48.880,24',
        usd: '$59.182,26',
        change: '-0,24%'
    },

    // Ethereum
    {
        name: 'ETH',
        img: '../img/eth.png',
        volume: '$318,26 Tr',
        price: '1.570,51',
        usd: '$1.640,33',
        change: '-0,35%'
    },

    // OKB
    {
        name: 'OKX',
        img: '../img/okx.png',
        volume: '$3,12 Tr',
        price: '82,41',
        usd: '$82,3391',
        change: '-0,43%'
    },

    // Solana
    {
        name: 'SOL',
        img: '../img/sol.png',
        volume: '$21,98 Tr',
        price: '70,37',
        usd: '$70,3095',
        change: '-0,23%'
    },

    // Dogecoin
    {
        name: 'DOGE',
        img: '../img/doge.png',
        volume: '$9,16 Tr',
        price: '0,05643',
        usd: '$0,056381',
        change: '-0,58%'
    },

    // XRP
    {
        name: 'XRP',
        img: '../img/xrp.png',
        volume: '—',
        price: '0,938',
        usd: '—',
        change: '-0,20%'
    }
];

// ==============================
// KHAI BÁO PHẦN TỬ
// ==============================

const list = document.querySelector('#coins');
const search = document.querySelector('#search');
const modal = document.querySelector('#modal');

let category = 'Crypto';
let marketType = 'Spot';

// ==============================
// HIỂN THỊ MODAL
// ==============================

function showModal(title) {
    document.querySelector('#modal-title').textContent = title;
    modal.showModal();
}

// ==============================
// HIỂN THỊ VÀ LỌC DANH SÁCH COIN
// ==============================

function renderCoins() {
    const query = search.value.trim().toUpperCase();

    const results = category === 'Crypto' && marketType === 'Spot'
        ? coins.filter(coin => coin.name.includes(query))
        : [];

    list.innerHTML = results.map(coin => `
        <button class="coin" data-action="${coin.name} / USDT">

            <img src="${coin.img}" alt="${coin.name}">

            <span class="coin-name">
                <strong>
                    ${coin.name}<small> / USDT</small>
                </strong>
                <small>${coin.volume}</small>
            </span>

            <span class="coin-price">
                <strong>${coin.price}</strong>
                <small>${coin.usd}</small>
            </span>

            <span class="change">
                ${coin.change}
            </span>

        </button>
    `).join('');

    if (!results.length) {
        list.innerHTML = `
            <p class="empty">
                Không có dữ liệu minh họa trong mục này.
            </p>
        `;
    }
}

// ==============================
// ẨN VÀ HIỆN SỐ DƯ
// ==============================

let hidden = false;
const privacy = document.querySelector('#privacy');

privacy.addEventListener('click', () => {
    hidden = !hidden;

    document.querySelector('#balance').textContent =
        hidden ? '••••' : '5,99';

    privacy.setAttribute(
        'aria-label',
        hidden ? 'Hiện số dư' : 'Ẩn số dư'
    );
});

// ==============================
// CHỌN BUTTON
// ==============================

function selectButton(button, selector) {
    document.querySelectorAll(selector).forEach(item => {
        item.classList.toggle('selected', item === button);

        item.setAttribute(
            'aria-pressed',
            String(item === button)
        );
    });
}

// ==============================
// DANH SÁCH BANNER
// ==============================

const banners = [
    ['Khám phá crypto ›',
     'Tìm hiểu danh sách tài sản minh họa.'],

    ['Thị trường ›',
     'Theo dõi bảng giá mẫu trong bài tập.'],

    ['Danh mục ›',
     'Khám phá giao diện quản lý tài sản.'],

    ['Lợi thế onchain ›',
     'Thêm xu hướng, thanh khoản và tín hiệu ví vào chiến lược OKX.'],

    ['Tìm hiểu Web3 ›',
     'Khám phá các tính năng giao diện mô phỏng.']
];

// ==============================
// CHUYỂN ĐỔI BANNER
// ==============================

document.querySelectorAll('.dots button').forEach((button, index) => {
    button.addEventListener('click', () => {
        selectButton(button, '.dots button');

        document.querySelector('#banner-title').textContent =
            banners[index][0];

        document.querySelector('#banner-text').textContent =
            banners[index][1];

        document.querySelector('.banner').dataset.action =
            banners[index][0];
    });
});

// ==============================
// XỬ LÝ SỰ KIỆN CLICK
// ==============================

document.addEventListener('click', event => {
    const button = event.target.closest('button');

    if (!button) return;

    if (button.dataset.action) {
        showModal(button.dataset.action);
    }

    if (button.dataset.category) {
        category = button.dataset.category;

        selectButton(button, '[data-category]');
        renderCoins();
    }

    if (button.dataset.type) {
        marketType = button.dataset.type;

        selectButton(button, '[data-type]');
        renderCoins();
    }

    if (button.dataset.mode) {
        selectButton(button, '[data-mode]');

        if (button.dataset.mode === 'Web3') {
            showModal('Web3 — mô phỏng');
        }
    }
});

// ==============================
// TÌM KIẾM COIN
// ==============================

search.addEventListener('input', renderCoins);

// ==============================
// ĐÓNG MODAL
// ==============================

modal.addEventListener('click', event => {
    if (event.target === modal) {
        modal.close();
    }
});

// ==============================
// KHỞI TẠO GIAO DIỆN
// ==============================

renderIcons();
renderCoins();
