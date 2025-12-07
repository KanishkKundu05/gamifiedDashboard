// Configuration
const START_RUNWAY = 3400000000;
let currentRunway = START_RUNWAY;

// Item Data
const items = [
    { id: 'claude_max', name: 'Claude Code MAX plan', price: 200, img: 'images/claude-max.png', desc: '' },
    { id: 'nyu', name: 'NYU Intern', price: 7000, img: 'images/UnivStudent.png', desc: 'burns opus credits' },
    { id: 'soham', name: '10X Engineer', price: 1000000, img: 'images/sohamParekh.png', desc: 'Soham Parekh' },
    { id: 'lacroix', name: 'La Croix Pack', price: 4, img: 'https://via.placeholder.com/150?text=La+Croix' },
    { id: 'zyns', name: 'Zyns', price: 15, img: 'images/zyns.png' },
    { id: 'book', name: 'Zero to One', price: 15, img: 'https://via.placeholder.com/150?text=Zero+to+One' },
    { id: 'hoodie', name: 'Branded Hoodie', price: 30, img: 'https://via.placeholder.com/150?text=Hoodie' },
    { id: 'amc', name: 'AMC Stock', price: 32, img: 'https://via.placeholder.com/150?text=AMC' },
    { id: 'allbirds', name: 'Allbirds', price: 95, img: 'https://via.placeholder.com/150?text=Allbirds' },
    { id: 'vest', name: 'Patagonia Vest', price: 150, img: 'https://via.placeholder.com/150?text=Vest' },
    { id: 'airpods', name: 'Airpods', price: 200, img: 'https://via.placeholder.com/150?text=Airpods' },
    { id: 'erewhon', name: 'Erewhon Run', price: 210, img: 'https://via.placeholder.com/150?text=Erewhon' },
    { id: 'oura', name: 'Oura Ring', price: 400, img: 'https://via.placeholder.com/150?text=Oura' },
    { id: 'pebble', name: '18 Holes at Pebble', price: 550, img: 'https://via.placeholder.com/150?text=Golf' },
    { id: 'macbook', name: 'Macbook Pro', price: 1300, img: 'https://via.placeholder.com/150?text=Macbook' },
    { id: 'battery', name: 'Membership at The Battery', price: 2700, img: 'https://via.placeholder.com/150?text=Battery' },
    { id: 'mattress', name: 'Eight Sleep Mattress', price: 3000, img: 'https://via.placeholder.com/150?text=Mattress' },
    { id: 'wine', name: 'Screaming Eagle Wine', price: 4000, img: 'https://via.placeholder.com/150?text=Wine' },
    { id: 'hottub', name: 'Hot Tub', price: 6000, img: 'https://via.placeholder.com/150?text=Hot+Tub' },
    { id: 'efoil', name: 'Efoil Electric Surfboard', price: 12100, img: 'https://via.placeholder.com/150?text=Efoil' },
    { id: 'jetski', name: 'Jet Ski', price: 12500, img: 'https://via.placeholder.com/150?text=Jet+Ski' },
    { id: 'atv', name: 'ATV', price: 15000, img: 'https://via.placeholder.com/150?text=ATV' },
    { id: 'retreat', name: '10-day Silent Retreat', price: 20000, img: 'https://via.placeholder.com/150?text=Retreat' },
    { id: 'tickets', name: 'Warriors Season Tickets', price: 53000, img: 'https://via.placeholder.com/150?text=Tickets' },
    { id: 'bitcoin', name: 'Bitcoin', price: 55000, img: 'https://via.placeholder.com/150?text=Bitcoin' },
    { id: 'intern', name: 'Social Media Intern', price: 60000, img: 'https://via.placeholder.com/150?text=Intern' },
    { id: 'tesla', name: 'Tesla', price: 100000, img: 'https://via.placeholder.com/150?text=Tesla' },
    { id: 'hamptons', name: 'Summer Rental in Hamptons', price: 125000, img: 'https://via.placeholder.com/150?text=Hamptons' },
    { id: 'cryptopunk', name: 'Cryptopunk', price: 150000, img: 'https://via.placeholder.com/150?text=Punk' },
    { id: 'engineer', name: 'Senior Engineer', price: 200000, img: 'https://via.placeholder.com/150?text=Dev' },
    { id: 'ferrari', name: 'Ferrari', price: 255000, img: 'https://via.placeholder.com/150?text=Ferrari' },
    { id: 'space', name: 'Trip to Space', price: 450000, img: 'https://via.placeholder.com/150?text=Space' },
    { id: 'gold', name: 'Gold Bar', price: 700000, img: 'https://via.placeholder.com/150?text=Gold' },
    { id: 'jet', name: 'Company Jet', price: 3000000, img: 'https://via.placeholder.com/150?text=Jet' },
    { id: 'home', name: 'Atherton Home', price: 28000000, img: 'https://via.placeholder.com/150?text=Home' },
];

