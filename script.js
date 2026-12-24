// Dictionary terjemahan halaman utama (hardcoded JSON-like structure)
const TRANSLATIONS = {
  id: {
    metaDescription:
      'M Rois Muslim — Senior Backend Developer. Spesialis arsitektur terdistribusi, Golang, PHP/Laravel, integrasi payment gateway, dan sistem event-driven.',
    'hero.lead':
      'Merancang sistem backend berkinerja tinggi dengan <strong>Golang</strong> &amp; <strong>PHP/Laravel</strong>. Berpengalaman 6+ tahun membangun arsitektur <em>microservices</em>, integrasi multi-<em>payment gateway</em>, dan pemrosesan transaksi asinkron untuk ekosistem EdTech, Marketplace, dan Supply Chain.',
    'hero.ctaSystems': 'Eksplorasi Studi Kasus \u2193',
    'hero.ctaCv': 'Download CV (.pdf)',
    'systems.note':
      'Pilih baris studi kasus untuk membuka diagram arsitektur, rincian masalah teknis, dan keputusan desain sistem.',
    'systems.sys01.excerpt':
      'Modul pembayaran tagihan sekolah dan pendaftaran tanpa sesi login melalui URL terenkripsi menggunakan <strong>OpenSSL</strong> dan validasi token <strong>Base32</strong> untuk memeriksa tagihan, riwayat transaksi, dan pembayaran langsung.',
    'systems.sys02.excerpt':
      'Pengembangan ulang layanan Notification Center agar mampu memproses template dinamis yang mendukung evaluasi logika bersyarat (<em>if conditions</em>) serta perulangan item (<em>loop rendering</em>) untuk notifikasi yang terpersonalisasi.',
    'systems.sys03.excerpt':
      'Arsitektur sistem manajemen dan validasi voucher diskon pada platform pembayaran PintroPay, mencakup pembatasan kuota konkuren (<em>concurrency-safe</em>), aturan kelayakan transaksi, serta kalkulasi potongan tagihan otomatis.',
    'systems.sys04.excerpt':
      'Pengembangan aplikasi <em>mobile-web</em> secara <em>end-to-end</em> (antarmuka responsif hingga arsitektur backend) untuk ekosistem gaya hidup sekolah meliputi e-commerce (Pintro Mart), registrasi &amp; tiket acara (Pintro Event), serta platform donasi digital (Pintro Donasi).',
    'systems.sys05.excerpt':
      'Refactoring layanan notifikasi, email, dan enkripsi dari NestJS ke Golang (Gin) serta penerapan RabbitMQ message broker untuk reliabilitas pengiriman pesan asinkron.',
    'systems.sys06.excerpt':
      'Arsitektur backend dari nol untuk sistem kredit kuota penayangan properti dengan transaksi aman terhadap <em>concurrency</em> serta pencarian direktori toko berbasis Elasticsearch &amp; Google Maps API.',
    'systems.sys07.excerpt':
      'Layanan pembayaran terpusat (Midtrans, DOKU, Faspay) dan integrasi logistik Anteraja API yang mengorkestrasi pesanan pelanggan, stok gudang (WMS), hingga bukti pengiriman kurir (POD).',
    'infra.note':
      'Praktik keandalan sistem, pengujian beban, dan pengelolaan infrastruktur mandiri.',
    'infra.item1':
      'Melakukan simulasi beban tinggi dan pengujian <em>race condition</em> menggunakan <strong>Grafana k6</strong> pada endpoint transaksi, dilengkapi <em>database row/transaction locking</em> serta validasi <em>idempotency key</em> pada callback payment gateway.',
    'infra.item2':
      'Mengelola server mandiri berbasis Docker &amp; Ubuntu/Debian dengan Nginx Reverse Proxy, Cloudflare Tunnel, Tailscale mesh VPN, orkestrasi local/cloud LLM routing gateway, serta otomasi <em>webhook</em> n8n.',
    'infra.item3':
      'Perancangan struktur database kompleks menggunakan DBML / DrawDB, penyusunan composite index pada PostgreSQL &amp; MySQL, serta strategi caching layer menggunakan Redis untuk mengurangi beban I/O database.',
    'career.note':
      'Rekam jejak pengembangan sistem produksi sejak 2019.',
    'career.job1':
      'Mengembangkan layanan backend mobile-web (Pintro Mart, Pintro Event, Pintro Donasi), modul pembayaran tanpa login terenkripsi OpenSSL &amp; Base32, engine notifikasi dinamis (if-else &amp; loops), serta fitur penarikan dana, cetak rapor, absensi kustom, dan laporan eksekutif pada BMS NG &amp; Pintro NG.',
    'career.job2':
      'Refactoring critical microservices (notifikasi, email, enkripsi) dari NestJS ke Golang; implementasi RabbitMQ message broker; serta membangun backend UKUR Properti &amp; UKUR Cari dari awal (sistem kredit listing, pembelian kredit, manajemen akun, dan integrasi Google Maps).',
    'career.job3':
      'Integrasi payment gateway Stripe dan pengembangan fitur inti Tajimingo Web Apps (autentikasi, katalog produk, checkout, portal merchant untuk manajemen stok &amp; toko) dengan containerization Docker.',
    'career.job4':
      'Integrasi 3 payment gateway utama (Midtrans, DOKU, Faspay) dan logistik Anteraja API, serta membangun modul rantai pasok terintegrasi (Customer Order, OMS, WMS, dan Proof of Delivery / POD) selama periode 18 bulan bersama tim QA dan 3 Product Managers.',
    'career.edu':
      'Fokus pada prinsip rekayasa perangkat lunak praktis, manajemen basis data, analisis sistem, dan fundamental jaringan.',
    'stack.note':
      'Bahasa pemrograman, framework, penyimpanan data, dan perangkat operasional.',
    'contact.lead':
      'Terbuka untuk diskusi arsitektur backend maupun peluang kolaborasi sebagai <strong>Senior Backend Developer</strong> (Remote, Hybrid, atau WFO).'
  },
  en: {
    metaDescription:
      'M Rois Muslim — Senior Backend Developer. Specializing in distributed architecture, Golang, PHP/Laravel, payment gateway integration, and event-driven systems.',
    'hero.lead':
      'Designing high-performance backend systems with <strong>Golang</strong> &amp; <strong>PHP/Laravel</strong>. 6+ years of experience building <em>microservices</em> architecture, multi-<em>payment gateway</em> integrations, and asynchronous transaction processing for EdTech, Marketplace, and Supply Chain ecosystems.',
    'hero.ctaSystems': 'Explore Case Studies \u2193',
    'hero.ctaCv': 'Download CV (.pdf)',
    'systems.note':
      'Select a case study row to open the architecture diagram, technical problem statement, and system design decisions.',
    'systems.sys01.excerpt':
      'School billing and registration payment module without a login session via encrypted URLs using <strong>OpenSSL</strong> and <strong>Base32</strong> token validation to inspect invoices, transaction history, and direct payments.',
    'systems.sys02.excerpt':
      'Re-engineering of the Notification Center service to process dynamic templates supporting conditional logic evaluation (<em>if conditions</em>) and item iterations (<em>loop rendering</em>) for personalized notifications.',
    'systems.sys03.excerpt':
      'Discount voucher management and validation system architecture on the PintroPay payment platform, covering <em>concurrency-safe</em> quota limits, transaction eligibility rules, and automatic bill discount calculations.',
    'systems.sys04.excerpt':
      'End-to-end <em>mobile-web</em> application development (responsive UI to backend architecture) for the school lifestyle ecosystem including e-commerce (Pintro Mart), event registration &amp; ticketing (Pintro Event), and digital donation platform (Pintro Donasi).',
    'systems.sys05.excerpt':
      'Refactoring notification, email, and encryption services from NestJS to Golang (Gin) along with implementing a RabbitMQ message broker for reliable asynchronous message delivery.',
    'systems.sys06.excerpt':
      'Greenfield backend architecture for a property listing credit quota system with concurrency-safe transactions and store directory search powered by Elasticsearch &amp; Google Maps API.',
    'systems.sys07.excerpt':
      'Centralized payment service (Midtrans, DOKU, Faspay) and Anteraja API logistics integration orchestrating customer orders, warehouse stock (WMS), and courier proof of delivery (POD).',
    'infra.note':
      'System reliability practices, load testing, and self-hosted infrastructure management.',
    'infra.item1':
      'Conducting high-load simulations and <em>race condition</em> testing using <strong>Grafana k6</strong> on transaction endpoints, equipped with <em>database row/transaction locking</em> and <em>idempotency key</em> validation on payment gateway callbacks.',
    'infra.item2':
      'Managing self-hosted servers powered by Docker &amp; Ubuntu/Debian with Nginx Reverse Proxy, Cloudflare Tunnel, Tailscale mesh VPN, local/cloud LLM routing gateway orchestration, and n8n <em>webhook</em> automation.',
    'infra.item3':
      'Designing complex database schemas using DBML / DrawDB, crafting composite indexes in PostgreSQL &amp; MySQL, and implementing Redis caching layer strategies to reduce database I/O load.',
    'career.note':
      'Track record of building production systems since 2019.',
    'career.job1':
      'Developing mobile-web backend services (Pintro Mart, Pintro Event, Pintro Donasi), OpenSSL &amp; Base32 encrypted loginless payment module, dynamic notification engine (if-else &amp; loops), as well as fund withdrawal, report card printing, custom attendance, and executive reports on BMS NG &amp; Pintro NG.',
    'career.job2':
      'Refactoring critical microservices (notification, email, encryption) from NestJS to Golang; implementing RabbitMQ message broker; and building the UKUR Properti &amp; UKUR Cari backends from scratch (listing credit system, credit purchasing, account management, and Google Maps integration).',
    'career.job3':
      'Integrating Stripe payment gateway and developing core features of Tajimingo Web Apps (authentication, product catalog, checkout, merchant portal for stock &amp; store management) with Docker containerization.',
    'career.job4':
      'Integrating 3 major payment gateways (Midtrans, DOKU, Faspay) and Anteraja logistics API, as well as building an integrated supply chain module (Customer Order, OMS, WMS, and Proof of Delivery / POD) over an 18-month period alongside the QA team and 3 Product Managers.',
    'career.edu':
      'Focused on practical software engineering principles, database management, system analysis, and networking fundamentals.',
    'stack.note':
      'Programming languages, frameworks, data stores, and operational tools.',
    'contact.lead':
      'Open to backend architecture discussions and collaboration opportunities as a <strong>Senior Backend Developer</strong> (Remote, Hybrid, or On-site).'
  }
};

