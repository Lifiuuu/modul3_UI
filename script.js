document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('bookingForm');
    const ticketArea = document.getElementById('ticketArea');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah form memuat ulang halaman

        // Mengambil data dari input form
        const clientName = document.getElementById('clientName').value;
        const sessionType = document.getElementById('sessionType').value;
        const lightingPref = document.getElementById('lightingPref').value;

        // Membuat ID Booking acak (contoh: LUM-8492)
        const randomId = Math.floor(Math.random() * 9000) + 1000;
        const bookingId = `KOC-${randomId}`;

        // Mengambil tanggal hari ini
        const today = new Date().toLocaleDateString('id-ID');

        // Menyisipkan HTML ke dalam elemen ticketArea
        ticketArea.innerHTML = `
            <div class="ticket-header">
                <h3>KOCAK STUDIO PASS</h3>
                <span class="ticket-id">${bookingId}</span>
            </div>
            <div class="ticket-body">
                <p><strong>Nama Klien</strong> <span>${clientName}</span></p>
                <p><strong>Sesi Foto</strong> <span>${sessionType}</span></p>
                <p><strong>Lighting</strong> <span>${lightingPref}</span></p>
                <p><strong>Tanggal</strong> <span>${today}</span></p>
            </div>
            <div class="ticket-footer">
                Tunjukkan tiket ini ke resepsionis studio
            </div>
        `;

        // Menampilkan tiket dengan menghapus class 'hidden'
        ticketArea.classList.remove('hidden');
        
        // Membersihkan form untuk input selanjutnya
        form.reset();
    });
});