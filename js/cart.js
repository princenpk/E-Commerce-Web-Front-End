// Fungsi untuk menambah item ke keranjang
const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  };
  
  // Fungsi untuk menghapus item dari keranjang
  const removeFromCart = (index) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  };
  
  // Fungsi untuk menampilkan keranjang
  const renderCart = () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
  
    cartItemsContainer.innerHTML = ''; // Membersihkan kontainer keranjang
    let totalPrice = 0;
  
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.forEach((item, index) => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
  
      // Menambahkan elemen HTML untuk item di keranjang
      cartItem.innerHTML = `
        <h3>${item.name}</h3>
        <p>Rp ${item.price.toLocaleString()}</p>
        <button class="remove-btn" data-index="${index}">-</button>
      `;
  
      cartItemsContainer.appendChild(cartItem); // Menambahkan item ke kontainer
      totalPrice += item.price; // Menambah total harga
    });
  
    totalPriceElement.textContent = `Rp ${totalPrice.toLocaleString()}`; // Menampilkan total harga
  
    // Menambahkan event listener untuk tombol hapus
    document.querySelectorAll('.remove-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const index = button.getAttribute('data-index');
        removeFromCart(index); // Menghapus item berdasarkan indeks
      });
    });
  };
  
  // Fungsi untuk checkout
  const checkout = () => {
    // Mendapatkan data keranjang dari localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
      alert('Keranjang kosong!');
      return;
    }
  
    // Simpan riwayat pembelian ke localStorage
    const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
    purchaseHistory.push(...cart);
    localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
  
    // Hapus semua item dari keranjang
    localStorage.removeItem('cart');
  
    // Redirect ke halaman profile
    window.location.href = 'profile.html';
  };
  
  // Memanggil renderCart saat halaman dimuat
  document.addEventListener('DOMContentLoaded', renderCart);
  
  // Event listener untuk logo JP di header
  document.querySelector('.header .logo').addEventListener('click', () => {
    window.location.href = 'dashboard.html'; // Mengarahkan ke halaman dashboard
  });
  
  // Event listener untuk tombol checkout
  document.getElementById('checkout-btn').addEventListener('click', checkout);
  