// Data dokumentasi modal arsitektur (ID & EN)
const ARCHITECTURE_DOCS = {
  id: {
    'loginless-payment': {
      code: 'SYS-01 // PAYMENT LINK SECURITY (IN DEVELOPMENT) — PT INDOGLOBAL NUSA PERSADA',
      title: 'Loginless Encrypted Payment Link Module',
      problem:
        'Siswa maupun calon pendaftar sering mengalami kendala saat akan melunasi tagihan karena lupa kredensial akun login, sehingga diperlukan mekanisme pembayaran langsung via tautan URL yang tetap tervalidasi dan aman dari manipulasi parameter.',
      blueprint: [
        { title: 'Generate Payment URL', sub: 'Invoice & User Payload' },
        { title: 'OpenSSL & Base32 Encode', sub: 'Ciphertext + Checksum', core: true },
        { title: 'Guest Access URL', sub: 'Stateless Verification', core: true },
        { title: 'Invoice & History View', sub: 'Read-Only State Check' },
        { title: 'Payment Settlement', sub: 'Gateway & Status Update' }
      ],
      decisions: [
        '<strong>Stateless URL Encryption (OpenSSL):</strong> Mengenkripsi payload identitas tagihan menggunakan algoritma <strong>OpenSSL</strong> agar parameter transaksi tidak dapat dibaca maupun diubah secara manual melalui URL.',
        '<strong>Base32 Token Encoding & Validation:</strong> Menggunakan encoding <strong>Base32</strong> untuk memastikan token aman terhadap karakter khusus pada URL dan memvalidasi keaslian token sebelum memuat data tagihan.',
        '<strong>Scoped Guest Permissions:</strong> Membatasi akses endpoint tanpa login hanya pada tampilan rincian invoice aktif, riwayat transaksi terkait, dan inisiasi pembayaran.'
      ],
      stack: 'PHP · Laravel · MySQL · OpenSSL · Base32 · REST API · Postman'
    },
    'notification-engine': {
      code: 'SYS-02 // NOTIFICATION CENTER — PT INDOGLOBAL NUSA PERSADA',
      title: 'Dynamic Template Notification Engine',
      problem:
        'Format pesan notifikasi lintas produk ekosistem (Pintro Mart, Pintro Event, Pintro Donasi, hingga tagihan sekolah) sebelumnya bersifat statis, sehingga menyulitkan penyajian pesan dengan daftar item dinamis maupun variasi teks berdasarkan kondisi status transaksi.',
      blueprint: [
        { title: 'Service Event Trigger', sub: 'Order / Billing / Event' },
        { title: 'Context Payload Builder', sub: 'JSON Data & Line Items' },
        { title: 'Dynamic Template Parser', sub: 'If-Else & Loop Engine', core: true },
        { title: 'Rendered Message Output', sub: 'Personalized Content', core: true },
        { title: 'Notification Dispatcher', sub: 'Multi-Channel Delivery' }
      ],
      decisions: [
        '<strong>Conditional Logic Evaluation (If-Else):</strong> Membangun parser ekspresi bersyarat di dalam template notifikasi untuk menyesuaikan blok teks secara otomatis berdasarkan status pembayaran, kategori produk, atau tipe pengguna.',
        '<strong>Iterative List Rendering (Loops):</strong> Mendukung perulangan (<em>looping</em>) array objek di dalam template untuk menampilkan rincian item belanja (Pintro Mart), tiket acara (Pintro Event), maupun komponen tagihan dalam satu pesan terstruktur.',
        '<strong>Decoupled Payload Contract:</strong> Menstandardisasi skema payload data dari berbagai service pengirim agar penambahan template baru tidak memerlukan perubahan kode inti pada dispatcher.'
      ],
      stack: 'Golang · PHP · Laravel · PostgreSQL · Redis · REST API'
    },
    'pintropay-voucher': {
      code: 'SYS-03 // FINTECH & BILLING ENGINE — PINTROPAY (PT INDOGLOBAL NUSA PERSADA)',
      title: 'Voucher & Promotional Discount Engine',
      problem:
        'Platform pembayaran PintroPay membutuhkan mekanisme promosi berbasis voucher dengan tantangan menjaga akurasi kuota saat banyak pengguna mengklaim voucher secara bersamaan serta memastikan konsistensi perhitungan diskon sebelum pembayaran diteruskan ke payment gateway.',
      blueprint: [
        { title: 'Checkout & Code Input', sub: 'PintroPay Client' },
        { title: 'Rule & Eligibility Check', sub: 'Min. Tx, Period, Scope' },
        { title: 'Atomic Quota Lock', sub: 'DB Transaction / Redis', core: true },
        { title: 'Net Amount Recalculation', sub: 'Discount & Fee Ledger', core: true },
        { title: 'Payment Gateway & Settle', sub: 'Commit / Rollback Usage' }
      ],
      decisions: [
        '<strong>Multi-Parameter Voucher Validation:</strong> Merancang engine validasi aturan voucher yang memeriksa masa berlaku, minimum nominal transaksi, batas penggunaan per pengguna (<em>per-user limit</em>), serta cakupan jenis tagihan/merchant secara real-time.',
        '<strong>Concurrency-Safe Quota Redemption:</strong> Menerapkan penguncian transaksi database (<em>row-level locking</em>) dan pencatatan status reservasi kuota untuk mencegah over-redemption saat terjadi lonjakan klaim voucher secara bersamaan.',
        '<strong>Lifecycle & Rollback Handling:</strong> Mengelola siklus status voucher dari tahap reservasi saat invoice dibuat hingga konfirmasi akhir saat callback pembayaran diterima—termasuk mekanisme pengembalian kuota otomatis apabila transaksi kedaluwarsa atau gagal.'
      ],
      stack: 'PHP · Laravel · MySQL · Redis · REST API · Postman'
    },
    'pintro-lifestyle': {
      code: 'SYS-04 // FULLSTACK MOBILE-WEB — PT INDOGLOBAL NUSA PERSADA',
      title: 'Fullstack Mobile-Web Platform: Pintro Mart, Pintro Event & Pintro Donasi',
      problem:
        'Dibutuhkan perluasan ekosistem Pintro ke layanan transaksi gaya hidup sekolah (belanja kebutuhan, pendaftaran acara, dan donasi) dengan pengalaman antarmuka mobile-web yang ringan tanpa instalasi aplikasi tambahan, namun tetap terintegrasi penuh dengan sistem pembayaran dan akun utama.',
      blueprint: [
        { title: 'Mobile-Web UI', sub: 'Responsive Storefront & Checkout', core: true },
        { title: 'Domain Backend API', sub: 'Catalog, Ticketing & Campaign', core: true },
        { title: 'Shared Auth & Billing', sub: 'Pintro Ecosystem Sync' },
        { title: 'Relational Storage', sub: 'PostgreSQL & MySQL' },
        { title: 'Payment & Pickup Hook', sub: 'Gateway & Order Status' }
      ],
      decisions: [
        '<strong>End-to-End Fullstack Delivery:</strong> Membangun antarmuka pengguna berbasis <em>mobile-web</em> yang responsif untuk alur katalog, keranjang, checkout, hingga halaman status pesanan/pengambilan barang, serta menghubungkannya langsung ke REST API backend.',
        '<strong>Pintro Mart (Commerce & Order Fulfillment):</strong> Mengembangkan tampilan storefront mobile-web beserta layanan backend untuk manajemen produk, pemrosesan order, ringkasan pembayaran, dan pelacakan status pengambilan pesanan.',
        '<strong>Pintro Event & Pintro Donasi:</strong> Merancang antarmuka pendaftaran acara dan halaman kampanye donasi yang terintegrasi dengan validasi kuota tiket, pencatatan kontribusi dana, serta rekonsiliasi pembayaran otomatis.'
      ],
      stack: 'PHP · Laravel · HTML5 · CSS3 · JavaScript · PostgreSQL · MySQL'
    },
    'microservices-migration': {
      code: 'SYS-05 // MARKETPLACE CORE — PT UKUR KREASI NUSANTARA',
      title: 'High-Throughput Microservices Migration & Event-Driven Email',
      problem:
        'Layanan kritikal notifikasi, email, dan enkripsi yang sebelumnya dibangun di atas NestJS mengalami peningkatan latensi dan konsumsi memori saat beban tinggi, serta pengiriman email sinkron berisiko gagal ketika layanan SMTP melambat.',
      blueprint: [
        { title: 'Client Traffic', sub: 'Marketplace Apps' },
        { title: 'Kong API Gateway', sub: 'Routing & Auth' },
        { title: 'Go Core Service', sub: 'Gin Framework', core: true },
        { title: 'RabbitMQ Broker', sub: 'Queue & Retry', core: true },
        { title: 'Async Consumer', sub: 'Email / Notif Delivery' }
      ],
      decisions: [
        '<strong>Migration NestJS ke Golang:</strong> Melakukan refactoring dan rewrite layanan notifikasi, email, dan enkripsi ke <strong>Golang (Gin)</strong> untuk menurunkan latensi pemrosesan dan memanfaatkan efisiensi goroutines pada akses bersamaan.',
        '<strong>Asynchronous Broker dengan RabbitMQ:</strong> Memisahkan pengiriman email dari siklus request HTTP utama menggunakan <strong>RabbitMQ</strong> sehingga kegagalan sementara pada provider dapat ditangani lewat antrean ulang (retry).',
        '<strong>Gateway Standardization:</strong> Mengatur lalu lintas antar-service melalui <strong>Kong API Gateway</strong> untuk konsistensi autentikasi dan rate control.'
      ],
      stack: 'Golang · Gin · NestJS · RabbitMQ · Kong API Gateway · PostgreSQL · Redis · Docker'
    },
    'properti-credit': {
      code: 'SYS-06 // PROPERTY & GEO-DIRECTORY — UKUR PROPERTI & UKUR CARI',
      title: 'Property Listing Credit Engine & Geo-Search Backend',
      problem:
        'Dibutuhkan sistem monetisasi berbasis kuota kredit penayangan properti dengan akurasi pemotongan saldo pada transaksi konkuren, serta pencarian lokasi toko secara cepat berdasarkan area geografis.',
      blueprint: [
        { title: 'Agent Request', sub: 'Publish Property' },
        { title: 'DB Transaction Lock', sub: 'Concurrency Guard', core: true },
        { title: 'Credit Ledger', sub: 'PostgreSQL ACID' },
        { title: 'Search Indexing', sub: 'Elasticsearch', core: true },
        { title: 'Geo-Location API', sub: 'Google Maps Store Sync' }
      ],
      decisions: [
        '<strong>Concurrency-Safe Credit Ledger:</strong> Merancang skema database relasional untuk pembelian kredit, pencatatan mutasi saldo, dan pemotongan kuota penayangan listing dengan <em>database transaction locking</em> agar bebas race condition.',
        '<strong>Geo-Search & Store Indexing:</strong> Mengintegrasikan <strong>Google Maps API</strong> untuk koordinat toko dan menyinkronkan data ke <strong>Elasticsearch</strong> guna mempercepat pencarian direktori berbasis lokasi.',
        '<strong>Greenfield Service Architecture:</strong> Membangun seluruh layanan inti akun agen, manajemen listing, dan transaksi kredit dari nol.'
      ],
      stack: 'Golang · PostgreSQL · Elasticsearch · Redis · Google Maps API · Docker'
    },
    'supply-chain-payment': {
      code: 'SYS-07 // SUPPLY CHAIN & LOGISTICS — PT KEDAISAYUR INDONESIA',
      title: 'Multi-Gateway Payment & End-to-End Supply Chain (OMS/WMS/POD)',
      problem:
        'Operasional distribusi produk segar membutuhkan sinkronisasi real-time antara konfirmasi pembayaran lintas metode, alokasi stok gudang, pengiriman kurir pihak ketiga, hingga bukti barang diterima pelanggan.',
      blueprint: [
        { title: 'Customer Order', sub: 'Checkout Flow' },
        { title: 'Unified Payment', sub: 'Midtrans / DOKU / Faspay', core: true },
        { title: 'OMS -> WMS Sync', sub: 'Warehouse Stock' },
        { title: 'Anteraja API', sub: 'Logistics Dispatch', core: true },
        { title: 'Driver POD', sub: 'Proof of Delivery' }
      ],
      decisions: [
        '<strong>Multi-Payment Gateway Abstraction:</strong> Mengintegrasikan <strong>Midtrans, DOKU, dan Faspay</strong> dalam satu layanan pembayaran terpusat dengan validasi signature dan penanganan webhook yang idempoten.',
        '<strong>Automated Logistics Dispatch:</strong> Menghubungkan sistem pesanan dengan API logistik <strong>Anteraja</strong> untuk pembuatan resi otomatis dan pelacakan status pengiriman.',
        '<strong>Integrated Supply Chain Pipeline:</strong> Memelihara aliran data end-to-end selama periode 18 bulan dari aplikasi pelanggan (OMS), sistem gudang (WMS), hingga aplikasi kurir Proof of Delivery (POD).'
      ],
      stack: 'PHP · Laravel · Lumen · MySQL · Midtrans · DOKU · Faspay · Anteraja API'
    }
  },
  en: {
    'loginless-payment': {
      code: 'SYS-01 // PAYMENT LINK SECURITY (IN DEVELOPMENT) — PT INDOGLOBAL NUSA PERSADA',
      title: 'Loginless Encrypted Payment Link Module',
      problem:
        'Students and prospective registrants frequently face friction when paying bills due to forgotten login credentials, requiring a direct URL-based payment mechanism that remains validated and safe from parameter tampering.',
      blueprint: [
        { title: 'Generate Payment URL', sub: 'Invoice & User Payload' },
        { title: 'OpenSSL & Base32 Encode', sub: 'Ciphertext + Checksum', core: true },
        { title: 'Guest Access URL', sub: 'Stateless Verification', core: true },
        { title: 'Invoice & History View', sub: 'Read-Only State Check' },
        { title: 'Payment Settlement', sub: 'Gateway & Status Update' }
      ],
      decisions: [
        '<strong>Stateless URL Encryption (OpenSSL):</strong> Encrypting billing identity payloads using the <strong>OpenSSL</strong> algorithm so transaction parameters cannot be read or manually altered through the URL.',
        '<strong>Base32 Token Encoding & Validation:</strong> Using <strong>Base32</strong> encoding to ensure tokens are safe from special URL characters and validating token authenticity before loading invoice data.',
        '<strong>Scoped Guest Permissions:</strong> Restricting unauthenticated endpoint access strictly to viewing active invoice details, related transaction history, and payment initiation.'
      ],
      stack: 'PHP · Laravel · MySQL · OpenSSL · Base32 · REST API · Postman'
    },
    'notification-engine': {
      code: 'SYS-02 // NOTIFICATION CENTER — PT INDOGLOBAL NUSA PERSADA',
      title: 'Dynamic Template Notification Engine',
      problem:
        'Notification message formats across ecosystem products (Pintro Mart, Pintro Event, Pintro Donasi, and school billing) were previously static, making it difficult to present messages with dynamic item lists or conditional text variations based on transaction status.',
      blueprint: [
        { title: 'Service Event Trigger', sub: 'Order / Billing / Event' },
        { title: 'Context Payload Builder', sub: 'JSON Data & Line Items' },
        { title: 'Dynamic Template Parser', sub: 'If-Else & Loop Engine', core: true },
        { title: 'Rendered Message Output', sub: 'Personalized Content', core: true },
        { title: 'Notification Dispatcher', sub: 'Multi-Channel Delivery' }
      ],
      decisions: [
        '<strong>Conditional Logic Evaluation (If-Else):</strong> Built a conditional expression parser inside notification templates to automatically adjust text blocks based on payment status, product category, or user type.',
        '<strong>Iterative List Rendering (Loops):</strong> Supported object array <em>looping</em> within templates to render shopping item details (Pintro Mart), event tickets (Pintro Event), and billing components in a single structured message.',
        '<strong>Decoupled Payload Contract:</strong> Standardized payload schemas from multiple sending services so adding new templates does not require modifying core dispatcher code.'
      ],
      stack: 'Golang · PHP · Laravel · PostgreSQL · Redis · REST API'
    },
    'pintropay-voucher': {
      code: 'SYS-03 // FINTECH & BILLING ENGINE — PINTROPAY (PT INDOGLOBAL NUSA PERSADA)',
      title: 'Voucher & Promotional Discount Engine',
      problem:
        'The PintroPay payment platform required a voucher-based promotional mechanism with the challenge of maintaining quota accuracy during concurrent user claims and ensuring consistent discount calculation before forwarding payments to the payment gateway.',
      blueprint: [
        { title: 'Checkout & Code Input', sub: 'PintroPay Client' },
        { title: 'Rule & Eligibility Check', sub: 'Min. Tx, Period, Scope' },
        { title: 'Atomic Quota Lock', sub: 'DB Transaction / Redis', core: true },
        { title: 'Net Amount Recalculation', sub: 'Discount & Fee Ledger', core: true },
        { title: 'Payment Gateway & Settle', sub: 'Commit / Rollback Usage' }
      ],
      decisions: [
        '<strong>Multi-Parameter Voucher Validation:</strong> Designed a voucher rule validation engine checking validity periods, minimum transaction amounts, <em>per-user limits</em>, and bill/merchant scope in real time.',
        '<strong>Concurrency-Safe Quota Redemption:</strong> Implemented database transaction locking (<em>row-level locking</em>) and quota reservation status tracking to prevent over-redemption during concurrent claim spikes.',
        '<strong>Lifecycle & Rollback Handling:</strong> Managed voucher status lifecycles from reservation upon invoice creation to final confirmation on payment callback—including automatic quota restoration if a transaction expires or fails.'
      ],
      stack: 'PHP · Laravel · MySQL · Redis · REST API · Postman'
    },
    'pintro-lifestyle': {
      code: 'SYS-04 // FULLSTACK MOBILE-WEB — PT INDOGLOBAL NUSA PERSADA',
      title: 'Fullstack Mobile-Web Platform: Pintro Mart, Pintro Event & Pintro Donasi',
      problem:
        'Needed to expand the Pintro ecosystem into school lifestyle transactions (shopping, event registration, and donations) with a lightweight mobile-web experience requiring no extra app installation, while staying fully integrated with the core payment and account systems.',
      blueprint: [
        { title: 'Mobile-Web UI', sub: 'Responsive Storefront & Checkout', core: true },
        { title: 'Domain Backend API', sub: 'Catalog, Ticketing & Campaign', core: true },
        { title: 'Shared Auth & Billing', sub: 'Pintro Ecosystem Sync' },
        { title: 'Relational Storage', sub: 'PostgreSQL & MySQL' },
        { title: 'Payment & Pickup Hook', sub: 'Gateway & Order Status' }
      ],
      decisions: [
        '<strong>End-to-End Fullstack Delivery:</strong> Built responsive <em>mobile-web</em> interfaces covering catalogs, carts, checkout, and order/pickup status pages, connected directly to backend REST APIs.',
        '<strong>Pintro Mart (Commerce & Order Fulfillment):</strong> Developed the mobile-web storefront alongside backend services for product management, order processing, payment summaries, and pickup status tracking.',
        '<strong>Pintro Event & Pintro Donasi:</strong> Designed event registration interfaces and donation campaign pages integrated with ticket quota validation, fund contribution recording, and automated payment reconciliation.'
      ],
      stack: 'PHP · Laravel · HTML5 · CSS3 · JavaScript · PostgreSQL · MySQL'
    },
    'microservices-migration': {
      code: 'SYS-05 // MARKETPLACE CORE — PT UKUR KREASI NUSANTARA',
      title: 'High-Throughput Microservices Migration & Event-Driven Email',
      problem:
        'Critical notification, email, and encryption services previously built on NestJS experienced rising latency and memory consumption under high load, while synchronous email delivery risked failures when SMTP services slowed down.',
      blueprint: [
        { title: 'Client Traffic', sub: 'Marketplace Apps' },
        { title: 'Kong API Gateway', sub: 'Routing & Auth' },
        { title: 'Go Core Service', sub: 'Gin Framework', core: true },
        { title: 'RabbitMQ Broker', sub: 'Queue & Retry', core: true },
        { title: 'Async Consumer', sub: 'Email / Notif Delivery' }
      ],
      decisions: [
        '<strong>NestJS to Golang Migration:</strong> Refactored and rewrote notification, email, and encryption services in <strong>Golang (Gin)</strong> to reduce processing latency and leverage goroutine efficiency under concurrent access.',
        '<strong>Asynchronous Broker with RabbitMQ:</strong> Decoupled email delivery from the main HTTP request cycle using <strong>RabbitMQ</strong> so transient provider failures are handled via retry queues.',
        '<strong>Gateway Standardization:</strong> Routed inter-service traffic through <strong>Kong API Gateway</strong> for consistent authentication and rate control.'
      ],
      stack: 'Golang · Gin · NestJS · RabbitMQ · Kong API Gateway · PostgreSQL · Redis · Docker'
    },
    'properti-credit': {
      code: 'SYS-06 // PROPERTY & GEO-DIRECTORY — UKUR PROPERTI & UKUR CARI',
      title: 'Property Listing Credit Engine & Geo-Search Backend',
      problem:
        'Required a monetization system based on property listing credit quotas with accurate balance deductions during concurrent transactions, alongside fast store location search by geographic area.',
      blueprint: [
        { title: 'Agent Request', sub: 'Publish Property' },
        { title: 'DB Transaction Lock', sub: 'Concurrency Guard', core: true },
        { title: 'Credit Ledger', sub: 'PostgreSQL ACID' },
        { title: 'Search Indexing', sub: 'Elasticsearch', core: true },
        { title: 'Geo-Location API', sub: 'Google Maps Store Sync' }
      ],
      decisions: [
        '<strong>Concurrency-Safe Credit Ledger:</strong> Designed a relational database schema for credit purchases, balance mutation logs, and listing quota deductions using <em>database transaction locking</em> to eliminate race conditions.',
        '<strong>Geo-Search & Store Indexing:</strong> Integrated <strong>Google Maps API</strong> for store coordinates and synced data to <strong>Elasticsearch</strong> to accelerate location-based directory searches.',
        '<strong>Greenfield Service Architecture:</strong> Built all core services for agent accounts, listing management, and credit transactions from the ground up.'
      ],
      stack: 'Golang · PostgreSQL · Elasticsearch · Redis · Google Maps API · Docker'
    },
    'supply-chain-payment': {
      code: 'SYS-07 // SUPPLY CHAIN & LOGISTICS — PT KEDAISAYUR INDONESIA',
      title: 'Multi-Gateway Payment & End-to-End Supply Chain (OMS/WMS/POD)',
      problem:
        'Fresh grocery distribution operations required real-time synchronization across multi-method payment confirmations, warehouse stock allocation, third-party courier dispatch, and customer proof of delivery.',
      blueprint: [
        { title: 'Customer Order', sub: 'Checkout Flow' },
        { title: 'Unified Payment', sub: 'Midtrans / DOKU / Faspay', core: true },
        { title: 'OMS -> WMS Sync', sub: 'Warehouse Stock' },
        { title: 'Anteraja API', sub: 'Logistics Dispatch', core: true },
        { title: 'Driver POD', sub: 'Proof of Delivery' }
      ],
      decisions: [
        '<strong>Multi-Payment Gateway Abstraction:</strong> Integrated <strong>Midtrans, DOKU, and Faspay</strong> into a unified payment service with signature validation and idempotent webhook handling.',
        '<strong>Automated Logistics Dispatch:</strong> Connected the order system with the <strong>Anteraja</strong> logistics API for automated airway bill generation and delivery status tracking.',
        '<strong>Integrated Supply Chain Pipeline:</strong> Maintained end-to-end data flow over an 18-month period from the customer app (OMS) and warehouse system (WMS) to the courier Proof of Delivery (POD) app.'
      ],
      stack: 'PHP · Laravel · Lumen · MySQL · Midtrans · DOKU · Faspay · Anteraja API'
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const yearNow = document.getElementById('yearNow');
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // State bahasa aktif (default 'id' atau dari localStorage)
  let currentLang = 'id';
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) {
    // Abaikan jika localStorage tidak tersedia
  }

  const langButtons = document.querySelectorAll('.lang-btn');
  const metaDesc = document.querySelector('meta[name="description"]');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch (e) {
      // Abaikan jika localStorage tidak tersedia
    }

    const dict = TRANSLATIONS[lang];
    if (!dict) return;

    if (metaDesc && dict.metaDescription) {
      metaDesc.setAttribute('content', dict.metaDescription);
    }

    // Update elemen teks biasa
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    // Update elemen yang mengandung HTML (<strong>, <em>, dll)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    // Update status tombol aktif
    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  // Terapkan bahasa awal saat halaman dimuat
  applyLanguage(currentLang);

  // Mobile Menu
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // Architecture Modal
  const modal = document.getElementById('archModal');
  const mClose = document.getElementById('mClose');
  const mCode = document.getElementById('mCode');
  const mTitle = document.getElementById('mTitle');
  const mProblem = document.getElementById('mProblem');
  const mBlueprint = document.getElementById('mBlueprint');
  const mDecisions = document.getElementById('mDecisions');
  const mStack = document.getElementById('mStack');

  let activeRow = null;

  function openArchitecture(key) {
    const docs = ARCHITECTURE_DOCS[currentLang] || ARCHITECTURE_DOCS.id;
    const item = docs[key];
    if (!item || !modal) return;

    mCode.textContent = item.code;
    mTitle.textContent = item.title;
    mProblem.textContent = item.problem;

    const nodesHtml = item.blueprint
      .map((node, i) => {
        const cls = node.core ? 'bp-node core' : 'bp-node';
        const arrow = i < item.blueprint.length - 1 ? '<span class="bp-connector">--&gt;</span>' : '';
        return `<div class="${cls}">${node.title}<small>${node.sub}</small></div>${arrow}`;
      })
      .join('');

    mBlueprint.innerHTML = `<div class="blueprint-track">${nodesHtml}</div>`;
    mDecisions.innerHTML = item.decisions.map((d) => `<li>${d}</li>`).join('');
    mStack.textContent = item.stack;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    mClose.focus();
  }

  function closeArchitecture() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (activeRow) activeRow.focus();
  }

  document.querySelectorAll('.case-row').forEach((row) => {
    row.addEventListener('click', () => {
      activeRow = row;
      openArchitecture(row.dataset.project);
    });

    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activeRow = row;
        openArchitecture(row.dataset.project);
      }
    });
  });

  if (mClose) {
    mClose.addEventListener('click', closeArchitecture);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeArchitecture();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeArchitecture();
    }
  });
});