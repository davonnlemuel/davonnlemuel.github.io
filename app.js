(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Language
  ------------------------------------------------------------------ */
  let lang = 'en';
  try { if (localStorage.getItem('dl-lang') === 'id') lang = 'id'; } catch (e) {}

  const ID = {
    'nav.exp': 'Pengalaman', 'nav.work': 'Proyek', 'nav.skills': 'Keahlian', 'nav.cert': 'Sertifikasi', 'nav.contact': 'Kontak',
    'h.sub': '<span class="nw">Matematika ·</span> <span class="nw">Data Analyst ·</span> <span class="nw">Data Scientist ·</span> <span class="nw">Business Intelligence ·</span> <span class="nw">Ilmu Aktuaria</span>',
    'nav.home': 'Portofolio Davonn', 'm.phone': 'Telepon', 'e.db': 'Data Analytics dan Business Intelligence', 'd.db': 'Jul - Nov 2026', 'e.sma': 'SMA, jurusan IPA', 'e.smaw': 'Jakarta Barat', 'd.sma': 'Jul 2018 - Jul 2021',
    'm.loc': 'Domisili', 'm.now': 'Sekarang', 'm.nowv': 'Underwriting Intern di Asuransi Asei', 'm.open': 'Terbuka untuk', 'm.openv': 'Posisi Data Analyst, Data Scientist, Business Intelligence, dan Aktuaria',
    'h.lead': 'Saya mengubah dataset mentah menjadi dashboard dan tool yang dipakai orang untuk mengambil keputusan. Bagian yang paling saya nikmati adalah saat tabel yang berantakan akhirnya mulai masuk akal. Belakangan saya juga mendalami data science, membangun model untuk memprediksi churn, klaim, dan premi, dan saya ingin membawa itu ke sebuah tim sebagai analis. Di bawah ini karya saya sejauh ini, dari magang, kuliah, dan proyek pribadi.',
    'c.cap': 'Ringkasan', 'c.h1': 'Yang saya kerjakan', 'c.h2': 'Contohnya',
    'c.r1': 'Dashboard Manajemen', 'c.r1e': '<a href="#exA">Company dashboard ASEI</a> · <a href="#work-oil">Penjualan minyak goreng (Power BI)</a> · <a href="#work-tableau">Data story Olist (Tableau)</a>',
    'c.r2': 'Persiapan Data Mentah', 'c.r2e': '<a href="#experience">Laporan produksi, klaim, dan renewal yang ditindaklanjuti tim</a>',
    'c.r3': 'Pemodelan Prediktif', 'c.r3e': '<a href="#work-churn">Churn pelanggan, model klasifikasi machine learning</a>',
    'c.r5': 'Pricing Aktuaria', 'c.r5e': '<a href="#work-calc">Kalkulator premi asuransi jiwa online, tabel TMI IV</a>',
    'd.uni': 'Sep 2021 - Feb 2026', 'd.nur': 'Jul 2024 - Sep 2024', 'd.ssb': 'Jan 2022 - Agu 2023',
    'a.mail': 'Kirim email',
    'c1.t': 'Tentang saya',
    'c1.a': 'Saya lulusan Matematika dengan pengalaman langsung di industri asuransi. Saya membangun dashboard dan laporan untuk manajemen senior dari data mentah sistem, supaya hal yang perlu mereka perhatikan mudah ditemukan. Saya terbiasa memakai Excel dan SQL untuk analisis, Power BI dan Tableau untuk visualisasi, serta Python untuk analisis eksploratif dan machine learning. Saya juga bisa memakai AI secara efektif dalam pekerjaan, sehingga analisis bisa selesai lebih cepat.',
    'c1.b': 'Saya mencari posisi Data Analyst, Data Scientist, Business Intelligence, atau Aktuaria yang fokus mengubah data operasional menjadi keputusan bisnis.',
    'c1.cof': 'Semasa kuliah saya ikut mendirikan usaha kopi mahasiswa yang menjual 150 gelas per hari lewat event kampus, pre-order, dan retailer lokal.',
    'c1.edu': 'Pendidikan', 'c1.e1': 'Universitas', 'c1.e2': 'Gelar', 'c1.e2v': 'Sarjana Matematika, peminatan ilmu aktuaria', 'c1.e3': 'Periode',
    'c1.th': 'Skripsi',
    'c1.thv': 'Penentuan Premi Asuransi Kendaraan Bermotor Menggunakan Sistem Bonus-Malus dengan Frekuensi Klaim Berdistribusi Geometrik dan Tingkat Keparahan Klaim Berdistribusi Lomax',
    'e.smaw': 'Jakarta Barat',
    'e.sma': 'SMA, jurusan IPA',
    'e.ach': 'Prestasi',
    'e.achv': 'Juara 2 Gitar Solo FLS2N Jakarta Barat',
    'd.sma': 'Jul 2018 - Jul 2021',
    'c1.e5': 'Bahasa', 'c1.e5v': 'Indonesia (asli), Inggris (kemampuan kerja profesional)',
    'c2.t': 'Pengalaman', 'c2.role': 'Underwriting Intern', 'c2.date': 'Agu 2026 - sekarang',
    'c2.d1': 'Membangun dashboard monitoring portofolio untuk 40 produk, mencakup premi, klaim, loss ratio, kinerja cabang, dan sebaran risiko polis, lalu mempresentasikan insight-nya ke CTO dan para kepala divisi.',
    'c2.d2': 'Mengembangkan kalkulator rate premi dan alat klasifikasi risiko untuk mendukung penilaian risiko dan keputusan penempatan reasuransi treaty/fakultatif.',
    'c2.d3': 'Membangun sistem monitoring pending matters untuk melacak pekerjaan underwriting yang belum selesai serta menilai beban kerja dan kinerja staf.',
    'c2.d4': 'Menyusun laporan fakultatif mingguan untuk kepala divisi, memantau retensi premi dan alokasi premi ke reasuransi treaty dan fakultatif.',
    'c2.d5': 'Melakukan pemodelan data klaim untuk menemukan faktor signifikan yang berkaitan dengan terjadinya klaim dan mendukung analisis risiko.',
    'c2.d6': 'Menyusun laporan produksi, klaim, dan pipeline renewal dari 200.000+ baris data mentah sistem, serta mengonsolidasikan data produksi, reasuransi, aktuaria, dan klaim untuk permintaan konsultan eksternal.',
    'ex.at': 'Dashboard perusahaan (replika)', 'ex.illus': 'Data dummy',
    'ta.1': 'Monitor portofolio', 'ta.2': 'Persebaran risiko', 'ta.3': 'Pending matters', 'ta.4': 'Fakultatif mingguan', 'ta.5': 'Profil klaim',
    'pa1.i': 'Premi, klaim, dan loss ratio per produk dan cabang, plus profil risiko portofolio. Filter per tahun dan lini bisnis.',
    'f.year': 'Tahun', 'f.line': 'Lini bisnis',
    'ch.lr': 'Produk mana yang paling rugi?', 'ch.lrs': 'loss ratio, 10 teratas, merah di atas 60%',
    'ch.br': 'Premi dan klaim per cabang', 'lg.prem': 'Premi', 'lg.claim': 'Klaim',
    'ch.si': 'Seberapa besar risiko yang kita pegang?', 'ch.sis': 'jumlah polis per kelompok nilai pertanggungan',
    'pa2.i': 'Untuk melihat portofolio yang dipegang setiap kelas bisnis (COB) di tiap cabang, dari risiko low, medium, high, sampai very high. Saya memakainya di rapat dengan kantor cabang: saya mempresentasikan profil risiko tiap cabang per kelas bisnis, lalu menindaklanjuti arahan atasan dari rapat itu.',
    'f.cob': 'Kelas bisnis (COB)', 'f.occ': 'Okupasi / risiko', 'f.si': 'Nilai pertanggungan', 'f.ded': 'Deductible',
    'ch.split': 'Penempatan nilai pertanggungan', 'lg.own': 'Retensi sendiri', 'lg.treaty': 'Treaty', 'lg.fac': 'Fakultatif',
    'pa3.i': 'Untuk melihat underwriter di tiap cabang yang masih punya pengajuan pending dan sudah berapa lama pengajuan itu menunggu.',
    'ch.pend': 'Kasus pending per underwriter, menurut lama menunggu (hari)', 'ch.br2': 'Kasus pending per cabang',
    'pa4.i': 'Pembagian premi tertulis tiap minggu antara retensi sendiri, treaty, dan reasuransi fakultatif, seperti di laporan mingguan untuk atasan.',
    'ch.fac': 'Alokasi premi per minggu',
    'pa5.i': 'Dashboard profil klaim yang sudah settled. Dipakai untuk melihat penyebab kerugian, tertanggung dengan klaim terbesar, dan kapan kerugian terjadi dalam periode polis.',
    'ch.odds': 'Odds ratio klaim per faktor', 'ch.freq': 'Klaim per 100 polis, per kelompok nilai pertanggungan',
    'ex.note': '<b>Catatan:</b> dashboard aslinya berjalan dengan data perusahaan dan tetap berada di dalam perusahaan. Replika ini mempertahankan struktur dan pertanyaan yang dijawabnya; semua angka, tertanggung, dan underwriter di sini adalah data dummy. Yang ditampilkan di sini hanya sebagian dari fiturnya.',
    'c3.r1': 'Actuarial Intern',
    'c3.d1': 'Memvalidasi dan membersihkan data demografi dan gaji karyawan di Excel agar siap untuk valuasi Defined Benefit Obligation.',
    'c3.d2': 'Mengerjakan latihan valuasi PSAK 24 berbasis kasus dengan supervisi, memakai metode Projected Unit Credit dengan berbagai asumsi aktuaria.',
    'c3.r2': 'Part-time Administrative &amp; Finance Assistant',
    'c3.d3': 'Memantau sekitar 2.200 transaksi harian (penjualan, biaya operasional, dan pembelian aset) di Excel untuk distributor unggas dengan 97 klien aktif.',
    'c3.d4': 'Mengelola piutang: melacak saldo yang belum dibayar dan mengoordinasikan penagihan ke seluruh klien.',
    'c3.d5': 'Merapikan catatan keuangan untuk monitoring arus kas dan pelaporan internal.',
    'ex.bt': 'Dashboard penjualan &amp; piutang (replika)',
    'tb.1': 'Penjualan &amp; margin', 'tb.2': 'Piutang',
    'pb1.i': 'Penjualan bulanan, laba kotor, dan selisih harga jual terhadap HPP per kilogram, dibangun dari buku penjualan.',
    'ch.sales': 'Penjualan per bulan, HPP dan laba kotor', 'lg.sales': 'Penjualan', 'lg.gp': 'Laba kotor',
    'ch.price': 'Harga jual vs HPP', 'lg.sell': 'Harga jual', 'lg.cost': 'HPP',
    'pb2.i': 'Utang baru pelanggan dibandingkan pembayaran yang masuk tiap bulan.',
    'ch.debt': 'Utang baru vs pembayaran', 'lg.new': 'Utang baru', 'lg.paid': 'Pembayaran',
    'ex.noteb': 'Nama pelanggan dan nominal diganti dengan nilai acak. Halaman-halamannya mengikuti dashboard aslinya.',
    'c4.t': 'Proyek',
    'w.tools': 'Tools', 'w.data': 'Data', 'w.ctx': 'Konteks', 'w.method': 'Metode', 'w.host': 'Hosting', 'w.type': 'Jenis',
    'w1.data': 'Tiga dataset churn: Telco Customer Churn (Kaggle, 7.032 pelanggan), penerbangan berulang (135.944 data penerbangan), dan penumpang pesawat (1.333 penumpang)',
    'w1.ctx': 'Kelompok 4 orang, proyek akhir Pemodelan Matematika, UNPAR',
    'w1.t': 'Prediksi Churn Pelanggan pada Data Telekomunikasi dan Maskapai',
    'w1.p': 'Perusahaan jasa kehilangan pendapatan berulang setiap kali pelanggan berhenti. Kalau pelanggan yang paling mungkin berhenti bisa dikenali, perusahaan bisa menawarkan sesuatu lebih dulu. Kami membandingkan model klasifikasi pada tiga dataset churn dan melihat variabel apa yang mendorong churn.',
    
    'w1.s1': 'Siapkan', 'w1.s1p': 'Bersihkan data, encode variabel kategori, standarisasi numerik.',
    'w1.s2': 'Seimbangkan', 'w1.s2p': 'Oversampling kelas churn supaya model tidak cuma menebak "bertahan".',
    'w1.s3': 'Modelkan', 'w1.s3p': 'Tuning SVM, LightGBM, AdaBoost, dan hybrid AdaBoost-SVM. Di data telekomunikasi kami menambahkan AdaBoost-Naive Bayes buatan kami sendiri.',
    'w1.s4': 'Evaluasi', 'w1.s4p': 'Accuracy, F1, precision, recall, ROC-AUC, PR-AUC, dan runtime pada data uji.',
    'w1.ds': 'Dataset',
    'w1.ds1': 'Telekomunikasi',
    'w1.ds2': 'Penerbangan berulang',
    'w1.ds3': 'Penumpang pesawat',
    'w1.evh': 'Evaluasi model',
    'w1.drh': 'Variabel terpenting',
    'w1.open': 'Baca laporan (Google Drive)',
    'w1.m': 'Model', 'w1.tnote': 'Nilai terbaik per kolom berwarna hijau. Model terbaik secara keseluruhan disorot.',
    'w2.ch': 'Dari setiap 100 pengunjung',
    'w3.data': '2.000 data penjualan level toko, 2022-2024, 12 kota, 10 merek, 5 jenis minyak',
    'w3.t': 'Dashboard Penjualan Satu Halaman untuk Retailer Minyak Goreng',
    'w3.p': 'Bisa difilter per tahun, bulan, kota, dan merek, dengan kartu KPI untuk penjualan, volume, dan toko aktif, serta measure DAX yang memilih merek dan kota terlaris.',
    'w3.k1': 'Total penjualan', 'w3.k2': 'Volume terjual', 'w3.k3': 'Bulan terlemah', 'w3.k3v': 'Mei, 22% di bawah rata-rata bulanan', 'w3.k4': 'Kota teratas', 'w3.k4v': 'Al Baha, 11,7% penjualan dan $721 per toko',
    'w3.reco': '<b>Yang perlu dilakukan:</b> siapkan promo sebelum penurunan Mei, tambah stok untuk Juli dan puncak November-Desember, dan pelajari apa yang membuat Al Baha unggul untuk diterapkan di kota lain.',
    'w4.t': 'Kalkulator Premi Asuransi Jiwa Berbasis Web',
    'w4.p': 'Mengubah perhitungan premi netto asuransi jiwa menjadi beberapa input saja, jadi hasilnya keluar dalam hitungan detik tanpa menyusun nilai kini aktuaria secara manual.',
    'w4.k1': 'Produk',
    'w4.v1': 'Whole life, term insurance, endowment, pure endowment (dwiguna)',
    'w4.k2': 'Jumlah tertanggung',
    'w4.v2': 'Single life, joint life, last survivor',
    'w4.k3': 'Input',
    'w4.v3': 'Usia, tingkat bunga, masa pertanggungan, masa pembayaran premi, uang pertanggungan',
    'w4.k4': 'Dasar',
    'w4.v4': 'Premi netto, manfaat dibayar di akhir tahun kematian, Tabel Mortalita Indonesia IV (2019)',
    'w4.src': 'Rumus mengacu pada',
    'w4.ctx': 'Dibuat bersama Fidellya Sitorus',
    'w4.open': 'Buka kalkulator',
    'w5.t': 'Premi Asuransi Kendaraan Bermotor dengan Sistem Bonus-Malus',
    'w5.free': 'Tahun tanpa klaim', 'w5.claim': 'Ajukan klaim', 
    'w5.note': 'Skema cara skala bonus-malus menggerakkan pengemudi: 10 kelas, turun satu kelas per tahun tanpa klaim, naik tiga per klaim. Skripsinya mencocokkan skala sendiri dengan data.',
    'e.utrack': 'Mata kuliah yang saya ambil (146 sks)',
    'ut.1': 'Aktuaria dan asuransi', 'ut.1s': 'Pengantar Matematika Asuransi, Matematika Asuransi, Teori Risiko, Teori Suku Bunga, Manajemen Aktuaria, Akuntansi untuk Aktuaria, Model Instrumen Keuangan',
    'ut.2': 'Statistika dan analisis data', 'ut.2s': 'Statistika Matematis 1 dan 2, Proses Stokastik, Analisis Deret Waktu, Analisis Data Media Sosial',
    'ut.3': 'Pemrograman dan machine learning', 'ut.3s': 'Pemrograman Komputer, Komputasi Numerik, Pemodelan Data dengan Python, Pembelajaran Mesin dengan Python, Pengantar Artificial Intelligence',
    'ut.4': 'Matematika', 'ut.4s': 'Kalkulus 1 dan 2, Kalkulus Vektor, Aljabar Matriks, Aljabar Linear, Matematika Diskret, Pemrograman Linear, Persamaan Diferensial Biasa dan Parsial, Analisis Real, Fungsi Kompleks, Pemodelan Matematis',
    'ut.5': 'Riset dan magang', 'ut.5s': 'Seminar, Skripsi, Kerja Praktik',
    'e.formal': 'Pendidikan formal', 'e.nonformal': 'Pendidikan non-formal', 'e.track': 'Materi yang saya pelajari',
    'e.dbn': 'Kelas malam bersama mentor, presentasi proyek di sepanjang program, live coding test Python dan SQL, dan final project tentang risiko kredit. Semua materi sudah selesai.',
    'tr.next': 'Akan datang',
    'tr.t1': 'Excel dan dashboard', 'tr.t1s': 'Lookup, PivotTable, dashboard interaktif dengan slicer (lihat <a href="#work-more">dashboard toko alat tulis</a>)',
    'tr.t2': 'Python', 'tr.t2s': 'Tipe data sampai OOP dan kode modular, di Jupyter dan Colab',
    'tr.t3': 'Statistik untuk data', 'tr.t3s': 'Statistik deskriptif, distribusi, uji t, ANOVA, p-value',
    'tr.t4': 'Data cleaning', 'tr.t4s': 'Missing value, outlier, encoding, join dan group-by di pandas',
    'tr.t5': 'Visualisasi dan EDA', 'tr.t5s': 'Matplotlib, Seaborn, cross-tab, sampling (lihat <a href="#work-hotel">project booking hotel</a>)',
    'tr.t6': 'SQL', 'tr.t6s': 'Query, subquery, window function, dan CTE di PostgreSQL',
    'tr.t7': 'Pembuatan dashboard', 'tr.t7s': 'Dashboard interaktif di Tableau, plus data storytelling (<a href="#work-tableau">lihat project Olist</a>)',
    'tr.t8': 'Analitik media sosial dan digital', 'tr.t8s': 'Google Analytics, metrik media sosial, channel marketing (lihat <a href="#work-more">analisis engagement media sosial</a>)',
    'tr.t9': 'Analisis funnel dan cohort', 'tr.t9s': 'Konversi per tahap, retensi per cohort (lihat <a href="#work-ecom">project e-commerce</a> dan <a href="#work-more">analisis edtech dan fintech</a>)',
    'tr.t10': 'A/B testing', 'tr.t10s': 'Desain tes, signifikansi, membaca hasil (lihat <a href="#work-spotify">tes campaign Spotify</a>)',
    'tr.t11': 'Segmentasi pelanggan', 'tr.t11s': 'Teknik segmentasi, hasil di Power BI (lihat <a href="#work-more">segmentasi pelanggan RFM</a>)',
    'tr.t12': 'Final project', 'tr.t12s': 'Credit risk segmentation dari 113.060 pinjaman Prosper dengan Python, SQL, Power BI, dan random forest (lihat <a href="#work-prosper">final project</a>)',
    'tw.t1': 'Jul 2026', 'tw.t2': 'Agu 2026', 'tw.t3': 'Agu 2026', 'tw.t4': 'Agu 2026', 'tw.t5': 'Sep 2026', 'tw.t6': 'Sep 2026', 'tw.t7': 'Sep 2026', 'tw.t8': 'Okt 2026', 'tw.t9': 'Okt 2026', 'tw.t10': 'Okt 2026', 'tw.t11': 'Okt 2026', 'tw.t12': 'Nov 2026',
    'v.cap': 'Di tenda kami saat event kampus, bersama co-founder saya. Di depan: kopi botolan untuk pre-order dan retailer.',
    'd.kopi': 'Jan 2024 - Jul 2025',
    'v.h': 'Kewirausahaan', 'v.role': 'Co-Founder', 'v.kind': 'Usaha kopi mahasiswa',
    'v.d1': 'Ikut mendirikan usaha kopi untuk mahasiswa dan mengelola penjualan lewat pre-order dan distribusi langsung.',
    'v.d2': 'Menjalankan tenant di event kampus dengan penjualan sekitar 150 gelas kopi per hari.',
    'v.d3': 'Membangun kerja sama dengan toko retail lokal untuk memperluas distribusi.',
    'v.d4': 'Mengurus catatan keuangan, penentuan harga, promosi, dan koordinasi dengan panitia event kampus.',
    'w5.type': 'Skripsi, Matematika, UNPAR',
    'w5.data': 'Portofolio asuransi tanggung jawab pihak ketiga kendaraan bermotor di Belgia, 1997: 14.505 pemegang polis. Tingkat keparahan klaim disimulasikan dengan Python.',
    'w5.method': 'Premi Bayesian, maximum likelihood, uji Chi-Square, Python dan Excel',
    'w5.f3': 'premi awal dengan frekuensi dan tingkat keparahan',
    'w5.simh': 'Coba sendiri: bagaimana premi bergerak',
    'w5.simp': 'Tabel ini berisi premi tahun berikutnya setelah <i>t</i> tahun dengan total <i>K</i> klaim. Tambahkan tahun di bawah, stabilonya akan mengikuti posisi Anda di tabel.',
    'w5.msev': 'Frekuensi dan keparahan',
    'w5.mfreq': 'Frekuensi saja',
    'w5.tlab': 'Total keparahan klaim (T)',
    'w5.y0': 'Tahun tanpa klaim',
    'w5.y1': 'Tahun dengan 1 klaim',
    'w5.y2': 'Tahun dengan 2 klaim',
    'w5.reset': 'Ulang',
    'w5.findh': 'Temuan skripsi',
    'w5.repo': 'Baca skripsi (repositori UNPAR)',
    'w5.gd': 'Data',
    'w5.f1': 'pemegang polis',
    'w5.gg': 'Geometrik · frekuensi klaim',
    'w5.f2': 'χ² = 1,579, di bawah nilai kritis 7,815 pada α = 5%',
    'w5.gl': 'Lomax · tingkat keparahan klaim',
    'w5.ps': 'parameter bentuk',
    'w5.pm': 'parameter skala',
    'w5.pnote': 'Tanda topi menandakan taksiran dari data. Ketiganya menghasilkan premi awal $246,66.',
    'w5.p': 'Premi kendaraan bermotor di Indonesia masih banyak memakai tarif tetap, jadi pengemudi yang hati-hati membayar sama dengan yang klaim setiap tahun. Sistem Bonus-Malus adalah cara yang lebih adil untuk menentukan premi: premi turun setelah tahun tanpa klaim dan naik setelah ada klaim. Saya memodelkan frekuensi klaim sebagai Poisson dengan parameter eksponensial, yang menghasilkan distribusi geometrik, dan tingkat keparahan klaim sebagai eksponensial dengan parameter inverse gamma, yang menghasilkan distribusi Lomax.',
    'w5.k1': '<b>Model geometrik cocok dengan data jumlah klaim.</b> Dengan <i class="hat hat--tall">θ</i> = 8,3506, statistik Chi-Square sebesar 1,579 terhadap nilai kritis 7,815 (df = 3, α = 5%), sehingga model tidak ditolak.',
    'w5.k2': '<b>Memperhitungkan besar klaim membuat malus lebih adil.</b> Tiga klaim di tahun pertama menaikkan premi 257,22% jika hanya frekuensi yang dihitung (Tabel 4.6), tetapi hanya 76,17% jika tingkat keparahan ikut dihitung (Tabel 4.5).',
    'w5.k3': '<b>Klaim yang lebih besar menaikkan malus; bonus tanpa klaim tidak berubah.</b> Total keparahan T yang lebih tinggi menaikkan malus di setiap kolom K pada Tabel 4.7 sampai 4.9, sementara bonus tanpa klaim tetap sama: 26,43% setelah tiga tahun tanpa klaim.',
    'w5.k4': '<b>Tiap parameter menggeser bonus dan malus ke arah berbeda.</b> θ yang lebih besar menurunkan bonus dan menaikkan malus. Parameter skala m yang lebih besar menurunkan malus, dan parameter bentuk s yang lebih besar menaikkannya; keduanya tidak mengubah bonus.',
    'w.more': 'Analisis lainnya',
    'w7.n': 'Data Story Penjualan Olist',
    'w7.ns': 'Tableau · Bootcamp Dibimbing',
    'w7.data': 'Olist, marketplace online di Brasil: 97.688 pesanan dari 27 provinsi, Jan 2017 sampai Okt 2018',
    'w7.ctx': 'Tugas 8, bootcamp Data Analytics and Business Intelligence Dibimbing',
    'w7.t': 'Penjualan Olist Naik Pesat, Tapi Pengiriman ke Beberapa Provinsi Masih Telat',
    'w7.p': 'Data story Tableau saya untuk Olist, marketplace online di Brasil. Isinya revenue per bulan, kategori yang paling laku, cara pelanggan membayar, dan provinsi yang paling sering menerima pesanan telat.',
    'w7.f2': 'dari kesehatan dan kecantikan, kategori teratas',
    'w7.f3': 'pengiriman telat ke Alagoas (São Paulo: 4,5%)',
    'w7.note': '<b>Contoh tampilan.</b> Dibangun ulang dari data workbook-nya, jadi angkanya sama dengan Tableau. Klik provinsi di peta untuk memfilter.',
    'w7.reco': '<b>Rekomendasi:</b> benahi pengiriman di Alagoas, Maranhão, dan Rio de Janeiro dulu, siapkan stok kategori teratas sebelum puncak November, dan buat promo kartu kredit, karena sekitar 3 dari 4 pembayaran memakai kartu kredit.',
    'w7.open': 'Buka di Tableau Public',
    'w3.drive': 'Buka file Power BI (Google Drive)',
    'w3.note': 'Dibangun ulang di browser dari data model laporannya sendiri: layout sama, measure sama, seluruh 2.000 data. Pakai slicer dan dropdown-nya seperti di Power BI.',
    'pj.hint': 'Pilih proyek untuk membukanya.',
    'w1.n': 'Prediksi Churn Pelanggan', 'w1.ns': 'Python · Machine Learning',
    'w3.n': 'Dashboard Penjualan Minyak Goreng', 'w3.ns': 'Power BI · DAX',
    'w4.n': 'Kalkulator Premi Jiwa', 'w4.ns': 'Python · Aplikasi Web',
    'fp.gap': 'berhenti',
    'fp.fn1': 'Data mentah',
    'fp.fn1n': '−877 duplikat, pinjaman batal, dan tanggal salah',
    'fp.fn2': 'Setelah cleaning',
    'fp.fn2n': '−28.948 pinjaman dengan sistem rating lama',
    'fp.fn3': 'Era rating baru, sejak Jul 2009',
    'fp.fn3n': '−73.351 pinjaman yang tenornya belum habis',
    'fp.fn4': 'Tenor sudah habis',
    'fp.fn4n': '−226 masih dicicil atau telat',
    'fp.fn5': 'Status akhir',
    'fp.fnk': '<b>10.535 pinjaman dengan status akhir inilah yang dipakai di analisis selanjutnya.</b>',
    'fp.fn5n': '<small class="ok">Lunas: 8.917</small><small class="bad">Macet: 1.618</small>',
    'fp.i1': 'Skor kredit',
    'fp.i2': 'Tenor',
    'fp.i3': 'Cicilan/pendapatan',
    'fp.i4': 'Pengajuan kredit 6 bulan',
    'fp.i5': 'Peminjam ulang',
    'fp.b1': 'HR <em class="fp-plus">+</em> pendapatan $100.000+',
    'fp.b2': 'HR <em class="fp-plus">+</em> peminjam ulang',
    'fp.b3': 'HR <em class="fp-plus">+</em> pendapatan $75.000-99.999',
    'fp.w1': 'AA <em class="fp-plus">+</em> DTI tidak tercatat',
    'fp.w2': 'Tenor 12 bulan <em class="fp-plus">+</em> DTI tidak tercatat',
    'fp.w3': 'Peminjam baru <em class="fp-plus">+</em> tanpa pendapatan',
    'fp.n1t': 'Hasil',
    'fp.n2t': 'Tentang data',
    'fp.n3t': 'EDA',
    'fp.n4t': 'Segmentasi',
    'fp.n5t': 'Dashboard',
    'fp.r0': 'Menolak lebih banyak peminjam bukan sumber tambahan untung Prosper. Setiap rating sudah menghasilkan bunga lebih besar dari kerugian akibat macet; tambahannya ada di penilaian risiko yang lebih tajam di dalam setiap rating.',
    'fp.f1': 'tingkat macet setelah<br>aturan 2009', 'fp.f1b': 'dari 36,9%',
    'fp.kp1': 'Tingkat kemacetan', 'fp.kp1n': 'Setelah perubahan sistem pada 2009, tingkat kemacetan turun lebih dari setengahnya.', 'fp.kp2n': 'Setelah perubahan yang sama, keuntungan investor meningkat drastis, dari rugi menjadi untung.', 'fp.kp3n': 'Model yang saya pilih lebih baik membedakan pinjaman macet dibanding klasifikasi rating yang dipakai Prosper.', 'fp.kp1a': '36,9%', 'fp.kp1b': '16,3%', 'fp.kpP1': 'Periode 1', 'fp.kpP2': 'Periode 2',
    'fp.lnn': 'Merah: tingkat macet 20% ke atas. Angka kecil: jumlah pinjaman per kelompok skor.', 'fp.pk1': 'Macet', 'fp.pk2': 'Bunga', 'fp.pk3': '12,9%', 'fp.pk4': '9,1%', 'fp.pk5': '13,9%', 'fp.pk6': '25,5%',
    'fp.d0': '*) Dashboard berikut adalah replika dari file Power BI.',
    'fp.g1v': '68,8%', 'fp.g1w': '72,7%',
    'fp.e0': '*) EDA dilakukan dengan menggunakan Python.',
    'fp.tlh': 'Timeline data Prosper', 'fp.tl1': 'Sistem rating lama', 'fp.tl1d': 'Nov 2005 - Okt 2008', 'fp.tlg': 'Berhenti', 'fp.tlgd': '9 bulan', 'fp.tl2': 'Sistem rating baru', 'fp.tl2d': 'Jul 2009 - Mar 2014',
    'fp.kp2': 'Total keuntungan', 'fp.kp2a': '−$14,71 jt', 'fp.kp2b': '+$4,35 jt',
    'fp.kp3': 'AUC score', 'fp.kp3a': '72,7%', 'fp.kp3b': 'Model random forest', 'fp.kp3c': '68,8%', 'fp.kp3d': 'Klasifikasi rating risiko Prosper',
    'fp.f4': 'untung investor per $100,<br>$5,32 jt dari 10.535 pinjaman',
    'fp.f2': 'untung investor kalau segmen<br>paling berisiko ditolak',
    'fp.f3': 'AUC: model saya vs<br>rating Prosper sendiri',
    'fp.rh1': 'Jawaban empat business question',
    'fp.q1': 'Siapa yang membuat investor untung atau rugi?',
    'fp.q1a': 'Kelompok paling menguntungkan adalah peminjam berisiko tinggi (HR) yang berpendapatan tinggi, dengan keuntungan sampai $27,09 per $100 pinjaman. Di lain sisi, kelompok yang rugi sebagian besar tidak punya data debt-to-income (DTI).',
    'fp.q2': 'Bagaimana kalau yang paling berisiko ditolak?',
    'fp.q2a': '529 macet terhindar, tetapi 1.456 pinjaman lancar ikut hilang dan untung turun $0,94 jt.',
    'fp.q3': 'Apakah bunga sudah sesuai dengan risikonya?',
    'fp.q3a': 'Ya. Bunga Prosper sudah cukup menutup kerugian akibat macet di semua rating, sehingga tidak ada rating yang rugi.',
    'fp.q4': 'Ciri apa yang paling menentukan macet?',
    'fp.q4a': 'Berdasarkan model random forest, skor kredit dan tenor merupakan faktor terpenting yang menentukan kemacetan. Selain itu, model random forest dari ciri-ciri ini mengurutkan risiko lebih baik dari rating.',
    'fp.h8': 'Rekomendasi kebijakan',
    'fp.n1': 'Jangan menolak segmen berisiko secara massal',
    'fp.n1p': 'Menolak segmen paling berisiko menurunkan untung $0,94 jt. Peminjam HR berpendapatan tinggi dan HR peminjam ulang adalah pembawa untung terbesar.',
    'fp.n2': 'Perketat pencatatan DTI dan jadikan penentu bunga',
    'fp.n2p': 'Tingkat kemacetan pinjaman tanpa DTI setara dengan pinjaman rating D, dan pinjaman ini juga muncul di segmen yang rugi. Selain itu, peminjam AA dengan DTI 30-40% memiliki tingkat kemacetan setara rating D, tetapi membayar bunga yang jauh lebih rendah.',
    'fp.n3': 'Perkuat penilaian risiko dengan skor kredit dan tenor',
    'fp.n3p': 'Dua unsur ini adalah variabel terpenting dalam pemodelan, sehingga bisa digunakan lebih signifikan untuk menentukan segmen risiko pinjaman.',
    'fp.h9': 'Yang saya pelajari',
    'fp.x1': '<b>Nilai pinjaman dari yang tersisa untuk investor, bukan hanya dari macet atau tidaknya.</b> Peminjam yang macet di bulan ke-30 bisa saja sudah membayar bunga lebih besar dari pokok yang masih tersisa.',
    'fp.x2': '<b>Hanya hitung pinjaman yang tenornya sudah habis.</b> 57.963 pinjaman sejak 2011 masih dicicil per Maret 2014; kalau ikut dihitung, tingkat macet terlihat jauh lebih rendah dari aslinya.',
    'fp.l1a': 'Slide: kesimpulan',
    'fp.l1b': 'Slide: business questions',
    'fp.lk': 'File pengerjaan bagian ini',
    'fp.a0': 'Data pinjaman nyata dari Prosper yang dipublikasikan di Kaggle: satu baris untuk satu pinjaman, dari pinjaman pertama November 2005 sampai snapshot 12 Maret 2014.',
    'fp.a1': 'pinjaman',
    'fp.a2': 'kolom: 61 numerik,<br>15 kategorik, 5 tanggal',
    'fp.a3': 'kolom',
    'fp.a4': 'total dana disalurkan',
    'fp.ah1': 'Data preparation',
    'fp.ac1': 'Tingkat macet hanya adil dihitung dari pinjaman yang sudah menjalani seluruh tenornya. Setiap langkah di bawah menyebut apa yang dikeluarkan.',
    'fp.ah2': 'Cleaning',
    'fp.c0a': 'Masalah',
    'fp.c0b': 'Jumlah',
    'fp.c0c': 'Tindakan',
    'fp.c1a': 'Pinjaman tercatat dua kali (hanya ProsperScore yang beda)',
    'fp.c1c': 'Simpan satu baris, ProsperScore dikosongkan',
    'fp.c2a': 'Pinjaman batal',
    'fp.c2c': 'Dibuang',
    'fp.c3a': 'Tanggal tutup sebelum tanggal cair',
    'fp.c3c': 'Dibuang',
    'fp.c4a': 'Skor kredit bernilai 0',
    'fp.c4c': 'Diganti kosong',
    'fp.c5a': 'Pendapatan di bawah $100 per bulan, atau $0 dengan pendapatan disembunyikan',
    'fp.c5c': 'Diganti kosong',
    'fp.c6a': 'Pendapatan sangat tinggi (outlier IQR)',
    'fp.c6c': 'Dibiarkan: peminjam nyata, bukan salah input',
    'fp.ak': '<b>45 dari 81 kolom dibuang</b>: detail biro kredit yang sudah terwakili skor kredit dan DTI, kolom yang sama atau turunan kolom lain, kolom yang kosong lebih dari 80%, ID tambahan, dan kolom yang tidak terkait pertanyaan bisnis. <b>15 kolom ditambahkan</b>, yang terpenting untung bersih investor = bunga diterima − biaya Prosper − pokok hilang.',
    'fp.l2a': 'Slide: informasi data',
    'fp.l2b': 'Slide: persiapan data',
    'fp.l2c': 'Colab: cleaning',
    'fp.l2d': 'Data bersih (CSV)',
    'fp.eh1': '1 · Pinjaman per tahun periode Nov 2005 sampai Mar 2014',
    'fp.ec1': 'Pinjaman cair per tahun. Penyaluran berhenti dari Okt 2008 sampai Jul 2009 selama Prosper mendaftar ke regulator pasar modal AS. *2014 hanya Januari sampai Maret.',
    'fp.ek1': '<b>Penyaluran naik dari 5.652 pinjaman di 2010 menjadi 33.911 di 2013.</b>',
    'fp.h2': '2 · Setelah aturan rating berubah di 2009, macet turun lebih dari separuh',
    'fp.c2': 'Tingkat macet per tahun cair, dari pinjaman yang sudah lunas atau macet. Prosper kembali dengan sistem rating baru dan skor kredit minimal 600.',
    'fp.k2': '<b>Pinjaman 2006-2008 macet 36,9% dan membuat investor rugi $14,71 jt. Pinjaman 2009-2010 macet 16,3% dan memberi untung $4,35 jt.</b> Setelah perubahan sistem rating, turunnya macet dan naiknya keuntungan di periode 2 teruji signifikan berdasarkan uji Pearson chi-square dan Welch t-test.',
    'fp.eh3': '3 · Makin tinggi skor kredit, makin jarang macet',
    'fp.ec3': 'Tingkat macet per skor kredit, 10.535 pinjaman sejak Jul 2009 yang tenornya sudah habis. Merah: 20% ke atas.',
    'fp.ek3': '<b>Macet turun dari 22,0% di skor 600-639 menjadi 2,5% di skor 840 ke atas.</b> Skor kredit juga menjadi prediktor terkuat di model.',
    'fp.h3': '4 · Di dalam rating yang sama, DTI masih membedakan risiko',
    'fp.c3': 'Tingkat macet per rating Prosper (AA paling aman, HR paling berisiko) dan rasio utang terhadap pendapatan (DTI).',
    'fp.hn': 'Tidak tercatat',
    'fp.k3': 'Perhatikan bahwa pada tingkat DTI 30-40%, tingkat kemacetan peminjam AA mendekati peminjam D, padahal bunga AA jauh di bawah peminjam rating D (kotak hitam). Dari sini didapatkan bahwa DTI bisa digunakan untuk menentukan risiko atau rating peminjam sekaligus besaran bunganya.',
    'fp.l3a': 'Slide: tren dan key insight',
    'fp.l3b': 'Slide: rating dan DTI',
    'fp.l3c': 'Colab: cleaning, EDA, dan uji hipotesis',
    'fp.s0': '*) Analisa risiko segmentasi dikerjakan menggunakan PostgreSQL dan Python pada 10.535 pinjaman sejak Juli 2009 yang tenornya sudah habis.',
    'fp.bh1': '<small>Business Question 1</small>Peminjam mana yang membuat investor untung, dan mana yang rugi?',
    'fp.bc1': 'Tiga pasangan peminjam terbaik dan terburuk berdasarkan untung bersih per $100 yang dipinjamkan.',
    'fp.bg1': 'Paling untung',
    'fp.bg2': 'Rugi',
    'fp.bk1': '<b>Pembawa untung terbesar adalah peminjam HR yang berpendapatan tinggi atau pernah meminjam.</b> Bunga tinggi mereka lebih dari cukup menutup macetnya.',
    'fp.h5': '<small>Business Question 2</small>Apa yang terjadi kalau peminjam paling berisiko ditolak?',
    'fp.c5': 'Dua skenario penolakan pada 10.535 pinjaman yang sama: 1.618 macet, 8.917 lunas, untung bersih investor $5,32 jt.',
    'fp.u0': 'Skenario',
    'fp.u1': 'Macet terhindar',
    'fp.u2': 'Lunas ikut ditolak',
    'fp.u3': 'Untung investor',
    'fp.u4': 'Tolak segmen berisiko',
    'fp.u5': 'Tolak segmen yang rugi',
    'fp.u6': 'Tanpa penolakan', 'fp.u7': '$5,32 jt', 'fp.u8': '$4,38 jt <small class="neg">(−$0,94 jt)</small>', 'fp.u9': '$5,33 jt <small class="pos">(+$9.576)</small>',
    'fp.k5': '<b>Menolak pasangan paling berisiko menghindari 529 macet, tapi untung turun $0,94 jt.</b> Menolak pasangan dengan untung terendah hanya menambah $9.576. Diperoleh bahwa menolak peminjam berisiko bukan sumber utama keuntungan.',
    'fp.h4': '<small>Business Question 3</small>Apakah peminjam sudah membayar bunga yang sesuai dengan risikonya?',
    'fp.c4': 'Ke mana bunga dari setiap $100 yang dipinjamkan. Panjang batang adalah bunga yang diterima; angkanya adalah yang tersisa untuk investor.',
    'fp.cvy': 'Bunga per $100', 'fp.cvt1': 'Tinggi batang = bunga yang diterima', 'fp.cvt2': 'Semua angka per $100 pinjaman',
    'fp.cvu0': '$5,43', 'fp.cvp0': '$3,10', 'fp.cvb0': '$9,69', 'fp.cvu1': '$6,72', 'fp.cvp1': '$4,10', 'fp.cvb1': '$12,09', 'fp.cvu2': '$8,63', 'fp.cvp2': '$5,87', 'fp.cvb2': '$15,81', 'fp.cvu3': '$11,25', 'fp.cvp3': '$8,71', 'fp.cvb3': '$21,37', 'fp.cvu4': '$13,85', 'fp.cvp4': '$13,96', 'fp.cvb4': '$29,35', 'fp.cvu5': '$13,96', 'fp.cvp5': '$17,10', 'fp.cvb5': '$32,65', 'fp.cvu6': '$18,90', 'fp.cvp6': '$18,18', 'fp.cvb6': '$38,84',
    'fp.m1': 'Model', 'fp.m2': 'Banyak pohon', 'fp.m3': 'Pembagian data', 'fp.m3v': '80% latih : 20% uji', 'fp.m4': 'Fitur', 'fp.m4v': '14 ciri peminjam (tanpa rating dan bunga)',
    'fp.l1': 'Pokok hilang',
    'fp.l2': 'Biaya Prosper',
    'fp.l3': 'Untung bersih investor',
    'fp.k4': '<b>Bunga sudah sesuai risiko di setiap rating.</b> Perhatikan bahwa investor untung $5,43 di AA dan $18,90 di HR per $100 pinjaman. HR kehilangan pokok paling besar, tetapi juga membayar bunga paling besar. Jadi, keuntungan semakin besar diperoleh pada rating yang lebih berisiko.',
    'fp.h6': '<small>Business Question 4 – Data Modelling</small>Ciri peminjam apa yang paling menentukan macet?',
    'fp.c6': 'Random forest dengan 300 pohon dari 14 ciri peminjam (tanpa rating dan bunga), diuji pada 2.107 pinjaman yang tidak pernah dilihatnya. AUC adalah porsi pasangan pinjaman (macet, lunas) yang pinjaman macetnya diberi skor risiko lebih tinggi.',
    'fp.g1': 'AUC di data uji',
    'fp.g1a': 'Rating Prosper',
    'fp.g2': 'Turunnya AUC kalau kolom diacak',
    'fp.k6a': 'Model random forest membedakan pinjaman macet dan lunas lebih baik dari rating Prosper.',
    'fp.k6b': 'Skor kredit dan tenor adalah variabel terpenting dalam model random forest, sehingga faktor ini layak dipertimbangkan lebih dalam untuk menentukan rating dan bunga.',
    'fp.l4a': 'Slide: BQ1 sampai BQ3',
    'fp.l4b': 'Slide: model (BQ4)',
    'fp.l4c': 'Query SQL (folder project)',
    'fp.l4d': 'Colab: model',
    'fp.c7': 'Dua halaman: seluruh portofolio, serta risiko dan untung per segmen. Dibangun ulang di browser dari data dan measure DAX yang sama, dengan filter yang sama. Pilih halaman, lalu pakai filternya seperti di Power BI.',
    'fp.pg1': 'Portofolio pinjaman',
    'fp.l5a': 'Slide: dashboard',
    'fp.l5b': 'File Power BI (folder project)',
    'fp.data': 'Prosper Loan Data (Kaggle): 113.937 pinjaman, 81 kolom, Nov 2005 sampai Mar 2014',
    'fp.method': 'Chi-square dan uji t Welch, analisis segmen di SQL, random forest, permutation importance',
    'fp.ctx': 'Final project, bootcamp Data Analytics dan Business Intelligence Dibimbing',
    'fp.t': 'Segmentasi Risiko Kredit Peminjam Prosper',
    'fp.org1': 'Bootcamp Data Analytics dan Business Intelligence',
    'fp.org2': 'Final Project',
    'fp.p': 'Prosper adalah platform P2P lending di Amerika Serikat, tempat investor mendanai pinjaman dan menanggung kerugian kalau peminjam berhenti membayar. Dalam project ini, saya mensimulasikan diri sebagai data analyst di tim credit risk Prosper dan menyegmentasi 113.937 pinjaman untuk melihat pinjaman mana yang menguntungkan atau merugikan investor, serta karakteristik peminjam seperti apa yang paling berisiko menyumbang kemacetan.',
    'fp.o1': 'Buka slide presentasi',
    'fp.o2': 'Buka notebook Colab',
    'fp.o3': 'Folder lengkap project (Google Drive)',
    'fp.n': 'Credit Risk Segmentation',
    'fp.ns': '<strong>Final Project</strong> · Python · SQL · Power BI',
    'w5.n': 'Skripsi: Pricing Bonus-Malus', 'w5.ns': 'Pemodelan Aktuaria',
    'w6.n': 'Analisis Lainnya', 'w6.ns': '5 Karya Singkat',
    'm3.link': 'Buka file',
    'w2.n': 'Customer Journey E-commerce',
    'w2.ns': 'Python · Funnel dan Cohort',
    'ec.per': 'FY2025 = tahun penuh 2025 (Jan sampai Des), dibandingkan dengan data 2024.<br>Data mencakup Jan 2023 sampai Des 2025.',
    'ec.ht': 'Setiap angka adalah % pendaftar bulan itu di 2024 yang membeli, dihitung per bulan sejak daftar.',
    'ec.b1': '−21,4%',
    'ec.b2': '+13,0%',
    'ec.b3': '30,3% → 37,6%',
    'ec.data': 'Dataset latihan toko online, Jan 2023 sampai Des 2025: 56.894 event funnel, 5 persona pembeli, data transaksi',
    'ec.ctx': 'Hands-on project, bootcamp Data Analytics and Business Intelligence Dibimbing',
    'ec.t': 'Pengunjung Turun, Pembeli Naik:<br>Customer Journey E‑commerce',
    'ec.p': 'Traffic toko turun di 2025. Saya cek apakah penjualan ikut turun, lalu apakah pelanggan yang daftar di 2024 terus membeli. Kedua bagian memakai data dari toko yang sama.',
    'ec.f1': 'pengunjung',
    'ec.f2': 'pembeli',
    'ec.f3': 'cart ke purchase (1 tahun)',
    'ec.h1': '1 · Funnel: pengunjung turun, pembeli naik',
    'ec.c1': 'Pelanggan unik di tiap tahap, 2024 (terang) dan 2025 (gelap).',
    'ec.c2': 'Persentase pelanggan yang lanjut ke tahap berikutnya, 2023 sampai 2025. Cart ke purchase naik paling besar di 2025: +7,3 poin persentase.',
    'ec.h2': '2 · Penurunan terbesar: halaman produk',
    'ec.k1': '<b>68,4% pelanggan yang melihat produk di 2025 tidak menambahkannya ke keranjang.</b> Itu sekitar 4.100 orang. Angkanya 78,9% di 2023 dan 71,5% di 2024. Pelanggan ini sudah membuka halaman produk, jadi halaman itu yang pertama perlu diperbaiki.',
    'ec.h3': '3 · Cart ke purchase per persona pembeli',
    'ec.c3': 'Cart ke purchase, 2024 (terang) dan 2025 (gelap), dengan pengunjung dan pembeli 2025 per persona.',
    'ec.k2': '<b>Empat dari lima persona lebih sering checkout di 2025.</b> Everyday Shopper, 40% dari pengunjung, naik paling besar: dari 26,6% ke 39,0%. Gift Shopper turun dari 37,4% ke 31,3%, tetapi itu hanya 30 pembeli dari 96 keranjang, terlalu sedikit untuk disebut tren.',
    'ec.h4': '4 · Cohort: pendaftar 2024 mana yang membeli, per bulan',
    'ec.g1': 'membeli di bulan daftar (M0)',
    'ec.g2': 'membeli di bulan ke-2',
    'ec.g3': 'masih membeli di bulan ke-12, dari 599 pelanggan',
    'ec.k3': '<b>Pelanggan yang daftar di semester 2 2024 (mulai Juli) membeli lebih cepat.</b> Sekitar 17% membeli di bulan daftarnya, dibanding sekitar 6% di semester 1 (Januari sampai Juni). Jumlahnya juga mengecil: 336 pendaftar di semester 1, 263 di semester 2.',
    'ec.h5': 'Yang akan saya cek berikutnya',
    'ec.n1': 'Cari ke mana traffic pergi',
    'ec.n1p': 'Pengunjung turun 20 sampai 25% di setiap persona, jadi penurunannya tidak terkait satu kelompok pelanggan. Langkah berikutnya: pecah sesi per campaign.',
    'ec.n2': 'Perbaiki halaman produk',
    'ec.n2p': '68% yang melihat produk tidak menambahkan ke keranjang. Checkout sudah mengubah 37,6% keranjang jadi pembelian, jadi lebih banyak keranjang berarti lebih banyak pesanan.',
    'ec.n3': 'Cek ulang checkout Gift Shopper',
    'ec.n3p': 'Satu-satunya persona yang cart ke purchase-nya turun, dari 37,4% ke 31,3%. Dengan 30 pembeli, pastikan dulu dengan data yang lebih banyak.',
    'ec.n4': 'Buat pendaftar baru membeli di bulan pertama',
    'ec.n4p': '11% pendaftar 2024 membeli di bulan mereka daftar. Kelompok Juli sampai Desember mencapai 17%.',
    'ec.lim': '<b>Batasan:</b> saya menghitung pelanggan unik per tahun, bukan sesi. Data ini menunjukkan apa yang berubah, bukan alasannya. Kelompok kecil, seperti Gift Shopper dan cohort akhir 2025, bisa berubah banyak hanya karena beberapa pelanggan.',
    'ec.open1': 'Buka slide (Google Drive)',
    'ec.open2': 'Buka notebook Colab',
    'hb.n': 'Pembatalan Booking Hotel', 'hb.ns': 'Python · EDA',
    'hb.data': 'Dataset booking hotel dari bootcamp, Jul 2017 sampai Agu 2019: 83.293 booking, 33 kolom, 64 hotel, 165 negara',
    'hb.ctx': 'Tugas EDA, bootcamp Data Analytics and Business Intelligence Dibimbing',
    'hb.t': 'Siapa yang Membatalkan Booking Hotel,<br>dan Berapa Kerugiannya',
    'hb.p': '37% dari 83.293 booking di dataset ini dibatalkan. Saya mencari booking yang paling mungkin batal, menghitung berapa nilai booking yang hilang karena pembatalan, lalu menjadikannya tiga perubahan yang bisa diuji hotel.',
    'hb.b1': '37%', 'hb.f1': 'booking dibatalkan',
    'hb.b2': '$9,13 jt', 'hb.f2': 'nilai booking hilang<br>Jul 2017 sampai Agu 2019',
    'hb.h1': '2 · Makin jauh hari booking, makin besar kemungkinan batal',
    'hb.c1': 'Tingkat pembatalan per lead time, yaitu jumlah hari antara booking dan kedatangan. Dalam kurung: porsi kelompok itu dari seluruh booking.',
    'hb.l1': '0 sampai 30 hari (32,3%)', 'hb.l2': '31 sampai 90 hari (24,9%)', 'hb.l3': '91 sampai 180 hari (22,2%)', 'hb.l4': '181 sampai 365 hari (17,9%)', 'hb.l5': 'Lebih dari 365 hari (2,7%)',
    'hb.k1': '<b>Booking yang dibuat lebih dari 180 hari sebelumnya adalah 20,6% dari seluruh booking, dan 55 sampai 67% di antaranya batal.</b> Booking yang dibuat dalam sebulan terakhir batal 18,5%.',
    'hb.h2': '1 · Berapa kerugian dari pembatalan',
    'hb.c2': 'Ke mana $29,84 juta nilai booking pergi, Jul 2017 sampai Agu 2019.',
    'hb.s1': 'Menginap: $18,18 jt (60,9%)', 'hb.s2': 'Batal: $9,13 jt (30,6%)', 'hb.s3': 'Batal, deposit Non Refund tidak dikembalikan: $2,52 jt (8,5%)',
    'hb.c3': 'Nilai yang hilang karena pembatalan dalam satu tahun rata-rata, per bulan. Total 12 bulannya $3,96 juta.',
    'hb.k2': '<b>Juli dan Agustus paling banyak hilang: $1,22 juta per tahun, 31% dari kerugian setahun.</b> Harga kamar paling tinggi di dua bulan ini (ADR $127 di Juli, $140 di Agustus), jadi setiap malam yang batal kehilangan lebih banyak.',
    'hb.h3': '3 · Perilaku tamu yang berkaitan dengan pembatalan',
    'hb.c4': 'Tingkat pembatalan tamu yang punya dan tidak punya tiap perilaku.',
    'hb.g1': 'Berkaitan dengan lebih banyak pembatalan', 'hb.g2': 'Berkaitan dengan lebih sedikit pembatalan',
    'hb.r1': 'Pernah batal sebelumnya', 'hb.r2': 'Tidak pernah batal', 'hb.r3': 'Sempat masuk waiting list', 'hb.r4': 'Langsung terkonfirmasi',
    'hb.r5': 'Mengajukan special request', 'hb.r6': 'Tanpa special request', 'hb.r7': 'Mengubah booking', 'hb.r8': 'Tanpa perubahan', 'hb.r9': 'Pernah menginap', 'hb.r10': 'Pertama kali menginap',
    'hb.k3': '<b>Tamu yang pernah batal, batal lagi 91,3% dari waktu.</b> Tamu yang mengajukan minimal satu special request batal 21,7%, kurang dari setengah tamu tanpa request. Ini asosiasi: tamu yang memang berencana datang lebih mungkin meminta sesuatu.',
    'hb.h5': 'Yang saya rekomendasikan',
    'hb.n1': 'Minta booking jauh hari untuk konfirmasi ulang', 'hb.n1p': 'Untuk booking lebih dari 180 hari sebelumnya, minta konfirmasi ulang menjelang kedatangan dan pembayaran sebagian di muka. Kelompok ini 20,6% dari booking dan batal 55 sampai 67%.',
    'hb.n2': 'Ajak tamu merencanakan menginap sebelum datang', 'hb.n2p': 'Tawarkan special request dan online check-in. Tamu dengan request batal 21,7%, tanpa request 47,6%. Uji dulu, karena hubungannya belum tentu sebab-akibat.',
    'hb.n3': 'Lindungi Juli dan Agustus', 'hb.n3p': 'Perketat syarat pembatalan untuk dua bulan ini dan tinjau booking Groups, yang batal 60,7%. Juli dan Agustus menyumbang 31% dari kerugian setahun.',
    'hb.h6': 'Yang saya pelajari',
    'hb.t1': '<b>Bandingkan bulan per tahun, bukan totalnya.</b> Juli dan Agustus muncul 3 kali di data, bulan lain hanya 2 kali, jadi totalnya terlihat lebih besar dari yang sebenarnya.',
    'hb.t2': '<b>Perbedaan belum tentu sebab.</b> Tamu dengan special request lebih jarang batal, tapi itu belum membuktikan request-lah yang membuat mereka tidak batal.',
    'hb.open1': 'Buka slide (PDF)', 'hb.open2': 'Buka notebook Colab',
    'sp.n': 'A/B Test Campaign Spotify', 'sp.ns': 'Python · A/B Testing',
    'sp.data': 'Hasil A/B test untuk 100.000 user (50.000 per grup), ditambah jumlah user harian 1 sampai 15 Maret 2026',
    'sp.method': 'Perhitungan sample size, cek SRM, Chi-square, Welch dan paired t-test',
    'sp.ctx': 'Tugas A/B testing, bootcamp Data Analytics and Business Intelligence Dibimbing',
    'sp.t': 'Perlukah Campaign Premium Spotify<br>Diberikan ke Semua User?',
    'sp.p': 'Spotify menguji campaign untuk mendorong user berlangganan Premium: 50.000 user mendapat campaign dan 50.000 tidak. Saya mengecek apakah tesnya cukup besar dan pembagiannya adil, membersihkan data, menguji apakah selisihnya nyata, lalu merekomendasikan campaign dirilis. Setelah campaign dirilis ke semua user pada 8 Maret 2026, saya membandingkan user harian sebelum dan sesudahnya.',
    'sp.b1': '59,7% → 80,3%',
    'sp.f1': 'user Premium,<br>tanpa vs dengan campaign',
    'sp.f2': 'lama mendengarkan per user',
    'sp.f3': 'user harian setelah rilis',
    'sp.h2a': '1 · Campaign menaikkan Premium tanpa mengurangi waktu mendengarkan',
    'sp.c2': 'Rata-rata per grup: abu-abu tanpa campaign, hijau dengan campaign. Batang lama mendengarkan diskalakan ke nilai tertinggi.',
    'sp.g1': 'Persentase Premium (metrik utama)', 'sp.g2': 'Skor keaktifan, 0 sampai 1', 'sp.g3': 'Lama mendengarkan per user',
    'sp.r0': 'Tanpa', 'sp.r1': 'Dengan',
    'sp.v1': '59,7%', 'sp.v2': '80,3%', 'sp.v3': '0,60', 'sp.v4': '0,80', 'sp.v5': '120,1', 'sp.v6': '159,9',
    'sp.k2': '<b>Persentase Premium naik 20,5 poin</b>, sekitar sepuluh kali kenaikan minimal 2 poin yang saya tetapkan sebelum tes. Skor keaktifan dan lama mendengarkan sama-sama naik 33%, jadi tambahan user Premium ini tidak dibarengi waktu mendengarkan yang berkurang.',
    'sp.h3': '2 · Setelah rilis, user harian naik',
    'sp.c3': 'User harian, 1 sampai 15 Maret 2026. Abu-abu: seminggu sebelumnya. Hijau: mulai 8 Maret, saat semua user mendapat campaign.',
    'sp.pk': '29,8 rb',
    'sp.k3': '<b>Rata-rata user harian naik dari 16.184 menjadi 24.642 (+52%).</b> Setiap hari dalam seminggu lebih tinggi dari hari yang sama seminggu sebelumnya, dan Sabtu naik paling tinggi dengan +125%. Kali ini tidak ada kelompok pembanding, jadi kejadian lain di minggu itu ikut terhitung dalam kenaikannya.',
    'sp.h2': 'Yang saya rekomendasikan',
    'sp.n1': 'Sisakan 5 sampai 10% user tanpa campaign', 'sp.n1p': 'Kelompok kecil ini menjadi pembanding jangka panjang yang tidak dimiliki data harian.',
    'sp.n2': 'Pantau persentase Premium dan revenue tiap minggu', 'sp.n2p': 'Pakai 80,3%, persentase Premium grup Target saat tes, sebagai acuan. Jika user harian terus turun dari puncak 29.803, segarkan campaign.',
    'sp.open1': 'Buka slide (PDF)', 'sp.open2': 'Buka notebook Colab',
    'm7.t': 'Analisis funnel dan cohort<small>Python · funnel edtech, cohort aplikasi fintech</small>',
    'm7.p': 'Dua kasus dari tugas Funnel and Cohort di Dibimbing. Di funnel edtech, Booking ke Trial adalah tahap terlemah (62,7%). Di aplikasi fintech, 9 akun dengan transaksi identik menjatuhkan retensi bulan pertama cohort Februari ke 27%; tanpa akun itu angkanya 67%.',
    'm7.l1': 'Slide dan kode',
    'm7.l2': 'Buka notebook',
    'm9.t': 'Segmentasi pelanggan dengan RFM<small>Power BI · DAX · Superstore · Dibimbing</small>',
    'm9.p': 'RFM singkatan dari Recency, Frequency, Monetary: seberapa baru, seberapa sering, dan seberapa banyak pelanggan belanja. Setiap pelanggan Superstore diberi skor 1 sampai 5 untuk ketiganya di DAX, lalu dikelompokkan ke 11 segmen dalam dashboard Power BI satu halaman.',
    'm9.link': 'Buka file Power BI',
    'm8.t': 'Dashboard Excel untuk toko alat tulis<small>Excel · PivotTable, slicer · Dibimbing</small>',
    'm8.p': 'Dashboard satu halaman untuk toko alat tulis kecil: 10.005 order dari Jan 2022 sampai Jun 2025. Tiga slicer (kota, tahun, status order) memfilter kelima chart dan keempat KPI sekaligus. Denpasar dan Surabaya menyumbang 52% nilai order.',
    'm8.link': 'Buka file Excel',
    'm2.l1': 'Buka slide',
    'm2.t': 'Engagement media sosial<small>Python · 89 konten, 4 platform</small>',
    'm2.p': 'Menunjukkan bagaimana satu metrik bisa menyesatkan: konten dengan engagement rate tertinggi (27,1%) hanya punya interaksi per reach 3,8%. Format lebih berpengaruh daripada platform: Thread unggul di interaksi, Shorts unggul di klik.',
    'm3.t': 'Actuarial analyst job simulation<small>AIG di Forage</small>',
    'm3.p': 'Menghitung harga kasus marine liability dari data klaim.',
    'c5.t': 'Keahlian',
    's.1': 'Pemrograman', 's.1b': 'Library Python', 's.2': 'Analisis data',
    's.4': 'Pengembangan web',
    's.5': 'Kompetensi inti', 's.5v': '<ul class="tools-used comp"><li>Analisis data eksploratif</li><li>Data cleaning dan preparation</li><li>Visualisasi data</li><li>Pembuatan dashboard</li><li>Analisis statistik</li><li>Statistika Bayesian</li><li>Pemodelan prediktif</li><li>Machine learning</li><li>A/B testing</li><li>Analisis funnel dan cohort</li><li>Web analytics</li><li>Analisis media sosial</li><li>Analisis risiko</li><li>Analitik aktuaria</li><li>Pricing asuransi</li><li>Valuasi PSAK 24</li></ul>',
    'e.t': 'Sertifikasi', 'e.h1': 'Sertifikasi', 'e.h2': 'Penerbit', 'e.h3': 'Tanggal', 'e.h4': 'Kredensial',
    'e1': 'Certified International Specialist in Data Modelling', 'e1d': 'Agu 2025 - Agu 2028',
    'e2': 'Ujian matematika aktuaria', 'e2d': 'Feb 2026',
    'e10': 'Sertifikasi kompetensi, sertifikat dalam proses', 'e10d': 'Nov 2026',
    'e3': '70/100; speaking C2', 'e3d': 'Jul 2026',
    'e5': 'Studi kasus marine liability', 'e5d': 'Agu 2026',
    'e6': 'Analisis data, forensic technology', 'e6d': 'Agu 2026',
    'e7': 'Nilai A (Outstanding), skor 9,75', 'e7d': 'Jun 2024 - Jun 2027', 'e8d': 'Jul 2026', 'e9d': 'Jul 2026',
    'e8t': 'Data Analyst, persiapan sertifikasi BNSP', 'e9t': 'Microsoft Excel untuk administrasi perkantoran',
    'k.t': 'Kontak', 'k.big': 'Sedang mencari Data Analyst di Jakarta? Kirim email ke saya.', 'k.top': 'Kembali ke atas'
  };

  // short labels used inside charts and generated UI
  const L = {
    en: {
      gp: 'Gross premium', cl: 'Claims paid', lr: 'Loss ratio', pol: 'Policies', all: 'All lines',
      pend: 'Pending cases', over30: 'Over 30 days', med: 'Median wait', old: 'Oldest case', days: 'days',
      wprem: 'Written premium', ret: 'Own retention', tre: 'Treaty', fac: 'Facultative', week: 'Wk',
      sales: 'Sales', gprof: 'Gross profit', margin: 'Margin', vol: 'Volume sold', ton: 't',
      rate: 'Indicative rate', prem: 'Indicative premium', cls: 'Risk class', place: 'Placement',
      facNeed: 'Facultative support needed', treatyOk: 'Fits within treaty', refer: 'Refer to head office',
      dpay: 'Average days to pay', settle: 'Share of credit settled', cust: 'Customer',
      std: 'Standard', hi1: 'Higher (−8%)', hi2: 'High (−15%)', base: 'base level',
      claims: 'claims per 100 policies', st: ['Visit site', 'View product', 'Add to cart', 'Purchase'],
      leave: 'leave here', bms: (c, p) => `Class <b>${c}</b> · pays <b>${p}%</b> of the base premium`,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      lines: { Property: 'Property', Engineering: 'Engineering', 'Marine Cargo': 'Marine Cargo', 'Marine Hull': 'Marine Hull', Liability: 'Liability', Motor: 'Motor', 'Personal Accident': 'Personal Accident', Credit: 'Credit', Surety: 'Surety', Miscellaneous: 'Miscellaneous' },
      branch: 'Branch'
    },
    id: {
      gp: 'Premi bruto', cl: 'Klaim dibayar', lr: 'Loss ratio', pol: 'Polis', all: 'Semua lini',
      pend: 'Kasus pending', over30: 'Lebih dari 30 hari', med: 'Median tunggu', old: 'Kasus terlama', days: 'hari',
      wprem: 'Premi tertulis', ret: 'Retensi sendiri', tre: 'Treaty', fac: 'Fakultatif', week: 'Mg',
      sales: 'Penjualan', gprof: 'Laba kotor', margin: 'Margin', vol: 'Volume terjual', ton: 't',
      rate: 'Rate indikatif', prem: 'Premi indikatif', cls: 'Kelas risiko', place: 'Penempatan',
      facNeed: 'Perlu dukungan fakultatif', treatyOk: 'Masuk kapasitas treaty', refer: 'Rujuk ke kantor pusat',
      dpay: 'Rata-rata hari sampai bayar', settle: 'Porsi utang yang dilunasi', cust: 'Pelanggan',
      std: 'Standar', hi1: 'Lebih tinggi (−8%)', hi2: 'Tinggi (−15%)', base: 'level dasar',
      claims: 'klaim per 100 polis', st: ['Kunjungi situs', 'Lihat produk', 'Masuk keranjang', 'Beli'],
      leave: 'berhenti di sini', bms: (c, p) => `Kelas <b>${c}</b> · membayar <b>${p}%</b> dari premi dasar`,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      lines: { Property: 'Properti', Engineering: 'Engineering', 'Marine Cargo': 'Marine Cargo', 'Marine Hull': 'Marine Hull', Liability: 'Tanggung gugat', Motor: 'Kendaraan', 'Personal Accident': 'Kecelakaan diri', Credit: 'Kredit', Surety: 'Suretyship', Miscellaneous: 'Aneka' },
      branch: 'Cabang'
    }
  };
  const t = k => L[lang][k];
  const nf = (v, d = 0) => new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  const pct = (v, d = 1) => nf(v, d) + '%';

  const i18nEls = $$('[data-i18n]');
  i18nEls.forEach(el => { el.dataset.en = el.innerHTML; });
  function applyLang() {
    document.documentElement.lang = lang;
    i18nEls.forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === 'id' && ID[k] != null ? ID[k] : el.dataset.en;
    });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    buildSelects();
    renderAll();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('dl-lang', lang); } catch (e) {}
    applyLang();
  }));

  /* ------------------------------------------------------------------
     Security-print line work (guilloche), generated once
  ------------------------------------------------------------------ */
  function waveTile(w, h, lines, amp, periods, color, sw, vertical) {
    let d = '';
    for (let k = 0; k < lines; k++) {
      const ph = (k / lines) * Math.PI * 2;
      let p = '';
      for (let i = 0; i <= 120; i++) {
        const u = (i / 120) * (vertical ? h : w);
        const v = (vertical ? w : h) / 2 + amp * Math.sin((u / (vertical ? h : w)) * Math.PI * 2 * periods + ph) * Math.cos(ph * 0.5 + (u / (vertical ? h : w)) * Math.PI * 2);
        p += (i ? 'L' : 'M') + (vertical ? `${v.toFixed(2)} ${u.toFixed(2)}` : `${u.toFixed(2)} ${v.toFixed(2)}`);
      }
      d += `<path d="${p}"/>`;
    }
    const svg = `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><g fill="none" stroke="${color}" stroke-width="${sw}">${d}</g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--g-h', waveTile(96, 16, 7, 6.4, 3, '#2E7A6B', .55, false));
  rootStyle.setProperty('--g-v', waveTile(16, 96, 7, 6.4, 3, '#2E7A6B', .55, true));
  rootStyle.setProperty('--g-band', waveTile(420, 100, 9, 40, 2, '#F6F7F2', .6, false));

  (function rosette() {
    const svg = $('#rosette');
    if (!svg) return;
    const rings = [
      { base: 250, amp: 18, n: 36, k: 14, c: '#2E7A6B', o: .55 },
      { base: 190, amp: 26, n: 24, k: 12, c: '#13264A', o: .28 },
      { base: 120, amp: 22, n: 18, k: 10, c: '#2E7A6B', o: .45 }
    ];
    let out = '';
    rings.forEach(r => {
      for (let j = 0; j < r.k; j++) {
        const ph = (j / r.k) * Math.PI * 2 / r.n;
        let p = '';
        for (let i = 0; i <= 900; i++) {
          const a = (i / 900) * Math.PI * 2;
          const rad = r.base + r.amp * Math.sin(r.n * a + ph * r.n) * Math.cos(3 * a + j * .2);
          p += (i ? 'L' : 'M') + (rad * Math.cos(a)).toFixed(1) + ' ' + (rad * Math.sin(a)).toFixed(1);
        }
        out += `<path d="${p}Z" stroke="${r.c}" stroke-opacity="${r.o}"/>`;
      }
    });
    svg.innerHTML = `<g fill="none" stroke-width=".5">${out}</g>`;
  })();

  /* ------------------------------------------------------------------
     Tabs (WAI-ARIA, arrow keys)
  ------------------------------------------------------------------ */
  $$('[role="tablist"]').forEach(list => {
    const tabs = $$('[role="tab"]', list);
    const select = tab => {
      tabs.forEach(tb => {
        const on = tb === tab;
        tb.setAttribute('aria-selected', String(on));
        tb.tabIndex = on ? 0 : -1;
        const p = document.getElementById(tb.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      renderAll();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        let j = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = tabs.length - 1;
        if (j != null) { e.preventDefault(); tabs[j].focus(); select(tabs[j]); }
      });
    });
  });

  /* ------------------------------------------------------------------
     Tooltip
  ------------------------------------------------------------------ */
  const tip = $('#tip');
  // touch screens have no hover, so a tap on a mark shows its value instead
  document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const tg = e.target.closest && e.target.closest('[data-tip]');
    if (!tg) { tip.classList.remove('on'); return; }
    tip.innerHTML = tg.getAttribute('data-tip');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, e.clientX - w / 2)) + 'px';
    tip.style.top = (e.clientY - h - 18 < 8 ? e.clientY + 22 : e.clientY - h - 18) + 'px';
    tip.classList.add('on');
  }, { passive: true });
  document.addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const tg = e.target.closest && e.target.closest('[data-tip]');
    if (!tg) { tip.classList.remove('on'); return; }
    tip.innerHTML = tg.getAttribute('data-tip');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + 14, y = e.clientY - h - 12;
    if (x + w > innerWidth - 8) x = e.clientX - w - 14;
    if (y < 8) y = e.clientY + 18;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
    tip.classList.add('on');
  }, { passive: true });
  document.addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });

  /* ------------------------------------------------------------------
     Shared helpers (also used by the project charts below)
  ------------------------------------------------------------------ */
  const C = { ink: '#13264A', ink3: '#5B6782', teal: '#2E7A6B', teal2: '#4F8E7F', red: '#C3382C', gold: '#9A6F22', rule: '#DCE1E6' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const W = el => Math.max(260, Math.floor(el.clientWidth || el.parentNode.clientWidth || 300));
  const niceMax = v => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };
  const svgWrap = (w, h, body, label) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || '')}">${body}</svg>`;
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const hash = s => [...String(s)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

  /* ------------------------------------------------------------------
     Dashboard replicas. They copy the visual language of the original
     underwriting dashboard (cards, rounded bars, pies with side legends,
     KPI tiles with status chips, chart/table toggles); every number is
     generated.
  ------------------------------------------------------------------ */
  const D = {
    surface: '#FCFCFB', ink: '#0B0B0B', ink2: '#52514E', ink3: '#6B6964', rule: '#E1E0D9', axis: '#C3C2B7',
    s1: '#2A78D6', s2: '#EB6834', s3: '#1BAF7A', good: '#0CA30C', warn: '#E09A00', crit: '#D03B3B',
    o1: '#86B6EF', o2: '#5598E7', o3: '#2A78D6', o4: '#184F95', brand: '#0D366B'
  };
  const MONO = '"IBM Plex Mono", ui-monospace, monospace';
  const DL = {
    en: {
      allCob: 'All classes', cobN: { Property: 'Property', Engineering: 'Engineering', Marine: 'Marine hull and cargo', Liability: 'Liability' },
      lvls: ['Low', 'Medium', 'High', 'Very high'], allBr: 'All branches', pols: 'policies', polIn: 'Policies in view', loMed: 'Low or medium risk', hiVh: 'High or very high risk',
      riskT: 'Risk distribution of policies by branch', riskSP: 'All branches, then the 5 with the most policies',
      totCase: 'Pending cases', over30c: 'Pending cases over 30 days', nUw: 'Underwriters with pending cases', pbrT: 'Pending cases in each branch', pbrS: 'Requests still waiting for an underwriting decision', pbrSP: 'Top 5 branches by requests still waiting for an underwriting decision',
      topUwT: 'Top 10 underwriters by pending cases', topUwTP: 'Top 5 underwriters by pending cases', lapUwT: 'How long requests wait, per underwriter', lapUwS: 'Average lapse days since the request came in, longest first', lapUwSP: 'Average lapse days since the request came in, the 5 longest', avgLap: 'Average lapse',
      lapCT: 'Pending cases by days waiting', lapCS: 'Grouped by how many days each request has been open', caseT: 'Pending requests', caseS: 'Every request still waiting for a decision, longest wait first', reqNo: 'Request no.', reqType: 'Type', newPol: 'New', lapseD: 'Lapse',
      tocs: ['Industrial all risks', 'Fire', 'Contractors all risk', 'Marine cargo', 'Heavy equipment', 'Machinery breakdown', 'Hull', 'Money insurance', 'Public liability', 'Earthquake', 'Erection all risk', 'Property all risks'],
      nClaims: 'Claims settled 2021-2026', shareP: 'Claims paid, company share', topCause: 'Top cause of loss', ofClaims: 'of claims',
      causes: ['Fire', 'Flood', 'Theft', 'Collision', 'Machinery breakdown', 'Short circuit', 'Earthquake', 'Water damage', 'Riot', 'Other'],
      causeT: 'What caused the losses', causeS: 'Settled claims counted by cause of loss', causeSP: 'Settled claims by cause of loss, the 5 most common', cause: 'Cause', claimsN: 'Claims',
      insured: 'Insured', insT: 'Top 10 insureds by claims paid', insTP: 'Top 5 insureds by claims paid', insS: 'Company share of settled claims, in Rp billion', yrT: 'Settled claims per year', yrS: 'Number of claims settled each year',
      cobCT: 'Claims by class of business', cobCS: 'Share of settled claims in each class', sevT: 'How large the claims are', sevS: 'Settled claims counted by claim size, in Rp',
      dolT: 'When in the policy the loss happened', dolS: 'Days between the policy start date and the date of loss', dayOf: 'Policy day',
      topUwS: 'Pending requests per underwriter in',
      chart: 'Chart', table: 'Table', year: 'Year', line: 'Line', all: 'All lines', vsPrev: 'vs prior year', none: 'No data for this filter.',
      gp: 'Gross premium', cl: 'Claims paid', lr: 'Loss ratio', pol: 'Policies', prod: 'Products', br: 'Branches', avgp: 'Avg premium / policy',
      healthy: 'Healthy', watch: 'Watch', above: 'Above 60%',
      lrProd: 'Products with the highest loss ratio', lrProdS: 'The 10 worst products this year. The red line marks a 60% loss ratio.', lrProdSP: 'The 5 worst products this year. The red line marks a 60% loss ratio.', mix: 'Where the gross premium comes from', mixS: 'Each line of business as a share of gross premium',
      brT: 'Gross premium and claims paid per branch', brS: 'In Rp billion', brSP: 'Top 5 branches by premium, in Rp billion', siT: 'Policies by sum insured', siS: 'How many policies fall in each sum-insured band, in Rp billion',
      product: 'Product', lob: 'Line', premium: 'Premium', claims: 'Claims', branch: 'Branch', band: 'Band', share: 'Share', others: 'Others',
      cob: 'Class of business', occ: 'Occupancy', si: 'Sum insured', ded: 'Deductible', std: 'Standard', hi1: 'Higher (-8%)', hi2: 'High (-15%)',
      cls: 'Risk class', clsN: 'class', rate: 'Indicative rate', prem: 'Indicative premium', place: 'Placement',
      facNeed: 'Facultative support needed', treatyOk: 'Fits within own retention and treaty', refer: 'Refer to head office',
      own: 'Own retention', tre: 'Treaty', fac: 'Facultative', placeT: 'Placement of the sum insured', placeS: 'Rp bn',
      capT: 'Capacity used per layer', capS: 'placed vs layer limit, Rp bn', layer: 'Layer', placed: 'Placed', limit: 'Limit',
      pend: 'Pending cases', over30: 'Over 30 days', med: 'Median wait', days: 'days', uwT: 'Pending cases per underwriter', uwS: 'by days waiting',
      brPT: 'Pending cases per branch', lapT: 'Pending cases by days waiting', uw: 'Underwriter', cases: 'Cases', bucket: 'Days waiting',
      wprem: 'Total premium, 1 month', retP: 'Kept as own retention', facP: 'Placed facultative', wk: 'Wk', week: 'Week',
      wkT: 'Where each week’s premium goes', wkS: 'Written premium split into own retention, treaty and facultative, in Rp billion', retT: 'Premium kept as own retention', retS: 'Share of each week’s written premium the company keeps', splitT: 'Premium split over the month', splitS: 'Own retention, treaty and facultative as a share of written premium',
      polA: 'Policies analysed', crate: 'Claim rate', ftest: 'Factors tested', orT: 'Odds ratio of a claim, by factor', orS: 'base level = 1.0',
      fqT: 'Claims per 100 policies', fqS: 'by sum-insured band', factor: 'Factor', or: 'Odds ratio',
      sales: 'Sales', gprof: 'Gross profit', netp: 'Net profit', allM: 'All months', volKg: 'Volume sold (kg)', volBird: 'Volume sold (birds)', cust: 'Active customers', price: 'Avg selling price',
      salesT: 'Sales per month', salesS: 'Split into cost of goods and gross profit, in Rp million', priceT: 'Selling price against cost', priceS: 'Average per kilogram, in Rp thousand', sell: 'Selling price', cost: 'Cost of goods', month: 'Month',
      openR: 'Open receivables', newC: 'New credit, 12 months', payR: 'Payment ratio', flowT: 'New credit against payments received', flowS: 'Per month, in Rp million',
      newc: 'New credit', paid: 'Payments', ageT: 'How long unpaid balances have been open', ageS: 'Open receivables by age, in Rp million', balT: 'What customers owe at month end', balS: 'Total open receivables, in Rp million', age: 'Age',
      q1: 'Pays on time', q2: 'Slow but settles', q3: 'Collection priority', mapT: 'Who pays on time and who needs a call', mapS: 'Each dot is a customer; bigger dots buy more',
      dpay: 'Average days to pay', settle: 'Share of credit settled', customer: 'Customer', topQ: 'Customers to collect from first', topQS: 'Lowest share of credit settled first',
      lines: { Property: 'Property', Engineering: 'Engineering', 'Marine Cargo': 'Marine Cargo', 'Marine Hull': 'Marine Hull', Liability: 'Liability', Motor: 'Motor', 'Personal Accident': 'Personal Accident', Credit: 'Credit', Surety: 'Surety', Miscellaneous: 'Miscellaneous' },
      F: ['Industrial occupancy', 'Sum insured > Rp 100 bn', 'Coastal location', 'New business (< 1 yr)', 'Building > 20 years', 'Broker channel', 'High deductible'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    },
    id: {
      allCob: 'Semua kelas', cobN: { Property: 'Properti', Engineering: 'Engineering', Marine: 'Marine hull dan cargo', Liability: 'Tanggung gugat' },
      lvls: ['Low', 'Medium', 'High', 'Very high'], allBr: 'Semua cabang', pols: 'polis', polIn: 'Polis ditampilkan', loMed: 'Risiko low atau medium', hiVh: 'Risiko high atau very high',
      riskT: 'Persebaran Risiko Polis per Cabang', riskSP: 'Semua cabang, lalu 5 cabang dengan polis terbanyak',
      totCase: 'Kasus pending', over30c: 'Kasus pending yang lebih dari 30 hari', nUw: 'Underwriter dengan kasus pending', pbrT: 'Kasus pending di tiap cabang', pbrS: 'Pengajuan yang masih menunggu keputusan underwriting', pbrSP: '5 cabang dengan pengajuan terbanyak yang masih menunggu keputusan underwriting',
      topUwT: 'Top 10 underwriter dengan kasus pending terbanyak', topUwTP: 'Top 5 underwriter dengan kasus pending terbanyak', lapUwT: 'Lama pengajuan menunggu, per underwriter', lapUwS: 'Rata-rata lapse day sejak pengajuan masuk, terlama di atas', lapUwSP: 'Rata-rata lapse day sejak pengajuan masuk, 5 yang terlama', avgLap: 'Rata-rata lapse',
      lapCT: 'Kasus pending menurut lama menunggu', lapCS: 'Dikelompokkan dari berapa hari pengajuan sudah terbuka', caseT: 'Daftar pengajuan pending', caseS: 'Semua pengajuan yang masih menunggu keputusan, yang paling lama di atas', reqNo: 'No. pengajuan', reqType: 'Jenis', newPol: 'Baru', lapseD: 'Lapse',
      tocs: ['Industrial all risks', 'Kebakaran', 'Contractors all risk', 'Marine cargo', 'Alat berat', 'Machinery breakdown', 'Hull', 'Asuransi uang', 'Tanggung gugat publik', 'Gempa bumi', 'Erection all risk', 'Property all risks'],
      nClaims: 'Klaim settled 2021-2026', shareP: 'Klaim dibayar share perusahaan', topCause: 'Penyebab klaim teratas', ofClaims: 'dari klaim',
      causes: ['Kebakaran', 'Banjir', 'Pencurian', 'Tabrakan', 'Kerusakan mesin', 'Korsleting', 'Gempa bumi', 'Kerusakan air', 'Kerusuhan', 'Lainnya'],
      causeT: 'Penyebab kerugian', causeS: 'Klaim settled dihitung per penyebab kerugian', causeSP: 'Klaim settled per penyebab kerugian, 5 penyebab terbanyak', cause: 'Penyebab', claimsN: 'Klaim',
      insured: 'Tertanggung', insT: 'Top 10 tertanggung menurut klaim dibayar', insTP: 'Top 5 tertanggung menurut klaim dibayar', insS: 'Share perusahaan atas klaim settled, dalam miliar rupiah', yrT: 'Klaim settled per tahun', yrS: 'Jumlah klaim yang selesai tiap tahun',
      cobCT: 'Klaim per kelas bisnis', cobCS: 'Porsi klaim settled di tiap kelas', sevT: 'Seberapa besar klaimnya', sevS: 'Klaim settled dihitung per besar klaim, dalam rupiah',
      dolT: 'Kapan kerugian terjadi dalam periode polis', dolS: 'Jarak hari dari tanggal mulai polis sampai tanggal kerugian', dayOf: 'Hari ke-',
      topUwS: 'Pengajuan pending per underwriter di',
      chart: 'Grafik', table: 'Tabel', year: 'Tahun', line: 'Lini', all: 'Semua lini', vsPrev: 'dibanding tahun lalu', none: 'Tidak ada data pada filter ini.',
      gp: 'Premi bruto', cl: 'Klaim dibayar', lr: 'Loss ratio', pol: 'Polis', prod: 'Produk', br: 'Cabang', avgp: 'Rata-rata premi / polis',
      healthy: 'Sehat', watch: 'Pantau', above: 'Di atas 60%',
      lrProd: 'Produk dengan loss ratio tertinggi', lrProdS: '10 produk terburuk tahun ini. Garis merah menandai loss ratio 60%.', lrProdSP: '5 produk terburuk tahun ini. Garis merah menandai loss ratio 60%.', mix: 'Asal premi bruto', mixS: 'Porsi tiap lini bisnis terhadap premi bruto',
      brT: 'Premi bruto dan klaim dibayar per cabang', brS: 'Dalam miliar rupiah', brSP: '5 cabang dengan premi terbesar, dalam miliar rupiah', siT: 'Polis menurut nilai pertanggungan', siS: 'Jumlah polis di tiap kelompok nilai pertanggungan, dalam miliar rupiah',
      product: 'Produk', lob: 'Lini', premium: 'Premi', claims: 'Klaim', branch: 'Cabang', band: 'Kelompok', share: 'Porsi', others: 'Lainnya',
      cob: 'Kelas bisnis', occ: 'Okupasi', si: 'Nilai pertanggungan', ded: 'Deductible', std: 'Standar', hi1: 'Lebih tinggi (-8%)', hi2: 'Tinggi (-15%)',
      cls: 'Kelas risiko', clsN: 'kelas', rate: 'Rate indikatif', prem: 'Premi indikatif', place: 'Penempatan',
      facNeed: 'Perlu dukungan fakultatif', treatyOk: 'Masuk retensi sendiri dan treaty', refer: 'Rujuk ke kantor pusat',
      own: 'Retensi sendiri', tre: 'Treaty', fac: 'Fakultatif', placeT: 'Penempatan nilai pertanggungan', placeS: 'Rp miliar',
      capT: 'Kapasitas terpakai per layer', capS: 'ditempatkan vs batas layer, Rp miliar', layer: 'Layer', placed: 'Ditempatkan', limit: 'Batas',
      pend: 'Kasus pending', over30: 'Lebih dari 30 hari', med: 'Median tunggu', days: 'hari', uwT: 'Kasus pending per underwriter', uwS: 'menurut lama menunggu',
      brPT: 'Kasus pending per cabang', lapT: 'Kasus pending menurut lama menunggu', uw: 'Underwriter', cases: 'Kasus', bucket: 'Lama menunggu',
      wprem: 'Total premi 1 bulan', retP: 'Ditahan sebagai retensi', facP: 'Ditempatkan fakultatif', wk: 'Mg', week: 'Minggu',
      wkT: 'Ke mana premi tiap minggu dialokasikan', wkS: 'Premi tertulis dibagi ke retensi sendiri, treaty, dan fakultatif, dalam miliar rupiah', retT: 'Premi yang ditahan sebagai retensi sendiri', retS: 'Porsi premi tertulis tiap minggu yang ditahan perusahaan', splitT: 'Pembagian premi dalam 1 bulan', splitS: 'Retensi sendiri, treaty, dan fakultatif terhadap premi tertulis',
      polA: 'Polis dianalisis', crate: 'Tingkat klaim', ftest: 'Faktor diuji', orT: 'Odds ratio klaim per faktor', orS: 'level dasar = 1,0',
      fqT: 'Klaim per 100 polis', fqS: 'per kelompok nilai pertanggungan', factor: 'Faktor', or: 'Odds ratio',
      sales: 'Penjualan', gprof: 'Laba kotor', netp: 'Laba bersih', allM: 'Semua bulan', volKg: 'Volume terjual (kg)', volBird: 'Volume terjual (ekor)', cust: 'Pelanggan aktif', price: 'Rata-rata harga jual',
      salesT: 'Penjualan per bulan', salesS: 'Dibagi ke HPP dan laba kotor, dalam juta rupiah', priceT: 'Harga jual dibanding HPP', priceS: 'Rata-rata per kilogram, dalam ribu rupiah', sell: 'Harga jual', cost: 'HPP', month: 'Bulan',
      openR: 'Piutang terbuka', newC: 'Utang baru, 12 bulan', payR: 'Rasio pembayaran', flowT: 'Utang baru dibanding pembayaran yang masuk', flowS: 'Per bulan, dalam juta rupiah',
      newc: 'Utang baru', paid: 'Pembayaran', ageT: 'Sudah berapa lama piutang belum dibayar', ageS: 'Piutang terbuka per umur, dalam juta rupiah', balT: 'Utang pelanggan di akhir bulan', balS: 'Total piutang terbuka, dalam juta rupiah', age: 'Umur',
      q1: 'Bayar tepat waktu', q2: 'Lambat tapi melunasi', q3: 'Prioritas penagihan', mapT: 'Siapa yang bayar tepat waktu dan siapa yang perlu ditagih', mapS: 'Tiap titik adalah satu pelanggan; makin besar titiknya, makin besar belanjanya',
      dpay: 'Rata-rata hari sampai bayar', settle: 'Porsi utang yang dilunasi', customer: 'Pelanggan', topQ: 'Pelanggan yang ditagih lebih dulu', topQS: 'Porsi utang terlunasi paling rendah di atas',
      lines: { Property: 'Properti', Engineering: 'Engineering', 'Marine Cargo': 'Marine Cargo', 'Marine Hull': 'Marine Hull', Liability: 'Tanggung gugat', Motor: 'Kendaraan', 'Personal Accident': 'Kecelakaan diri', Credit: 'Kredit', Surety: 'Suretyship', Miscellaneous: 'Aneka' },
      F: ['Okupasi industri', 'Nilai pertanggungan > Rp 100 M', 'Lokasi pesisir', 'Bisnis baru (< 1 th)', 'Bangunan > 20 tahun', 'Melalui broker', 'Deductible tinggi'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
    }
  };
  const d = k => (DL[lang][k] != null ? DL[lang][k] : DL.en[k]);
  const bn = v => (lang === 'id' ? 'Rp ' + nf(v, 1) + ' M' : 'Rp ' + nf(v, 1) + ' bn');
  const mn = v => (lang === 'id' ? 'Rp ' + nf(v) + ' jt' : 'Rp ' + nf(v) + ' m');

  // rounded-top bar, the shape the original dashboard draws
  function barPath(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h));
    if (h <= .6) return `M${x},${y + h}h${w}`;
    return `M${x},${y + h}V${y + r}a${r},${r} 0 0 1 ${r},-${r}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}V${y + h}Z`;
  }
  // 5 gridlines when the axis top starts with 25 or 5 (so ticks land on whole steps), 4 otherwise
  const tickN = m => (/^(25|5)/.test(String(m)) ? 5 : 4);
  const mt = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${esc(s)}</text>`;
  // phones get the same charts with type a step larger, so labels stay readable at arm's length
  const PHONE = () => matchMedia('(max-width: 639px)').matches;
  const PHONE_FS = { '11.5': '12.5', '11': '12', '10.5': '12', '10': '11' };
  const dsvg = (w, h, b, label) => svgWrap(w, h, PHONE() ? b.replace(/font-size="(11\.5|11|10\.5|10)"/g, (m, v) => `font-size="${PHONE_FS[v]}"`) : b, label);

  function dHbar(w, items, o = {}) {
    if (!items.length) return `<p class="dash__empty">${d('none')}</p>`;
    if (PHONE()) return dHbarPhone(w, o.all ? items : items.slice(0, 5), o);
    const rowH = 25, top = o.ref != null ? 22 : 8, bot = 24, H = top + items.length * rowH + bot;
    const padR = w < 420 ? 50 : 72, labW = Math.min(o.labW || 150, Math.max(100, w - 120 - padR));
    const max = niceMax(Math.max(...items.map(i => i.value), o.ref || 0, o.min || 0));
    const x = v => labW + Math.max(0, v) / max * (w - labW - padR);
    let b = '';
    const nT = tickN(max);
    for (let i = 0; i <= nT; i++) { const v = max * i / nT, gx = x(v); b += `<line x1="${gx}" x2="${gx}" y1="${top}" y2="${top + items.length * rowH}" stroke="${D.rule}"/>` + mt(gx, H - 8, o.tick ? o.tick(v) : nf(v), `text-anchor="middle" font-size="10.5" fill="${D.ink3}" font-family='${MONO}'`); }
    if (o.ref != null) { const rx = x(o.ref); b += `<line x1="${rx}" x2="${rx}" y1="${top - 2}" y2="${top + items.length * rowH + 2}" stroke="${D.crit}" stroke-width="1.5"/>` + mt(rx, top - 8, o.refLabel || '', `text-anchor="middle" font-size="10.5" font-weight="600" fill="${D.crit}"`); }
    b += `<line x1="${labW}" x2="${labW}" y1="${top}" y2="${top + items.length * rowH}" stroke="${D.axis}"/>`;
    const mc = Math.max(8, Math.floor((labW - 12) / 6.4));
    items.forEach((it, i) => {
      const y0 = top + i * rowH, nm = it.name.length > mc ? it.name.slice(0, mc - 1) + '…' : it.name;
      b += mt(labW - 9, y0 + rowH / 2 + 3.5, nm, `text-anchor="end" font-size="11.5" fill="${D.ink2}"`);
      b += `<rect x="${labW}" y="${y0 + 4.5}" width="${Math.max(2, x(it.value) - labW)}" height="${rowH - 9}" rx="4" fill="${it.color || D.s1}" data-tip="${esc(it.tip || it.name + ': <b>' + (o.fmt ? o.fmt(it.value) : nf(it.value)) + '</b>')}"/>`;
      b += mt(x(it.value) + 7, y0 + rowH / 2 + 3.5, o.fmt ? o.fmt(it.value) : nf(it.value), `font-size="11" fill="${D.ink2}" font-family='${MONO}'`);
    });
    return dsvg(w, H, b, o.label);
  }

  function dHbarPhone(w, items, o) {
    const rowH = 40, top = o.ref != null ? 22 : 6, bot = 24, padR = 70, H = top + items.length * rowH + bot, pw = w - padR;
    const max = niceMax(Math.max(...items.map(i => i.value), o.ref || 0, o.min || 0)), x = v => Math.max(0, v) / max * pw;
    const nT = tickN(max); let b = '';
    for (let i = 0; i <= nT; i++) { const v = max * i / nT, gx = x(v); b += `<line x1="${gx}" x2="${gx}" y1="${top}" y2="${top + items.length * rowH}" stroke="${D.rule}"/>` + (pw / nT < 52 && i % 2 ? '' : mt(gx, H - 8, o.tick ? o.tick(v) : nf(v), `text-anchor="${i === 0 ? 'start' : i === nT ? 'end' : 'middle'}" font-size="12" fill="${D.ink3}" font-family='${MONO}'`)); }
    if (o.ref != null) { const rx = x(o.ref); b += `<line x1="${rx}" x2="${rx}" y1="${top - 2}" y2="${top + items.length * rowH}" stroke="${D.crit}" stroke-width="1.5"/>` + mt(rx, top - 8, o.refLabel || '', `text-anchor="middle" font-size="12" font-weight="600" fill="${D.crit}"`); }
    items.forEach((it, i) => {
      const y0 = top + i * rowH, val = o.fmt ? o.fmt(it.value) : nf(it.value);
      b += mt(0, y0 + 13, it.name, `font-size="12.5" fill="${D.ink2}"`);
      b += `<rect x="0" y="${y0 + 19}" width="${Math.max(2, x(it.value))}" height="14" rx="4" fill="${it.color || D.s1}" data-tip="${esc(it.tip || it.name + ': <b>' + val + '</b>')}"/>`;
      b += mt(Math.max(2, x(it.value)) + 6, y0 + 30.5, val, `font-size="12" fill="${D.ink2}" font-family='${MONO}'`);
    });
    return svgWrap(w, H, b, o.label);
  }
  // grouped columns with many categories turn into grouped rows on a phone: one row per category, one bar per series
  function dBarsPhone(w, cats, series, o) {
    const bh = 12, gi = 3, rowH = 22 + series.length * (bh + gi) + 6, top = 4, bot = 24, padR = 54, H = top + cats.length * rowH + bot, pw = w - padR;
    const max = niceMax(Math.max(...series.flatMap(se => se.values)) || 1), x = v => Math.max(0, v) / max * pw, nT = tickN(max);
    let b = '';
    for (let i = 0; i <= nT; i++) { const v = max * i / nT, gx = x(v); b += `<line x1="${gx}" x2="${gx}" y1="${top}" y2="${top + cats.length * rowH}" stroke="${D.rule}"/>` + (pw / nT < 52 && i % 2 ? '' : mt(gx, H - 8, o.tick ? o.tick(v) : nf(v), `text-anchor="${i === 0 ? 'start' : i === nT ? 'end' : 'middle'}" font-size="12" fill="${D.ink3}" font-family='${MONO}'`)); }
    cats.forEach((c, i) => {
      const y0 = top + i * rowH;
      b += mt(0, y0 + 14, c, `font-size="12.5" font-weight="600" fill="${D.ink}"`);
      series.forEach((se, k) => {
        const v = se.values[i], y = y0 + 20 + k * (bh + gi), val = o.fmt ? o.fmt(v) : nf(v, 1);
        b += `<rect x="0" y="${y}" width="${Math.max(2, x(v))}" height="${bh}" rx="3" fill="${se.color}" data-tip="${esc(c)} · ${esc(se.name)}: <b>${esc(val)}</b>"/>`;
        b += mt(Math.max(2, x(v)) + 5, y + bh - 1.5, o.short ? o.short(v) : nf(v), `font-size="11.5" fill="${D.ink2}" font-family='${MONO}'`);
      });
    });
    return svgWrap(w, H, b, o.label);
  }

  function dBars(w, cats, series, o = {}) {
    if (PHONE() && !o.stacked && series.length > 1) return dBarsPhone(w, cats, series, o);
    if (PHONE() && series.length === 1 && Math.max(...cats.map(c => c.length)) * 6.2 > (w - 62) / cats.length - 6) return dHbarPhone(w, cats.map((c, i) => ({ name: c, value: series[0].values[i], color: series[0].color })), { fmt: o.fmt, label: o.label });
    const H = o.h || 230, padL = 52, padR = 10, padT = 18, padB = 30, pw = w - padL - padR, ph = H - padT - padB;
    const tot = cats.map((_, i) => o.stacked ? series.reduce((s, se) => s + se.values[i], 0) : Math.max(...series.map(se => se.values[i])));
    const max = niceMax(Math.max(...tot) || 1), Y = v => padT + ph - v / max * ph;
    let b = '';
    const nT = tickN(max);
    for (let i = 0; i <= nT; i++) { const v = max * i / nT, yy = Y(v); b += `<line x1="${padL}" x2="${padL + pw}" y1="${yy}" y2="${yy}" stroke="${i ? D.rule : D.axis}"/>` + mt(padL - 8, yy + 3.5, o.tick ? o.tick(v) : nf(v), `text-anchor="end" font-size="10.5" fill="${D.ink3}" font-family='${MONO}'`); }
    const step = pw / cats.length, gap = Math.min(18, step * .26), inner = Math.max(6, step - gap);
    const bw = o.stacked ? inner : inner / series.length;
    const lbl = o.labels !== false && cats.length * (o.stacked ? 1 : series.length) <= 16 && bw >= 18;
    const every = Math.ceil(cats.length / Math.max(1, Math.floor(pw / (PHONE() ? 32 : 40))));
    cats.forEach((c, i) => {
      const cx = padL + step * i + gap / 2;
      if (o.stacked) {
        let acc = 0;
        series.forEach((se, k) => {
          const v = se.values[i], y = Y(acc + v), h = Y(acc) - Y(acc + v);
          const top = k === series.length - 1;
          b += `<path d="${top ? barPath(cx + 1, y, bw - 2, h, 4) : `M${cx + 1},${y}h${bw - 2}v${h}h-${bw - 2}Z`}" fill="${se.color}" stroke="${D.surface}" stroke-width="1" data-tip="${esc(c)} · ${esc(se.name)}: <b>${esc(o.fmt ? o.fmt(v) : nf(v, 1))}</b>"/>`;
          acc += v;
        });
        if (lbl) b += mt(cx + bw / 2, Y(acc) - 6, o.short ? o.short(acc) : nf(acc), `text-anchor="middle" font-size="10" fill="${D.ink2}" font-family='${MONO}'`);
      } else {
        series.forEach((se, k) => {
          const v = se.values[i], x = cx + bw * k, y = Y(v), h = Y(0) - Y(v);
          b += `<path d="${barPath(x + 1, y, Math.max(2, bw - 2), h, 4)}" fill="${se.color}" stroke="${D.surface}" stroke-width="1" data-tip="${esc(c)} · ${esc(se.name)}: <b>${esc(o.fmt ? o.fmt(v) : nf(v, 1))}</b>"/>`;
          if (lbl) b += mt(x + bw / 2, y - 6, o.short ? o.short(v) : nf(v), `text-anchor="middle" font-size="10" fill="${D.ink2}" font-family='${MONO}'`);
        });
      }
      if (i % every === 0) b += mt(cx + inner / 2, H - 10, c, `text-anchor="middle" font-size="11.5" fill="${D.ink2}"`);
    });
    return dsvg(w, H, b, o.label);
  }

  function dLine(w, cats, series, o = {}) {
    const H = o.h || 220, padL = w < 430 ? 46 : 54, padR = w < 430 ? 44 : 58, padT = 16, padB = 30, pw = w - padL - padR, ph = H - padT - padB;
    const all = series.flatMap(s => s.values), lo0 = o.min != null ? o.min : 0, hi = Math.max(...all);
    const max = lo0 + niceMax((hi - lo0) * 1.08 || 1), px = i => padL + (cats.length === 1 ? pw / 2 : pw * i / (cats.length - 1)), py = v => padT + ph - (Math.max(lo0, v) - lo0) / (max - lo0) * ph;
    let b = '';
    for (let i = 0; i <= 4; i++) { const v = lo0 + (max - lo0) * i / 4, yy = py(v); b += `<line x1="${padL}" x2="${padL + pw}" y1="${yy}" y2="${yy}" stroke="${D.rule}"/>` + mt(padL - 8, yy + 3.5, o.tick ? o.tick(v) : nf(v), `text-anchor="end" font-size="10.5" fill="${D.ink3}" font-family='${MONO}'`); }
    b += `<line x1="${padL}" x2="${padL}" y1="${padT}" y2="${padT + ph}" stroke="${D.axis}"/>`;
    const every = Math.ceil(cats.length / Math.max(1, Math.floor(pw / (PHONE() ? 32 : 38))));
    cats.forEach((c, i) => { if (i % every === 0) b += mt(px(i), H - 9, c, `text-anchor="middle" font-size="11.5" fill="${D.ink2}"`); });
    series.forEach(s => {
      b += `<polyline points="${s.values.map((v, i) => px(i) + ',' + py(v)).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      s.values.forEach((v, i) => { b += `<circle cx="${px(i)}" cy="${py(v)}" r="4.5" fill="${s.color}" stroke="${D.surface}" stroke-width="2" data-tip="${esc(cats[i])} · ${esc(s.name)}: <b>${esc(o.fmt ? o.fmt(v) : nf(v))}</b>"/>`; });
      const l = s.values.length - 1;
      b += mt(px(l) + 9, py(s.values[l]) + 3.5, o.short ? o.short(s.values[l]) : nf(s.values[l]), `font-size="11" fill="${D.ink2}" font-family='${MONO}'`);
    });
    return dsvg(w, H, b, o.label);
  }

  // 100% stacked rows (share of policies by risk level), the layout the original risk profile uses
  function dStack(w, rows, cols, names, o = {}) {
    const rowH = 30, top = 4, labW = Math.min(150, Math.max(84, w * .2)), padR = w < 480 ? 40 : 84, H = top + rows.length * rowH + 36;
    const pw = w - labW - padR, x = v => labW + v * pw;
    let b = '';
    for (let i = 0; i <= 4; i++) { const gx = x(i / 4); b += `<line x1="${gx}" x2="${gx}" y1="${top}" y2="${top + rows.length * rowH + 8}" stroke="${D.rule}"/>` + mt(gx, H - 8, (i * 25) + '%', `text-anchor="middle" font-size="10.5" fill="${D.ink3}" font-family='${MONO}'`); }
    rows.forEach((r, i) => {
      const y = top + i * rowH + (r.total ? 0 : 8), bh = rowH - 9;
      b += mt(labW - 9, y + bh / 2 + 4, r.name, `text-anchor="end" font-size="11.5" fill="${r.total ? D.ink : D.ink2}"${r.total ? ' font-weight="700"' : ''}`);
      let acc = 0;
      r.parts.forEach((v, k) => {
        if (!v) return;
        const f = v / r.n, x0 = x(acc), ww = f * pw;
        b += `<rect x="${x0}" y="${y}" width="${Math.max(.5, ww)}" height="${bh}" fill="${cols[k]}" data-tip="${esc(r.name)} · ${esc(names[k])}: <b>${pct(f * 100, 0)}</b> (${nf(v)})"/>`;
        if (ww > 30) b += mt(x0 + ww / 2, y + bh / 2 + 4, pct(f * 100, 0), `text-anchor="middle" font-size="10" font-weight="600" fill="#fff" font-family='${MONO}'`);
        acc += f;
      });
      b += mt(labW + pw + 8, y + bh / 2 + 4, nf(r.n) + (w < 480 ? '' : ' ' + d('pols')), `font-size="11" fill="${D.ink2}" font-family='${MONO}'${r.total ? ' font-weight="600"' : ''}`);
      if (r.total) b += `<line x1="0" x2="${w}" y1="${y + bh + 4}" y2="${y + bh + 4}" stroke="${D.axis}" stroke-dasharray="3 4"/>`;
    });
    return dsvg(w, H, b, o.label);
  }

  function dPie(w, items, o = {}) {
    const tot = items.reduce((a, i) => a + Math.max(0, i.value), 0);
    if (!tot) return `<p class="dash__empty">${d('none')}</p>`;
    const S = Math.min(220, Math.max(170, w * .42)), r = S / 2 - 6, cx = S / 2, cy = S / 2;
    let a = -Math.PI / 2, b = '';
    items.forEach(it => {
      const f = Math.max(0, it.value) / tot; if (f <= 0) return;
      const a2 = a + f * Math.PI * 2, tip = `${esc(it.name)}: <b>${pct(f * 100)}</b>`;
      if (f > .9999) b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${it.color}" data-tip="${tip}"/>`;
      else b += `<path d="M${cx},${cy}L${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}A${r},${r} 0 ${a2 - a > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(a2)},${cy + r * Math.sin(a2)}Z" fill="${it.color}" stroke="${D.surface}" stroke-width="2" stroke-linejoin="round" data-tip="${tip}"/>`;
      if (f >= .09) { const m = a + (a2 - a) / 2; b += mt(cx + r * .63 * Math.cos(m), cy + r * .63 * Math.sin(m) + 4, pct(f * 100, 0), `text-anchor="middle" font-size="12.5" font-weight="600" fill="${it.ink || '#fff'}"`); }
      a = a2;
    });
    const leg = items.map(it => `<div class="pie-row"><i class="sw" style="background:${it.color}"></i><div><div class="nm">${esc(it.name)}</div><div class="dt">${esc(pct(it.value / tot * 100))}${it.detail ? ' · ' + esc(it.detail) : ''}</div></div></div>`).join('');
    return `<div class="pie-wrap"><div class="pie-fig">${dsvg(S, S, b, o.label)}</div><div class="pie-leg">${leg}</div></div>`;
  }

  /* ---------- illustrative data ---------- */
  const PRODUCTS = [
    ['Property', ['Industrial', 'Commercial', 'Residential', 'Earthquake', 'Business interruption']],
    ['Engineering', ['Contractors all risk', 'Erection all risk', 'Machinery breakdown', 'Electronic equipment', 'Heavy equipment']],
    ['Marine Cargo', ['Import', 'Export', 'Domestic', 'Inland transit']],
    ['Marine Hull', ['Tug & barge', 'Fishing vessel', 'Passenger vessel']],
    ['Liability', ['Public', 'Product', 'Professional', "Employer's"]],
    ['Motor', ['Private car', 'Commercial vehicle', 'Motorcycle']],
    ['Personal Accident', ['Individual', 'Group', 'Travel']],
    ['Credit', ['Trade credit', 'Consumer credit', 'Micro business loan', 'Cash loan']],
    ['Surety', ['Bid bond', 'Performance bond', 'Advance payment bond', 'Maintenance bond', 'Customs bond']],
    ['Miscellaneous', ['Cash in transit', 'Cash in safe', 'Fidelity guarantee', 'Group health']]
  ];
  const BRANCHES = ['Jakarta', 'Bandung', 'Semarang', 'Surabaya', 'Malang', 'Makassar', 'Palembang', 'Pekanbaru', 'Denpasar', 'Samarinda', 'Yogyakarta', 'Tangerang', 'Bekasi'];
  const RISK_COB = ['Property', 'Engineering', 'Marine', 'Liability'];
  function portfolio(year, line) {
    const r = rng(hash('asei' + year + line)), yf = { 2022: .8, 2023: .86, 2024: .95, 2025: 1, 2026: .72 }[year];
    const prods = [];
    PRODUCTS.forEach(([ln, subs]) => {
      if (line !== 'all' && line !== ln) return;
      subs.forEach(s => { const prem = (2 + r() * 48) * yf, lr = 14 + r() * 42 + (r() < .14 ? 22 + r() * 18 : 0); prods.push({ name: s, line: ln, prem, lr, claims: prem * lr / 100 }); });
    });
    const k = line === 'all' ? 1 : .18;
    const branches = BRANCHES.map(b => { const p = (30 + r() * 120) * yf * k; return { b, p, c: p * (.25 + r() * .5) }; });
    const counts = [5200, 3900, 1900, 700, 210, 38].map(v => Math.round(v * (line === 'all' ? 1 : .14) * yf * (.8 + r() * .4)));
    return { prods, branches, counts };
  }
  const BANDS = ['< 1', '1-5', '5-25', '25-100', '100-500', '> 500'];
  const RATE = {
    Property: { base: .85, occ: ['Office, residential', 'Retail, warehouse', 'Light manufacturing', 'Textile, plastics', 'Chemicals, sawmill'] },
    Engineering: { base: 1.55, occ: ['Building works', 'Road and bridge', 'Plant erection', 'Tunnelling', 'Offshore and dam'] },
    'Marine Cargo': { base: .65, occ: ['General goods, container', 'Foodstuffs', 'Electronics', 'Bulk commodities', 'Hazardous goods'] }
  };
  const CLASS_F = [.7, 1, 1.45, 2.15, 3.3], RETAIN = [30, 24, 18, 12, 7], LINES = 8;
  // about Rp 3.5 bn of sales a year at around Rp 27,000 per kg; money in Rp million, volume in kg
  function ssb(year) {
    const r = rng(hash('ssb' + year)), m = d('months'), target = year === '2022' ? 3360 : 3500;
    const sell = m.map((_, i) => 25800 + i * 50 + r() * 900 + (year === '2023' ? 400 : 0));
    const cost = sell.map(s => s - 2100 - r() * 700);
    const w = m.map((_, i) => 1 + r() * .25 + (i === 3 || i === 11 ? .2 : 0)), k = target * 1e6 / sum(w.map((v, i) => v * sell[i]));
    const vol = w.map(v => v * k), birds = vol.map(v => Math.round(v / (1.9 + r() * .2)));
    const sales = vol.map((v, i) => v * sell[i] / 1e6), gp = vol.map((v, i) => v * (sell[i] - cost[i]) / 1e6);
    const net = gp.map((g, i) => g - sales[i] * (.045 + r() * .012));
    const newc = sales.map(s => s * (.55 + r() * .15)), paid = newc.map(v => v * (.86 + r() * .2));
    return { m, vol, birds, sell, cost, sales, gp, net, newc, paid };
  }
  const chip = (cls, text) => `<span class="chip ${cls}">${esc(text)}</span>`;
  const sum = a => a.reduce((s, v) => s + v, 0);
  const PIE = [D.brand, D.s1, D.o2, D.o1, D.s3, D.s2, D.axis];

  /* ---------- modules ---------- */
  const MODS = {
    a1: {
      state: { year: '2025', line: 'all' },
      filters: s => [
        { key: 'year', label: d('year'), value: s.year, options: [['2023', '2023'], ['2024', '2024'], ['2025', '2025'], ['2026', '2026 YTD']] },
        { key: 'line', label: d('line'), value: s.line, options: [['all', d('all')]].concat(PRODUCTS.map(([n]) => [n, d('lines')[n]])) }
      ],
      build(s) {
        const p = portfolio(s.year, s.line), prev = portfolio(String(+s.year - 1), s.line);
        const prem = sum(p.prods.map(x => x.prem)), cl = sum(p.prods.map(x => x.claims)), lr = cl / prem * 100;
        const pp = sum(prev.prods.map(x => x.prem)), g = (prem / pp - 1) * 100, pol = sum(p.counts);
        const byLine = {}; p.prods.forEach(x => { byLine[x.line] = (byLine[x.line] || 0) + x.prem; });
        const lines = Object.entries(byLine).sort((a, b) => b[1] - a[1]);
        const mix = lines.slice(0, 6).map(([n, v], i) => ({ name: d('lines')[n], value: v, color: PIE[i], detail: bn(v) }));
        if (lines.length > 6) mix.push({ name: d('others'), value: sum(lines.slice(6).map(x => x[1])), color: D.axis, ink: D.ink, detail: bn(sum(lines.slice(6).map(x => x[1]))) });
        const top = p.prods.slice().sort((a, b) => b.lr - a.lr).slice(0, 10);
        return {
          tiles: [
            { k: d('gp'), v: bn(prem), chip: s.year === '2026' ? '' : chip(g >= 0 ? 'good' : 'crit', (g >= 0 ? '+' : '') + pct(g) + ' ' + d('vsPrev')) },
            { k: d('cl'), v: bn(cl) },
            { k: d('lr'), v: pct(lr), cls: lr > 60 ? 'crit' : lr > 50 ? 'warn' : 'good' }
          ],
          stats: [[d('pol'), nf(pol)], [d('prod'), nf(p.prods.length)], [d('br'), nf(BRANCHES.length)]],
          cards: [
            { title: d('lrProd'), sub: d('lrProdS'), subP: d('lrProdSP'), chart: w => dHbar(w, top.map(x => ({ name: x.name, value: x.lr, color: x.lr > 60 ? D.crit : x.lr > 50 ? D.warn : D.s1, tip: `${esc(x.name)} (${esc(d('lines')[x.line])})<br>${d('lr')}: <b>${pct(x.lr)}</b>` })), { ref: 60, refLabel: '60%', fmt: v => pct(v, 0), tick: v => nf(v) + '%', label: d('lrProd') }),
              table: [[d('product'), d('lob'), d('premium'), d('claims'), d('lr')], top.map(x => [x.name, d('lines')[x.line], bn(x.prem), bn(x.claims), pct(x.lr)])] },
            { title: d('mix'), sub: d('mixS'), chart: w => dPie(w, mix, { label: d('mix') }), table: [[d('lob'), d('premium'), d('share')], mix.map(x => [x.name, x.detail, pct(x.value / prem * 100)])] },
            { title: d('brT'), sub: d('brS'), chart: w => { const br = PHONE() ? p.branches.slice().sort((a, b) => b.p - a.p).slice(0, 5) : p.branches; return dBars(w, br.map(b => b.b), [{ name: d('premium'), color: D.s1, values: br.map(b => b.p) }, { name: d('claims'), color: D.s2, values: br.map(b => b.c) }], { fmt: bn, labels: false, label: d('brT') }); }, subP: d('brSP'),
              legend: [[d('premium'), D.s1], [d('claims'), D.s2]], table: [[d('branch'), d('premium'), d('claims'), d('lr')], p.branches.map(b => [b.b, bn(b.p), bn(b.c), pct(b.c / b.p * 100)])] },
            { title: d('siT'), sub: d('siS'), chart: w => dBars(w, BANDS.map(x => x + (lang === 'id' ? ' M' : ' bn')), [{ name: d('pol'), color: D.o3, values: p.counts }], { fmt: v => nf(v), short: v => nf(v), label: d('siT') }),
              table: [[d('band'), d('pol')], BANDS.map((x, i) => ['Rp ' + x + (lang === 'id' ? ' M' : ' bn'), nf(p.counts[i])])] }
          ]
        };
      }
    },
    a2: {
      state: { cob: 'all' },
      filters: s => [{ key: 'cob', label: d('cob'), value: s.cob, options: [['all', d('allCob')]].concat(RISK_COB.map(c => [c, d('cobN')[c]])) }],
      build(s) {
        const lv = d('lvls'), cols = [D.s3, D.s1, '#E3A21A', D.crit];
        // every class shares out the same policy count as the portfolio page (2025, all lines), so the classes add up to "all"
        const T = sum(portfolio('2025', 'all').counts);
        const raw = RISK_COB.map(c => {
          const r = rng(hash('risk' + c));
          return BRANCHES.map(() => {
            const n = 14 + r() * 110, w = [r() * 4, r() * 3, 1.5 + r() * 5, r() * 2.4].map(v => (r() < .14 ? 0 : v));
            const t = sum(w) || 1;
            return w.map(v => v / t * n);
          });
        });
        const f = T / sum(raw.flat(2)), cells = raw.flat(2).map(v => v * f), whole = cells.map(Math.floor);
        // largest remainder, so the rounded counts still add up to T
        cells.map((v, i) => [v - whole[i], i]).sort((a, b) => b[0] - a[0]).slice(0, T - sum(whole)).forEach(([, i]) => { whole[i]++; });
        const at = (c, b, k) => whole[(c * BRANCHES.length + b) * 4 + k];
        const pick = s.cob === 'all' ? RISK_COB.map((_, c) => c) : [RISK_COB.indexOf(s.cob)];
        const rows = BRANCHES.map((b, bi) => {
          const parts = [0, 1, 2, 3].map(k => sum(pick.map(c => at(c, bi, k))));
          return { name: b, parts, n: sum(parts) };
        }).sort((a, b) => b.n - a.n);
        const tot = [0, 1, 2, 3].map(k => sum(rows.map(x => x.parts[k]))), N = sum(tot), loShare = (tot[0] + tot[1]) / N * 100;
        return {
          tiles: [
            { k: d('polIn'), v: nf(N) },
            { k: d('loMed'), v: pct(loShare) },
            { k: d('hiVh'), v: pct(100 - loShare) }
          ],
          cards: [
            { title: d('riskT'), wide: true, legend: lv.map((n, k) => [n, cols[k]]),
              subP: d('riskSP'), chart: w => dStack(w, [{ name: d('allBr'), parts: tot, n: N, total: true }].concat(PHONE() ? rows.slice(0, 5) : rows), cols, lv, { label: d('riskT') }),
              table: [[d('branch')].concat(lv, [d('pol')]), [[d('allBr')].concat(tot.map(v => nf(v)), [nf(N)])].concat(rows.map(x => [x.name].concat(x.parts.map(v => nf(v)), [nf(x.n)])))] }
          ]
        };
      }
    },
    a3: {
      state: { br: 'all' },
      filters: s => [{ key: 'br', label: d('branch'), value: s.br, options: [['all', d('allBr')]].concat(BRANCHES.map(b => [b, b])) }],
      build(s) {
        // two underwriters per branch, so no underwriter can hold more cases than their branch has
        const r = rng(hash('pending2')), uw = (bi, j) => 'UW ' + String.fromCharCode(65 + bi * 2 + j);
        // most requests are under a week old; [share, first day, last day] per waiting band
        const LAPSE = [[.52, 1, 7], [.22, 8, 14], [.16, 15, 30], [.10, 31, 60]];
        const lapse = () => { let u = r(); const g = LAPSE.find(([p]) => (u -= p) < 0) || LAPSE[3]; return g[1] + Math.floor(r() * (g[2] - g[1] + 1)); };
        const tocs = d('tocs'), cases = [];
        BRANCHES.forEach((b, bi) => {
          const n = 4 + Math.round(r() * 26);
          for (let i = 0; i < n; i++) cases.push({ br: b, uw: uw(bi, r() < .55 ? 0 : 1), toc: tocs[Math.floor(Math.pow(r(), 1.6) * tocs.length)], lapse: lapse(), renew: r() < .38 });
        });
        cases.forEach((c, i) => { c.no = 'PND-' + String(1001 + i); c.ins = d('insured') + ' ' + String(101 + Math.floor(r() * 899)); });
        const view = s.br === 'all' ? cases : cases.filter(c => c.br === s.br);
        const cnt = (arr, k) => { const m = {}; arr.forEach(c => { m[c[k]] = (m[c[k]] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
        const byBr = cnt(cases, 'br'), byUw = cnt(view, 'uw').slice(0, 10), oldest = view.slice().sort((a, b) => b.lapse - a.lapse);
        const lapUw = Object.entries(view.reduce((m, c) => { (m[c.uw] = m[c.uw] || []).push(c.lapse); return m; }, {})).map(([u, a]) => [u, sum(a) / a.length]).sort((a, b) => b[1] - a[1]).slice(0, 10);
        const groups = [['<= 7', 0, 7], ['8-14', 8, 14], ['15-30', 15, 30], ['> 30', 31, 999]], gcol = [D.o1, D.o2, D.o4, D.crit];
        const gN = groups.map(([, a, b]) => view.filter(c => c.lapse >= a && c.lapse <= b).length);
        const nUw = new Set(view.map(c => c.uw)).size, renew = view.filter(c => c.renew).length;
        return {
          tiles: [
            { k: d('totCase'), v: nf(view.length), n: lang === 'id' ? `${nf(view.length - renew)} polis baru dan ${nf(renew)} renewal` : `${nf(view.length - renew)} new policies and ${nf(renew)} renewals` },
            { k: d('nUw'), v: nf(nUw) },
            { k: d('over30c'), v: nf(gN[3]) }
          ],
          cards: [
            { title: d('pbrT'), sub: d('pbrS'), subP: d('pbrSP'), chart: w => dHbar(w, byBr.map(([b, n]) => ({ name: b, value: n, color: b === s.br ? D.brand : D.s1 })), { fmt: v => nf(v), labW: 100, label: d('pbrT') }), table: [[d('branch'), d('cases')], byBr.map(([b, n]) => [b, nf(n)])] },
            { title: d('topUwT'), titleP: d('topUwTP'), sub: d('topUwS') + ' ' + (s.br === 'all' ? d('allBr').toLowerCase() : s.br), chart: w => dHbar(w, byUw.map(([u, n]) => ({ name: u, value: n, color: D.s1 })), { fmt: v => nf(v), labW: 80, label: d('topUwT') }), table: [[d('uw'), d('cases')], byUw.map(([u, n]) => [u, nf(n)])] },
            { title: d('lapUwT'), sub: d('lapUwS'), subP: d('lapUwSP'), chart: w => dHbar(w, lapUw.map(([u, v]) => ({ name: u, value: v, color: v > 30 ? D.crit : v > 14 ? '#E3A21A' : D.s3 })), { fmt: v => nf(v, 1) + ' ' + d('days'), tick: v => nf(v), labW: 80, label: d('lapUwT') }), table: [[d('uw'), d('avgLap')], lapUw.map(([u, v]) => [u, nf(v, 1) + ' ' + d('days')])] },
            { title: d('lapCT'), sub: d('lapCS'), chart: w => dPie(w, groups.map((g, k) => ({ name: g[0] + ' ' + d('days'), value: gN[k], color: gcol[k], ink: k === 0 ? D.ink : '#fff', detail: nf(gN[k]) + ' ' + d('cases').toLowerCase() })), { label: d('lapCT') }), table: [[d('bucket'), d('cases')], groups.map((g, k) => [g[0], nf(gN[k])])] },
            { title: d('caseT'), sub: d('caseS'), wide: true, left: 6,
              table: [[d('reqNo'), d('insured'), d('branch'), 'TOC', d('uw'), d('reqType'), d('lapseD')], oldest.map(c => [c.no, c.ins, c.br, c.toc, c.uw, c.renew ? 'Renewal' : d('newPol'), nf(c.lapse) + ' ' + d('days')])] }
          ]
        };
      }
    },
    a4: {
      state: {},
      build() {
        const r = rng(hash('fac')), wk = Array.from({ length: 4 }, (_, i) => d('wk') + ' ' + (i + 1));
        const tot = wk.map(() => 18 + r() * 26), own = tot.map(v => v * (.42 + r() * .12)), fac = tot.map(v => v * (.04 + r() * .1)), tre = tot.map((v, i) => v - own[i] - fac[i]);
        const T = sum(tot);
        return {
          tiles: [{ k: d('wprem'), v: bn(T) }, { k: d('own'), v: pct(sum(own) / T * 100) }, { k: d('tre'), v: pct(sum(tre) / T * 100) }, { k: d('fac'), v: pct(sum(fac) / T * 100) }],
          cards: [
            { title: d('wkT'), sub: d('wkS'), wide: true, chart: w => dBars(w, wk, [{ name: d('own'), color: D.s1, values: own }, { name: d('tre'), color: D.s3, values: tre }, { name: d('fac'), color: D.s2, values: fac }], { stacked: true, fmt: bn, short: v => nf(v, 1), label: d('wkT') }),
              legend: [[d('own'), D.s1], [d('tre'), D.s3], [d('fac'), D.s2]], table: [[d('week'), d('own'), d('tre'), d('fac')], wk.map((x, i) => [x, bn(own[i]), bn(tre[i]), bn(fac[i])])] },
            { title: d('retT'), sub: d('retS'), chart: w => dLine(w, wk, [{ name: d('own'), color: D.s1, values: own.map((v, i) => v / tot[i] * 100) }], { min: 30, fmt: v => pct(v), short: v => pct(v, 0), tick: v => nf(v) + '%', label: d('retT') }), table: [[d('week'), d('own')], wk.map((x, i) => [x, pct(own[i] / tot[i] * 100)])] },
            { title: d('splitT'), sub: d('splitS'), chart: w => dPie(w, [{ name: d('own'), value: sum(own), color: D.s1, detail: bn(sum(own)) }, { name: d('tre'), value: sum(tre), color: D.s3, detail: bn(sum(tre)) }, { name: d('fac'), value: sum(fac), color: D.s2, detail: bn(sum(fac)) }], { label: d('splitT') }),
              table: [[d('layer'), d('premium'), d('share')], [[d('own'), own], [d('tre'), tre], [d('fac'), fac]].map(([n, a]) => [n, bn(sum(a)), pct(sum(a) / T * 100)])] }
          ]
        };
      }
    },
    a5: {
      state: { cob: 'all' },
      filters: s => [{ key: 'cob', label: d('cob'), value: s.cob, options: [['all', d('allCob')]].concat(RISK_COB.map(c => [c, d('cobN')[c]])) }],
      build(s) {
        const r = rng(hash('claims' + s.cob)), causes = d('causes'), k = s.cob === 'all' ? 1 : .3;
        const byCause = causes.map((c, i) => [c, Math.max(2, Math.round((60 / (i + 1.4) + r() * 14) * k))]).sort((a, b) => b[1] - a[1]);
        const nClaims = sum(byCause.map(x => x[1]));
        const ins = Array.from({ length: 10 }, (_, i) => [d('insured') + ' ' + String.fromCharCode(65 + i), (6 + r() * 40) * k * (1 - i * .07)]).sort((a, b) => b[1] - a[1]);
        const paid = sum(ins.map(x => x[1])) * 2.1;
        const split = (n, w) => { const t = sum(w), a = w.map(v => Math.floor(v / t * n)); a[a.indexOf(Math.max(...a))] += n - sum(a); return a; };
        const cobW = RISK_COB.map(() => .5 + r()), cobN = split(nClaims, cobW);
        const cobs = RISK_COB.map((c, i) => [d('cobN')[c], cobN[i]]).filter(x => s.cob === 'all' || x[0] === d('cobN')[s.cob]).map(x => s.cob === 'all' ? x : [x[0], nClaims]);
        const yrs = ['2021', '2022', '2023', '2024', '2025', '2026'], yr = split(nClaims, yrs.map((_, i) => (.7 + r() * .6) * (i === 5 ? .7 : 1)));
        const sev = ['< 50 m', '50-250 m', '250 m-1 bn', '1-5 bn', '> 5 bn'], sevN = split(nClaims, [.38, .29, .18, .11, .04].map(v => v * (.85 + r() * .3)));
        const dol = ['0-30', '31-90', '91-180', '181-270', '271-365'], dolN = split(nClaims, [.12, .2, .27, .23, .18].map(v => v * (.85 + r() * .3)));
        const bn2 = v => bn(v);
        return {
          tiles: [
            { k: d('nClaims'), v: nf(nClaims) },
            { k: d('shareP'), v: bn2(paid) },
            { k: d('topCause'), v: byCause[0][0], chip: chip('crit', pct(byCause[0][1] / nClaims * 100, 0) + ' ' + d('ofClaims')) }
          ],
          cards: [
            { title: d('causeT'), sub: d('causeS'), subP: d('causeSP'), chart: w => dHbar(w, byCause.map(([c, n], i) => ({ name: c, value: n, color: i === 0 ? D.crit : D.s1 })), { fmt: v => nf(v), labW: 130, label: d('causeT') }), table: [[d('cause'), d('claimsN')], byCause.map(([c, n]) => [c, nf(n)])] },
            { title: d('insT'), titleP: d('insTP'), sub: d('insS'), chart: w => dHbar(w, ins.map(([n, v]) => ({ name: n, value: v, color: D.o3 })), { fmt: bn2, tick: v => nf(v), labW: 100, label: d('insT') }), table: [[d('insured'), d('cl')], ins.map(([n, v]) => [n, bn2(v)])] },
            { title: d('yrT'), sub: d('yrS'), chart: w => dBars(w, yrs, [{ name: d('claimsN'), color: D.s1, values: yr }], { fmt: v => nf(v), short: v => nf(v), label: d('yrT') }), table: [[d('year'), d('claimsN')], yrs.map((y, i) => [y, nf(yr[i])])] },
            { title: d('cobCT'), sub: d('cobCS'), chart: w => dPie(w, cobs.map(([c, n], i) => ({ name: c, value: n, color: PIE[i], detail: nf(n) + ' ' + d('claimsN').toLowerCase() })), { label: d('cobCT') }), table: [[d('cob'), d('claimsN')], cobs.map(([c, n]) => [c, nf(n)])] },
            { title: d('sevT'), sub: d('sevS'), chart: w => dBars(w, sev, [{ name: d('claimsN'), color: D.o4, values: sevN }], { fmt: v => nf(v), short: v => nf(v), label: d('sevT') }), table: [[d('band'), d('claimsN')], sev.map((x, i) => [x, nf(sevN[i])])] },
            { title: d('dolT'), sub: d('dolS'), chart: w => dBars(w, dol, [{ name: d('claimsN'), color: D.o2, values: dolN }], { fmt: v => nf(v), short: v => nf(v), label: d('dolT') }), table: [[d('dayOf'), d('claimsN')], dol.map((x, i) => [x, nf(dolN[i])])] }
          ]
        };
      }
    },
    b1: {
      state: { year: '2023', month: 'all' },
      filters: s => [
        { key: 'year', label: d('year'), value: s.year, options: [['2022', '2022'], ['2023', '2023']] },
        { key: 'month', label: d('month'), value: s.month, options: [['all', d('allM')]].concat(d('months').map((mm, i) => [String(i), mm])) }
      ],
      build(s) {
        const x = ssb(s.year), idx = s.month === 'all' ? x.m.map((_, i) => i) : [+s.month], pick = a => sum(idx.map(i => a[i]));
        const kg = pick(x.vol), money = v => (v >= 1000 ? bn(v / 1000) : mn(v));
        return {
          tiles: [{ k: d('sales'), v: money(pick(x.sales)) }, { k: d('gprof'), v: money(pick(x.gp)) }, { k: d('netp'), v: money(pick(x.net)) }],
          stats: [[d('volKg'), nf(kg) + ' kg'], [d('volBird'), nf(pick(x.birds)) + (lang === 'id' ? ' ekor' : ' birds')], [d('cust'), '97'], [d('price'), 'Rp ' + nf(pick(x.sales) * 1000 / kg, 1) + (lang === 'id' ? ' rb/kg' : 'k/kg')]],
          cards: [
            { title: d('salesT'), chart: w => dBars(w, x.m, [{ name: d('gprof'), color: D.s3, values: x.gp }, { name: d('cost'), color: D.s1, values: x.sales.map((v, i) => v - x.gp[i]) }], { stacked: true, labels: false, fmt: mn, label: d('salesT') }),
              legend: [[d('gprof'), D.s3], [d('cost'), D.s1]], table: [[d('month'), d('sales'), d('gprof')], x.m.map((mm, i) => [mm, mn(x.sales[i]), mn(x.gp[i])])] },
            { title: d('priceT'), chart: w => dLine(w, x.m, [{ name: d('sell'), color: D.s1, values: x.sell.map(v => v / 1000) }, { name: d('cost'), color: D.s2, values: x.cost.map(v => v / 1000) }], { min: 20, fmt: v => nf(v, 1), short: v => nf(v, 1), label: d('priceT') }),
              legend: [[d('sell'), D.s1], [d('cost'), D.s2]], table: [[d('month'), d('sell'), d('cost')], x.m.map((mm, i) => [mm, nf(x.sell[i]), nf(x.cost[i])])] }
          ]
        };
      }
    },
    b2: {
      state: {},
      build() {
        const x = ssb('2023'), bal = []; let b = 210; x.newc.forEach((v, i) => { b += v - x.paid[i]; bal.push(Math.max(80, b)); });
        const ages = [['0-7', 96], ['8-14', 62], ['15-30', 39], ['31-60', 18], ['> 60', 8]], open = sum(ages.map(a => a[1])), late = ages[3][1] + ages[4][1];
        const pr = sum(x.paid) / sum(x.newc) * 100;
        return {
          tiles: [{ k: d('openR'), v: mn(open), chip: chip('crit', pct(late / open * 100) + (lang === 'id' ? ' > 30 hari' : ' > 30 days')) }, { k: d('newC'), v: mn(sum(x.newc)) }, { k: d('payR'), v: pct(pr), chip: pr < 98 ? chip('warn', d('watch')) : chip('good', d('healthy')) }],
          cards: [
            { title: d('flowT'), sub: d('flowS'), wide: true, chart: w => dBars(w, x.m, [{ name: d('newc'), color: D.s2, values: x.newc }, { name: d('paid'), color: D.s3, values: x.paid }], { labels: false, fmt: mn, label: d('flowT') }),
              legend: [[d('newc'), D.s2], [d('paid'), D.s3]], table: [[d('month'), d('newc'), d('paid')], x.m.map((mm, i) => [mm, mn(x.newc[i]), mn(x.paid[i])])] },
            { title: d('balT'), sub: d('balS'), chart: w => dLine(w, x.m, [{ name: d('balT'), color: D.brand, values: bal }], { fmt: mn, short: v => nf(v), label: d('balT') }), table: [[d('month'), d('balT')], x.m.map((mm, i) => [mm, mn(bal[i])])] }
          ]
        };
      }
    }
  };

  const dashViews = {};
  function renderDash(el, keepFilters) {
    const id = el.dataset.mod, mod = MODS[id], s = mod.state, spec = mod.build(s);
    if (!keepFilters || !el.querySelector('.dash__bar')) {
      const fl = mod.filters ? mod.filters(s) : [];
      el.innerHTML = (fl.length ? `<div class="dash__bar">${fl.map(f => f.range
        ? `<label class="fbtn fbtn--range"><span class="lab">${esc(f.label)}</span><input type="range" min="${f.range[0]}" max="${f.range[1]}" value="${esc(f.value)}" data-k="${f.key}"><output class="val">${esc(f.out(f.value))}</output></label>`
        : `<label class="fbtn"><span class="lab">${esc(f.label)}</span><select data-k="${f.key}">${f.options.map(([v, t]) => `<option value="${esc(v)}"${v === f.value ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`).join('')}</div>` : '') + '<div class="dash__main"></div>';
      $$('[data-k]', el).forEach(inp => inp.addEventListener('input', () => {
        s[inp.dataset.k] = inp.value;
        if (inp.dataset.k === 'cob') { s.occ = '1'; renderDash(el, false); return; }
        if (inp.type === 'range') inp.nextElementSibling.textContent = mod.filters(s).find(f => f.key === inp.dataset.k).out(inp.value);
        renderDash(el, true);
      }));
    }
    const main = $('.dash__main', el), ph = PHONE();
    main.innerHTML =
      `<div class="htiles${spec.tiles.length === 4 ? ' htiles--4' : ''}">${spec.tiles.map(tl => `<div class="htile"><span class="k">${esc(tl.k)}</span><span class="v${tl.cls ? ' ' + tl.cls : ''}">${esc(tl.v)}</span>${tl.n ? `<span class="n">${esc(tl.n)}</span>` : ''}${tl.chip || ''}</div>`).join('')}</div>` +
      (spec.stats ? `<dl class="dstats">${spec.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '') +
      `<div class="dgrid">${spec.cards.map((c, i) => `<section class="dcard${c.wide ? ' wide' : ''}" data-i="${i}"><div class="chead"><div><h4>${esc(ph && c.titleP || c.title)}</h4>${c.sub || c.subP ? `<p class="cs">${esc(ph && c.subP || c.sub || '')}</p>` : ''}</div>${c.chart && !ph ? `<div class="tog" role="group" aria-label="${esc(c.title)}"><button type="button" data-v="chart">${d('chart')}</button><button type="button" data-v="table">${d('table')}</button></div>` : ''}</div>${c.legend ? `<div class="dlegend">${c.legend.map(([n, col]) => `<span><i class="sw" style="background:${col}"></i>${esc(n)}</span>`).join('')}</div>` : ''}<div class="dbody"></div></section>`).join('')}</div>`;
    $$('.dcard', main).forEach(card => {
      const c = spec.cards[+card.dataset.i], key = id + ':' + card.dataset.i, body = $('.dbody', card);
      const paint = () => {
        const v = c.chart ? (ph ? 'chart' : dashViews[key] || 'chart') : 'table', al = i => (i < (c.left || 1) ? ' class="l"' : '');
        $$('.tog button', card).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
        if (v === 'table') {
          const [cols, rows] = c.table;
          body.innerHTML = `<div class="dtable"><table><thead><tr>${cols.map((h, i) => `<th${al(i)}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td${al(i)}>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${c.tableNote ? `<p class="cs">${esc(c.tableNote)}</p>` : ''}`;
        } else body.innerHTML = c.chart(Math.max(260, body.clientWidth || card.clientWidth - 36));
      };
      $$('.tog button', card).forEach(b => b.addEventListener('click', () => { dashViews[key] = b.dataset.v; paint(); }));
      paint();
    });
  }
  function renderDashes() { $$('.dash').forEach(el => { if (!el.closest('[hidden]')) renderDash(el, false); }); }
  function buildSelects() {}

  /* ------------------------------------------------------------------
     E-commerce funnel (real figures from the analysis)
  ------------------------------------------------------------------ */
  const EC = { 2023: [50.6, 21.1, 29.2], 2024: [51.3, 28.5, 30.3], 2025: [53.5, 31.6, 37.6] };
  let ecYear = '2025';
  const ecPrev = [];
  function renderEc() {
    const el = $('#ecFunnel'); if (!el) return;
    const s = EC[ecYear], v = [100]; s.forEach(x => v.push(v[v.length - 1] * x / 100));
    const w = W(el), lh = 46, labW = Math.min(150, w * .36), h = lh * 4;
    let b = '';
    const st = t('st');
    v.forEach((val, i) => {
      const y = i * lh, bw = Math.max(3, (val / 100) * (w - labW - 70));
      b += `<text x="0" y="${y + 21}" font-size="12.5" style="font-weight:600">${st[i]}</text>`;
      const from = ecPrev[i] != null && !reduced ? ecPrev[i] : bw;
      ecPrev[i] = bw;
      b += `<rect class="ecbar" x="${labW}" y="${y + 6}" width="${from}" data-w="${bw}" height="24" fill="${i === 3 ? C.teal : C.ink}" data-tip="${st[i]}: <b>${nf(val, 1)}</b> / 100" style="transition:width .55s var(--out)"/>`;
      b += `<text class="v" x="${labW + bw + 8}" y="${y + 23}" style="font-size:13px;font-weight:600">${nf(val, 1)}</text>`;
      if (i > 0) b += `<text x="${labW}" y="${y + 44}" font-size="11" fill="${C.red}" style="fill:${C.red}">−${pct(100 - s[i - 1])} ${t('leave')}</text>`;
    });
    el.innerHTML = svgWrap(w, h + 4, b, 'Funnel per 100 visitors');
    // bars grow from the previous year's widths, so the year switch shows the change
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.ecbar', el).forEach(r => { r.style.width = r.dataset.w + 'px'; })));
  }
  $$('#ecYear button').forEach(btn => btn.addEventListener('click', () => {
    ecYear = btn.dataset.y;
    $$('#ecYear button').forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
    renderEc();
  }));

  /* ------------------------------------------------------------------
     Bonus-Malus tables, copied cell for cell from the thesis
     rows: years so far t = 0..7, columns: total claims K = 0..5
  ------------------------------------------------------------------ */
  const BM_P0 = 246.66;
  const BM_SEV = {
    1500: [[220.28, 392.33, 419.51, 434.55, 444.11, 450.72], [199.00, 354.43, 378.98, 392.57, 401.21, 407.18], [181.47, 323.20, 345.59, 357.99, 365.86, 371.31], [166.77, 297.03, 317.61, 329.00, 336.24, 341.24], [154.28, 274.78, 293.82, 304.36, 311.05, 315.68], [143.53, 255.64, 273.34, 283.15, 289.38, 293.68], [134.18, 238.98, 255.54, 264.70, 270.53, 274.55]],
    2000: [[220.28, 435.41, 465.57, 482.27, 492.88, 500.22], [199.00, 393.35, 420.59, 435.68, 445.26, 451.89], [181.47, 358.69, 383.54, 397.30, 406.03, 412.08], [166.77, 329.65, 352.48, 365.13, 373.16, 378.71], [154.28, 304.96, 326.08, 337.78, 345.21, 350.35], [143.53, 283.71, 303.36, 314.24, 321.15, 325.93], [134.18, 265.23, 283.60, 293.77, 300.23, 304.70]],
    3000: [[220.28, 521.58, 557.70, 577.71, 590.42, 599.20], [199.00, 471.19, 503.82, 521.89, 533.37, 541.31], [181.47, 429.67, 459.43, 475.91, 486.38, 493.62], [166.77, 394.88, 422.23, 437.38, 447.00, 453.66], [154.28, 365.31, 390.61, 404.62, 413.52, 419.67], [143.53, 339.85, 363.39, 376.42, 384.70, 390.43], [134.18, 317.71, 339.72, 351.90, 359.64, 365.00]],
    5000: [[220.28, 693.90, 741.96, 768.58, 785.49, 797.18], [199.00, 626.86, 670.28, 694.33, 709.60, 720.16], [181.47, 571.64, 611.23, 633.15, 647.08, 656.71], [166.77, 525.35, 561.74, 581.89, 594.69, 603.54], [154.28, 486.00, 519.66, 538.30, 550.15, 558.33], [143.53, 452.13, 483.45, 500.79, 511.81, 519.43], [134.18, 422.68, 451.96, 468.17, 478.47, 485.59]]
  };
  // Table 4.6: frequency only, rescaled to the same starting premium
  const BM_FREQ = [[220.28, 440.56, 660.85, 881.13, 1101.41, 1321.69], [199.00, 398.00, 597.00, 796.00, 995.00, 1194.00], [181.47, 362.94, 544.40, 725.87, 907.34, 1088.81], [166.77, 333.55, 500.32, 667.10, 833.87, 1000.65], [154.28, 308.57, 462.85, 617.13, 771.41, 925.70], [143.53, 287.06, 430.60, 574.13, 717.66, 861.19], [134.18, 268.36, 402.54, 536.73, 670.91, 805.09]];
  const BM_TAB = { 1500: '4.5', 2000: '4.7', 3000: '4.8', 5000: '4.9' };
  const BMT = {
    en: { cap: (m, T) => m === 'freq' ? 'Table 4.6: premium with claim frequency only, scaled to a $246.66 start' : `Table ${BM_TAB[T]}: premium with frequency and severity, total severity T = $${new Intl.NumberFormat('en-US').format(T)}`,
      year: 'Years so far (t)', claims: 'Total claims (K)', start: 'Start: everyone pays $246.66.',
      read: (t, K, p, ch, alt) => `After ${t} year${t === 1 ? '' : 's'} with ${K} claim${K === 1 ? '' : 's'}, next year's premium is <b>$${p}</b>, a ${ch < 0 ? 'bonus' : 'malus'} of <b>${Math.abs(ch).toFixed(2)}%</b> against the $246.66 start.${alt}`,
      alt: (p, ch, m) => m === 'sev' ? ` With frequency only it would be $${p} (${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%).` : ` With severity included (T = $1,500) it would be $${p} (${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%).`,
      end: 'The thesis tables stop at 7 years and 5 claims. Press Reset to start again.', y: n => `Year ${n}`, c: n => n ? `${n} claim${n === 1 ? '' : 's'}` : 'no claim' },
    id: { cap: (m, T) => m === 'freq' ? 'Tabel 4.6: premi dengan frekuensi klaim saja, disesuaikan ke premi awal $246,66' : `Tabel ${BM_TAB[T]}: premi dengan frekuensi dan tingkat keparahan, total keparahan T = $${new Intl.NumberFormat('id-ID').format(T)}`,
      year: 'Tahun berjalan (t)', claims: 'Total klaim (K)', start: 'Awal: semua membayar $246,66.',
      read: (t, K, p, ch, alt) => `Setelah ${t} tahun dengan ${K} klaim, premi tahun berikutnya <b>$${p}</b>, ${ch < 0 ? 'bonus' : 'malus'} <b>${Math.abs(ch).toFixed(2).replace('.', ',')}%</b> terhadap premi awal $246,66.${alt}`,
      alt: (p, ch, m) => m === 'sev' ? ` Kalau hanya frekuensi, preminya $${p} (${ch >= 0 ? '+' : ''}${ch.toFixed(2).replace('.', ',')}%).` : ` Kalau tingkat keparahan ikut dihitung (T = $1.500), preminya $${p} (${ch >= 0 ? '+' : ''}${ch.toFixed(2).replace('.', ',')}%).`,
      end: 'Tabel di skripsi berhenti di 7 tahun dan 5 klaim. Tekan Ulang untuk mulai lagi.', y: n => `Tahun ${n}`, c: n => n ? `${n} klaim` : 'tanpa klaim' }
  };
  const bm = { m: 'sev', T: 1500, t: 0, K: 0, log: [], prev: null };
  const bmFmt = v => new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  const bmCell = (t, K, m = bm.m, T = bm.T) => (t === 0 ? (K === 0 ? BM_P0 : null) : (m === 'freq' ? BM_FREQ : BM_SEV[T])[t - 1][K]);

  function bmPlace(el, td) {
    if (!el || !td) return;
    el.style.width = td.offsetWidth + 'px'; el.style.height = td.offsetHeight + 'px';
    el.style.transform = `translate(${td.offsetLeft}px, ${td.offsetTop}px)`;
  }
  function renderBms() {
    const tbl = $('#bmTable'); if (!tbl) return;
    const L = BMT[lang];
    $('#bmCap').textContent = L.cap(bm.m, bm.T);
    $('#bmTWrap').hidden = bm.m === 'freq';
    $$('#bmModel button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === bm.m)));
    $('thead', tbl).innerHTML = `<tr><th rowspan="2" scope="col">${L.year}</th><th colspan="6" scope="colgroup">${L.claims}</th></tr><tr>${[0, 1, 2, 3, 4, 5].map(k => `<th scope="col">${k}</th>`).join('')}</tr>`;
    let rows = '';
    for (let t = 0; t <= 7; t++) {
      rows += `<tr><th scope="row">${t}</th>`;
      for (let K = 0; K <= 5; K++) {
        const v = bmCell(t, K);
        const cls = [v == null ? 'na' : '', K === 0 && t > 0 ? 'bonus' : '', bm.log.some(s => s.t === t && s.K === K) ? 'been' : ''].join(' ').trim();
        rows += `<td data-t="${t}" data-k="${K}"${cls ? ` class="${cls}"` : ''}>${v == null ? '-' : bmFmt(v)}</td>`;
      }
      rows += '</tr>';
    }
    $('tbody', tbl).innerHTML = rows;
    const cur = $(`td[data-t="${bm.t}"][data-k="${bm.K}"]`, tbl);
    cur.classList.add('now');
    const hl = $('#bmHl'), gh = $('#bmGhost');
    // start the highlighter on the previous cell, then slide it to the current one
    const from = bm.prev ? $(`td[data-t="${bm.prev.t}"][data-k="${bm.prev.K}"]`, tbl) : cur;
    hl.style.transition = 'none'; bmPlace(hl, from); void hl.offsetWidth;
    hl.style.transition = reduced ? 'none' : '';
    requestAnimationFrame(() => { bmPlace(hl, cur); const sc = tbl.closest('.bm-scroll'); if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: Math.max(0, cur.offsetLeft + cur.offsetWidth - sc.clientWidth + 8), behavior: reduced ? 'auto' : 'smooth' }); });
    gh.style.opacity = bm.prev ? '1' : '0'; if (bm.prev) bmPlace(gh, from);
    const p = bmCell(bm.t, bm.K), ch = (p - BM_P0) / BM_P0 * 100;
    if (bm.t === 0) $('#bmRead').innerHTML = L.start;
    else {
      const om = bm.m === 'sev' ? 'freq' : 'sev', op = bmCell(bm.t, bm.K, om, 1500), och = (op - BM_P0) / BM_P0 * 100;
      $('#bmRead').innerHTML = L.read(bm.t, bm.K, bmFmt(p), ch, L.alt(bmFmt(op), och, bm.m)) + (bm.t >= 7 ? ' ' + L.end : '');
    }
    $('#bmLog').innerHTML = bm.log.filter(s => s.t > 0).map(s => `<li><b>${L.y(s.t)}</b> ${L.c(s.add)}</li>`).join('');
    $$('[data-bm]').forEach(b => { if (b.dataset.bm !== 'reset') b.disabled = bm.t >= 7 || bm.K + +b.dataset.bm > 5; });
  }
  function bmReset() { bm.t = 0; bm.K = 0; bm.prev = null; bm.log = [{ t: 0, K: 0, add: 0 }]; }
  bmReset();
  $$('[data-bm]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.bm === 'reset') { bmReset(); renderBms(); return; }
    const add = +b.dataset.bm;
    if (bm.t >= 7 || bm.K + add > 5) return;
    bm.prev = { t: bm.t, K: bm.K }; bm.t += 1; bm.K += add; bm.log.push({ t: bm.t, K: bm.K, add });
    renderBms();
  }));
  $$('#bmModel button').forEach(b => b.addEventListener('click', () => { bm.m = b.dataset.m; bm.prev = null; renderBms(); }));
  const bmTSel = $('#bmT'); if (bmTSel) bmTSel.addEventListener('change', () => { bm.T = +bmTSel.value; bm.prev = null; renderBms(); });

  /* ------------------------------------------------------------------
     Render loop
  ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------
     Edible-oil Power BI rebuild: real rows, same measures as the report
  ------------------------------------------------------------------ */
  const OIL = window.OIL;
  const BRAND_COL = { 'GULF GOLD': '#6A007F', RIMAL: '#1DAE46', RAWABI: '#17727A', LARA: '#7A4AC4', SABAYA: '#13C6F0', NAJMA: '#D4B300', NOUR: '#D8414C', ZAHRA: '#3B8DF0', HILAL: '#DF4AAE', BAYTNA: '#E7733A' };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const oilState = { years: new Set([2022, 2023, 2024]), months: new Set(MON.map((_, i) => i + 1)), city: '', brand: '' };
  const kfmt = v => v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(2) + 'K' : v.toFixed(0);
  const en = new Intl.NumberFormat('en-US');

  function oilSlicer(box, values, labels, set) {
    const all = `<label><input type="checkbox" data-all checked> Select all</label>`;
    box.innerHTML = all + values.map((v, i) => `<label><input type="checkbox" value="${v}" checked> ${labels[i]}</label>`).join('');
    const boxes = $$('input:not([data-all])', box), allBox = $('[data-all]', box);
    const sync = () => { allBox.checked = boxes.every(b => b.checked); allBox.indeterminate = !allBox.checked && boxes.some(b => b.checked); };
    allBox.addEventListener('change', () => { boxes.forEach(b => { b.checked = allBox.checked; }); set.clear(); if (allBox.checked) values.forEach(v => set.add(v)); renderOil(); });
    boxes.forEach(b => b.addEventListener('change', () => { b.checked ? set.add(+b.value) : set.delete(+b.value); sync(); renderOil(); }));
  }
  function setupOil() {
    if (!OIL || !$('#pbi')) return;
    oilSlicer($('#pbiYear'), [2022, 2023, 2024], ['2022', '2023', '2024'], oilState.years);
    oilSlicer($('#pbiMonth'), MON.map((_, i) => i + 1), MON, oilState.months);
    $('#pbiCity').insertAdjacentHTML('beforeend', OIL.cities.map(c => `<option>${c}</option>`).join(''));
    $('#pbiBrand').insertAdjacentHTML('beforeend', OIL.brands.map(c => `<option>${c}</option>`).join(''));
    $('#pbiCity').addEventListener('change', e => { oilState.city = e.target.value; renderOil(); });
    $('#pbiBrand').addEventListener('change', e => { oilState.brand = e.target.value; renderOil(); });
  }

  function squarify(items, x, y, w, h, out) {
    // items sorted desc, value in area units
    if (!items.length) return;
    if (items.length === 1) { out.push({ ...items[0], x, y, w, h }); return; }
    const total = items.reduce((s, i) => s + i.v, 0), horiz = w >= h, side = horiz ? h : w;
    let row = [], best = Infinity, i = 0;
    for (; i < items.length; i++) { const cand = row.concat(items[i]), wv = worstRatio(cand, side, total, horiz ? w : h); if (wv > best && row.length) break; row = cand; best = wv; }
    const rs = row.reduce((s, r) => s + r.v, 0), thick = rs / total * (horiz ? w : h);
    let off = 0;
    row.forEach(r => { const len = r.v / rs * side; out.push(horiz ? { ...r, x, y: y + off, w: thick, h: len } : { ...r, x: x + off, y, w: len, h: thick }); off += len; });
    const rest = items.slice(i);
    if (horiz) squarify(rest, x + thick, y, w - thick, h, out); else squarify(rest, x, y + thick, w, h - thick, out);
  }
  function worstRatio(row, side, total, span) {
    const s = row.reduce((a, b) => a + b.v, 0), thick = s / total * span;
    return Math.max(...row.map(r => { const len = r.v / s * side; return Math.max(thick / len, len / thick); }));
  }

  const PW = el => Math.max(150, Math.floor(el.getBoundingClientRect().width || 200));
  function pbiRows(el, cats, vals, o) {
    const w = PW(el), rowH = 24, labW = Math.min(108, w * .38), padR = 52, H = cats.length * rowH + 6, max = Math.max(...vals, 1);
    let b = '';
    cats.forEach((c, i) => {
      const y = 3 + i * rowH, bw = Math.max(2, vals[i] / max * (w - labW - padR));
      b += `<text x="${labW - 8}" y="${y + 15}" text-anchor="end" font-size="12">${esc(c)}</text><rect x="${labW}" y="${y + 4}" width="${bw}" height="${rowH - 8}" fill="#C9F3FF" data-tip="${esc(c)}: <b>$${kfmt(vals[i])}</b>"/><text x="${labW + bw + 6}" y="${y + 15}" font-size="12">${kfmt(vals[i])}</text>`;
    });
    el.style.minHeight = '0'; el.innerHTML = svgWrap(w, H, b, o.label);
  }
  function pbiColumns(el, cats, vals, o) {
    if (PHONE()) return pbiRows(el, cats, vals, o);
    el.style.minHeight = '';
    const w = PW(el), h = Math.max(150, el.clientHeight || 170), padL = 40, padB = o.rot ? 46 : 22, padT = 8, pw = w - padL - 6, ph = h - padB - padT;
    const max = niceMax(Math.max(...vals, 1)), Y = v => padT + ph - v / max * ph, step = pw / cats.length, bw = Math.min(step * .72, 60);
    let b = '';
    for (let i = 0; i <= 2; i++) { const v = max * i / 2, yy = Y(v); b += `<line x1="${padL}" x2="${padL + pw}" y1="${yy}" y2="${yy}" stroke="#fff" stroke-opacity=".55" stroke-dasharray="1.5 4"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11">${(v / 1e6).toFixed(1)}M</text>`; }
    cats.forEach((c, i) => {
      const x = padL + step * i + (step - bw) / 2;
      b += `<rect x="${x}" y="${Y(vals[i])}" width="${bw}" height="${Y(0) - Y(vals[i])}" fill="#C9F3FF" data-tip="${esc(c)}: <b>$${kfmt(vals[i])}</b>"/>`;
      b += o.rot ? `<text transform="translate(${x + bw / 2 + 3},${Y(0) + 10}) rotate(-40)" text-anchor="end" font-size="${step < 26 ? 8.5 : 10.5}">${esc(c)}</text>` : `<text x="${x + bw / 2}" y="${h - 6}" text-anchor="middle" font-size="10.5">${esc(c)}</text>`;
    });
    el.innerHTML = svgWrap(w, h, b, o.label);
  }

  function renderOil() {
    if (!OIL || !$('#pbi') || $('#pbi').closest('[hidden]')) return;
    const s = oilState, ci = s.city ? OIL.cities.indexOf(s.city) : -1, bi = s.brand ? OIL.brands.indexOf(s.brand) : -1;
    const rows = OIL.rows.filter(r => s.years.has(r[0]) && s.months.has(r[1]) && (ci < 0 || r[2] === ci) && (bi < 0 || r[3] === bi));
    const sales = rows.reduce((a, r) => a + r[6], 0), lit = rows.reduce((a, r) => a + r[7], 0), stores = new Set(rows.map(r => r[5])).size;
    const by = (k, n) => { const a = new Array(n).fill(0); rows.forEach(r => { a[r[k]] += r[6]; }); return a; };
    const city = by(2, OIL.cities.length), brand = by(3, OIL.brands.length), cls = by(4, OIL.classes.length);
    const month = new Array(12).fill(0); rows.forEach(r => { month[r[1] - 1] += r[6]; });
    const top = (arr, names) => { let m = -1, k = -1; arr.forEach((v, i) => { if (v > m) { m = v; k = i; } }); return m > 0 ? [names[k], m] : ['-', 0]; };
    const [bb, bbv] = top(brand, OIL.brands), [bc, bcv] = top(city, OIL.cities);
    $('#pbiSales').innerHTML = `$&nbsp;&nbsp;${kfmt(sales)}`;
    // the report's card averages the per-row price per liter (unweighted), so the rebuild does the same
    const avgPrice = rows.length ? rows.reduce((a, r) => a + r[8], 0) / rows.length : 0;
    $('#pbiPrice').innerHTML = `$&nbsp;&nbsp;${avgPrice.toFixed(2)}<small>/ Liter</small>`;
    $('#pbiVol').innerHTML = `${en.format(Math.round(lit))}<small>Liter</small>`;
    $('#pbiStores').textContent = en.format(stores);
    $('#pbiBestBrand').textContent = bb; $('#pbiBestBrandV').textContent = bbv ? kfmt(bbv) : '-';
    $('#pbiBestCity').textContent = bc; $('#pbiBestCityV').textContent = bcv ? kfmt(bcv) : '-';

    const empty = msg => `<p class="pbi__empty">${msg}</p>`, none = !rows.length;
    const noneMsg = lang === 'id' ? 'Tidak ada data untuk filter ini.' : 'No data for this filter.';
    // monthly line
    const le = $('#pbiLine');
    if (none) le.innerHTML = empty(noneMsg); else {
      const w = PW(le), h = Math.max(160, le.clientHeight || 180), padL = 42, padB = 34, padT = 10, pw = w - padL - 10, ph = h - padB - padT;
      const act = month.map((v, i) => s.months.has(i + 1) ? v : null), vals = act.filter(v => v != null);
      const span = Math.max(...vals) - Math.min(...vals), stepK = niceMax(Math.max(span, 1) / 3);
      const lo = Math.max(0, Math.floor(Math.min(...vals) * .9 / stepK) * stepK), hi = Math.ceil(Math.max(...vals) * 1.03 / stepK) * stepK || 1;
      const X = i => padL + pw * i / 11, Y = v => padT + ph - (v - lo) / (hi - lo || 1) * ph;
      let b = '';
      for (let v = lo; v <= hi + 1; v += stepK) { b += `<line x1="${padL}" x2="${padL + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity=".55" stroke-dasharray="1.5 4"/><text x="${padL - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11">${Math.round(v / 1000)}K</text>`; }
      const mfs = pw / 12 < 26 ? 8.5 : 10.5; MON.forEach((m, i) => { b += PHONE() ? `<text x="${X(i)}" y="${h - 14}" text-anchor="middle" font-size="12">${m[0]}</text>` : `<text transform="translate(${X(i) + 4},${h - 18}) rotate(-40)" text-anchor="end" font-size="${mfs}">${m}</text>`; });
      const pts = act.map((v, i) => v == null ? null : `${X(i)},${Y(v)}`).filter(Boolean).join(' ');
      b += `<polyline points="${pts}" fill="none" stroke="#BFF4FF" stroke-width="2.6" stroke-linejoin="round"/>`;
      act.forEach((v, i) => { if (v != null) b += `<circle cx="${X(i)}" cy="${Y(v)}" r="7" fill="transparent" data-tip="${MON[i]}: <b>$${kfmt(v)}</b>"/>`; });
      le.innerHTML = svgWrap(w, h, b, 'Monthly sales');
    }
    // treemap
    const te = $('#pbiTree');
    if (none) te.innerHTML = empty(noneMsg); else {
      const w = te.clientWidth || 300, h = Math.max(150, te.clientHeight || 180), tot = brand.reduce((a, v) => a + v, 0);
      const items = OIL.brands.map((n, i) => ({ n, v: brand[i] / tot * w * h, s: brand[i] })).filter(i => i.s > 0).sort((a, b) => b.v - a.v), out = [];
      squarify(items, 0, 0, w, h, out);
      te.innerHTML = out.map(r => `<div style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;background:${BRAND_COL[r.n] || '#5577ee'}" data-tip="${r.n}: <b>$${kfmt(r.s)}</b>">${r.w > 28 && r.h > 16 ? r.n : ''}</div>`).join('');
    }
    // revenue by city / class, sorted desc like the report
    const sortPair = (arr, names) => names.map((n, i) => [n, arr[i]]).filter(p => p[1] > 0).sort((a, b) => b[1] - a[1]);
    const cp = sortPair(city, OIL.cities), kp = sortPair(cls, OIL.classes);
    if (none) { $('#pbiCityBars').innerHTML = empty(noneMsg); $('#pbiClassBars').innerHTML = empty(noneMsg); }
    else {
      pbiColumns($('#pbiCityBars'), cp.map(p => p[0]), cp.map(p => p[1]), { rot: true, label: 'Revenue by city' });
      pbiColumns($('#pbiClassBars'), kp.map(p => p[0]), kp.map(p => p[1]), { rot: true, label: 'Revenue by class' });
    }
  }
  setupOil();

  /* ------------------------------------------------------------------
     E-commerce cohorts: share of each 2024 sign-up cohort that purchased,
     months M0 to M12 after sign-up (portfolio slide 8)
  ------------------------------------------------------------------ */
  const ECH = [['Jan 2024', 72, [6, 11, 22, 12, 17, 19, 17, 28, 12, 21, 18, 31, 15]], ['Feb 2024', 55, [6, 20, 22, 22, 18, 22, 16, 13, 22, 18, 24, 18, 13]],
    ['Mar 2024', 63, [10, 13, 22, 13, 21, 11, 14, 25, 19, 29, 16, 14, 11]], ['Apr 2024', 47, [4, 13, 26, 17, 13, 15, 30, 13, 28, 21, 17, 38, 26]],
    ['May 2024', 56, [7, 21, 23, 25, 12, 23, 20, 21, 20, 25, 25, 25, 34]], ['Jun 2024', 43, [5, 14, 5, 33, 28, 19, 37, 30, 28, 19, 28, 33, 33]],
    ['Jul 2024', 45, [24, 18, 27, 20, 33, 18, 31, 16, 33, 24, 22, 33, 20]], ['Aug 2024', 49, [10, 26, 20, 16, 22, 12, 29, 26, 37, 29, 35, 29, 22]],
    ['Sep 2024', 31, [13, 6, 19, 19, 23, 19, 26, 23, 36, 23, 36, 26, 23]], ['Oct 2024', 34, [21, 24, 32, 29, 24, 26, 24, 15, 24, 32, 32, 18, 38]],
    ['Nov 2024', 52, [15, 27, 29, 23, 17, 33, 31, 17, 19, 29, 27, 35, 40]], ['Dec 2024', 52, [19, 25, 19, 33, 21, 29, 42, 38, 33, 19, 27, 54, 50]]];
  function renderEcHm() {
    const el = $('#ecHm'); if (!el) return;
    const ramp = k => 'rgb(' + [[238, 31], [243, 90], [239, 78]].map(([a, b]) => Math.round(a + (b - a) * k)).join(',') + ')';
    const of = lang === 'id' ? 'dari' : 'of', cust = lang === 'id' ? 'pelanggan' : 'customers';
    el.innerHTML = `<thead><tr><th scope="col">${lang === 'id' ? 'Daftar' : 'Signed up'}</th>${Array.from({ length: 13 }, (_, i) => `<th scope="col">M${i}</th>`).join('')}</tr></thead><tbody>` +
      ECH.map(([c, n, v]) => `<tr${c === 'Jul 2024' ? ' class="hm__h2"' : ''}><th scope="row">${c} <small>n=${n}</small></th>${v.map((x, i) => { const k = Math.min(1, x / 55); return `<td style="background:${ramp(k)};color:${k > .5 ? '#fff' : '#13264A'}" data-tip="${c}, M${i}: <b>${x}%</b> ${of} ${n} ${cust}">${x}</td>`; }).join('')}</tr>`).join('') + '</tbody>';
  }

  /* ------------------------------------------------------------------
     Churn project: one view per dataset. Every number comes from the
     group report (Tables 11, 13, 22 and 25); the variable ranking is the
     LightGBM gain chart from the telecom run, bar lengths measured off it.
  ------------------------------------------------------------------ */
  const CH = {
    telco: {
      cols: ['Accuracy', 'F1', 'Precision', 'Recall', 'ROC-AUC', 'PR-AUC', 'Runtime'], best: 'LightGBM',
      rows: [['LightGBM', .7644, .6288, .5411, .7504, .8345, .6420, '0.27 s'], ['AdaBoost', .6241, .5630, .4074, .9108, .8079, .5650, '0.84 s'],
             ['AdaBoost-SVM', .7426, .5826, .5121, .6755, .7913, .5419, '37.8 min'], ['SVM', .7284, .6083, .4933, .7932, .8220, .6083, '11.6 s'],
             ['Naive Bayes', .6289, .5598, .4088, .8877, .8109, .5882, '0.01 s'], ['AdaBoost-Naive Bayes', .7061, .5947, .4695, .8110, .8316, .6214, '0.6 s']],
      runtimeBest: 'Naive Bayes',
      figs: { en: [['7,032', 'customers', ''], ['26.6%', 'churned (1,869)', 'down'], ['0.835', 'ROC-AUC, LightGBM', '']],
              id: [['7.032', 'pelanggan', ''], ['26,6%', 'churn (1.869)', 'down'], ['0,835', 'ROC-AUC, LightGBM', '']] },
      concl: {
        en: '<b>LightGBM is the best all-rounder.</b> It has the highest accuracy, F1, precision, ROC-AUC and PR-AUC, and trains in 0.27 seconds. AdaBoost catches the most churners (recall 0.911), but about 6 in 10 of its alerts are false alarms. Our AdaBoost-Naive Bayes comes close to LightGBM on ROC-AUC (0.832 vs 0.835) and runs 3,885 times faster than AdaBoost-SVM (0.6 seconds vs 37.8 minutes).',
        id: '<b>LightGBM paling unggul secara keseluruhan.</b> Accuracy, F1, precision, ROC-AUC, dan PR-AUC-nya tertinggi, dan training-nya cuma 0,27 detik. AdaBoost menangkap pelanggan churn paling banyak (recall 0,911), tetapi sekitar 6 dari 10 peringatannya salah. AdaBoost-Naive Bayes buatan kami mendekati LightGBM di ROC-AUC (0,832 vs 0,835) dan 3.885 kali lebih cepat dari AdaBoost-SVM (0,6 detik vs 37,8 menit).' },
      drivers: [['Contract_Month-to-month', 1], ['tenure', .314], ['MonthlyCharges', .240], ['InternetService_Fiber optic', .160], ['Contract_Two year', .101],
                ['OnlineSecurity_No', .101], ['TotalCharges', .086], ['TechSupport_No', .052], ['PaymentMethod_Electronic check', .032], ['PaperlessBilling', .015]],
      drvCap: { en: 'Top 10 variables by LightGBM gain on the telecom data. AdaBoost also ranks the month-to-month contract first. By split count, MonthlyCharges, tenure and TotalCharges are used most often.', id: '10 variabel teratas berdasarkan gain LightGBM pada data telekomunikasi. AdaBoost juga menempatkan kontrak bulanan di urutan pertama. Berdasarkan jumlah split, MonthlyCharges, tenure, dan TotalCharges paling sering dipakai.' },
      reco: {
        en: '<b>Recommendation:</b> a month-to-month contract is by far the strongest variable, so offer those customers a discount for switching to a one- or two-year plan. Tenure comes second, so put retention effort into the first months. Monthly charges and fiber optic internet come next, so check whether high-bill customers are on the right plan. No online security and no tech support also make the top 10, which makes those add-ons worth offering. Then score every customer each month with LightGBM and give the retention team the highest-risk list first.',
        id: '<b>Rekomendasi:</b> kontrak bulanan adalah variabel terkuat dengan selisih jauh, jadi tawarkan diskon ke pelanggan kontrak bulanan untuk pindah ke paket 1 atau 2 tahun. Tenure ada di urutan kedua, jadi fokuskan upaya retensi di bulan-bulan pertama. Biaya bulanan dan internet fiber optic menyusul, jadi cek apakah pelanggan dengan tagihan tinggi sudah ada di paket yang tepat. Tanpa online security dan tanpa tech support juga masuk 10 besar, jadi layanan tambahan itu layak ditawarkan. Lalu skor semua pelanggan tiap bulan dengan LightGBM dan berikan daftar risiko tertinggi ke tim retensi lebih dulu.' } },
    rflight: {
      cols: ['Accuracy', 'F1', 'Precision', 'Recall', 'ROC-AUC', 'PR-AUC', 'Runtime'], best: 'LightGBM', runtimeBest: 'LightGBM',
      rows: [['LightGBM', .732, .6381, .5912, .6929, '0.81', '0.72', '2.5 s'], ['AdaBoost', .7158, .5712, .5881, .5553, '0.74', '0.59', '21 s'],
             ['AdaBoost-SVM', .5552, .4432, .3865, .5193, '0.57', '0.40', '99.6 h'], ['SVM', .559, .4443, .3894, .5172, '0.54', '0.39', '3 h']],
      figs: { en: [['135,944', 'flight records', ''], ['34.1%', 'churned', 'down'], ['0.638', 'F1, LightGBM', '']],
              id: [['135.944', 'data penerbangan', ''], ['34,1%', 'churn', 'down'], ['0,638', 'F1, LightGBM', '']] },
      concl: {
        en: '<b>LightGBM wins on every metric</b>, including ROC-AUC (0.81), and it is also the fastest at 2.5 seconds. AdaBoost is close on accuracy and precision but misses more churners (recall 0.555 vs 0.693). Both SVM models trail far behind with an F1 around 0.44, close to a random guess on ROC-AUC (0.57 and 0.54), and they took hours to train.',
        id: '<b>LightGBM unggul di semua metrik</b>, termasuk ROC-AUC (0,81), dan paling cepat dengan 2,5 detik. AdaBoost mendekati di accuracy dan precision, tetapi lebih banyak melewatkan pelanggan churn (recall 0,555 vs 0,693). Kedua model SVM tertinggal jauh dengan F1 sekitar 0,44, ROC-AUC-nya mendekati tebakan acak (0,57 dan 0,54), dan training-nya makan waktu berjam-jam.' } },
    pass: {
      cols: ['Accuracy', 'F1', 'Precision', 'Recall', 'ROC-AUC', 'PR-AUC', 'Runtime'], best: 'LightGBM', runtimeBest: 'AdaBoost',
      rows: [['LightGBM', .98, .9827, .966, 1, '0.976', '0.966', '0.06 s'], ['AdaBoost', .98, .9827, .966, 1, '0.976', '0.966', '0.04 s'],
             ['AdaBoost-SVM', .9725, .9762, .9617, .99, '0.998', '0.999', '12.5 s'], ['SVM', .8975, .9175, .8475, 1, '0.997', '0.998', '0.5 s']],
      figs: { en: [['1,333', 'passengers', ''], ['58.6%', 'churned (781)', 'down'], ['0.983', 'F1, LightGBM and AdaBoost', '']],
              id: [['1.333', 'penumpang', ''], ['58,6%', 'churn (781)', 'down'], ['0,983', 'F1, LightGBM dan AdaBoost', '']] },
      concl: {
        en: '<b>LightGBM and AdaBoost tie on every metric.</b> Both catch every churner in the test set (recall 1.000) with precision 0.966, in under 0.1 seconds. The SVM models score highest on ROC-AUC (0.998 and 0.997), but plain SVM raises more false alarms (precision 0.848).',
        id: '<b>LightGBM dan AdaBoost seri di semua metrik.</b> Keduanya menangkap semua pelanggan churn di data uji (recall 1,000) dengan precision 0,966, dalam waktu kurang dari 0,1 detik. Model SVM punya ROC-AUC tertinggi (0,998 dan 0,997), tetapi SVM biasa lebih banyak salah peringatan (precision 0,848).' },
      drivers: [['ticketCount', 1], ['age', 0], ['travel_length', 0], ['flightprice_Total', 0], ['distanceTotal', 0]],
      drvCap: { en: 'LightGBM gain on the flight passenger data: ticketCount carries almost all of it, every other variable is close to zero. AdaBoost also ranks ticketCount first. By split count (how often a variable is used), age leads, then ticketCount and travel_length.',
                id: 'Gain LightGBM pada data penumpang pesawat: hampir seluruhnya ada di ticketCount, variabel lain mendekati nol. AdaBoost juga menempatkan ticketCount di urutan pertama. Berdasarkan jumlah split (seberapa sering variabel dipakai), age paling atas, lalu ticketCount dan travel_length.' },
      reco: {
        en: '<b>Recommendation:</b> ticketCount, the number of tickets a passenger has bought, is the one variable that separates churners from the rest. Track it for every passenger, and send a loyalty or rebooking offer to the passengers the model flags. Age and trip length are the next most used variables, so use them to tailor that offer.',
        id: '<b>Rekomendasi:</b> ticketCount, jumlah tiket yang sudah dibeli penumpang, adalah satu-satunya variabel yang membedakan penumpang churn dari yang lain. Pantau angka ini untuk setiap penumpang, dan kirim penawaran loyalitas atau pemesanan ulang ke penumpang yang ditandai model. Umur dan lama perjalanan adalah variabel yang paling sering dipakai berikutnya, jadi gunakan untuk menyesuaikan penawarannya.' } },
  };
  const CH_NODRV = {
    en: ['The project ranked variables for the flight passenger and telecom data only, so there is no ranking for this dataset.', '<b>Recommendation:</b> use LightGBM to rank customers by churn risk on this data. A variable ranking like the telecom one is the next step before choosing what to offer.'],
    id: ['Project ini hanya membuat peringkat variabel untuk data penumpang pesawat dan telekomunikasi, jadi tidak ada peringkat untuk dataset ini.', '<b>Rekomendasi:</b> pakai LightGBM untuk mengurutkan pelanggan berdasarkan risiko churn di data ini. Peringkat variabel seperti di data telekomunikasi adalah langkah berikutnya sebelum memilih penawaran.'] };
  let chDs = 'telco';
  const chNum = v => { const s = (Math.round(v * 1000 + 1e-9) / 1000).toFixed(3); return lang === 'id' ? s.replace('.', ',') : s; };
  function renderChurn() {
    const box = $('#chTable'); if (!box || box.closest('[hidden]')) return;
    const d = CH[chDs], L = lang === 'id' ? 'id' : 'en';
    $$('#chDs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ds === chDs)));
    $('#chFigs').innerHTML = d.figs[L].map(f => `<div><b${f[2] ? ` class="${f[2]}"` : ''}>${f[0]}</b><span>${f[1]}</span></div>`).join('');
    const val = v => typeof v === 'number' ? v : parseFloat(v), max = d.cols.map((c, j) => c === 'Runtime' ? null : Math.max(...d.rows.map(r => val(r[j + 1]))));
    const head = `<tr><th>${lang === 'id' ? 'Model' : 'Model'}</th>${d.cols.map(c => `<th>${c}</th>`).join('')}</tr>`;
    const body = d.rows.map(r => `<tr${r[0] === d.best ? ' class="best"' : ''}><td>${r[0]}</td>${d.cols.map((c, j) => {
      const v = r[j + 1], top = c === 'Runtime' ? r[0] === d.runtimeBest : val(v) === max[j];
      return `<td${top ? ' class="top"' : ''}>${typeof v === 'number' ? chNum(v) : (lang === 'id' ? v.replace('.', ',').replace(' min', ' mnt').replace(' h', ' jam') : v)}</td>`;
    }).join('')}</tr>`).join('');
    box.innerHTML = `<table class="models"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    $('#chConcl').innerHTML = d.concl[L];
    if (d.drivers) {
      $('#chDrv').innerHTML = `<ol class="drv">${d.drivers.map((v, i) => `<li><span class="drv__n">${String(i + 1).padStart(2, '0')}</span><code>${esc(v[0])}</code>${v[1] ? `<i style="--w:${(v[1] * 100).toFixed(1)}%"></i>` : `<em class="drv__z">≈ 0</em>`}</li>`).join('')}</ol><p class="note">${d.drvCap[L]}</p>`;
      $('#chReco').innerHTML = d.reco[L];
    } else {
      $('#chDrv').innerHTML = `<p class="drv-none">${CH_NODRV[L][0]}</p>`;
      $('#chReco').innerHTML = CH_NODRV[L][1];
    }
  }
  $$('#chDs button').forEach(b => b.addEventListener('click', () => { chDs = b.dataset.ds; renderChurn(); }));

  /* ------------------------------------------------------------------
     Olist Tableau rebuild: every order from the workbook's own source,
     same measures (SUM payment_value, COUNTD order_id, COUNTD
     customer_unique_id, late share of delivered orders) and filters
     (Tahun and Kategori Produk on every sheet, the state chart filtering
     the rest). The data file loads the first time the tab opens.
  ------------------------------------------------------------------ */
  const tv = { year: -1, cat: -1, st: -1, loading: false, ready: false };
  const IDM = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const brl = v => v >= 1e6 ? 'R$' + (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? 'R$' + (v / 1e3).toFixed(2) + 'K' : 'R$' + v.toFixed(2);
  const brlAxis = v => v >= 1e6 ? 'R$' + (v / 1e6).toFixed(v % 1e6 ? 1 : 0) + 'M' : 'R$' + Math.round(v / 1e3) + 'K';
  const mix = (a, b, k) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i + 1, 2), 16) * (1 - k) + parseInt(b.substr(i + 1, 2), 16) * k).toString(16).padStart(2, '0')).join('');

  function tvLoad() {
    if (tv.loading) return; tv.loading = true;
    $('#tvLine').innerHTML = '<p class="tv__empty">Memuat data…</p>';
    let left = 2;
    ['assets/olist-data.js?v=1', 'assets/brazil-states.js?v=1'].forEach(src => {
      const sc = document.createElement('script');
      sc.src = src;
      sc.onload = () => { if (--left === 0) { setupTv(); renderTv(); } };
      sc.onerror = () => { tv.loading = false; $('#tvLine').innerHTML = '<p class="tv__empty">Data gagal dimuat. Coba muat ulang halaman.</p>'; };
      document.head.appendChild(sc);
    });
  }
  function setupTv() {
    const O = window.OLIST; if (!O || tv.ready) return; tv.ready = true;
    $('#tvCat').insertAdjacentHTML('beforeend', O.cats.map((c, i) => `<option value="${i}">${esc(c)}</option>`).join(''));
    $('#tvYear').addEventListener('change', e => { tv.year = e.target.value ? +e.target.value - 2017 : -1; renderTv(); });
    $('#tvCat').addEventListener('change', e => { tv.cat = e.target.value === '' ? -1 : +e.target.value; renderTv(); });
    $('#tvState').addEventListener('click', () => { tv.st = -1; renderTv(); const f = $('#tvLate [data-st]'); if (f) f.focus(); });
    const pick = el => {
      tv.st = tv.st === +el.dataset.st ? -1 : +el.dataset.st; renderTv();
      const again = $(`#tvLate [data-st="${el.dataset.st}"]`); if (again) again.focus();
    };
    $('#tvLate').addEventListener('click', e => { const el = e.target.closest('[data-st]'); if (el) pick(el); });
    $('#tvLate').addEventListener('keydown', e => {
      const el = e.target.closest('[data-st]'); if (!el || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); pick(el);
    });
  }

  function tvBars(el, rows, fmt, col) {
    const max = Math.max(...rows.map(r => r[1]), 1);
    el.innerHTML = rows.map(r => `<div class="tv__bar" data-tip="${esc(r[0])}<br>${fmt(r[1], true)}"><span>${esc(r[0])}</span><i style="--w:${(r[1] / max * 100).toFixed(2)}%;--c:${col}"><b>${fmt(r[1])}</b></i></div>`).join('');
  }

  function tvLine(el, ts, vals) {
    const w = Math.max(260, Math.floor(el.getBoundingClientRect().width || 300)), h = 230, padL = 50, padR = 12, padT = 12, padB = 38, pw = w - padL - padR, ph = h - padT - padB;
    const ma = vals.map((_, i) => { const a = vals.slice(Math.max(0, i - 2), i + 1); return a.reduce((x, y) => x + y, 0) / a.length; });
    const max = niceMax(Math.max(...vals) * 1.04), n = ts.length;
    const X = i => padL + (n === 1 ? pw / 2 : pw * i / (n - 1)), Y = v => padT + ph - v / max * ph;
    let b = '';
    for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = Y(v); b += `<line x1="${padL}" x2="${padL + pw}" y1="${y}" y2="${y}" stroke="#E3EAEE"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11">${k ? brlAxis(v) : '0'}</text>`; }
    const every = pw / n < 30 ? 3 : 1; let lastX = -99;
    ts.forEach((t, i) => {
      const m = t % 12, yr = 2017 + Math.floor(t / 12);
      if ((i % every === 0 || i === n - 1) && (!PHONE() || X(i) - lastX >= 26)) { b += `<text x="${X(i)}" y="${h - 22}" text-anchor="middle" font-size="${PHONE() ? 12 : 10.5}">${IDM[m]}</text>`; lastX = X(i); }
      if (m === 0 || i === 0) b += `<text x="${X(i)}" y="${h - 6}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#111">${yr}</text>`;
    });
    const path = arr => arr.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
    b += `<path d="${path(ma)}" fill="none" stroke="#4E79A7" stroke-width="2.2" stroke-linejoin="round"/>`;
    b += `<path d="${path(vals)}" fill="none" stroke="#F28E2B" stroke-width="2.4" stroke-linejoin="round"/>`;
    vals.forEach((v, i) => {
      const t = ts[i], lab = `${IDM[t % 12]} ${2017 + Math.floor(t / 12)}`;
      b += `<circle cx="${X(i)}" cy="${Y(v)}" r="2.6" fill="#F28E2B"/><circle cx="${X(i)}" cy="${Y(v)}" r="9" fill="transparent" data-tip="${lab}<br>Payment Value: <b>R$${en.format(Math.round(v))}</b><br>Average 3 Months: R$${en.format(Math.round(ma[i]))}"/>`;
    });
    el.innerHTML = svgWrap(w, h, b, 'Payment Value dan Average 3 Months per bulan');
  }

  function renderTv() {
    const box = $('#tv'); if (!box || box.closest('[hidden]')) return;
    const O = window.OLIST; if (!O) { tvLoad(); return; }
    if (!tv.ready) setupTv();
    const c = O.cells, W_ = O.w, n = c.length / W_, ns = O.states.length;
    const pass = new Uint8Array(n), month = new Float64Array(24), mHas = new Uint8Array(24), catRev = new Float64Array(O.cats.length);
    const dl = new Float64Array(ns), lt = new Float64Array(ns), pay = [0, 0, 0, 0];
    let rev = 0, ord = 0, paid = 0, s1 = 0;
    for (let i = 0, k = 0; i < n; i++, k += W_) {
      const t = c[k], st = c[k + 2], cat = c[k + 3];
      if (tv.year >= 0 && Math.floor(t / 12) !== tv.year) continue;
      if (tv.cat >= 0 && cat !== tv.cat) continue;
      dl[st] += c[k + 7]; lt[st] += c[k + 8];
      if (tv.st >= 0 && st !== tv.st) continue;
      pass[i] = 1;
      const r = c[k + 4] / 100;
      rev += r; ord += c[k + 5]; paid += c[k + 6]; s1 += c[k + 13];
      pay[0] += c[k + 9]; pay[1] += c[k + 10]; pay[2] += c[k + 11]; pay[3] += c[k + 12];
      catRev[cat] += r;
      if (c[k + 1]) { month[t] += r; mHas[t] = 1; }
    }
    const seen = new Set(); for (let j = 0; j < O.multi.length; j += 2) if (pass[O.multi[j]]) seen.add(O.multi[j + 1]);
    const none = !ord, dash = '–';
    $('#tvRev').textContent = none ? dash : brl(rev);
    $('#tvOrd').textContent = none ? dash : en.format(ord);
    $('#tvCust').textContent = none ? dash : en.format(s1 + seen.size);
    $('#tvAvg').textContent = none || !paid ? dash : 'R$' + (rev / paid).toFixed(2);
    const chip = $('#tvState'); chip.hidden = tv.st < 0; $('#tvHint').hidden = tv.st >= 0;
    if (tv.st >= 0) { chip.innerHTML = `${esc(O.states[tv.st])} <span aria-hidden="true">×</span>`; chip.setAttribute('aria-label', `Hapus filter provinsi ${O.states[tv.st]}`); }

    const emptyMsg = '<p class="tv__empty">Tidak ada data untuk filter ini.</p>';
    const ts = []; for (let t = 0; t < 24; t++) if (mHas[t]) ts.push(t);
    if (!ts.length) $('#tvLine').innerHTML = emptyMsg; else tvLine($('#tvLine'), ts, ts.map(t => month[t]));
    const top = O.cats.map((nm, i) => [nm, catRev[i]]).filter(p => p[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, PHONE() ? 5 : 10);
    $('#tvCats').previousElementSibling.textContent = `Top ${PHONE() ? 5 : 10} kategori berdasarkan revenue`;
    if (none) { $('#tvCats').innerHTML = emptyMsg; $('#tvPay').innerHTML = emptyMsg; }
    else {
      tvBars($('#tvCats'), top, (v, long) => long ? `Revenue: <b>R$${en.format(Math.round(v))}</b>` : brl(v), '#4E79A7');
      const pr = [['credit_card', pay[0]], ['boleto', pay[1]], ['voucher', pay[2]], ['debit_card', pay[3]]].filter(p => p[1] > 0).sort((a, b) => b[1] - a[1]);
      tvBars($('#tvPay'), pr, (v, long) => long ? `Transaksi: <b>${en.format(v)}</b>` : en.format(v), '#4E79A7');
    }
    // filled map, coloured with Tableau's Blue-Teal ramp between the lowest and highest state
    const G = window.BR_STATES, le = $('#tvLate');
    const sv = O.states.map((code, i) => ({ code, i, d: dl[i], v: dl[i] ? lt[i] / dl[i] : null }));
    const vals = sv.filter(x => x.v != null).map(x => x.v), lo = Math.min(...vals), hi = Math.max(...vals);
    $('#tvLegLo').textContent = vals.length ? lo.toFixed(4).replace(/0+$/, '') : '–';
    $('#tvLegHi').textContent = vals.length ? hi.toFixed(4).replace(/0+$/, '') : '–';
    const ramp = ['#BCE4D8', '#7EC1C1', '#4C9AB4', '#2C5985'];
    const col = v => { const k = hi > lo ? (v - lo) / (hi - lo) : 1, p = Math.min(2.999, k * 3), j = Math.floor(p); return mix(ramp[j], ramp[j + 1], p - j); };
    le.classList.toggle('has-sel', tv.st >= 0);
    let m = '';
    sv.forEach(x => {
      const dPath = G.d[x.code]; if (!dPath) return;
      const has = x.v != null, pct = has ? (x.v * 100).toFixed(1) + '%' : 'tidak ada data';
      m += `<path d="${dPath}" fill="${has ? col(x.v) : '#E6EAEC'}" data-st="${x.i}" tabindex="0" role="button" aria-pressed="${x.i === tv.st}" aria-label="${x.code}: ${pct} telat" data-tip="Customer State: <b>${x.code}</b><br>Persen Telat: <b>${has ? x.v.toFixed(3) : '–'}</b> (${pct})${has ? `<br>${en.format(lt[x.i])} dari ${en.format(x.d)} pesanan terkirim` : ''}"/>`;
    });
    // short labels only where the state is big enough to hold them
    const big = ['AM', 'PA', 'MT', 'BA', 'MG', 'GO', 'MS', 'MA', 'PI', 'TO', 'RO', 'RR', 'AC', 'AP', 'SP', 'PR', 'RS', 'CE'];
    big.forEach(code => { const c = G.c[code]; if (c) m += `<text x="${c[0]}" y="${c[1] + 4}" text-anchor="middle" aria-hidden="true">${code}</text>`; });
    le.innerHTML = `<svg viewBox="0 0 ${G.w} ${G.h}" role="group" aria-label="Peta persentase telat per provinsi; pilih provinsi untuk memfilter dashboard">${m}</svg>`;
  }


  /* ------------------------------------------------------------------
     Prosper Power BI rebuild (final project): two report pages, same
     measures as the DAX model. Data loads the first time the tab opens.
  ------------------------------------------------------------------ */
  const px = { pg: 1, loading: false, ready: false, f1: { e: -1, r: -1, t: -1, d: -1, p: -1 }, f2: { r: -1, t: -1, d: -1, p: -1, i: -1 } };
  const PXC = { ink: '#13264A', teal: '#2E7A6B', axis: '#56617A', grid: '#E3E7EC' };
  const xen = new Intl.NumberFormat('en-US');
  const xK = v => Math.round(v / 1000) + 'K';
  const xM = (v, dg) => '$' + (v / 1e6).toFixed(dg) + 'M';
  const xP = v => (v * 100).toFixed(1) + '%';
  const xD = v => (v < 0 ? '-$' : '$') + Math.abs(v).toFixed(2);

  function pxLoad() {
    if (px.loading) return; px.loading = true;
    $('#pbx').innerHTML = '<p class="pbx__empty">Memuat data…</p>';
    const sc = document.createElement('script');
    sc.src = 'assets/prosper-data.js?v=1';
    sc.onload = () => { px.ready = true; renderPx(); };
    sc.onerror = () => { px.loading = false; $('#pbx').innerHTML = '<p class="pbx__empty">Data gagal dimuat. Coba muat ulang halaman.</p>'; };
    document.head.appendChild(sc);
  }
  // phone: the section slicer scrolls sideways; drop the edge fade once it reaches the end
  const fpNav = $('.fp-nav');
  if (fpNav) {
    const fpEnd = () => fpNav.classList.toggle('is-end', fpNav.scrollLeft + fpNav.clientWidth >= fpNav.scrollWidth - 2);
    fpNav.addEventListener('scroll', fpEnd, { passive: true });
    addEventListener('resize', fpEnd);
    fpNav.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  }
  $$('#pbxPages button').forEach(b => b.addEventListener('click', () => {
    px.pg = +b.dataset.pg;
    $$('#pbxPages button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#pbx').dataset.pg = px.pg; px.built = 0; renderPx();
  }));

  const pxDrop = (key, label, opts, val) => `<label class="pbx__dd"><span>${label}</span><select data-f="${key}"><option value="-1">All</option>${opts.map((o, i) => `<option value="${i}"${val === i ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  function pxShell() {
    const P = window.PROSPER, pg = px.pg, f = pg === 1 ? px.f1 : px.f2;
    const ten = P.tenors.map(t => t + ' bulan'), peminjam = ['Baru', 'Ulang'];
    const head = pg === 1
      ? '<h5>Portofolio Pinjaman Prosper Periode Nov 2005 - Mar 2014</h5>'
      : '<div><h5>Customer Segmentation</h5><p class="pbx__note"><b>Keterangan</b>Risiko dan untung per segmen dari pinjaman sejak Juli 2009 yang tenornya sudah habis dan statusnya Lunas atau Macet.</p></div>';
    let filt = '<b>Filter</b>';
    if (pg === 1) filt += `<div class="pbx__tiles" role="group" aria-label="Periode">${[['-1', 'Select all'], ['0', 'Sebelum<br>berhenti'], ['1', 'Sesudah<br>berhenti']].map(([v, l]) => `<button type="button" data-era="${v}" aria-pressed="${String(f.e === +v)}">${l}</button>`).join('')}</div>`;
    filt += pxDrop('r', 'Rating', P.ratings, f.r) + pxDrop('t', 'Tenor', ten, f.t) + pxDrop('d', 'DTI', P.dti, f.d) + pxDrop('p', 'Peminjam', peminjam, f.p);
    if (pg === 2) filt += pxDrop('i', 'Pendapatan', P.income, f.i);
    const kpis = (pg === 1 ? ['Jumlah pinjaman', 'Total disalurkan', 'Rata-rata pinjaman', 'Masih dicicil', 'Macet dari pinjaman selesai'] : ['Jumlah pinjaman', 'Tingkat macet', 'Pinjaman rugi', 'Untung bersih investor', 'Untung per $100'])
      .map((k, i) => `<div class="pbx__box pbx__kpi"><span>${k}</span><b id="pxK${i}">–</b></div>`).join('');
    const viz = (id, title, cls) => `<section class="pbx__box pbx__viz ${cls}"><h6>${title}</h6><div class="pbx__plot" id="${id}"></div></section>`;
    const body = pg === 1
      ? viz('pxA', 'Jumlah pinjaman cair per kuartal', 'pbx__viz--big') + viz('pxB', 'Status pinjaman per Maret 2014', 'pbx__viz--wide') + viz('pxC', 'Banyak pinjaman per rating', 'pbx__viz--q1') + viz('pxD', 'Banyak pinjaman per tenor', 'pbx__viz--q2')
      : viz('pxA', 'Tingkat macet (%) per rating dan DTI', 'pbx__viz--big') + viz('pxB', 'Untung bersih per $100 per rating', 'pbx__viz--wide') + viz('pxC', 'Untung per $100, baru vs ulang', 'pbx__viz--q1') + viz('pxD', 'Untung per $100 per tenor', 'pbx__viz--q2');
    const foot = Array(8).fill('PROSPER CREDIT RISK SEGMENTATION · DAVONN LEMUEL HALOMOAN · DIBIMBING FINAL PROJECT').join(' · ');
    $('#pbx').innerHTML = `<div class="pbx__band"><span>Dashboard Credit Risk Segmentation</span><span>Final Project DaBi Dibimbing</span></div>
      <div class="pbx__head">${head}<img src="assets/prosper-logo.svg" alt="Prosper" width="170" height="34"></div>
      <div class="pbx__body"><div class="pbx__box pbx__filters">${filt}</div>${kpis}${body}</div><div class="pbx__foot" aria-hidden="true">${foot}</div>`;
    $$('#pbx select').forEach(s => s.addEventListener('change', () => { f[s.dataset.f] = +s.value; renderPx(true); }));
    $$('#pbx [data-era]').forEach(b => b.addEventListener('click', () => {
      f.e = +b.dataset.era; $$('#pbx [data-era]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderPx(true);
    }));
    px.built = pg;
  }

  // column chart with data labels on top, the way the report draws it
  function pxCols(el, cats, vals, o) {
    const w = Math.max(160, Math.floor(el.getBoundingClientRect().width || 240)), h = o.h || 130, padB = o.wrap ? 30 : 18, padT = 16;
    const max = Math.max(...vals.map(v => Math.abs(v)), 1e-9), step = w / cats.length, bw = Math.min(step * .72, o.bw || 64), ph = h - padB - padT;
    let b = '';
    cats.forEach((c, i) => {
      const v = vals[i], bh = Math.max(v > 0 ? 1 : 0, v / max * ph), x = step * i + (step - bw) / 2, y = padT + ph - bh;
      b += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${o.col || PXC.teal}" data-tip="${esc(c)}: <b>${o.tip(v)}</b>"/>`;
      b += `<text x="${x + bw / 2}" y="${y - 4}" text-anchor="middle" font-size="10.5" style="fill:${PXC.ink}">${o.lab(v)}</text>`;
      const words = o.wrap ? String(c).split(' ') : [c];
      words.slice(0, 2).forEach((wd, k) => { b += `<text x="${x + bw / 2}" y="${h - padB + 13 + k * 11}" text-anchor="middle" font-size="10">${esc(wd)}</text>`; });
    });
    el.innerHTML = svgWrap(w, h, b, o.label);
  }
  function pxBars(el, cats, vals) {
    const w = Math.max(200, Math.floor(el.getBoundingClientRect().width || 300)), rowH = 21, labW = 70, padR = 34, h = cats.length * rowH + 4, max = Math.max(...vals, 1);
    let b = '';
    cats.forEach((c, i) => {
      const y = 2 + i * rowH, bw = Math.max(1, vals[i] / max * (w - labW - padR));
      b += `<text x="${labW - 6}" y="${y + 14}" text-anchor="end" font-size="11" style="fill:${PXC.ink}">${esc(c)}</text><rect x="${labW}" y="${y + 3}" width="${bw}" height="${rowH - 6}" fill="${PXC.ink}" data-tip="${esc(c)}: <b>${xen.format(vals[i])}</b> pinjaman"/><text x="${labW + bw + 5}" y="${y + 14}" font-size="10.5" style="fill:${PXC.ink}">${xK(vals[i])}</text>`;
    });
    el.innerHTML = svgWrap(w, h, b, 'Status pinjaman per Maret 2014');
  }
  function pxLine(el, Q, vals) {
    const w = Math.max(220, Math.floor(el.getBoundingClientRect().width || 400)), h = Math.max(200, Math.min(300, w * .55)), padL = 36, padB = 22, padT = 10, pw = w - padL - 8, ph = h - padB - padT;
    const mxv = Math.max(...vals, 1), stepV = niceMax(mxv / 3), top = Math.ceil(mxv / stepV) * stepV;
    const X = i => padL + pw * i / Math.max(1, Q.length - 1), Y = v => padT + ph - v / top * ph;
    let b = '';
    for (let v = 0; v <= top + 1e-6; v += stepV) b += `<line x1="${padL}" x2="${padL + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${PXC.grid}" stroke-dasharray="2 3"/><text x="${padL - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="10.5">${v >= 1000 ? Math.round(v / 1000) + 'K' : Math.round(v)}</text>`;
    Q.forEach((q, i) => { if (/Q1$/.test(q) && +q.slice(0, 4) % 2 === 0) b += `<text x="${X(i)}" y="${h - 5}" text-anchor="middle" font-size="10.5">${q.slice(0, 4)}</text>`; });
    b += `<polyline points="${vals.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${PXC.teal}" stroke-width="2.2" stroke-linejoin="round"/>`;
    vals.forEach((v, i) => { b += `<circle cx="${X(i)}" cy="${Y(v)}" r="6" fill="transparent" data-tip="${Q[i].replace('Q', ' Q')}: <b>${xen.format(v)}</b> pinjaman"/>`; });
    el.innerHTML = svgWrap(w, h, b, 'Jumlah pinjaman cair per kuartal');
  }

  function renderPx(keep) {
    const root = $('#pbx');
    if (!root || root.closest('[hidden]')) return;
    const P = window.PROSPER;
    if (!P) { pxLoad(); return; }
    if (px.built !== px.pg || !keep) pxShell();
    const empty = '<p class="pbx__empty">(Kosong)</p>';
    if (px.pg === 1) {
      const f = px.f1, rows = P.p1.filter(r => (f.e < 0 || r[1] === f.e) && (f.r < 0 || r[2] === f.r) && (f.t < 0 || r[3] === f.t) && (f.d < 0 || r[4] === f.d) && (f.p < 0 || r[5] === f.p));
      const n = rows.reduce((a, r) => a + r[7], 0), amt = rows.reduce((a, r) => a + r[8], 0);
      const st = [0, 0, 0, 0]; rows.forEach(r => { st[r[6]] += r[7]; });
      const done = st[1] + st[2];
      $('#pxK0').textContent = n ? xen.format(n) : '(Kosong)';
      $('#pxK1').textContent = n ? xM(amt, 1) : '(Kosong)';
      $('#pxK2').textContent = n ? '$' + xen.format(Math.round(amt / n)) : '(Kosong)';
      $('#pxK3').textContent = n ? xP((st[0] + st[3]) / n) : '(Kosong)';
      $('#pxK4').textContent = st[2] ? xP(st[2] / done) : '(Kosong)';
      if (!n) { ['#pxA', '#pxB', '#pxC', '#pxD'].forEach(s => { $(s).innerHTML = empty; }); return; }
      const q = new Array(P.quarters.length).fill(0); rows.forEach(r => { q[r[0]] += r[7]; });
      let a = q.findIndex(v => v > 0), z = q.length - 1; while (z > a && !q[z]) z--;
      pxLine($('#pxA'), P.quarters.slice(a, z + 1), q.slice(a, z + 1));
      const so = P.status.map((s, i) => [s, st[i]]).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]);
      pxBars($('#pxB'), so.map(x => x[0]), so.map(x => x[1]));
      const byR = new Array(P.ratings.length).fill(0), byT = new Array(3).fill(0);
      rows.forEach(r => { byR[r[2]] += r[7]; byT[r[3]] += r[7]; });
      const ri = P.ratings.map((_, i) => i).filter(i => byR[i] > 0), ti = [0, 1, 2].filter(i => byT[i] > 0);
      const cnt = { tip: v => xen.format(v) + ' pinjaman', lab: xK };
      pxCols($('#pxC'), ri.map(i => P.ratings[i] === 'Tanpa rating' ? 'Ta…' : P.ratings[i]), ri.map(i => byR[i]), { ...cnt, label: 'Banyak pinjaman per rating', bw: 26 });
      pxCols($('#pxD'), ti.map(i => P.tenors[i] + ' bulan'), ti.map(i => byT[i]), { ...cnt, label: 'Banyak pinjaman per tenor', bw: 46 });
    } else {
      const f = px.f2, rows = P.p2.filter(r => (f.r < 0 || r[0] === f.r) && (f.t < 0 || r[1] === f.t) && (f.d < 0 || r[2] === f.d) && (f.p < 0 || r[3] === f.p) && (f.i < 0 || r[4] === f.i));
      const sum = (rs, k) => rs.reduce((a, r) => a + r[k], 0);
      const n = sum(rows, 5), bad = sum(rows, 6), neg = sum(rows, 7), net = sum(rows, 8), amt = sum(rows, 9);
      $('#pxK0').textContent = n ? xen.format(n) : '(Kosong)';
      $('#pxK1').textContent = bad ? xP(bad / n) : '(Kosong)';
      $('#pxK2').textContent = neg ? xen.format(neg) : '(Kosong)';
      $('#pxK3').textContent = n ? xM(net, 2) : '(Kosong)';
      $('#pxK4').textContent = n ? xD(net / amt * 100) : '(Kosong)';
      if (!n) { ['#pxA', '#pxB', '#pxC', '#pxD'].forEach(s => { $(s).innerHTML = empty; }); return; }
      // matrix: % macet per rating x DTI, white to red across the visible cells (report's colour scale)
      const cell = {}; rows.forEach(r => { const k = r[0] + '_' + r[2]; cell[k] = cell[k] || [0, 0]; cell[k][0] += r[5]; cell[k][1] += r[6]; });
      const ri = P.ratings.map((_, i) => i).filter(i => rows.some(r => r[0] === i)), di = P.dti.map((_, i) => i).filter(i => rows.some(r => r[2] === i));
      const rates = Object.values(cell).filter(c => c[1]).map(c => c[1] / c[0]).concat(0), lo = Math.min(...rates), hi = Math.max(...rates);
      const red = k => mix('#FFFFFF', '#B8433A', hi > lo ? (k - lo) / (hi - lo) : 0);
      $('#pxA').innerHTML = `<div class="scroll-x"><table class="pbx__mx"><thead><tr><th>Rating</th>${di.map(j => `<th>${esc(P.dti[j])}</th>`).join('')}</tr></thead><tbody>${ri.map(i => `<tr><th scope="row">${esc(P.ratings[i])}</th>${di.map(j => { const c = cell[i + '_' + j]; return c && c[1] ? `<td style="background:${red(c[1] / c[0])}" data-tip="${esc(P.ratings[i])}, DTI ${esc(P.dti[j])}: <b>${xP(c[1] / c[0])}</b> macet dari ${xen.format(c[0])} pinjaman">${xP(c[1] / c[0])}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}</tbody></table></div>`;
      const per = idx => { const m = {}; rows.forEach(r => { const k = r[idx]; m[k] = m[k] || [0, 0]; m[k][0] += r[8]; m[k][1] += r[9]; }); return m; };
      const pr = per(0), pp = per(3), pt = per(1);
      const money = { tip: v => xD(v) + ' per $100', lab: xD };
      pxCols($('#pxB'), ri.map(i => P.ratings[i]), ri.map(i => pr[i][0] / pr[i][1] * 100), { ...money, label: 'Untung bersih per $100 per rating', bw: 40, wrap: true });
      const pi = [0, 1].filter(i => pp[i]), ti = [0, 1, 2].filter(i => pt[i]);
      pxCols($('#pxC'), pi.map(i => ['Baru', 'Ulang'][i]), pi.map(i => pp[i][0] / pp[i][1] * 100), { ...money, label: 'Untung per $100, baru vs ulang', bw: 46 });
      pxCols($('#pxD'), ti.map(i => P.tenors[i] + ' bulan'), ti.map(i => pt[i][0] / pt[i][1] * 100), { ...money, label: 'Untung per $100 per tenor', bw: 46 });
    }
  }

  /* ------------------------------------------------------------------
     Project picker: links to #work-... open that project
  ------------------------------------------------------------------ */
  function openProject(id, scroll) {
    const tab = document.querySelector(`.pj__list [aria-controls="${id}"]`);
    if (!tab) return false;
    tab.click();
    if (scroll) $('#projects').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    return true;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#work-"]');
    if (a && openProject(a.getAttribute('href').slice(1), true)) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); }
  });
  if (/^#work-/.test(location.hash)) openProject(location.hash.slice(1), true);

  function renderAll() { renderDashes(); renderOil(); renderTv(); renderPx(); renderChurn(); renderEc(); renderEcHm(); renderBms(); }
  let rz; let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rz); rz = setTimeout(renderAll, 120); });

  buildSelects();
  applyLang();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderAll);
})();
