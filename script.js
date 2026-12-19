
/* ========================================
   1. DATA DESTINASI WISATA
======================================== */

const destinations = [

    {
        id: 1,
        name: "Pantai Gigi Hiu",
        location: "Kelumbayan, Tanggamus",
        category: "Pantai",
        image: "images/gigi-hiu.jpg",
        description: "Pantai Gigi Hiu terkenal dengan formasi batu karang yang menjulang tinggi menyerupai deretan gigi hiu. Pemandangan alamnya sangat unik dan menjadi daya tarik fotografi.",
        tips: "Gunakan kendaraan yang sesuai dengan kondisi jalan, perhatikan ombak, dan datang saat cuaca cerah."
    },

    {
        id: 2,
        name: "Teluk Kiluan",
        location: "Kelumbayan, Tanggamus",
        category: "Pantai",
        image: "images/teluk-kiluan.jpeg",
        description: "Teluk Kiluan merupakan destinasi wisata bahari dengan pemandangan teluk yang indah, air laut yang jernih, dan suasana alam yang menenangkan.",
        tips: "Periksa kondisi cuaca sebelum perjalanan dan gunakan jasa perahu wisata yang terpercaya."
    },

    {
        id: 3,
        name: "Pulau Pahawang",
        location: "Pesawaran",
        category: "Pulau",
        image: "images/pahawang.jpg",
        description: "Pulau Pahawang menawarkan keindahan laut, pasir putih, serta panorama bawah laut yang cocok untuk aktivitas snorkeling.",
        tips: "Bawa perlengkapan snorkeling, gunakan pelindung matahari, dan jangan merusak terumbu karang."
    },

    {
        id: 4,
        name: "Air Terjun Putri Malu",
        location: "Way Kanan",
        category: "Air Terjun",
        image: "images/putri-malu.jpg",
        description: "Air Terjun Putri Malu menyuguhkan pemandangan air terjun yang dikelilingi pepohonan hijau dan suasana alam yang asri.",
        tips: "Gunakan alas kaki yang tidak licin dan tetap berhati-hati ketika melewati jalur menuju air terjun."
    },

    {
        id: 5,
        name: "Bukit Pangonan",
        location: "Pringsewu",
        category: "Alam",
        image: "images/bukit-pangonan.jpeg",
        description: "Bukit Pangonan merupakan salah satu destinasi wisata alam dengan suasana perbukitan yang menarik untuk menikmati pemandangan dan bersantai.",
        tips: "Datang ketika cuaca cerah dan siapkan perlengkapan pribadi untuk aktivitas luar ruangan."
    },

    {
        id: 6,
        name: "Pantai Sebalang",
        location: "Tarahan, Lampung Selatan",
        category: "Pantai",
        image: "images/pantai-sebalang.jpeg",
        description: "Pantai Sebalang menawarkan suasana pantai yang santai dengan pemandangan laut yang menarik untuk menikmati waktu bersama keluarga dan teman.",
        tips: "Jaga kebersihan pantai dan perhatikan kondisi cuaca sebelum berkunjung."
    },

    {
        id: 7,
        name: "Pantai Sari Ringgung",
        location: "Pesawaran",
        category: "Pantai",
        image: "images/sari-ringgung.jpg",
        description: "Pantai Sari Ringgung memiliki panorama laut yang indah dan berbagai aktivitas wisata bahari yang dapat dinikmati pengunjung.",
        tips: "Gunakan perlengkapan yang sesuai untuk aktivitas pantai dan ikuti arahan petugas wisata."
    },

    {
        id: 8,
        name: "Pulau Tegal Mas",
        location: "Pesawaran",
        category: "Pulau",
        image: "images/tegal-mas.jpg",
        description: "Pulau Tegal Mas menawarkan pemandangan laut yang jernih, suasana tropis, dan panorama pulau yang menarik untuk dikunjungi.",
        tips: "Siapkan perlengkapan perjalanan dan pastikan transportasi laut tersedia."
    }

];


