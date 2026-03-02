// Data Definition
const products = [
    // ストレートコーヒー
    { id: 'c1', name: 'コロンビア スプレモ', category: 'straight', price: 400, unit: '100g', desc: '良好な酸味・コク・飲み口がやわらかい', features: ['やわらか'] },
    { id: 'c2', name: 'ブラジルNO.2 #18', category: 'straight', price: 400, unit: '100g', desc: '適度な苦味・酸味を殆ど感じさせない中性的なコーヒー', features: ['コク'] },
    { id: 'c3', name: 'ブラジル ピーベリー', category: 'straight', price: 400, unit: '100g', desc: '1本の木から少量だけ取れる希少品、濃厚なコクと味わい', features: ['コク'] },
    { id: 'c4', name: 'メキシコ アンツラー', category: 'straight', price: 400, unit: '100g', desc: 'バランスの良い酸味と香りがあり、柔らかく上品な味わい', features: ['やわらか'] },
    { id: 'c5', name: 'モカ シダモG-4', category: 'straight', price: 400, unit: '100g', desc: '香りたつモカの柔らかい酸味', features: ['やわらか', '酸味'] },
    { id: 'c6', name: 'ホンジュラス ハイグロウン', category: 'straight', price: 400, unit: '100g', desc: 'クセのない柔らかい味', features: ['やわらか'] },
    { id: 'c7', name: 'エルサルバドル ブルボンSHB', category: 'straight', price: 400, unit: '100g', desc: '上品な香りと柔らかな味と優れたコク', features: ['やわらか', 'コク'] },
    { id: 'c8', name: 'ガテマラ SHB', category: 'straight', price: 400, unit: '100g', desc: '甘いコクと柔らかい酸味があり強い香り', features: ['コク'] },
    { id: 'c9', name: 'キリマンジャロAA', category: 'straight', price: 400, unit: '100g', desc: '力強い香り・コク・酸味が特徴', features: ['酸味'] },
    { id: 'c10', name: 'キリマンジャロ キポ', category: 'straight', price: 500, unit: '100g', desc: '厳選した地域で育てた、キリマンジャロの最高級品', features: ['酸味'] },
    { id: 'c11', name: 'ガテマラアンティグア ポルタル農園', category: 'straight', price: 500, unit: '100g', desc: '甘いコクと柔らかい酸味があり強い香り', features: ['コク', '酸味'] },
    { id: 'c12', name: 'トラジャ ママサ', category: 'straight', price: 500, unit: '100g', desc: 'コクのある柔らかな苦味と豊かな香り', features: ['コク', '苦味'] },
    { id: 'c13', name: 'マンデリンG-1', category: 'straight', price: 500, unit: '100g', desc: '酸味がなく、深みのあるコクと苦味', features: ['苦味', 'コク'] },
    { id: 'c14', name: 'ベトナム THA-1 ラダー農園', category: 'straight', price: 600, unit: '100g', desc: '果実感のような香りと酸味とコク', features: ['やわらか', 'コク'] },
    { id: 'c15', name: 'メキシコハニーチアバス', category: 'straight', price: 600, unit: '100g', desc: 'ブラウンシュガーを思わせる上質なフレーバーと後口の甘み', features: ['やわらか', 'コク'] },
    { id: 'c16', name: 'デカフェ', category: 'straight', price: 600, unit: '100g', desc: 'カフェインレスコーヒー', features: [] },

    // ブレンド
    { id: 'b1', name: 'やわらかブレンド', category: 'blend', price: 400, unit: '100g', desc: '大変飲みやすく香りの高いのが特徴', features: ['やわらか'] },
    { id: 'b2', name: 'ほろにがブレンド', category: 'blend', price: 400, unit: '100g', desc: '濃厚ながらも香りと酸味が特徴', features: ['コク'] },
    { id: 'b3', name: '濃厚ブレンド', category: 'blend', price: 400, unit: '100g', desc: '酸味がなく苦味のバランス、際立ったコクが特徴', features: ['苦味'] },
    { id: 'b4', name: 'モカブレンド', category: 'blend', price: 400, unit: '100g', desc: '香り高くまろやかな酸味が特徴', features: ['酸味'] },
    { id: 'b5', name: 'アイスブレンド', category: 'blend', price: 400, unit: '100g', desc: 'アイスコーヒー専用ブレンド', features: ['苦味'] },

    // ドリップ
    { id: 'd2', name: 'やわらかブレンド (5コ入)', category: 'drip', price: 550, unit: 'セット', desc: '一番人気やわらかブレンド、ラベルのデザインが豊富', features: [], noRoastGrind: true },
    { id: 'd3', name: 'バラエティパック (5種類)', category: 'drip', price: 650, unit: 'セット', desc: '様々な味の5種類のコーヒーを楽しめる', features: [], noRoastGrind: true },
    { id: 'd4', name: 'アイスブレンド (4コ入)', category: 'drip', price: 500, unit: 'セット', desc: '一杯から淹れやすいドリップバック', features: [], noRoastGrind: true },
    { id: 'set1', name: 'やさしさセット', category: 'drip', price: 1200, unit: 'セット', desc: '', features: [], noRoastGrind: true },
    { id: 'set2', name: 'たのしみセット', category: 'drip', price: 1200, unit: 'セット', desc: '', features: [], noRoastGrind: true },
    { id: 'set3', name: 'くつろぎセット', category: 'drip', price: 1300, unit: 'セット', desc: '', features: [], noRoastGrind: true }
];