// State
const cart = {}; // { itemId: quantity }

// DOM Elements
const catalogueGrid = document.getElementById('catalogue-grid');
const receiptItemsContainer = document.getElementById('receipt-items');
const receiptTotalEl = document.getElementById('receipt-total');
const runwayRemainingText = document.getElementById('runway-remaining-text');
const runwayProgress = document.getElementById('runway-progress');

// Helpers
const formatMoney = (amount) => {
    return '$' + amount.toLocaleString('en-US');
};

const getRunwayRemaining = () => {
    let spent = 0;
    for (const [id, qty] of Object.entries(cart)) {
        const item = items.find(i => i.id === id);
        if (item) {
            spent += item.price * qty;
        }
    }
    return START_RUNWAY - spent;
};

// Update UI
const updateUI = () => {
    const remaining = getRunwayRemaining();
    
    // Update Runway Bar
    runwayRemainingText.textContent = formatMoney(remaining);
    const percentage = (remaining / START_RUNWAY) * 100;
    runwayProgress.style.width = `${Math.max(0, percentage)}%`;
    
    // Change color based on remaining
    if (percentage < 20) {
        runwayProgress.style.backgroundColor = 'var(--neon-red)';
    } else {
        runwayProgress.style.backgroundColor = 'var(--neon-green)';
    }

    // Update Receipt
    receiptItemsContainer.innerHTML = '';
    let totalSpent = 0;
    
    Object.entries(cart).forEach(([id, qty]) => {
        if (qty > 0) {
            const item = items.find(i => i.id === id);
            if (item) {
                const itemTotal = item.price * qty;
                totalSpent += itemTotal;
                
                const el = document.createElement('div');
                el.className = 'receipt-item';
                el.innerHTML = `
                    <span>${qty} x ${item.name}</span>
                    <span>${formatMoney(itemTotal)}</span>
                `;
                receiptItemsContainer.appendChild(el);
            }
        }
    });
    
    receiptTotalEl.textContent = `Total ${formatMoney(totalSpent)}`;

    // Update Input Fields in Grid
    items.forEach(item => {
        const input = document.getElementById(`qty-${item.id}`);
        if (input) {
            input.value = cart[item.id] || 0;
        }
        
        // Disable buy buttons if no funds
        const buyBtn = document.getElementById(`buy-${item.id}`);
        const maxBtn = document.getElementById(`max-${item.id}`);
        
        if (buyBtn && maxBtn) {
            const canAfford = remaining >= item.price;
            const currentQty = cart[item.id] || 0;

            buyBtn.disabled = !canAfford;
            
            if (remaining <= 0) {
                buyBtn.disabled = true;
            }

            // Logic for RESET vs BUY MAX
            if (currentQty > 0 && !canAfford) {
                // Show RESET
                maxBtn.textContent = "RESET";
                maxBtn.disabled = false;
                maxBtn.onclick = () => resetItem(item.id);
                maxBtn.style.backgroundColor = "var(--neon-red)";
                maxBtn.style.color = "#fff";
            } else {
                // Show BUY MAX
                maxBtn.textContent = "BUY MAX";
                maxBtn.disabled = !canAfford;
                if (remaining <= 0) maxBtn.disabled = true; // explicitly disable if 0 remaining and not in reset mode
                
                maxBtn.onclick = () => buyMax(item.id);
                maxBtn.style.backgroundColor = "";
                maxBtn.style.color = "";
            }
        }
    });
};

// Side effect logic
const checkAndApplySideEffects = (id, addedAmount) => {
    if (addedAmount <= 0) return;
    
    if (id === 'soham' || id === 'nyu') {
        // Automatically add 10 Claude Code MAX plans per unit added
        const claudeMaxId = 'claude_max';
        const claudeMaxItem = items.find(i => i.id === claudeMaxId);
        if (!claudeMaxItem) return;

        const amountToAdd = 10 * addedAmount;
        const currentQty = cart[claudeMaxId] || 0;
        const remaining = getRunwayRemaining();
        
        // Check if we can afford the side effect
        if (remaining >= claudeMaxItem.price * amountToAdd) {
             cart[claudeMaxId] = currentQty + amountToAdd;
        } else {
             // If we can't afford all 10, add as many as possible?
             // Or just fail the side effect?
             // "10 claude max plans get added" - implies intent.
             // We'll add what we can afford.
             const maxAffordable = Math.floor(remaining / claudeMaxItem.price);
             if (maxAffordable > 0) {
                 cart[claudeMaxId] = currentQty + maxAffordable;
             }
        }
    }
};

