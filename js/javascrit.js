
// Products Database
const products = [
    {id: 1, name: ' Elegante imitação de pérola balançar', price: 200, category: 'brinco', gender: 'feminino', image: 'imagens/brinco perola retangulo.jpg'},
    {id: 2, name: 'Anel Prata Minimalista', price: 150, category: 'aneis', gender: 'masculino', image: 'imagens/anel  masculinos.jpg'},
    {id: 3, name: 'Pulseiras Aço Inoxidável ', price: 300, category: 'pulseiras', gender: 'masculino', image: 'imagens/pulseiras m.jpg'},
    {id: 4, name: 'Brincos Pérola Clássicos', price: 250, category: 'brincos', gender: 'feminino', image: 'imagens/brinco de perola.jpg'},
    {id: 5, name: 'Colares Corrente Masculino', price: 550, category: 'colares', gender: 'masculino', image: 'imagens/colares m1.jpg'},
    {id: 6, name: 'Aneis Ouro Rosé', price: 100, category: 'aneis', gender: 'feminino', image: 'imagens/aneis f3.jpg'},
    {id: 7, name: 'Pulseiras Aço Inoxidável ', price: 300, category: 'pulseiras', gender: 'masculino', image: 'imagens/mascotes de aco inoxidavel.jpg'},
    {id: 8, name: 'Brincos Argola pendurado Elegante', price: 200, category: 'brincos', gender: 'feminino', image: 'imagens/brinco roldana.jpg'},
    {id: 9, name: 'Eletrocardiograma amor Coração ', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/coracao de lado batimento cardiaco.jpg'},
    {id: 10, name: 'Aneis de corrente rotativo ', price: 150, category: 'aneis', gender: 'masculino', image: 'imagens/aneis masculinos (2).jpg'},
    {id: 10, name: 'Aneis Altamente polidos ', price: 150, category: 'aneis', gender: 'masculino', image: 'imagens/aneis masculinos.jpg'},
    {id: 10, name: 'Aneis retro Aço Inoxidável ', price: 150, category: 'aneis', gender: 'masculino', image: 'imagens/aneis m2.jpg'},
    {id: 11, name: 'Aneis banhados em ouro de Aço Inoxidável  ', price: 100, category: 'aneis', gender: 'feminino', image: 'imagens/aneis f4.jpg'},
    {id: 12, name: 'Brincos de flores brancas translucida', price: 150, category: 'brincos', gender: 'feminino', image: 'imagens/brinco flor diamante.jpg'},
    {id: 13, name: 'Colar moda dedo coração gesto', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/colar mau.jpg'},
    {id: 14, name: 'Colar simbolo musical', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/musica.jpg'},
    {id: 15, name: 'Colar moda suave coelho', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/colar coelho.jpg'},
    {id: 16, name: 'Colar estrela e lua', price: 300, category: 'colares', gender: 'femenino', image: 'imagens/lua estrela colar.jpg'},
    {id: 17, name: 'Colar moda morgan david estrela', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/etsrela cadente colar.jpg'},
    {id: 18, name: 'Brincos purpule strass borboleta borla', price: 200, category: 'brincos', gender: 'feminino', image: 'imagens/brinco borboleta comprido.jpg'},
    {id: 19, name: 'Brincos de borla de perola', price: 200, category: 'brincos', gender: 'feminino', image: 'imagens/brinco borboleta curta.jpg'},
    {id: 20, name: 'Brinco zircão trigo borla', price: 250, category: 'brincos', gender: 'feminino', image: 'imagens/brinco que brilha.jpg'},
    {id: 21, name: 'Colares Aço Inoxidável ', price: 550, category: 'colares', gender: 'masculino', image: 'imagens/colar aco inox.jpg'},
    {id: 22, name: 'Colar Aço Inoxidável', price: 550, category: 'colares', gender: 'masculino', image: 'imagens/colar aco5 m.jpg'},
    {id: 23, name: 'Colar Aço Inoxidável', price: 550, category: 'colares', gender: 'masculino', image: 'imagens/colar m aco.jpg'},
    {id: 24, name: 'Colar Aço Inoxidável ', price: 550, category: 'colares', gender: 'masculino', image: 'imagens/colar inox m2.jpg'},
    {id: 25, name: 'Conjunto de Prata', price: 1100, category: 'colares', gender: 'masculino', image: 'imagens/conjunto de colar de prata.jpg'},
    {id: 26, name: 'Colar de Prata Esterlina', price: 800, category: 'colares', gender: 'masculino', image: 'imagens/colar prata.jpg'},
    {id: 27, name: 'Colar signo de zodaico carta contelações "Sagitario"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/sagitarios.jpg'},
    {id: 28, name: 'Colar signo de zodaico carta contelações "Virgem"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/virgen.jpg'},
    {id: 29, name: 'Colar signo de zodaico carta contelações "Libra"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/libra.jpg'},
    {id: 30, name: 'Colar signo de zodaico carta contelações "Escorpião"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/escorpiao.jpg'},
    {id: 31, name: 'Colar signo de zodaico carta contelações "Cancer"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/cancer.jpg'},
    {id: 32, name: 'Colar signo de zodaico carta contelações "Capricornio"', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/capricornio.jpg'},
    {id: 33, name: 'Colar signo de zodaico carta contelações "Leão" ', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/leao.jpg'},
    {id: 34, name: 'Colar signo de zodaico carta contelações "Gemini" ', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/gemini.jpg'},
    {id: 35, name: 'Colar signo de zodaico carta contelações "Touro" ', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/toros.jpg'},
    {id: 36, name: 'Colar signo de zodaico carta contelações "Peixes" ', price: 350, category: 'colares', gender: 'feminino', image: 'imagens/peixe.jpg'},
    {id: 37, name: 'Colar Coração triangular ', price: 300, category: 'colares', gender: 'feminino', image: 'imagens/3 coracoes colar.jpg'},
];

let cart = JSON.parse(localStorage.getItem('kz-cart')) || [];
let currentFilter = 'todos';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderAllProducts();
    updateCartUI();
    loadTheme();
});

// Theme Toggle
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    document.getElementById('theme-icon').textContent = newTheme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('kz-theme', newTheme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem('kz-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('theme-icon').textContent = savedTheme === 'dark' ? '🌙' : '☀️';
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// Render Products
function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    const featured = products.slice(0, 4);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function renderAllProducts() {
    const container = document.getElementById('all-products');
    const filtered = currentFilter === 'todos' 
        ? products 
        : products.filter(p => p.category === currentFilter || p.gender === currentFilter);
    container.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.gender} • ${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price} MT</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>
            </div>
        </div>
    `;
}

// Filter Products
function filterProducts(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderAllProducts();
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    saveCart();
    updateCartUI();
    toggleCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('kz-cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount;
    
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <p>Seu carrinho está vazio</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} MT × ${item.quantity}</div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = total + ' MT';
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function goToCheckout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    toggleCart();
    showPage('checkout');
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = subtotal >= 1000 ? 0 : 100;
    const total = subtotal + delivery;
    
    document.getElementById('checkout-subtotal').textContent = subtotal + ' MT';
    document.getElementById('checkout-delivery').textContent = delivery === 0 ? 'Grátis' : delivery + ' MT';
    document.getElementById('checkout-total').textContent = total + ' MT';
}

function finalizePurchase(event) {
    event.preventDefault();
    
    const name = document.getElementById('checkout-name').value;
    const phone = document.getElementById('checkout-phone').value;
    const city = document.getElementById('checkout-city').value;
    const payment = document.getElementById('checkout-payment').value;
    
    const orderDetails = cart.map(item => `${item.name} (${item.quantity}x)`).join(', ');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 100;
    
    const message = `Olá! Gostaria de fazer um pedido:\n\n` +
                  `*Nome:* ${name}\n` +
                  `*Telefone:* ${phone}\n` +
                  `*Cidade:* ${city}\n` +
                  `*Produtos:* ${orderDetails}\n` +
                  `*Total:* ${total} MT\n` +
                  `*Pagamento:* ${payment}`;
    
    const whatsappUrl = `https://wa.me/258876477153?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    cart = [];
    saveCart();
    updateCartUI();
    alert('Pedido enviado! Entraremos em contato em breve.');
    showPage('home');
}

function sendMessage(event) {
    event.preventDefault();
    alert('Mensagem enviada com sucesso! Responderemos em breve.');
    event.target.reset();
}