const roastOptions = [
    { value: 'light', label: '①浅煎り' },
    { value: 'medium', label: '②中煎り' },
    { value: 'dark', label: '③深煎り' },
    { value: 'omakase', label: '④おまかせ' }
];

const grindOptionsMap = {
    'paper': '①ペーパー用',
    'nel': '②ネル用',
    'espresso': '③エスプレッソ用',
    'siphon': '④サイフォン用',
    'beans': '⑤豆のまま'
};

const packageOptions = [
    { id: 'p1', label: '100g × 1袋 (小袋 1個)', multiplier: 1 },
    { id: 'p2', label: '200g × 1袋 (小袋 1個)', multiplier: 2 },
    { id: 'p3', label: '100g × 2袋 (小袋 2個)', multiplier: 2 },
    { id: 'p4', label: '300g × 1袋 (大袋 1個)', multiplier: 3 },
    { id: 'p5', label: '500g × 1袋 (大袋 1個)', multiplier: 5 }
];

// Application State
let cart = [];
let currentCategory = 'straight';

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const tabs = document.querySelectorAll('.tab-btn');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const checkoutModal = document.getElementById('checkout-modal');
const successModal = document.getElementById('success-modal');
const closeButtons = document.querySelectorAll('.close-modal');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const totalPriceEl = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const backToCartBtn = document.getElementById('back-to-cart-btn');
const submitOrderBtn = document.getElementById('submit-order-btn');
const deliveryMethodSelect = document.getElementById('delivery-method');
const addressGroup = document.getElementById('address-group');
const addressInput = document.getElementById('address');
const orderForm = document.getElementById('order-form');

// Initialization
function init() {
    renderProducts();
    setupEventListeners();

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
}

// Render Products based on category
function renderProducts() {
    productsGrid.innerHTML = '';
    const filtered = products.filter(p => p.category === currentCategory);
    const template = document.getElementById('product-card-template');

    filtered.forEach(product => {
        const clone = template.content.cloneNode(true);
        const card = clone.querySelector('.product-card');

        // Basic Info
        clone.querySelector('.product-name').textContent = product.name;
        clone.querySelector('.product-price').textContent = `¥${product.price} / ${product.unit}`;
        clone.querySelector('.product-desc').textContent = product.desc;

        // Features
        const featuresContainer = clone.querySelector('.product-features');
        product.features.forEach(f => {
            const span = document.createElement('span');
            span.classList.add('feature-tag');
            span.textContent = f;
            featuresContainer.appendChild(span);
        });

        // Hide Roast/Grind/Package options for specific items
        if (product.noRoastGrind) {
            clone.querySelector('.roaster-group').style.display = 'none';
            clone.querySelector('.grind-group').style.display = 'none';
            clone.querySelector('.package-group').style.display = 'none';
        } else {
            // Generate Roast Options
            const roastContainer = clone.querySelector('.roast-options');
            roastOptions.forEach((opt, idx) => {
                const isChecked = idx === 1 ? 'checked' : ''; // Default to medium
                const html = `
                    <label class="radio-pill">
                        <input type="radio" name="roast-${product.id}" value="${opt.value}" ${isChecked}>
                        <span class="pill-label">${opt.label}</span>
                    </label>
                `;
                roastContainer.insertAdjacentHTML('beforeend', html);
            });

            // Generate Package Options
            const packageSelect = clone.querySelector('.package-select');
            packageOptions.forEach(opt => {
                const option = document.createElement('option');
                option.value = opt.id;
                option.textContent = opt.label;
                packageSelect.appendChild(option);
            });
        }

        // Setup Quantity Controls
        const qtyInput = clone.querySelector('.qty-input');
        const priceBtnSpan = clone.querySelector('.add-price');

        if (product.unit !== '100g') {
            clone.querySelector('.qty-unit').textContent = product.unit;
        }

        const updateBtnPrice = () => {
            const qty = parseInt(qtyInput.value) || 1;
            let weightMultiplier = 1;
            if (!product.noRoastGrind) {
                const pkgId = card.querySelector('.package-select').value;
                weightMultiplier = packageOptions.find(o => o.id === pkgId)?.multiplier || 1;
            }
            priceBtnSpan.textContent = `¥${product.price * weightMultiplier * qty}`;
        };

        // Re-update price when package changes
        if (!product.noRoastGrind) {
            clone.querySelector('.package-select').addEventListener('change', updateBtnPrice);
        }

        updateBtnPrice();

        clone.querySelector('.minus').addEventListener('click', () => {
            if (qtyInput.value > 1) { qtyInput.value--; updateBtnPrice(); }
        });
        clone.querySelector('.plus').addEventListener('click', () => {
            if (qtyInput.value < 99) { qtyInput.value++; updateBtnPrice(); }
        });
        qtyInput.addEventListener('change', () => {
            if (qtyInput.value < 1) qtyInput.value = 1;
            updateBtnPrice();
        });

        // Add to Cart Action
        clone.querySelector('.btn-add-cart').addEventListener('click', () => {
            const qty = parseInt(qtyInput.value);
            let roast = null;
            let grind = null;
            let packageId = null;

            if (!product.noRoastGrind) {
                const selectedRoast = card.querySelector(`input[name="roast-${product.id}"]:checked`);
                roast = selectedRoast ? selectedRoast.value : 'medium';
                grind = card.querySelector('.grind-select').value;
                packageId = card.querySelector('.package-select').value;
            }

            addToCart(product, qty, roast, grind, packageId);

            // Visual feedback
            const btn = card.querySelector('.btn-add-cart');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> 追加しました';
            btn.style.backgroundColor = 'var(--color-success)';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                updateBtnPrice(); // restore price text
            }, 1000);
        });

        productsGrid.appendChild(clone);
    });
}

