// 1. Data for 20 Perfume Collections
const perfumes = [
    { name: "Ocean Mist", price: "$120", category: "Fresh", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300" },
    { name: "Midnight Rose", price: "$145", category: "Floral", img: "https://images.unsplash.com/photo-1563170351-be82bc888bb4?w=300" },
    { name: "Royal Oud", price: "$180", category: "Woody", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300" },
    { name: "Golden Amber", price: "$135", category: "Oriental", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300" },
    { name: "Velvet Vanilla", price: "$110", category: "Sweet", img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=300" },
    { name: "Cedar Sky", price: "$125", category: "Earthy", img: "https://images.unsplash.com/photo-1557170334-a7c3d4e24204?w=300" },
    { name: "Citrus Bloom", price: "$95", category: "Fresh", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300" },
    { name: "Dark Musk", price: "$160", category: "Spicy", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?w=300" },
    { name: "Desert Sand", price: "$140", category: "Warm", img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300" },
    { name: "Lunar Jasmine", price: "$130", category: "Floral", img: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?w=300" },
    { name: "Silver Birch", price: "$115", category: "Woody", img: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=300" },
    { name: "Petal Dance", price: "$105", category: "Floral", img: "https://images.unsplash.com/photo-1585120040315-2241b774ad0f?w=300" },
    { name: "Black Orchid", price: "$175", category: "Luxury", img: "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=300" },
    { name: "Wild Fern", price: "$90", category: "Green", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=300" },
    { name: "Saffron Night", price: "$155", category: "Exotic", img: "https://images.unsplash.com/photo-1608528577891-991f6d977bb0?w=300" },
    { name: "Arctic Ice", price: "$110", category: "Cold", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300" },
    { name: "Lavender Dream", price: "$85", category: "Calm", img: "https://images.unsplash.com/photo-1563170351-be82bc888bb4?w=300" },
    { name: "Tobacco Gold", price: "$190", category: "Bold", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300" },
    { name: "Mystic Wood", price: "$145", category: "Woody", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300" },
    { name: "Ebony Rose", price: "$165", category: "Rich", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?w=300" }
];

// 2. Logic to pick an item and save it for the Checkout page
function pickItem(name, price, img) {
    const selectedItem = {
        name: name,
        price: price,
        img: img,
        date: new Date().toLocaleDateString(),
        receiptId: "YAY-" + Math.floor(Math.random() * 1000000)
    };
    
    // Save to browser memory
    localStorage.setItem('pickedItem', JSON.stringify(selectedItem));
    
    // Redirect to checkout
    window.location.href = "checkout.html";
}

// 3. Render items on the Shop Page
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return; 

    grid.innerHTML = perfumes.map(perfume => `
        <div class="card">
            <img src="${perfume.img}" alt="${perfume.name}">
            <h3>${perfume.name}</h3>
            <p>${perfume.category}</p>
            <span class="price">${perfume.price}</span>
            <button class="add-to-cart" onclick="pickItem('${perfume.name}', '${perfume.price}', '${perfume.img}')">
                Add to Basket
            </button>
        </div>
    `).join('');
}

// 4. Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.style.background = '#ffffff';
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.boxShadow = 'none';
    }
});

// 5. Checkout Page Logic (Receipt and Payment)
function loadReceipt() {
    const receiptDetails = document.getElementById('receipt-details');
    if (!receiptDetails) return;

    const item = JSON.parse(localStorage.getItem('pickedItem'));

    if (!item) {
        receiptDetails.innerHTML = "<p>No item selected. Please go back to the shop.</p>";
        return;
    }

    receiptDetails.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <img src="${item.img}" width="150" style="border-radius: 8px; margin-bottom: 10px;">
            <h3>${item.name}</h3>
            <p style="color: #D4AF37; font-weight: bold; font-size: 1.2rem;">${item.price}</p>
        </div>
        <div style="border-top: 1px dashed #ccc; padding-top: 15px; font-size: 0.9rem;">
            <p><strong>Receipt ID:</strong> ${item.receiptId}</p>
            <p><strong>Date:</strong> ${item.date}</p>
            <p><strong>Status:</strong> Pending Payment</p>
        </div>
    `;
}

// 6. Payment Redirect
function setupPaymentButton() {
    const payBtn = document.getElementById('pay-button');
    if (!payBtn) return;

    payBtn.addEventListener('click', () => {
        const item = JSON.parse(localStorage.getItem('pickedItem'));
        if (!item) {
            alert("Pick an item first!");
            return;
        }
        alert(`Proceeding to pay ${item.price} for ${item.name}...`);
        // Real Paystack Link replacement
        window.location.href = "https://paystack.com/pay/yayus-perfume";
    });
}

// 7. Initialize based on which page the user is on
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadReceipt();
    setupPaymentButton();
});
// Mobile Menu Logic
const hamburger = document.getElementById('hamburger');
const closeMenu = document.getElementById('close-menu');
const navLinks = document.getElementById('nav-links');

// Open Menu
if(hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.add('active');
    });
}

// Close Menu
if(closeMenu) {
    closeMenu.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
}

// Close menu automatically when a link is clicked
document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
const payButton = document.getElementById('pay-button');

if (payButton) {
    payButton.addEventListener('click', function() {
        // Get the total price from your cart element
        const totalAmount = document.getElementById('cart-total').innerText;
        
        // Create the custom message
        const message = `I like these products. The total is ${totalAmount}. How much is it? Can I get your account number for me to pay for it?`;
        
        // Encode the message for a URL
        const encodedMessage = encodeURIComponent(message);
        
        // Redirect to WhatsApp
        window.location.href = `https://wa.me/2349067458755?text=${encodedMessage}`;
    });
}