/* ========================================
   2. MENGAMBIL ELEMENT HTML
======================================== */

const destinationList =
    document.getElementById("destinationList");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const destinationCount =
    document.getElementById("destinationCount");

const emptyMessage =
    document.getElementById("emptyMessage");

const detailModal =
    document.getElementById("detailModal");

const closeModal =
    document.getElementById("closeModal");


/* ========================================
   3. MENAMPILKAN DESTINASI
======================================== */

function displayDestinations(data) {

    destinationList.innerHTML = "";

    // Menghitung jumlah destinasi
    destinationCount.textContent =
        `${String(data.length).padStart(2, "0")} DESTINATIONS`;

    // Jika data kosong
    if (data.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";


    // Membuat kartu destinasi
    data.forEach((item) => {

        const card = document.createElement("article");

        card.className = "destination-card";

        card.innerHTML = `

            <div class="card-image-wrapper">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="destination-image"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=Foto+Wisata'"
                >

            </div>

            <div class="card-content">

                <span class="card-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <p class="card-location">
                    📍 ${item.location}
                </p>

                <p class="card-description">
                    ${item.description.substring(0, 100)}...
                </p>

                <button class="detail-btn" type="button">
                    Explore More →
                </button>

            </div>

        `;


        // Tombol detail
        const detailButton =
            card.querySelector(".detail-btn");

        detailButton.addEventListener("click", () => {

            showDetail(item);

        });


        destinationList.appendChild(card);

    });

}


/* ========================================
   4. FITUR PENCARIAN DAN FILTER
======================================== */

function filterDestinations() {

    const keyword =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;


    const filteredData = destinations.filter((item) => {

        const matchKeyword =

            item.name.toLowerCase().includes(keyword) ||

            item.location.toLowerCase().includes(keyword) ||

            item.category.toLowerCase().includes(keyword);


        const matchCategory =

            selectedCategory === "all" ||

            item.category === selectedCategory;


        return matchKeyword && matchCategory;

    });


    displayDestinations(filteredData);

}


// Event pencarian
searchInput.addEventListener(
    "input",
    filterDestinations
);


// Event filter kategori
categoryFilter.addEventListener(
    "change",
    filterDestinations
);


/* ========================================
   5. DETAIL DESTINASI / MODAL
======================================== */

function showDetail(item) {

    // Foto
    document.getElementById("modalImage").src =
        item.image;

    document.getElementById("modalImage").alt =
        item.name;


    // Informasi
    document.getElementById("modalCategory").textContent =
        item.category;

    document.getElementById("modalName").textContent =
        item.name;

    document.getElementById("modalLocation").textContent =
        "📍 " + item.location;

    document.getElementById("modalDescription").textContent =
        item.description;

    document.getElementById("modalTips").textContent =
        item.tips;


    // Google Maps
    const mapsButton =
        document.getElementById("modalMaps");

    mapsButton.href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(item.name + " " + item.location);


    // Menampilkan modal
    detailModal.style.display = "flex";

    document.body.style.overflow = "hidden";

}


// Fungsi menutup modal
function hideDetail() {

    detailModal.style.display = "none";

    document.body.style.overflow = "auto";

}


// Tombol close
closeModal.addEventListener("click", hideDetail);


// Klik bagian luar modal
detailModal.addEventListener("click", (event) => {

    if (event.target === detailModal) {

        hideDetail();

    }

});


// Menutup modal dengan tombol ESC
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        hideDetail();

    }

});


/* ========================================
   6. RESPONSIVE NAVIGATION
======================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// Menutup menu ketika link diklik
const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* ========================================
   7. ACTIVE NAVIGATION
======================================== */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((nav) => {

            nav.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* ========================================
   8. MENAMPILKAN DATA AWAL
======================================== */

displayDestinations(destinations);

console.log("Explore Lampung berhasil dijalankan!");
console.log("Jumlah destinasi:", destinations.length);
