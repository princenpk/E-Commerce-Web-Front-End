document.getElementById('add-item-form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Ambil nilai dari form input
    const itemName = document.getElementById('item-name').value.trim();
    const itemPrice = parseFloat(document.getElementById('item-price').value);
    const itemLocation = document.getElementById('item-location').value.trim();

    // Validasi sederhana
    if (!itemName || !itemPrice || !itemLocation) {
        alert("Harap isi semua kolom!");
        return;
    }

    // Buat objek item baru
    const newItem = {
        name: itemName,
        price: itemPrice,
        location: itemLocation,
    };

    // Ambil item yang ada dari localStorage, atau buat array baru jika tidak ada
    const items = JSON.parse(localStorage.getItem('dashboardItems')) || [];
    
    // Tambahkan item baru ke array
    items.push(newItem);
    
    // Simpan kembali ke localStorage
    localStorage.setItem('dashboardItems', JSON.stringify(items));

    // Reset form setelah berhasil disimpan
    document.getElementById('add-item-form').reset();
    alert("Item berhasil ditambahkan!");
});
