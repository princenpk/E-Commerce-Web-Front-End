// Array untuk menyimpan keranjang
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Fungsi untuk menambahkan item ke keranjang
function addToCart(name, price, location) {
  const item = { name, price, location };
  cart.push(item);

  // Simpan ke localStorage
  localStorage.setItem('cart', JSON.stringify(cart));

  alert(`${name} berhasil ditambahkan ke keranjang!`);
}

// Fungsi untuk berpindah ke halaman cart
function goToCart() {
  window.location.href = 'cart.html';
}
function goToCategory() {
    window.location.href = 'kategori.html'; // Ganti dengan URL halaman tujuan Anda
}
function goToProfile() {
    window.location.href = 'profile.html';
  }


  document.addEventListener('DOMContentLoaded', () => {
    const itemListContainer = document.getElementById('item-list');

    // Ambil data dari localStorage
    const items = JSON.parse(localStorage.getItem('dashboardItems')) || [];

    // Jika tidak ada item
    if (items.length === 0) {
        itemListContainer.innerHTML = '<p>Tidak ada item untuk ditampilkan.</p>';
        return;
    }

    // Render item ke dalam HTML
    items.forEach((item) => {
        const itemCard = document.createElement('div');
        itemCard.className = 'card';

        itemCard.innerHTML = `  
            <img src="https://via.placeholder.com/150" alt="Placeholder Image">
            <div class="content">
                <h3>Rp ${item.price}</h3>
                <p>${item.name}</p>
                <p class="location">${item.location}</p>
                <button class="add-to-cart" onclick="addToCart('${item.name}','${item.price.toLocaleString()}','${item.location}')">+</button>
            </div>
        `;

        itemListContainer.appendChild(itemCard);
    });
});



