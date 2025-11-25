document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================================
    // 1. Smooth Scrolling (Sudah ada di CSS, tapi ini versi JS)
    // ===============================================
    
    // Mendapatkan semua tautan navigasi
    const navLinks = document.querySelectorAll('.nav-links a, .get-started, .next-btn, .home-btn');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            
            // Mengambil target ID dari atribut href (e.g., '#home', '#about')
            const targetId = this.getAttribute('href');

            // Cek apakah targetId adalah anchor di halaman yang sama
            if (targetId.startsWith('#')) {
                e.preventDefault(); // Mencegah aksi default (loncatan tiba-tiba)
                
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Gulir ke bagian target dengan perilaku smooth
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===============================================
    // 2. Efek Sticky Navbar (Opsional tapi sering digunakan)
    // ===============================================
    
    const navbar = document.querySelector('.navbar');
    
    // Menambahkan class 'scrolled' ke navbar saat menggulir
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) { // Jika sudah menggulir lebih dari 50px
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Catatan: Efek sticky (fixed position) sudah diatur di CSS.
    // Kode ini hanya menambahkan class untuk styling tambahan jika diperlukan.
});