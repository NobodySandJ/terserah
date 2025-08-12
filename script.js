document.addEventListener('DOMContentLoaded', () => {
    // Fungsi utama untuk mengambil data dan membangun halaman
    async function initializePage() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            
            // Panggil fungsi-fungsi untuk mengisi setiap bagian
            populateHero(data.hero);
            populateSambutan(data.sambutan);
            populateBerita(data.berita);
            populateJurusan(data.jurusan);
            populateFaq(data.faq);
            setupEventListeners();

        } catch (error) {
            console.error("Gagal memuat data website:", error);
            // Tampilkan pesan error di halaman
            document.body.innerHTML = `<div class="h-screen flex items-center justify-center text-red-500">Gagal memuat konten website. Silakan coba lagi nanti.</div>`;
        }
    }

    // Mengisi bagian Hero
    function populateHero(heroData) {
        const heroSection = document.getElementById('hero');
        heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${heroData.imageUrl}')`;
        heroSection.innerHTML = `
            <div class="container mx-auto px-6 text-center text-white z-10">
                <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-4">${heroData.title}</h1>
                <p class="text-lg md:text-xl max-w-3xl mx-auto mb-8">${heroData.subtitle}</p>
                <a href="#jurusan" class="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-transform hover:scale-105 inline-block">
                    ${heroData.ctaButton}
                </a>
            </div>
        `;
    }

    // Mengisi bagian Sambutan Kepala Sekolah
    function populateSambutan(sambutanData) {
        const sambutanContainer = document.getElementById('sambutan-container');
        sambutanContainer.innerHTML = `
            <div class="w-full md:w-1/3 flex justify-center">
                <div class="w-64 h-64 rounded-full overflow-hidden shadow-2xl">
                    <img src="${sambutanData.imageUrl}" alt="Foto Kepala Sekolah" class="w-full h-full object-cover">
                </div>
            </div>
            <div class="w-full md:w-2/3 mt-8 md:mt-0 md:pl-12">
                <h2 class="text-3xl font-bold text-gray-900 mb-2">${sambutanData.title}</h2>
                <p class="text-gray-500 mb-4 font-medium">${sambutanData.nama} - ${sambutanData.jabatan}</p>
                <p class="text-gray-700 leading-relaxed">${sambutanData.teks}</p>
            </div>
        `;
    }

    // Mengisi bagian Berita
    function populateBerita(beritaData) {
        const beritaContainer = document.getElementById('berita-container');
        beritaContainer.innerHTML = beritaData.map(item => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <img src="${item.gambarUrl}" alt="${item.judul}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <span class="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">${item.kategori}</span>
                    <h3 class="text-xl font-bold text-gray-900 mt-4 mb-2">${item.judul}</h3>
                    <p class="text-gray-600 text-sm mb-4">${item.tanggal}</p>
                    <p class="text-gray-700 leading-relaxed">${item.deskripsi}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Mengisi bagian Jurusan
    function populateJurusan(jurusanData) {
        const jurusanContainer = document.getElementById('jurusan-container');
        jurusanContainer.innerHTML = jurusanData.map(item => `
            <div class="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
                <div class="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    ${item.icon}
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3">${item.nama}</h3>
                <p class="text-gray-600">${item.deskripsi}</p>
            </div>
        `).join('');
    }

    // Mengisi bagian FAQ
    function populateFaq(faqData) {
        const faqContainer = document.getElementById('faq-container');
        faqContainer.innerHTML = faqData.map(item => `
            <div class="border-b border-gray-200 py-4">
                <button class="faq-question w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800">
                    <span>${item.pertanyaan}</span>
                    <span class="arrow-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                    </span>
                </button>
                <div class="faq-answer pt-2 text-gray-600">
                    <p>${item.jawaban}</p>
                </div>
            </div>
        `).join('');
    }

    // Menambahkan semua event listener
    function setupEventListeners() {
        // Event Listener untuk Menu Mobile
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Event Listener untuk FAQ Accordion
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                // Tutup semua jawaban lain
                faqQuestions.forEach(otherQuestion => {
                    if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                        otherQuestion.classList.remove('active');
                    }
                });
                // Toggle jawaban yang diklik
                question.classList.toggle('active');
            });
        });
    }

    // Jalankan fungsi inisialisasi
    initializePage();
});