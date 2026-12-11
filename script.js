const products = [
    // --- ETHNIC WEAR (20 Items) ---
    { id: 'e1', category: 'ethnic', name: 'Royal Blue Silk Saree', price: 120, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600' },
    { id: 'e2', category: 'ethnic', name: 'Embroidered Anarkali', price: 85, image: 'https://images.unsplash.com/photo-1583391733958-e0268846084e?auto=format&fit=crop&q=80&w=600' },
    { id: 'e3', category: 'ethnic', name: 'Festive Lehenga Choli', price: 150, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600' },
    { id: 'e4', category: 'ethnic', name: 'Cotton Printed Kurti', price: 35, image: 'https://images.unsplash.com/photo-1525286116712-41a42ca3a9cb?auto=format&fit=crop&q=80&w=600' },
    { id: 'e5', category: 'ethnic', name: 'Chiffon Bandhani Saree', price: 90, image: 'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&q=80&w=600' },
    { id: 'e6', category: 'ethnic', name: 'Gold Block Print Kurta', price: 45, image: 'https://images.unsplash.com/photo-1605369796016-6cbe2857e4e1?auto=format&fit=crop&q=80&w=600' },
    { id: 'e7', category: 'ethnic', name: 'Maroon Velvet Lehenga', price: 180, image: 'https://plus.unsplash.com/premium_photo-1664298521665-38500249219e?auto=format&fit=crop&q=80&w=600' },
    { id: 'e8', category: 'ethnic', name: 'Pink Georgette Sharara', price: 110, image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80&w=600' },
    { id: 'e9', category: 'ethnic', name: 'Banarasi Silk Dupatta', price: 40, image: 'https://images.unsplash.com/photo-1627916962047-66a9081e695d?auto=format&fit=crop&q=80&w=600' },
    { id: 'e10', category: 'ethnic', name: 'Yellow Haldi Outfit', price: 95, image: 'https://images.unsplash.com/photo-1632712613133-c283626e387c?auto=format&fit=crop&q=80&w=600' },
    { id: 'e11', category: 'ethnic', name: 'Teal Palazzo Set', price: 65, image: 'https://images.unsplash.com/photo-1679040177705-d8574d3d047b?auto=format&fit=crop&q=80&w=600' },
    { id: 'e12', category: 'ethnic', name: 'Brocade Blouse', price: 30, image: 'https://images.unsplash.com/photo-1631541819658-944265af196a?auto=format&fit=crop&q=80&w=600' },
    { id: 'e13', category: 'ethnic', name: 'Black & Gold Saree', price: 130, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600' },
    { id: 'e14', category: 'ethnic', name: 'Mirror Work Kurti', price: 50, image: 'https://images.unsplash.com/photo-1605369796016-6cbe2857e4e1?auto=format&fit=crop&q=80&w=600' },
    { id: 'e15', category: 'ethnic', name: 'Pastel Organza Saree', price: 105, image: 'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&q=80&w=600' },
    { id: 'e16', category: 'ethnic', name: 'Traditional Gown', price: 140, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600' },
    { id: 'e17', category: 'ethnic', name: 'Navratri Chaniya Choli', price: 160, image: 'https://plus.unsplash.com/premium_photo-1664298521665-38500249219e?auto=format&fit=crop&q=80&w=600' },
    { id: 'e18', category: 'ethnic', name: 'Linen Kurta Set', price: 55, image: 'https://images.unsplash.com/photo-1525286116712-41a42ca3a9cb?auto=format&fit=crop&q=80&w=600' },
    { id: 'e19', category: 'ethnic', name: 'Phulkari Dupatta', price: 25, image: 'https://images.unsplash.com/photo-1627916962047-66a9081e695d?auto=format&fit=crop&q=80&w=600' },
    { id: 'e20', category: 'ethnic', name: 'Designer Blouse', price: 35, image: 'https://images.unsplash.com/photo-1631541819658-944265af196a?auto=format&fit=crop&q=80&w=600' },

    // --- WESTERN WEAR (20 Items) ---
    { id: 'w1', category: 'western', name: 'Classic White Shirt', price: 45, image: 'https://images.unsplash.com/photo-1598532163257-ae3c9b2524d6?auto=format&fit=crop&q=80&w=600' },
    { id: 'w2', category: 'western', name: 'Little Black Dress', price: 89, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600' },
    { id: 'w3', category: 'western', name: 'High-Waist Jeans', price: 55, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600' },
    { id: 'w4', category: 'western', name: 'Denim Jacket', price: 65, image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600' },
    { id: 'w5', category: 'western', name: 'Floral Midi Dress', price: 75, image: 'images/product_dress.png' },
    { id: 'w6', category: 'western', name: 'Beige Trench Coat', price: 120, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600' },
    { id: 'w7', category: 'western', name: 'Crop Top Hoodie', price: 40, image: 'https://images.unsplash.com/photo-1456885284447-7dd4bb8720bf?auto=format&fit=crop&q=80&w=600' },
    { id: 'w8', category: 'western', name: 'Pleated Skirt', price: 48, image: 'https://images.unsplash.com/photo-1582142388030-4469fb74296d?auto=format&fit=crop&q=80&w=600' },
    { id: 'w9', category: 'western', name: 'Leather Pants', price: 80, image: 'https://images.unsplash.com/photo-1551163943-3f6a29e39454?auto=format&fit=crop&q=80&w=600' },
    { id: 'w10', category: 'western', name: 'Satin Slip Dress', price: 95, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600' },
    { id: 'w11', category: 'western', name: 'Boho Maxi Dress', price: 85, image: 'https://images.unsplash.com/photo-1617019114583-d5032023f272?auto=format&fit=crop&q=80&w=600' },
    { id: 'w12', category: 'western', name: 'Oversized Blazer', price: 110, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600' },
    { id: 'w13', category: 'western', name: 'Striped Jumpsuit', price: 70, image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&q=80&w=600' },
    { id: 'w14', category: 'western', name: 'Bodycon Dress', price: 60, image: 'https://images.unsplash.com/photo-1616891296541-118c7c919163?auto=format&fit=crop&q=80&w=600' },
    { id: 'w15', category: 'western', name: 'Wrap Top', price: 35, image: 'https://images.unsplash.com/photo-1551163943-3f6a29e39454?auto=format&fit=crop&q=80&w=600' },
    { id: 'w16', category: 'western', name: 'Pencil Skirt', price: 45, image: 'https://images.unsplash.com/photo-1582142388030-4469fb74296d?auto=format&fit=crop&q=80&w=600' },
    { id: 'w17', category: 'western', name: 'Office Trousers', price: 55, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600' },
    { id: 'w18', category: 'western', name: 'Evening Gown', price: 200, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600' },
    { id: 'w19', category: 'western', name: 'Chiffon Blouse', price: 50, image: 'https://images.unsplash.com/photo-1598532163257-ae3c9b2524d6?auto=format&fit=crop&q=80&w=600' },
    { id: 'w20', category: 'western', name: 'Vintage corset', price: 65, image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&q=80&w=600' },

    // --- CASUAL WEAR (20 Items) ---
    { id: 'c1', category: 'casual', name: 'Relaxed Fit Tee', price: 25, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600' },
    { id: 'c2', category: 'casual', name: 'Cotton Shorts', price: 30, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=600' },
    { id: 'c3', category: 'casual', name: 'Lounge Joggers', price: 40, image: 'https://images.unsplash.com/photo-1608234808393-0b213f8c6eb4?auto=format&fit=crop&q=80&w=600' },
    { id: 'c4', category: 'casual', name: 'Knitted Cardigan', price: 55, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600' },
    { id: 'c5', category: 'casual', name: 'Summer Sundress', price: 50, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600' },
    { id: 'c6', category: 'casual', name: 'Graphic Hoodie', price: 60, image: 'https://images.unsplash.com/photo-1456885284447-7dd4bb8720bf?auto=format&fit=crop&q=80&w=600' },
    { id: 'c7', category: 'casual', name: 'Leggings', price: 20, image: 'https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?auto=format&fit=crop&q=80&w=600' },
    { id: 'c8', category: 'casual', name: 'Tank Top Set', price: 25, image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&q=80&w=600' },
    { id: 'c9', category: 'casual', name: 'Casual Denim skirt', price: 45, image: 'https://images.unsplash.com/photo-1582142388030-4469fb74296d?auto=format&fit=crop&q=80&w=600' },
    { id: 'c10', category: 'casual', name: 'Polo Shirt', price: 35, image: 'https://images.unsplash.com/photo-1598532163257-ae3c9b2524d6?auto=format&fit=crop&q=80&w=600' },
    { id: 'c11', category: 'casual', name: 'Sleepwear Set', price: 45, image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&q=80&w=600' },
    { id: 'c12', category: 'casual', name: 'Sweatshirt', price: 50, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600' },
    { id: 'c13', category: 'casual', name: 'Casual Linen Pants', price: 55, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=600' },
    { id: 'c14', category: 'casual', name: 'Crop Sweater', price: 40, image: 'https://images.unsplash.com/photo-1456885284447-7dd4bb8720bf?auto=format&fit=crop&q=80&w=600' },
    { id: 'c15', category: 'casual', name: 'Basic White Tee', price: 20, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600' },
    { id: 'c16', category: 'casual', name: 'Activewear Jacket', price: 70, image: 'https://images.unsplash.com/photo-1551163943-3f6a29e39454?auto=format&fit=crop&q=80&w=600' },
    { id: 'c17', category: 'casual', name: 'Comfort Slippers', price: 15, image: 'https://images.unsplash.com/photo-1627916962047-66a9081e695d?auto=format&fit=crop&q=80&w=600' },
    { id: 'c18', category: 'casual', name: 'Capri Pants', price: 30, image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&q=80&w=600' },
    { id: 'c19', category: 'casual', name: 'Tie-Dye Shirt', price: 28, image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&q=80&w=600' },
    { id: 'c20', category: 'casual', name: 'Beach Kaftan', price: 45, image: 'https://images.unsplash.com/photo-1617019114583-d5032023f272?auto=format&fit=crop&q=80&w=600' },
];

document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Product Rendering ---
    const productGrid = document.getElementById('fashion-grid');
    const tabs = document.querySelectorAll('.tab-btn');

    function renderProducts(category) {
        if (!productGrid) return;

        productGrid.innerHTML = ''; // Clear existing
        const filtered = products.filter(p => p.category === category);

        // Add fade-in animation effect
        productGrid.style.opacity = '0';

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';

            // Eco Badge Logic
            let ecoBadge = '';
            let pts = Math.floor(p.price * 0.5); // 0.5 points per dollar
            if (p.category === 'ethnic' || p.category === 'casual') {
                ecoBadge = '<span class="eco-badge"><i class="fas fa-leaf"></i> Eco-Friendly</span>';
            }

            card.innerHTML = `
                <div class="product-image">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                    <div class="overlay">
                        <button class="btn-quick-view">Quick View</button>
                         <button class="btn-quick-view" style="margin-top:10px;" onclick="window.location.href='try-on.html'">Virtual Try-On</button>
                    </div>
                    ${ecoBadge}
                </div>
                <div class="product-info">
                    <div class="rating">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i>
                    </div>
                    <h4>${p.name}</h4>
                    <p class="price">$${p.price} <span class="reward-points">+${pts} pts</span></p>
                    
                    <div class="share-links">
                        <i class="fab fa-facebook-f"></i>
                        <i class="fab fa-instagram"></i>
                        <i class="fab fa-pinterest"></i>
                    </div>

                    <button class="btn btn-outline" style="font-size:0.8rem; padding: 5px 10px; margin: 10px 0;" onclick="openSizeModal()">Find My Size</button>
                    <button class="btn-add-cart">Add to Cart</button>
                </div>
             `;
            productGrid.appendChild(card);
        });

        setTimeout(() => {
            productGrid.style.opacity = '1';
        }, 300);


    }

    // Tab Switching Logic
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.getAttribute('data-target');

                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                renderProducts(category);
            });
        });

        // Initial Render
        renderProducts('ethnic');
    }

    // --- Common Logic ---

    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (navbar.style.display === 'block') {
                navbar.style.display = 'none';
            } else {
                navbar.style.display = 'block';
            }
        });
    }

    // 2. Countdown Timer (Home)
    const hoursEl = document.getElementById('hours');
    if (hoursEl) {
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        const deadline = new Date(Date.now() + 24 * 60 * 60 * 1000);

        function updateCountdown() {
            const now = new Date();
            const diff = deadline - now;
            if (diff <= 0) return;
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / (1000 * 60)) % 60);
            const s = Math.floor((diff / 1000) % 60);
            hoursEl.innerText = h < 10 ? '0' + h : h;
            minutesEl.innerText = m < 10 ? '0' + m : m;
            secondsEl.innerText = s < 10 ? '0' + s : s;
        }
        setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // 3. Carousel Logic
    const track = document.querySelector('.carousel-track');
    if (track) {
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');

        nextBtn.addEventListener('click', () => track.scrollBy({ left: 300, behavior: 'smooth' }));
        prevBtn.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
    }

    // 4. Cart Interaction (Helper to attach to new dynamic elements)
    // 4. Cart Interaction (Event Delegation)
    document.addEventListener('click', function (e) {
        if (e.target && e.target.classList.contains('btn-add-cart')) {
            const btn = e.target;
            const badge = document.querySelector('.badge');
            let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;

            cartCount++;
            localStorage.setItem('cartCount', cartCount);
            if (badge) badge.innerText = cartCount;

            const originalText = btn.innerText;
            btn.innerText = "Added!";
            btn.style.backgroundColor = "var(--rose-gold)";

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "var(--text-dark)";
            }, 2000);
        }
    });

    // Initial Badge Load
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.innerText = parseInt(localStorage.getItem('cartCount')) || 0;
    }

    // 5. Remove Items / Qty (Cart Page)
    const removeBtns = document.querySelectorAll('.cart-remove, .btn-remove-wishlist');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const item = this.closest('.cart-row') || this.closest('.product-card');
            if (item) {
                item.style.opacity = '0';
                setTimeout(() => item.remove(), 300);
            }
        });
    });

    const minusBtns = document.querySelectorAll('.minus');
    const plusBtns = document.querySelectorAll('.plus');

    minusBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const input = this.nextElementSibling;
            let val = parseInt(input.value);
            if (val > 1) input.value = val - 1;
        });
    });



    // --- LANGUAGE SUPPORT ---
    const langSelect = document.getElementById('lang-select');
    const translations = {
        'en': { 'Home': 'Home', 'Shop': 'Shop' },
        'es': { 'Home': 'Inicio', 'Shop': 'Tienda' },
        'fr': { 'Home': 'Accueil', 'Shop': 'Boutique' }
    };

    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            alert("Language changed to " + e.target.value.toUpperCase());
        });
    }

    // --- SMART SIZE MODAL LOGIC ---
    window.openSizeModal = function () {
        document.getElementById('size-modal').style.display = 'flex';
    }

    window.calculateSize = function () {
        const h = parseInt(document.getElementById('height-input').value);
        const w = parseInt(document.getElementById('weight-input').value);
        const res = document.getElementById('size-result');

        if (!h || !w) {
            res.innerText = "Please enter valid numbers.";
            return;
        }

        if (w < 50) res.innerText = "Recommended Size: XS";
        else if (w < 60) res.innerText = "Recommended Size: S";
        else if (w < 70) res.innerText = "Recommended Size: M";
        else res.innerText = "Recommended Size: L/XL";
    }

    // Close Modal
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            document.getElementById('size-modal').style.display = 'none';
        });
    }

    window.onclick = function (event) {
        const modal = document.getElementById('size-modal');
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});
