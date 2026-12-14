const ARCHITECTURE_DOCS = {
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
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const yearNow = document.getElementById('yearNow');
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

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
    const item = ARCHITECTURE_DOCS[key];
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