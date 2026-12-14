const ARCHITECTURE_DOCS = {
  'payment-notification': {
    code: 'SYS-01 // EDTECH & BILLING — PT INDOGLOBAL NUSA PERSADA',
    title: 'Loginless Encrypted Payment Link & Dynamic Notification Engine',
    problem:
      'Orang tua maupun calon siswa sering mengalami kendala saat membayar tagihan karena lupa kredensial login, sementara tim operasional membutuhkan format notifikasi tagihan dinamis yang mendukung logika kondisi dan perulangan item.',
    blueprint: [
      { title: 'Guest URL Click', sub: 'No Auth Session' },
      { title: 'OpenSSL & Base32', sub: 'Token Decryption', core: true },
      { title: 'Invoice Validation', sub: 'PostgreSQL / Redis' },
      { title: 'Payment Webhook', sub: 'Idempotent Callback', core: true },
      { title: 'Template Parser', sub: 'If-Else & Loop Engine' }
    ],
    decisions: [
      '<strong>Stateless Encrypted URL:</strong> Mengenkripsi payload tagihan menggunakan <strong>OpenSSL</strong> yang dikombinasikan dengan validasi token <strong>Base32</strong> agar pengguna dapat memeriksa rincian tagihan, riwayat transaksi, dan membayar langsung tanpa sesi login.',
      '<strong>Conditional & Iterative Template Engine:</strong> Membangun parser pada Notification Center yang mengeksekusi blok logika bersyarat (<em>if conditions</em>) dan perulangan daftar item (<em>loops</em>) secara dinamis sebelum pesan dikirim.',
      '<strong>Lifestyle & School Finance APIs:</strong> Mengembangkan layanan transaksi untuk Pintro Mart, Pintro Event, Pintro Donasi, serta modul penarikan dana dan pelaporan eksekutif pada BMS NG & Pintro NG.'
    ],
    stack: 'Golang · PHP · Laravel · PostgreSQL · MySQL · Redis · OpenSSL · REST API'
  },
  'microservices-migration': {
    code: 'SYS-02 // MARKETPLACE CORE — PT UKUR KREASI NUSANTARA',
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
    code: 'SYS-03 // PROPERTY & GEO-DIRECTORY — UKUR PROPERTI & UKUR CARI',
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
      '<strong>Concurrency-Safe Credit Ledger:</strong> Merancang skema database relasional untuk pembelian paket kredit, pencatatan mutasi saldo, dan pemotongan kuota penayangan listing dengan <em>database transaction locking</em> agar bebas race condition.',
      '<strong>Geo-Search & Store Indexing:</strong> Mengintegrasikan <strong>Google Maps API</strong> untuk koordinat toko dan menyinkronkan data ke <strong>Elasticsearch</strong> guna mempercepat pencarian direktori berbasis lokasi.',
      '<strong>Greenfield Service Architecture:</strong> Membangun seluruh layanan inti akun agen, manajemen listing, dan transaksi kredit dari nol.'
    ],
    stack: 'Golang · PostgreSQL · Elasticsearch · Redis · Google Maps API · Docker'
  },
  'supply-chain-payment': {
    code: 'SYS-04 // SUPPLY CHAIN & LOGISTICS — PT KEDAISAYUR INDONESIA',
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
      '<strong>Integrated Supply Chain Pipeline:</strong> Memelihara aliran data end-to-end dari aplikasi pelanggan (OMS), sistem gudang (WMS), hingga aplikasi kurir Proof of Delivery (POD).'
    ],
    stack: 'PHP · Laravel · Lumen · MySQL · Midtrans · DOKU · Faspay · Anteraja API'
  }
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