// Cart Management
function addToCart(product, qty, roast, grind, packageId) {
    // Determine unique signature for item merging
    const cartItemId = `${product.id}-${roast || 'none'}-${grind || 'none'}-${packageId || 'none'}`;

    const existingIdx = cart.findIndex(item => item.cartId === cartItemId);
    if (existingIdx > -1) {
        cart[existingIdx].qty += qty;
    } else {
        cart.push({
            cartId: cartItemId,
            product: product,
            qty: qty,
            roast: roast,
            grind: grind,
            packageId: packageId
        });
    }

    updateCartUI();

    // Bump animation
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth; // trigger reflow
    cartCount.classList.add('bump');
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    updateCartUI();
}

// Calculate item price
function calculateItemPrice(item) {
    let weightMultiplier = 1;
    if (item.packageId) {
        weightMultiplier = packageOptions.find(o => o.id === item.packageId)?.multiplier || 1;
    }

    let unitPrice = item.product.price * weightMultiplier;
    let total = unitPrice * item.qty;

    return {
        unitPrice,
        total,
        finalTotal: total
    };
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    // Update Modal List
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty-msg"><i class="fa-solid fa-cart-arrow-down fa-2x mb-2" style="color: #ccc;"></i><p>カートは空です。</p></div>';
        checkoutBtn.disabled = true;
        subtotalEl.textContent = '¥0';
        totalPriceEl.textContent = '¥0';
        return;
    }

    checkoutBtn.disabled = false;
    let subtotal = 0;

    cart.forEach(item => {
        const { finalTotal } = calculateItemPrice(item);
        subtotal += finalTotal;

        let optionsText = '';
        if (!item.product.noRoastGrind) {
            const roastLabel = roastOptions.find(o => o.value === item.roast)?.label || '';
            const grindLabel = grindOptionsMap[item.grind] || '';
            const packageLabel = packageOptions.find(o => o.id === item.packageId)?.label || '';
            optionsText = `${roastLabel} / ${grindLabel}<br><small>${packageLabel}</small>`;
        }

        const html = `
            <div class="cart-item">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.product.name}</div>
                    <div class="cart-item-options">${optionsText}</div>
                </div>
                <div class="cart-item-price-qty">
                    <div class="item-total-price">¥${finalTotal}</div>
                    <button class="remove-item" onclick="removeFromCart('${item.cartId}')"><i class="fa-solid fa-trash"></i> 削除</button>
                </div>
            </div>
        `;
        cartItemsContainer.insertAdjacentHTML('beforeend', html);
    });

    subtotalEl.textContent = `¥${subtotal}`;
    totalPriceEl.textContent = `¥${subtotal}`; // In this app, tax is included and shipping is handled separately via text
}