// Actions
const buyItem = (id, amount = 1) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const currentQty = cart[id] || 0;
    const remaining = getRunwayRemaining();
    
    if (remaining >= item.price * amount) {
        cart[id] = currentQty + amount;
        // Check for side effects (after adding the item, but need to re-check runway inside side effect)
        checkAndApplySideEffects(id, amount);
        updateUI();
    }
};

const sellItem = (id, amount = 1) => {
    const currentQty = cart[id] || 0;
    if (currentQty >= amount) {
        cart[id] = currentQty - amount;
        updateUI();
    }
};

const updateQuantity = (id, newQty) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    
    const qty = parseInt(newQty);
    if (isNaN(qty) || qty < 0) return;

    // Check afford ability for increase
    const currentQty = cart[id] || 0;
    const diff = qty - currentQty;
    const remaining = getRunwayRemaining();
    
    if (diff > 0) {
        if (remaining >= item.price * diff) {
            cart[id] = qty;
            checkAndApplySideEffects(id, diff);
        } else {
            // Cap at max affordable
            const maxAffordable = Math.floor(remaining / item.price);
            cart[id] = currentQty + maxAffordable;
            // Side effect for the amount actually added
            if (maxAffordable > 0) {
                checkAndApplySideEffects(id, maxAffordable);
            }
        }
    } else {
        cart[id] = qty;
    }
    updateUI();
};

const buyMax = (id) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    
    const remaining = getRunwayRemaining();
    const maxAffordable = Math.floor(remaining / item.price);
    
    if (maxAffordable > 0) {
        cart[id] = (cart[id] || 0) + maxAffordable;
        checkAndApplySideEffects(id, maxAffordable);
        updateUI();
    }
};

const resetItem = (id) => {
    cart[id] = 0;
    updateUI();
};

const showGameOver = () => {
    const modal = document.getElementById('game-over-modal');
    const modalItemsList = document.getElementById('modal-items-list');
    
    // Populate items
    modalItemsList.innerHTML = '';
    Object.entries(cart).forEach(([id, qty]) => {
        if (qty > 0) {
            const item = items.find(i => i.id === id);
            if (item) {
                const row = document.createElement('div');
                row.className = 'modal-item-row';
                row.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="modal-item-img">
                    <span>${qty} x ${item.name}</span>
                `;
                modalItemsList.appendChild(row);
            }
        }
    });

    modal.classList.remove('hidden');
};

const bragToTwitter = () => {
    const startupName = document.getElementById('modal-startup-name').textContent;
    
    const purchasedItems = Object.entries(cart)
        .filter(([_, qty]) => qty > 0)
        .map(([id, qty]) => {
            const item = items.find(i => i.id === id);
            return `${qty} ${item.name}`;
        });
    
    let itemsText = purchasedItems.join(', ');
    if (itemsText.length > 200) {
        itemsText = itemsText.substring(0, 197) + '...';
    }

    const text = `${startupName} IS NOW BANKRUPT THANKS TO YOUR BRILLIANT PURCHASES OF: ${itemsText}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    
    window.open(url, '_blank');
};

const restartGame = () => {
    for (const key in cart) delete cart[key];
    document.getElementById('game-over-modal').classList.add('hidden');
    updateUI();
};

// Initialization
const init = () => {
    catalogueGrid.innerHTML = items.map(item => `
        <div class="item-card">
            <div class="item-image-container">
                <img src="${item.img}" alt="${item.name}" class="item-image">
            </div>
            <div class="item-name">${item.name}</div>
            ${item.desc ? `<div class="item-desc">${item.desc}</div>` : ''}
            <div class="item-price">${formatMoney(item.price)}</div>
            <div class="item-controls">
                <button class="btn-control sell" onclick="sellItem('${item.id}')" ${item.price > START_RUNWAY ? 'disabled' : ''}>-</button>
                <input type="number" class="item-quantity" id="qty-${item.id}" value="0" 
                    onchange="updateQuantity('${item.id}', this.value)" min="0">
                <button class="btn-control buy" id="buy-${item.id}" onclick="buyItem('${item.id}')">+</button>
                <button class="btn-buy-max" id="max-${item.id}" onclick="buyMax('${item.id}')">BUY MAX</button>
            </div>
        </div>
    `).join('');

    // Expose functions to window for inline onclick handlers
    window.buyItem = buyItem;
    window.sellItem = sellItem;
    window.updateQuantity = updateQuantity;
    window.buyMax = buyMax;
    window.resetItem = resetItem;

    updateUI();

    // Event Listeners for Modal
    const shareBtn = document.getElementById('share-receipt-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', showGameOver);
    }

    const bragBtn = document.getElementById('brag-btn');
    if (bragBtn) {
        bragBtn.addEventListener('click', bragToTwitter);
    }

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', restartGame);
    }
};

document.addEventListener('DOMContentLoaded', init);
