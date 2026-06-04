document.getElementById('debt-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil nilai dari form
    const name = document.getElementById('name').value;
    const amount = document.getElementById('amount').value;
    const date = document.getElementById('date').value;
    const dueDate = document.getElementById('due-date').value;
    const status = document.getElementById('status').value;

    // Tambahkan ke tabel
    const table = document.getElementById('debt-table').querySelector('tbody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${amount}</td>
        <td>${date}</td>
        <td>${dueDate}</td>
        <td>${status === 'unpaid' ? 'Belum Lunas' : 'Lunas'}</td>
        <td><button class="delete-btn">Hapus</button></td>
    `;

    table.appendChild(row);

    // Tambahkan event listener untuk tombol hapus
    row.querySelector('.delete-btn').addEventListener('click', function() {
        row.remove();
    });

    // Reset form
    this.reset();
});