// Event Listeners
function setupEventListeners() {
    // Tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            renderProducts();
        });
    });

    // Modals
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            cartModal.classList.remove('active');
            checkoutModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close on backdrop click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Checkout Flow
    checkoutBtn.addEventListener('click', () => {
        cartModal.classList.remove('active');
        checkoutModal.classList.add('active');
    });

    backToCartBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
        cartModal.classList.add('active');
    });

    // Form logic
    deliveryMethodSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val === 'delivery-cash' || val === 'shipping-bank') {
            addressGroup.classList.remove('hidden');
            addressInput.required = true;
        } else {
            addressGroup.classList.add('hidden');
            addressInput.required = false;
        }
    });

    submitOrderBtn.addEventListener('click', () => {
        if (orderForm.checkValidity()) {
            submitOrder();
        } else {
            orderForm.reportValidity();
        }
    });

    document.getElementById('close-success-btn').addEventListener('click', () => {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset App State
        cart = [];
        updateCartUI();
        orderForm.reset();
        addressGroup.classList.add('hidden');
    });
}

// Order Submission via EmailJS
async function submitOrder() {
    const formData = new FormData(orderForm);
    const customerEmail = formData.get('email');
    const customerName = formData.get('name');
    const deliveryMethod = document.getElementById('delivery-method').options[deliveryMethodSelect.selectedIndex].text;
    const orderTotal = totalPriceEl.textContent;

    // Generate order summary text for email
    const itemsListText = cart.map(item => {
        const { finalTotal } = calculateItemPrice(item);
        let optionsText = '';
        if (!item.product.noRoastGrind) {
            const roastLabel = roastOptions.find(o => o.value === item.roast)?.label || '';
            const grindLabel = grindOptionsMap[item.grind] || '';
            const packageLabel = packageOptions.find(o => o.id === item.packageId)?.label || '';
            optionsText = ` (${roastLabel} / ${grindLabel} / ${packageLabel})`;
        }
        return `・${item.product.name}${optionsText} x ${item.qty}個 ＝ ${finalTotal}円`;
    }).join('\n');

    // Generate HTML for success UI
    const itemsListHtml = cart.map(item => {
        const { finalTotal } = calculateItemPrice(item);
        return `<li>${item.product.name} x ${item.qty} (${finalTotal}円)</li>`;
    }).join('');

    const submitBtn = document.getElementById('submit-order-btn');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 送信中...';
    submitBtn.disabled = true;

    try {
        // --- EmailJS 送信処理 ---
        // ※以下の YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, YOUR_TEMPLATE_ID 等はEmailJSの管理画面から取得して書き換えてください。
        const PUBLIC_KEY = "EpEqVyqxp7Uxed6DV"; // ここをEmailJSのPublic Keyに変更
        const SERVICE_ID = "service_jwi8ogf"; // ここをService IDに変更
        // Template ID 1: 店舗用（akatonnbokimura@yahoo.ne.jp行き）
        const ADMIN_TEMPLATE_ID = "template_wxol6t9";
        // Template ID 2: お客様確認用（入力されたメールアドレス行き）
        const CUSTOMER_TEMPLATE_ID = "template_94nao5y";

        const templateParams = {
            customer_email: customerEmail,
            email: customerEmail, // フォールバックとして {{email}} にも対応
            customer_name: customerName,
            customer_phone: formData.get('phone'),
            delivery_method: deliveryMethod,
            customer_address: formData.get('address') || 'なし',
            pickup_datetime: `${formData.get('date')} ${formData.get('time')}`,
            order_items: itemsListText,
            order_total: orderTotal,
            shop_phone: "072-771-4790"
        };

        if (PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
            emailjs.init(PUBLIC_KEY);
            // 1. 店舗への注文通知メール送信
            await emailjs.send(SERVICE_ID, ADMIN_TEMPLATE_ID, templateParams);

            // 2. お客様への注文確認メール送信
            // ※お客様用テンプレートでは、EmailJS側で「To Email」に {{customer_email}} を設定してください
            await emailjs.send(SERVICE_ID, CUSTOMER_TEMPLATE_ID, templateParams);
        } else {
            // EmailJSが設定されていない場合はモックとして動作
            console.warn("EmailJSが設定されていません。モックとして動作します。");
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        const detailsHtml = `
            <p><strong>お名前:</strong> ${customerName} 様</p>
            <p><strong>メール:</strong> ${customerEmail}</p>
            <p><strong>お渡し日時:</strong> ${formData.get('date')} ${formData.get('time')}</p>
            <p><strong>引き渡し方法:</strong> ${deliveryMethod}</p>
            <p><strong>注文内容:</strong></p>
            <ul style="padding-left: 20px; text-align: left; margin-bottom: 10px;">
                ${itemsListHtml}
            </ul>
            <p><strong>合計:</strong> ${orderTotal}</p>
        `;

        document.getElementById('success-details').innerHTML = detailsHtml;

        checkoutModal.classList.remove('active');
        successModal.classList.add('active');

    } catch (error) {
        console.error("メール送信エラー:", error);
        alert("注文の送信に失敗しました。時間をおいてから再度お試しください。\\n" + (error.text || ""));
    } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
}

// Start app
document.addEventListener('DOMContentLoaded', init);
