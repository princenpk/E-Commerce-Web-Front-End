// Fungsi untuk menampilkan riwayat pembelian
const renderPurchaseHistory = () => {
    const purchaseHistoryContainer = document.getElementById('purchase-history');
  
    purchaseHistoryContainer.innerHTML = ''; // Membersihkan kontainer
  
    // Mengambil data riwayat pembelian dari localStorage
    const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
    if (purchaseHistory.length === 0) {
      purchaseHistoryContainer.innerHTML = '<p>Tidak ada riwayat pembelian.</p>';
      return;
    }
  
    purchaseHistory.forEach((item, index) => {
      const purchaseItem = document.createElement('div');
      purchaseItem.className = 'purchase-item';
  
      // Menambahkan elemen HTML untuk item di riwayat pembelian
      purchaseItem.innerHTML = `
        <h3>${item.name}</h3>
        <p>Rp ${item.price.toLocaleString()}</p>
        
      `;
  
      purchaseHistoryContainer.appendChild(purchaseItem); // Menambahkan item ke kontainer
    });
  };
  
  // Memanggil renderPurchaseHistory saat halaman dimuat
  document.addEventListener('DOMContentLoaded', renderPurchaseHistory);

  // Event listener untuk logo JP di header
  document.querySelector('.header .logo').addEventListener('click', () => {
    window.location.href = 'dashboard.html'; // Mengarahkan ke halaman dashboard
  });
  
  function goToCart() {
    window.location.href = 'cart.html';
  }