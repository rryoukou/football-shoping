// Fungsi untuk menambah pesanan baru
document.getElementById('orderForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah reload halaman
  
    // Ambil data dari formulir
    const orderId = document.getElementById('orderId').value;
    const seller = document.getElementById('seller').value;
    const buyer = document.getElementById('buyer').value;
    const address = document.getElementById('address').value;
  
    // Buat elemen baru untuk pesanan
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');
    orderCard.setAttribute('data-status', 'new');
    orderCard.innerHTML = `
      <h2>${orderId}</h2>
      <p><i class="icon">📦</i> <strong>Penjual:</strong> ${seller}</p>
      <p><i class="icon">👤</i> <strong>Pembeli:</strong> ${buyer}</p>
      <p><i class="icon">📍</i> <strong>Alamat:</strong> ${address}</p>
      <p><i class="icon">🔄</i> <strong>Status:</strong> Baru</p>
      <button class="btn btn-pickup">Pickup</button>
      <button class="btn btn-delivered">Terkirim</button>
    `;
  
    // Tambahkan pesanan baru ke daftar pesanan
    document.querySelector('.order-list').appendChild(orderCard);
  
    // Kosongkan formulir setelah pengisian
    document.getElementById('orderForm').reset();
  });
  
  // Fungsi untuk menangani tombol Pickup
  function handlePickup(button) {
    const orderCard = button.closest('.order-card'); // Cari kartu pesanan terdekat
    const statusElement = orderCard.querySelector('p:nth-child(4)'); // Ambil elemen status
  
    // Ubah status menjadi "Dalam Proses"
    statusElement.innerHTML = '<i class="icon">🔄</i> <strong>Status:</strong> Dalam Proses';
    orderCard.setAttribute('data-status', 'in-progress'); // Perbarui atribut data-status
  }
  
  // Fungsi untuk menangani tombol Terkirim
  function handleDelivered(button) {
    const orderCard = button.closest('.order-card'); // Cari kartu pesanan terdekat
    const statusElement = orderCard.querySelector('p:nth-child(4)'); // Ambil elemen status
  
    // Ubah status menjadi "Selesai"
    statusElement.innerHTML = '<i class="icon">✅</i> <strong>Status:</strong> Selesai';
    orderCard.setAttribute('data-status', 'completed'); // Perbarui atribut data-status
    
    // Tambahkan efek visual untuk menunjukkan penyelesaian
    orderCard.style.opacity = 0.6;
    orderCard.style.pointerEvents = 'none'; // Nonaktifkan interaksi
  }
  
  // Event listener untuk tombol-tombol
  document.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn-pickup')) {
      handlePickup(event.target);
    } else if (event.target.classList.contains('btn-delivered')) {
      handleDelivered(event.target);
    }
  });
  
  // Fungsi Filter
  function filterOrders(status) {
    const orders = document.querySelectorAll('.order-card');
    orders.forEach(order => {
      if (status === 'all' || order.getAttribute('data-status') === status) {
        order.style.display = 'block';
      } else {
        order.style.display = 'none';
      }
    });
  }
  