/**
 * iziForm 3.0 Ã¯Â¿Â½?" Luxury Open-Canvas Interactive Engine
 * Bespoke corporate landing form experience with hotkeys & multi-themes.
 */

const SHEET_SETTINGS_STORAGE_KEY = 'iziform-hr-sheet-settings-v1';

function loadSheetSettingsFromStorage() {
  try {
    const raw = localStorage.getItem(SHEET_SETTINGS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    if (typeof parsed.googleEmail === 'string') state.googleEmail = parsed.googleEmail;
    if (typeof parsed.gformUrl === 'string') state.gformUrl = parsed.gformUrl;
    if (typeof parsed.webhookUrl === 'string') state.webhookUrl = parsed.webhookUrl;
    if (typeof parsed.hrDriveFolderUrl === 'string') state.hrDriveFolderUrl = parsed.hrDriveFolderUrl;
  } catch (_) {}
}

function persistSheetSettingsToStorage() {
  try {
    const payload = {
      googleEmail: state.googleEmail || '',
      gformUrl: state.gformUrl || '',
      webhookUrl: state.webhookUrl || '',
      hrDriveFolderUrl: state.hrDriveFolderUrl || ''
    };
    const hasValue = Object.values(payload).some(Boolean);
    if (hasValue) localStorage.setItem(SHEET_SETTINGS_STORAGE_KEY, JSON.stringify(payload));
    else localStorage.removeItem(SHEET_SETTINGS_STORAGE_KEY);
  } catch (_) {}
}

function resetSheetSettingsStorage() {
  state.googleEmail = '';
  state.gformUrl = '';
  state.webhookUrl = '';
  state.hrDriveFolderUrl = '';
  state.hrSheetTested = false;
  state.hrSheetTestNote = '';
  try { localStorage.removeItem(SHEET_SETTINGS_STORAGE_KEY); } catch (_) {}
}

const state = {
  currentTheme: 'silicon',
  currentFont: 'Plus Jakarta Sans',
  currentLanguage: 'id',
  view: 'dashboard',
  activePanel: '',
  activePresetKey: 'recruit',
  currentStepIndex: 0,
  userResponses: {},
  googleEmail: '',
  gformUrl: '',
  webhookUrl: '',
  hrDriveFolderUrl: '',
  hrSheetTested: false,
  hrSheetTestNote: '',
  hrSheetOutputLanguage: 'id',
  hrSharedConfigApplied: false,
  paymentMethod: 'idr',
  paymentMethodManuallySet: false,
  isSimulation: false,
  cvParse: null,
  hrRequirement: null,
  hrCardboxSettings: {},
  hrActiveSide: 'a',
  hrCompanyName: 'PT Digital Nusantara Indonesia',
  hrCompanyProfile: { industry: 'Teknologi & Digital', description: 'Perusahaan digital yang membangun produk kerja modern untuk tim Indonesia.', website: 'https://iziform.app' },
  hrCompanyIdentityItems: [],
  hrCompanyLogo: '',
  hrCompanyBanner: '',
  hrUiTemplate: 'clean01',
  hrUiTier: 'free',
  hrFontPairOverrides: {},
  hrTemplateKey: 'tech',
  hrSelectionStatus: 'new',
  hrPackage: { plan: 'free', active: true, paymentPending: false, companyName: '', email: '', notes: '', currency: 'idr', price: '', confirmedAt: '' },
  hrPackageModalPlan: 'free',
  hrTemplatePaymentGate: false,
  hrLastCandidate: null,
  qrisImageUrl: '',
  qrisPaymentPlan: '',
  qrisMerchant: '',
  supportMethod: 'qris',
  presets: {
    recruit: {
      companyName: 'PT Digital Nusantara Indonesia',
      subText: 'Official Career Portal Ã¢â‚¬Â¢ Talenta Teknologi 2026 Ã¢â‚¬Â¢ Data tersambung aman ke Google Sheet',
      logo: 'Ã°Å¸ÂÂ¢',
      categoryTag: 'OFFICIAL CAREER PORTAL',
      categoryLabel: 'Rekrutmen & Lamaran Kerja',
      categoryDesc: 'Form lamaran kandidat, portofolio, dan jadwal interview.',
      categoryIcon: 'Ã°Å¸â€™Â¼',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'rekrutmen-digital-2026',
      questions: [
        {
          id: 'recruit_name',
          category: '01 Ã¢â‚¬Â¢ IDENTITAS KANDIDAT',
          title: 'Siapa nama lengkap Anda?',
          subtitle: 'Masukkan nama resmi Anda sesuai yang tertera pada resume atau KTP.',
          type: 'text',
          placeholder: 'Ketik nama lengkap Anda di sini...',
          defaultValue: 'Nadia Utami'
        },
        {
          id: 'recruit_wa',
          category: '02 Ã¢â‚¬Â¢ KONTAK LANGSUNG',
          title: 'Berapa nomor WhatsApp aktif Anda?',
          subtitle: 'Tim People & Culture kami akan mengabari jadwal interview via WhatsApp.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-3456-7890'
        },
        {
          id: 'recruit_role',
          category: '03 Ã¢â‚¬Â¢ POSISI PILIHAN',
          title: 'Pilih spesialisasi posisi yang ingin Anda lamar:',
          subtitle: 'Pilih salah satu posisi yang paling relevan dengan pengalaman terbaik Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸â€™Â»', title: 'Lead Fullstack Developer', desc: 'React, Node.js, Go & Arsitektur Microservices' },
            { hotkey: 'B', icon: 'Ã°Å¸â€˜Â©Ã¢â‚¬ÂÃ°Å¸â€™Â¼', title: 'HR Talent Acquisition Lead', desc: 'End-to-end Tech Recruitment, KPI & Employer Branding' },
            { hotkey: 'C', icon: 'Ã°Å¸Å¡â‚¬', title: 'Growth Marketing Lead', desc: 'Performance Ads, ROAS Analytics & User Acquisition' }
          ],
          defaultIndex: 0
        },
        {
          id: 'recruit_start_date',
          category: '04 Ã¢â‚¬Â¢ KESIAPAN BERGABUNG',
          title: 'Kapan tanggal mulai Anda tersedia?',
          subtitle: 'Tanggal awal kerja atau tanggal Anda siap bergabung dengan tim.',
          type: 'date',
          defaultValue: '2026-12-01'
        },
        {
          id: 'recruit_cv',
          category: '05 Ã¢â‚¬Â¢ DOKUMEN PENDUKUNG',
          title: 'Unggah CV atau tempel link dokumen Anda:',
          subtitle: 'Pilih file dari perangkat atau berikan link Google Drive/portfolio.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    event: {
      companyName: 'Jakarta Sunset 10K Event 2026',
      subText: 'Official Event Registration Portal Ã¢â‚¬Â¢ Terhubung ke Google Sheet Panitia',
      logo: 'Ã°Å¸ÂÆ’Ã¢â‚¬ÂÃ¢â„¢â€šÃ¯Â¸Â',
      categoryTag: 'EVENT REGISTRATION 2026',
      categoryLabel: 'Registrasi Event & Lomba',
      categoryDesc: 'Pendaftaran lari, seminar, komunitas, dan tiket digital.',
      categoryIcon: 'Ã°Å¸ÂÆ’',
      coverImg: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80',
      slug: 'event-sunset-run-jakarta',
      questions: [
        {
          id: 'event_name',
          category: '01 Ã¢â‚¬Â¢ DATA PESERTA',
          title: 'Siapa nama lengkap Anda untuk sertifikat?',
          subtitle: 'Nama ini akan dicetak resmi pada Nomor Dada (BIB) dan E-Finisher Medal.',
          type: 'text',
          placeholder: 'Nama lengkap peserta...',
          defaultValue: 'Budi Pratama'
        },
        {
          id: 'event_wa',
          category: '02 Ã¢â‚¬Â¢ KONFIRMASI E-TIKET',
          title: 'Nomor WhatsApp untuk pengiriman tiket event:',
          subtitle: 'QR Code pengambilan Race Pack Finisher akan dikirimkan langsung ke nomor ini.',
          type: 'tel',
          placeholder: '0813-xxxx-xxxx',
          defaultValue: '0813-9988-7766'
        },
        {
          id: 'event_category',
          category: '03 Ã¢â‚¬Â¢ KATEGORI TANTANGAN',
          title: 'Pilih jarak tantangan event Anda:',
          subtitle: 'Semua peserta yang finish sebelum Cut-Off Time berhak atas Medali Resmi.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸â€˜Å¸', title: '5K Fun Run', desc: 'Rute santai & ramah pemula (COT: 60 Menit)' },
            { hotkey: 'B', icon: 'Ã°Å¸Ââ€¦', title: '10K Challenge Run', desc: 'Rute kompetitif resmi (COT: 120 Menit)' },
            { hotkey: 'C', icon: 'Ã¢Å¡Â¡', title: '21K Half Marathon', desc: 'Tantangan endurance peserta terlatih (COT: 3 Jam)' }
          ],
          defaultIndex: 1
        },
        {
          id: 'event_birth_date',
          category: '04 Ã¢â‚¬Â¢ TANGGAL LAHIR',
          title: 'Kapan tanggal lahir Anda?',
          subtitle: 'Dipakai untuk validasi kategori usia dan penerbitan sertifikat.',
          type: 'date',
          defaultValue: '1994-08-15'
        },
        {
          id: 'event_experience',
          category: '05 Ã¢â‚¬Â¢ PENGALAMAN LARI',
          title: 'Seberapa sering Anda berlari? (1Ã¢â‚¬â€œ5)',
          subtitle: '1 = pemula, 5 = rutin berlari lebih dari 3 kali seminggu.',
          type: 'rating',
          defaultValue: 3
        }
      ]
    },

    order: {
      companyName: 'Ruang Kreasi Pre-Order & Pesanan',
      subText: 'Portal Pesanan & Pre-Order Ã¢â‚¬Â¢ Langsung Tercatat di Google Sheet',
      logo: 'Ã°Å¸â€œÂ¦',
      categoryTag: 'PRE-ORDER & ORDER',
      categoryLabel: 'Pesanan & Pre-Order (PO)',
      categoryDesc: 'Order produk, pre-order, booking, dan konfirmasi pembayaran.',
      categoryIcon: 'Ã°Å¸â€ºÂÃ¯Â¸Â',
      coverImg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
      slug: 'pesanan-pre-order',
      questions: [
        {
          id: 'order_name',
          category: '01 Ã¢â‚¬Â¢ IDENTITAS PEMESAN',
          title: 'Siapa nama pemesan atau bisnis Anda?',
          subtitle: 'Nama ini dipakai untuk identitas pesanan dan invoice.',
          type: 'text',
          placeholder: 'contoh: Nadia Creative Studio',
          defaultValue: 'Nadia Creative Studio'
        },
        {
          id: 'order_item',
          category: '02 Ã¢â‚¬Â¢ JENIS PESANAN',
          title: 'Pilih produk atau layanan yang ingin dipesan:',
          subtitle: 'Pilih satu pesanan utama yang paling sesuai dengan kebutuhan Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Desain Brand & Logo', desc: 'Identity kit, panduan brand, dan aset dasar' },
            { hotkey: 'B', icon: 'Ã°Å¸â€œÂ¦', title: 'Kemasan Produk', desc: 'Desain box, label, dan mockup siap cetak' },
            { hotkey: 'C', icon: 'Ã°Å¸â€œÂ±', title: 'Konten Digital & Kampanye', desc: 'Feed Instagram, banner, dan materi iklan' }
          ],
          defaultIndex: 0
        },
        {
          id: 'order_brief',
          category: '03 Ã¢â‚¬Â¢ DETAIL PESANAN',
          title: 'Ceritakan detail pesanan Anda:',
          subtitle: 'Jelaskan jumlah, ukuran, preferensi, dan catatan khusus untuk penjual.',
          type: 'textarea',
          placeholder: 'Contoh: 50 box kemasan kopi, finishing matte, ada stiker logo di bagian depan...',
          defaultValue: 'Ingin kemasan ramah lingkungan untuk produk kopi specialty dengan kesan modern dan hangat.'
        },
        {
          id: 'order_deadline',
          category: '04 Ã¢â‚¬Â¢ TARGET PENGIRIMAN',
          title: 'Kapan tanggal target pengiriman pesanan?',
          subtitle: 'Kami akan menyesuaikan jadwal produksi berdasarkan tanggal ini.',
          type: 'date',
          defaultValue: '2026-12-15'
        },
        {
          id: 'order_reference',
          category: '05 Ã¢â‚¬Â¢ REFERENSI PESANAN',
          title: 'Unggah referensi atau tempel link dokumen:',
          subtitle: 'Boleh file gambar/PDF atau link Drive/Figma yang sudah Anda siapkan.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    class: {
      companyName: 'Akademi Kreatif Nusantara',
      subText: 'Pendaftaran Kelas & Pelatihan Ã¢â‚¬Â¢ Tersambung ke Google Sheet',
      logo: 'Ã°Å¸Å½â€œ',
      categoryTag: 'CLASS REGISTRATION 2026',
      categoryLabel: 'Pendaftaran Kelas / Kursus',
      categoryDesc: 'Pendaftaran kelas, pelatihan, workshop, dan program belajar.',
      categoryIcon: 'Ã°Å¸â€œÅ¡',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'pendaftaran-kelas-2026',
      questions: [
        {
          id: 'class_name',
          category: '01 Ã¢â‚¬Â¢ DATA PESERTA',
          title: 'Siapa nama lengkap calon peserta?',
          subtitle: 'Nama ini akan tercantum pada sertifikat dan daftar kelas.',
          type: 'text',
          placeholder: 'Nama lengkap peserta...',
          defaultValue: 'Raka Pratama'
        },
        {
          id: 'class_wa',
          category: '02 Ã¢â‚¬Â¢ KONTAK PESERTA',
          title: 'Nomor WhatsApp untuk info jadwal kelas:',
          subtitle: 'Pengumuman kelas dan materi akan dikirimkan ke nomor ini.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-2222-3333'
        },
        {
          id: 'class_program',
          category: '03 Ã¢â‚¬Â¢ PROGRAM PILIHAN',
          title: 'Pilih program belajar yang ingin diikuti:',
          subtitle: 'Setiap program memiliki mentor, modul, dan studi kasus berbeda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'UI/UX Design Fundamentals', desc: 'Riset, wireframe, prototype, dan desain visual' },
            { hotkey: 'B', icon: 'Ã°Å¸â€™Â»', title: 'Fullstack Development', desc: 'Frontend, backend, database, dan deployment' },
            { hotkey: 'C', icon: 'Ã°Å¸â€œË†', title: 'Digital Marketing', desc: 'SEO, iklan berbayar, analytics, dan konten' }
          ],
          defaultIndex: 0
        },
        {
          id: 'class_start_date',
          category: '04 Ã¢â‚¬Â¢ MULAI BELAJAR',
          title: 'Kapan Anda ingin mulai belajar?',
          subtitle: 'Kami akan menempatkan Anda pada angkatan terdekat.',
          type: 'date',
          defaultValue: '2026-12-05'
        },
        {
          id: 'class_motivation',
          category: '05 Ã¢â‚¬Â¢ MOTIVASI BELAJAR',
          title: 'Ceritakan singkat target belajar Anda:',
          subtitle: 'Ceritakan yang ingin Anda capai setelah mengikuti program ini.',
          type: 'textarea',
          placeholder: 'Contoh: ingin membangun portofolio UI/UX dan siap melamar kerja...',
          defaultValue: 'Ingin menguasai desain produk digital dan membangun portofolio profesional.'
        }
      ]
    },

    survey: {
      companyName: 'Tim Riset & Pengalaman Pelanggan',
      subText: 'Survei Singkat & Masukan Pelanggan Ã¢â‚¬Â¢ Data masuk Google Sheet',
      logo: 'Ã°Å¸â€œÅ ',
      categoryTag: 'CUSTOMER INSIGHT SURVEY',
      categoryLabel: 'Survei & Masukan Pelanggan',
      categoryDesc: 'Feedback, ulasan, survei singkat, dan pengukuran kepuasan.',
      categoryIcon: 'Ã°Å¸â€™Â¬',
      coverImg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
      slug: 'survei-masukan-pelanggan',
      questions: [
        {
          id: 'survey_name',
          category: '01 Ã¢â‚¬Â¢ IDENTITAS RESPONDEN',
          title: 'Nama responden (boleh anonim):',
          subtitle: 'Isi dengan nama panggilan atau biarkan kosong jika ingin anonim.',
          type: 'text',
          placeholder: 'Contoh: Pelanggan Setia',
          defaultValue: 'Pelanggan Setia'
        },
        {
          id: 'survey_channel',
          category: '02 Ã¢â‚¬Â¢ SUMBER INFORMASI',
          title: 'Dari mana Anda pertama kali mengenal kami?',
          subtitle: 'Pilih satu sumber yang paling mengingat Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸â€œÂ±', title: 'Media Sosial', desc: 'Instagram, TikTok, atau platform serupa' },
            { hotkey: 'B', icon: 'Ã°Å¸Â¤Â', title: 'Rekomendasi Teman', desc: 'Cerita dari teman, keluarga, atau rekan kerja' },
            { hotkey: 'C', icon: 'Ã°Å¸â€œÂ§', title: 'Iklan / Email', desc: 'Iklan digital, newsletter, atau promosi email' },
            { hotkey: 'D', icon: 'Ã¢Å“Â¨', title: 'Lainnya', desc: 'Sumber lain yang tidak tercantum di sini' }
          ],
          defaultIndex: 0
        },
        {
          id: 'survey_rating',
          category: '03 Ã¢â‚¬Â¢ PENILAIAN',
          title: 'Seberapa puas Anda dengan layanan kami? (1Ã¢â‚¬â€œ5)',
          subtitle: '1 = kurang memuaskan, 5 = sangat memuaskan.',
          type: 'rating',
          defaultValue: 4
        },
        {
          id: 'survey_visit_date',
          category: '04 Ã¢â‚¬Â¢ TANGGAL KUNJUNGAN',
          title: 'Kapan terakhir kali Anda menggunakan layanan kami?',
          subtitle: 'Membantu kami mengaitkan masukan dengan periode tertentu.',
          type: 'date',
          defaultValue: '2026-11-20'
        },
        {
          id: 'survey_comment',
          category: '05 Ã¢â‚¬Â¢ MASUKAN TERBUKA',
          title: 'Apa yang bisa kami perbaiki?',
          subtitle: 'Ceritakan pengalaman Anda dengan bahasa sendiri.',
          type: 'textarea',
          placeholder: 'Tulis masukan, saran, atau apresiasi Anda di sini...',
          defaultValue: 'Pelayanan ramah dan proses cepat. Semakin banyak variasi menu akan lebih baik.'
        }
      ]
    },

    brief: {
      companyName: 'Studio Brief & Jasa Kreatif',
      subText: 'Portal Brief Proyek & Permintaan Jasa Ã¢â‚¬Â¢ Tersambung ke Google Sheet',
      logo: 'Ã¢Å“ÂÃ¯Â¸Â',
      categoryTag: 'CLIENT BRIEF PORTAL',
      categoryLabel: 'Client Brief & Permintaan Jasa',
      categoryDesc: 'Brief proyek, permintaan layanan jasa, dan target pesanan klien.',
      categoryIcon: 'Ã°Å¸Â§Â¾',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'client-brief-jasa',
      questions: [
        {
          id: 'brief_name',
          category: '01 Ã¢â‚¬Â¢ KONTAK KLIEN',
          title: 'Siapa nama Anda?',
          subtitle: 'Nama ini dipakai untuk komunikasi tindak lanjut proyek.',
          type: 'text',
          placeholder: 'Nama lengkap atau panggilan...',
          defaultValue: 'Dimas Kreatif'
        },
        {
          id: 'brief_company',
          category: '02 Ã¢â‚¬Â¢ NAMA BISNIS',
          title: 'Apa nama bisnis atau brand Anda?',
          subtitle: 'Isi dengan nama brand, usaha, atau organisasi Anda.',
          type: 'text',
          placeholder: 'Contoh: Kopi Senja Roastery',
          defaultValue: 'Studio Dimas'
        },
        {
          id: 'brief_service',
          category: '03 Ã¢â‚¬Â¢ JENIS LAYANAN',
          title: 'Pilih layanan jasa yang dibutuhkan:',
          subtitle: 'Pilih satu layanan utama sebagai fokus pengerjaan.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Brand & Logo', desc: 'Identitas visual, panduan brand, dan aset dasar' },
            { hotkey: 'B', icon: 'Ã°Å¸Å’Â', title: 'Website & Landing Page', desc: 'Desain dan pengembangan web responsif' },
            { hotkey: 'C', icon: 'Ã°Å¸â€œÂ£', title: 'Konten & Kampanye', desc: 'Materi promosi, feed, dan iklan digital' }
          ],
          defaultIndex: 0
        },
        {
          id: 'brief_deadline',
          category: '04 Ã¢â‚¬Â¢ TARGET SELESAI',
          title: 'Kapan target pengiriman proyek?',
          subtitle: 'Kami akan menyesuaikan estimasi dan jadwal produksi.',
          type: 'date',
          defaultValue: '2026-12-20'
        },
        {
          id: 'brief_description',
          category: '05 Ã¢â‚¬Â¢ DETAIL BRIEF',
          title: 'Ceritakan kebutuhan proyek Anda:',
          subtitle: 'Jelaskan tujuan, audiens, gaya, dan hal yang harus dihindari.',
          type: 'textarea',
          placeholder: 'Contoh: ingin identitas brand minimalis untuk produk kopi lokal...',
          defaultValue: 'Membutuhkan identitas brand minimalis untuk produk kopi lokal dengan kesan hangat dan modern.'
        },
        {
          id: 'brief_attachment',
          category: '06 Ã¢â‚¬Â¢ LAMPIRAN BRIEF',
          title: 'Unggah lampiran atau tempel link referensi:',
          subtitle: 'Boleh file PDF/gambar atau link Drive/Figma berisi referensi.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    custom: {
      companyName: 'Form Pilihan Sendiri',
      subText: 'Buat judul, tujuan, dan detail form Anda sendiri Ã¢â‚¬Â¢ Data langsung ke Google Sheet',
      logo: 'iF',
      categoryTag: 'CUSTOM FORM BUILDER',
      categoryLabel: 'Pilihan Sendiri',
      categoryDesc: 'Tentukan judul, tujuan, dan pertanyaan kustom Anda sendiri.',
      categoryIcon: 'Ã¢Å“Â¦',
      coverImg: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
      slug: 'pilihan-sendiri',
      questions: [
        {
          id: 'custom_title',
          category: '01 Ã¢â‚¬Â¢ JUDUL FORM',
          title: 'Apa judul form kustom Anda?',
          subtitle: 'Judul ini akan tampil sebagai identitas utama form Anda.',
          type: 'text',
          placeholder: 'Contoh: Form Pendaftaran Komunitas',
          defaultValue: 'Form Kustom Saya'
        },
        {
          id: 'custom_purpose',
          category: '02 Ã¢â‚¬Â¢ TUJUAN FORM',
          title: 'Apa tujuan utama form ini?',
          subtitle: 'Jelaskan singkat mengapa form ini dibuat dan siapa yang mengisi.',
          type: 'textarea',
          placeholder: 'Contoh: Mengumpulkan peserta dan masukan komunitas...',
          defaultValue: 'Mengumpulkan peserta dan masukan dari audiens saya.'
        },
        {
          id: 'custom_contact',
          category: '03 Ã¢â‚¬Â¢ KONTAK KOORDINATOR',
          title: 'Nomor kontak yang bisa dihubungi:',
          subtitle: 'Digunakan hanya sebagai informasi pendukung di ringkasan data.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-0000-0000'
        },
        {
          id: 'custom_needed_date',
          category: '04 Ã¢â‚¬Â¢ WAKTU PENGGUNAAN',
          title: 'Kapan form ini dibutuhkan?',
          subtitle: 'Tentukan tanggal mulai atau tenggat penggunaan form.',
          type: 'date',
          defaultValue: '2026-12-15'
        },
        {
          id: 'custom_details',
          category: '05 Ã¢â‚¬Â¢ DETAIL TAMBAHAN',
          title: 'Tambahkan detail penting lainnya:',
          subtitle: 'Isi instruksi khusus, kriteria, atau catatan untuk responden.',
          type: 'textarea',
          placeholder: 'Contoh: lamporkan pengalaman Anda dalam 2 paragraf...',
          defaultValue: 'Isi dengan instruksi khusus sesuai kebutuhan Anda.'
        }
      ]
    }
  }
};

if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const PRICING_PLANS = {
  free: {
    benefitKeys: ['pricing.freeBenefit1', 'pricing.freeBenefit2', 'pricing.freeBenefit3', 'pricing.freeBenefit4']
  },
  pro: {
    benefitKeys: ['pricing.proBenefit1', 'pricing.proBenefit2', 'pricing.proBenefit3', 'pricing.proBenefit4', 'pricing.proBenefit5'],
    methods: {
      idr: {
        oldPrice: 'Rp50rb',
        price: 'Rp29rb',
        periodKey: 'pricing.perForm',
        ctaKey: 'pricing.choosePro',
        checkoutUrl: ''
      },
      usd: {
        oldPrice: '$4',
        price: '$2',
        periodKey: 'pricing.perForm',
        ctaKey: 'pricing.choosePro',
        checkoutUrl: 'https://checkout.example.com/iziform-pro-usd'
      }
    }
  },
  business: {
    benefitKeys: ['pricing.businessBenefit1', 'pricing.businessBenefit2', 'pricing.businessBenefit3', 'pricing.businessBenefit4'],
    methods: {
      idr: {
        oldPrice: 'Rp150rb',
        price: 'Rp99rb',
        periodKey: 'pricing.perProject',
        ctaKey: 'pricing.chooseBusiness',
        checkoutUrl: ''
      },
      usd: {
        oldPrice: '$10',
        price: '$7',
        periodKey: 'pricing.perProject',
        ctaKey: 'pricing.chooseBusiness',
        checkoutUrl: 'https://checkout.example.com/iziform-business-usd'
      }
    }
  }
};

const CUSTOM_PRICING = {
  selfFree: { id: 'custom-self-free-price', idr: 'Rp0', usd: '$0' },
  selfPaid: { id: 'custom-self-paid-price', idr: 'Rp79rb', usd: '$6' },
  requestLight: { id: 'custom-request-light-price', idr: 'Rp149rb', usd: '$12' },
  requestComplex: { id: 'custom-request-complex-price', idr: 'Rp299rb', usd: '$24' }
};

const HR_BASE_COPY = {
  id: { industry: 'Teknologi & Digital', description: 'Perusahaan digital yang membangun produk kerja modern untuk tim Indonesia.', website: 'https://iziform.app', roleSummary: 'Memimpin inisiatif utama dan mengirimkan dampak yang terukur bagi tim.', responsibilities: 'Merancang solusi, berkolaborasi lintas fungsi, dan menjaga kualitas hasil akhir.', jobType: 'Full-time', mustHave: 'Pengalaman relevan, tools wajib sesuai posisi, dan domisili sesuai ketentuan.', qualification: 'Latar belakang profesional dengan portofolio atau pengalaman yang relevan.', certification: 'Sertifikasi relevan menjadi nilai tambah.', plusPoints: 'Pengalaman tim, komunikasi kuat, dan kemampuan belajar cepat.', benefit: 'BPJS Kesehatan & Ketenagakerjaan, fleksibel hybrid, tunjangan belajar Rp2 juta/tahun, dan cuti wellbeing.', customFields: [], cvRequired: true, coverLetterEnabled: false, coverLetterRequired: false, matchThreshold: 'medium' },
  en: { industry: 'Technology & Digital', description: 'A digital company building modern work products for Indonesian teams.', website: 'https://iziform.app', roleSummary: 'Lead key initiatives and deliver measurable impact for the team.', responsibilities: 'Design solutions, collaborate cross-functionally, and protect final quality.', jobType: 'Full-time', mustHave: 'Relevant experience, required tools, and location that matches the rule.', qualification: 'Professional background with a relevant portfolio or track record.', certification: 'Relevant certification is an advantage.', plusPoints: 'Team experience, strong communication, and fast learning.', benefit: 'Health and employment insurance, flexible hybrid work, IDR 2M yearly learning budget, and wellbeing leave.', customFields: [], cvRequired: true, coverLetterEnabled: false, coverLetterRequired: false, matchThreshold: 'medium' },
  zh: { industry: 'Ã§Â§â€˜Ã¦Å â‚¬Ã¤Â¸Å½Ã¦â€¢Â°Ã¥Â­â€”Ã¥Å’â€“', description: 'Ã¤Â¸â‚¬Ã¥Â®Â¶Ã¤Â¸ÂºÃ¥ÂÂ°Ã¥Â°Â¼Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¦â€°â€œÃ©â‚¬Â Ã§Å½Â°Ã¤Â»Â£Ã¥Â·Â¥Ã¤Â½Å“Ã¤ÂºÂ§Ã¥â€œÂÃ§Å¡â€žÃ¦â€¢Â°Ã¥Â­â€”Ã¥â€¦Â¬Ã¥ÂÂ¸Ã£â‚¬â€š', website: 'https://iziform.app', roleSummary: 'Ã¤Â¸Â»Ã¥Â¯Â¼Ã¥â€¦Â³Ã©â€Â®Ã©Â¡Â¹Ã§â€ºÂ®Ã¯Â¼Å’Ã¤Â¸ÂºÃ¥â€ºÂ¢Ã©ËœÅ¸Ã¥Â¸Â¦Ã¦ÂÂ¥Ã¥ÂÂ¯Ã¨Â¡Â¡Ã©â€¡ÂÃ§Å¡â€žÃ¦Ë†ÂÃ¦Å¾Å“Ã£â‚¬â€š', responsibilities: 'Ã¨Â®Â¾Ã¨Â®Â¡Ã¨Â§Â£Ã¥â€ Â³Ã¦â€“Â¹Ã¦Â¡Ë†Ã£â‚¬ÂÃ¨Â·Â¨Ã¨ÂÅ’Ã¨Æ’Â½Ã¥ÂÂÃ¤Â½Å“Ã¥Â¹Â¶Ã¦Å Å Ã¦Å½Â§Ã¦Å“â‚¬Ã§Â»Ë†Ã¨Â´Â¨Ã©â€¡ÂÃ£â‚¬â€š', jobType: 'Full-time', mustHave: 'Ã¥â€¦Â·Ã¥Â¤â€¡Ã§â€ºÂ¸Ã¥â€¦Â³Ã§Â»ÂÃ©ÂªÅ’Ã£â‚¬ÂÃ¦Å’â€¡Ã¥Â®Å¡Ã¥Â·Â¥Ã¥â€¦Â·Ã¯Â¼Å’Ã¥Â¹Â¶Ã§Â¬Â¦Ã¥ÂË†Ã¦â€°â‚¬Ã¥Å“Â¨Ã¥Å“Â°Ã¨Â¦ÂÃ¦Â±â€šÃ£â‚¬â€š', qualification: 'Ã¥â€¦Â·Ã¥Â¤â€¡Ã§â€ºÂ¸Ã¥â€¦Â³Ã¤Â¸â€œÃ¤Â¸Å¡Ã¨Æ’Å’Ã¦â„¢Â¯Ã¥ÂÅ Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã¦Ë†â€“Ã©Â¡Â¹Ã§â€ºÂ®Ã§Â»ÂÃ¥Å½â€ Ã£â‚¬â€š', certification: 'Ã§â€ºÂ¸Ã¥â€¦Â³Ã¨Â¯ÂÃ¤Â¹Â¦Ã¨â‚¬â€¦Ã¤Â¼ËœÃ¥â€¦Ë†Ã£â‚¬â€š', plusPoints: 'Ã¥â€ºÂ¢Ã©ËœÅ¸Ã§Â»ÂÃ©ÂªÅ’Ã£â‚¬ÂÃ¦Â²Å¸Ã©â‚¬Å¡Ã¨Æ’Â½Ã¥Å â€ºÃ¥Â¼ÂºÃ£â‚¬ÂÃ¥Â­Â¦Ã¤Â¹Â Ã©â‚¬Å¸Ã¥ÂºÂ¦Ã¥Â¿Â«Ã£â‚¬â€š', benefit: 'Ã§Â¤Â¾Ã¤Â¿ÂÃ¤Â¸Å½Ã¥â€¦Â¬Ã§Â§Â¯Ã©â€¡â€˜Ã£â‚¬ÂÃ§ÂÂµÃ¦Â´Â»Ã¦Â·Â·Ã¥ÂË†Ã¥Å Å¾Ã¥â€¦Â¬Ã£â‚¬ÂÃ¦Â¯ÂÃ¥Â¹Â´ 200 Ã¤Â¸â€¡Ã¥ÂÂ°Ã¥Â°Â¼Ã§â€ºÂ¾Ã¥Â­Â¦Ã¤Â¹Â Ã¦Â´Â¥Ã¨Â´Â´Ã¥ÂÅ Ã¥ÂÂ¥Ã¥ÂºÂ·Ã¤Â¼â€˜Ã¥Ââ€¡Ã£â‚¬â€š', customFields: [], cvRequired: true, coverLetterEnabled: false, coverLetterRequired: false, matchThreshold: 'medium' }
};

const HR_COMPANY_PRESETS = {
  nusantara: {
    name: 'PT Digital Nusantara Indonesia',
    industry: { id: 'Teknologi & Digital', en: 'Technology & Digital', zh: 'Ã§Â§â€˜Ã¦Å â‚¬Ã¤Â¸Å½Ã¦â€¢Â°Ã¥Â­â€”Ã¥Å’â€“' },
    description: { id: 'Perusahaan digital yang membangun produk kerja modern untuk tim Indonesia.', en: 'A digital company building modern work products for Indonesian teams.', zh: 'Ã¤Â¸â‚¬Ã¥Â®Â¶Ã¤Â¸ÂºÃ¥ÂÂ°Ã¥Â°Â¼Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¦â€°â€œÃ©â‚¬Â Ã§Å½Â°Ã¤Â»Â£Ã¥Â·Â¥Ã¤Â½Å“Ã¤ÂºÂ§Ã¥â€œÂÃ§Å¡â€žÃ¦â€¢Â°Ã¥Â­â€”Ã¥â€¦Â¬Ã¥ÂÂ¸Ã£â‚¬â€š' },
    website: 'https://iziform.app'
  },
  aurora: {
    name: 'Aurora Retail Group',
    industry: { id: 'Retail & E-Commerce', en: 'Retail & E-Commerce', zh: 'Ã©â€ºÂ¶Ã¥â€Â®Ã¤Â¸Å½Ã§â€ÂµÃ¥Â­ÂÃ¥â€¢â€ Ã¥Å Â¡' },
    description: { id: 'Grup retail omnichannel yang menghubungkan pengalaman digital dan toko fisik.', en: 'An omnichannel retail group connecting digital and physical store experiences.', zh: 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã¦â€¢Â°Ã¥Â­â€”Ã¤Â¸Å½Ã§ÂºÂ¿Ã¤Â¸â€¹Ã©â€”Â¨Ã¥Âºâ€”Ã¤Â½â€œÃ©ÂªÅ’Ã§Å¡â€žÃ¥â€¦Â¨Ã¦Â¸Â Ã©Ââ€œÃ©â€ºÂ¶Ã¥â€Â®Ã©â€ºâ€ Ã¥â€ºÂ¢Ã£â‚¬â€š' },
    website: 'https://aurora.example.com'
  },
  monarch: {
    name: 'Monarch Education',
    industry: { id: 'Pendidikan & Pelatihan', en: 'Education & Training', zh: 'Ã¦â€¢â„¢Ã¨â€šÂ²Ã¤Â¸Å½Ã¥Å¸Â¹Ã¨Â®Â­' },
    description: { id: 'Lembaga pendidikan modern yang mengembangkan talenta siap kerja.', en: 'A modern education institution developing job-ready talent.', zh: 'Ã¥Å¸Â¹Ã¥â€¦Â»Ã¨ÂÅ’Ã¥Å“Âº-ready Ã¤ÂºÂºÃ¦â€°ÂÃ§Å¡â€žÃ§Å½Â°Ã¤Â»Â£Ã¦â€¢â„¢Ã¨â€šÂ²Ã¥â€œÂÃ§â€°Å’Ã£â‚¬â€š' },
    website: 'https://monarch.example.com'
  }
};

const HR_UI_TEMPLATES = [
  { key: 'clean01', tier: 'free', theme: 'clean', ornament: 'none', fontPair: 'clean', labelKey: 'hr.uiTemplate.clean01' },
  { key: 'clean02', tier: 'free', theme: 'paper-simple', ornament: 'none', fontPair: 'clean', labelKey: 'hr.uiTemplate.clean02' },
  { key: 'soft-dusk', tier: 'free', theme: 'soft-dusk', ornament: 'none', fontPair: 'clean', labelKey: 'hr.uiTemplate.softDusk' },
  { key: 'editorial02', tier: 'pro', theme: 'warm-editorial', ornament: 'batik', fontPair: 'editorial', labelKey: 'hr.uiTemplate.pro01' },
  { key: 'pro02', tier: 'pro', theme: 'studio-frame', ornament: 'frame', fontPair: 'studio', labelKey: 'hr.uiTemplate.pro02' },
  { key: 'pro03', tier: 'pro', theme: 'soft-executive', ornament: 'heritage', fontPair: 'executive', labelKey: 'hr.uiTemplate.pro03' },
  { key: 'business01', tier: 'business', theme: 'obsidian', ornament: 'executive', fontPair: 'executive', labelKey: 'hr.uiTemplate.business01' },
  { key: 'business02', tier: 'business', theme: 'ivory-champagne', ornament: 'filigree', fontPair: 'editorial', labelKey: 'hr.uiTemplate.business02' },
  { key: 'business03', tier: 'business', theme: 'nordic-cobalt', ornament: 'nordic', fontPair: 'studio', labelKey: 'hr.uiTemplate.business03' },
  { key: 'business04', tier: 'business', theme: 'veilo', ornament: 'veilo', fontPair: 'clean', labelKey: 'hr.uiTemplate.business04' }
];

const HR_FONT_PAIRS = {
  clean: { heading: 'var(--font-jakarta)', body: 'var(--font-jakarta)' },
  editorial: { heading: 'var(--font-fraunces)', body: 'var(--font-jakarta)' },
  studio: { heading: 'var(--font-space)', body: 'var(--font-inter)' },
  executive: { heading: 'var(--font-playfair)', body: 'var(--font-outfit)' },
  heritage: { heading: 'var(--font-cormorant)', body: 'var(--font-dm-sans)' }
};

const HR_FONT_PAIR_KEYS = ['editorial', 'studio', 'executive', 'heritage'];

const HR_TEMPLATES = {
  tech: {
    id: { position: 'Lead Fullstack Developer', location: 'Jakarta / Hybrid', minYears: '5', skills: 'React, Node.js, Go, Microservices', education: 'S1 Informatika / Bootcamp + Portofolio GitHub', salary: 'Rp25Ã¢â‚¬â€œ35 juta', noticePeriod: '30 hari', screening: 'Ceritakan pengalaman Anda membangun sistem produksi dan peran Anda di dalam tim.' },
    en: { position: 'Lead Fullstack Developer', location: 'Jakarta / Hybrid', minYears: '5', skills: 'React, Node.js, Go, Microservices', education: 'Bachelor in Informatics / Bootcamp + GitHub portfolio', salary: 'IDR 25Ã¢â‚¬â€œ35 million', noticePeriod: '30 days', screening: 'Describe a production system you built and your role in the team.' },
    zh: { position: 'Ã¥â€¦Â¨Ã¦Â Ë†Ã¥Â¼â‚¬Ã¥Ââ€˜Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', location: 'Ã©â€ºâ€¦Ã¥Å Â Ã¨Â¾Â¾ / Ã¦Â·Â·Ã¥ÂË†Ã¥Å Å¾Ã¥â€¦Â¬', minYears: '5', skills: 'ReactÃ£â‚¬ÂNode.jsÃ£â‚¬ÂGoÃ£â‚¬ÂÃ¥Â¾Â®Ã¦Å“ÂÃ¥Å Â¡', education: 'Ã¨Â®Â¡Ã§Â®â€”Ã¦Å“ÂºÃ¦Å“Â¬Ã§Â§â€˜ / Ã¨Â®Â­Ã§Â»Æ’Ã¨ÂÂ¥ + GitHub Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ ', salary: '2500Ã¤Â¸â€¡Ã¢â‚¬â€œ3500Ã¤Â¸â€¡Ã¥ÂÂ°Ã¥Â°Â¼Ã§â€ºÂ¾', noticePeriod: '30 Ã¥Â¤Â©', screening: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã¦â€šÂ¨Ã¥Ââ€šÃ¤Â¸Å½Ã¦Å¾â€žÃ¥Â»ÂºÃ§Å¡â€žÃ§â€Å¸Ã¤ÂºÂ§Ã§Â³Â»Ã§Â»Å¸Ã¤Â»Â¥Ã¥ÂÅ Ã¦â€šÂ¨Ã¥Å“Â¨Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¤Â¸Â­Ã§Å¡â€žÃ¨Â§â€™Ã¨â€°Â²Ã£â‚¬â€š' }
  },
  people: {
    id: { position: 'HR Talent Acquisition Lead', location: 'Jakarta / On-site', minYears: '4', skills: 'Sourcing, Interviewing, Employer Branding, HRIS', education: 'S1 Psikologi / Manajemen SDM + Sertifikasi HR', salary: 'Rp18Ã¢â‚¬â€œ26 juta', noticePeriod: '30 hari', screening: 'Jelaskan strategi sourcing dan ukuran keberhasilan hiring yang pernah Anda jalankan.' },
    en: { position: 'HR Talent Acquisition Lead', location: 'Jakarta / On-site', minYears: '4', skills: 'Sourcing, Interviewing, Employer Branding, HRIS', education: 'Bachelor in Psychology / HR Management + HR certification', salary: 'IDR 18Ã¢â‚¬â€œ26 million', noticePeriod: '30 days', screening: 'Explain your sourcing strategy and the hiring success metrics you owned.' },
    zh: { position: 'Ã¤ÂºÂºÃ¦â€°ÂÃ¦â€¹â€ºÃ¨ÂËœÃ¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', location: 'Ã©â€ºâ€¦Ã¥Å Â Ã¨Â¾Â¾ / Ã§Å½Â°Ã¥Å“ÂºÃ¥Å Å¾Ã¥â€¦Â¬', minYears: '4', skills: 'Ã¤ÂºÂºÃ¦â€°ÂÃ¦ÂÅ“Ã¥Â¯Â»Ã£â‚¬ÂÃ©ÂÂ¢Ã¨Â¯â€¢Ã£â‚¬ÂÃ©â€ºâ€¡Ã¤Â¸Â»Ã¥â€œÂÃ§â€°Å’Ã£â‚¬ÂHRIS', education: 'Ã¥Â¿Æ’Ã§Ââ€ Ã¥Â­Â¦Ã¦Ë†â€“Ã¤ÂºÂºÃ¥Å â€ºÃ¨Âµâ€žÃ¦ÂºÂÃ§Â®Â¡Ã§Ââ€ Ã¦Å“Â¬Ã§Â§â€˜ + HR Ã¨Â®Â¤Ã¨Â¯Â', salary: '1800Ã¤Â¸â€¡Ã¢â‚¬â€œ2600Ã¤Â¸â€¡Ã¥ÂÂ°Ã¥Â°Â¼Ã§â€ºÂ¾', noticePeriod: '30 Ã¥Â¤Â©', screening: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã¦â€šÂ¨Ã¤Â½Â¿Ã§â€Â¨Ã¨Â¿â€¡Ã§Å¡â€žÃ¦â€¹â€ºÃ¨ÂËœÃ§Â­â€“Ã§â€¢Â¥Ã¤Â»Â¥Ã¥ÂÅ Ã¦â€šÂ¨Ã¨Â´Å¸Ã¨Â´Â£Ã§Å¡â€žÃ¦â€¹â€ºÃ¨ÂËœÃ¦Ë†ÂÃ¥Å Å¸Ã¦Å’â€¡Ã¦Â â€¡Ã£â‚¬â€š' }
  },
  growth: {
    id: { position: 'Growth Marketing Lead', location: 'Remote / Indonesia', minYears: '3', skills: 'Meta Ads, Google Ads, Analytics, Experimentation', education: 'S1 Marketing / Bisnis + Portofolio Campaign', salary: 'Rp20Ã¢â‚¬â€œ30 juta', noticePeriod: '45 hari', screening: 'Ceritakan eksperimen growth yang paling berdampak dan bagaimana Anda mengukurnya.' },
    en: { position: 'Growth Marketing Lead', location: 'Remote / Indonesia', minYears: '3', skills: 'Meta Ads, Google Ads, Analytics, Experimentation', education: 'Bachelor in Marketing / Business + campaign portfolio', salary: 'IDR 20Ã¢â‚¬â€œ30 million', noticePeriod: '45 days', screening: 'Share your most impactful growth experiment and how you measured it.' },
    zh: { position: 'Ã¥Â¢Å¾Ã©â€¢Â¿Ã¨ÂÂ¥Ã©â€â‚¬Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', location: 'Ã¨Â¿Å“Ã§Â¨â€¹ / Ã¥ÂÂ°Ã¥Â°Â¼', minYears: '3', skills: 'Meta Ã¥Â¹Â¿Ã¥â€˜Å Ã£â‚¬ÂGoogle Ã¥Â¹Â¿Ã¥â€˜Å Ã£â‚¬ÂÃ¦â€¢Â°Ã¦ÂÂ®Ã¥Ë†â€ Ã¦Å¾ÂÃ£â‚¬ÂÃ¥Â®Å¾Ã©ÂªÅ’', education: 'Ã¥Â¸â€šÃ¥Å“ÂºÃ¨ÂÂ¥Ã©â€â‚¬Ã¦Ë†â€“Ã¥â€¢â€ Ã§Â§â€˜Ã¦Å“Â¬Ã§Â§â€˜ +  campaign Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ ', salary: '2000Ã¤Â¸â€¡Ã¢â‚¬â€œ3000Ã¤Â¸â€¡Ã¥ÂÂ°Ã¥Â°Â¼Ã§â€ºÂ¾', noticePeriod: '45 Ã¥Â¤Â©', screening: 'Ã¨Â¯Â·Ã¥Ë†â€ Ã¤ÂºÂ«Ã¥Â½Â±Ã¥â€œÂÃ¦Å“â‚¬Ã¥Â¤Â§Ã§Å¡â€žÃ¥Â¢Å¾Ã©â€¢Â¿Ã¥Â®Å¾Ã©ÂªÅ’Ã¤Â»Â¥Ã¥ÂÅ Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â¡Â¡Ã©â€¡ÂÃ¦â€“Â¹Ã¥Â¼ÂÃ£â‚¬â€š' }
  },
  custom: {
    id: { position: 'Posisi Custom HR', location: 'Sesuai kebutuhan HR', minYears: '1', skills: 'Diisi HR', education: 'Diisi HR', salary: 'Diisi HR', noticePeriod: 'Diisi HR', screening: 'Tambahkan pertanyaan penyaring utama Anda.' },
    en: { position: 'Custom HR Position', location: 'Set by HR', minYears: '1', skills: 'Set by HR', education: 'Set by HR', salary: 'Set by HR', noticePeriod: 'Set by HR', screening: 'Add your main screening question.' },
    zh: { position: 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€° HR Ã¨ÂÅ’Ã¤Â½Â', location: 'Ã§â€Â± HR Ã¨Â®Â¾Ã§Â½Â®', minYears: '1', skills: 'Ã§â€Â± HR Ã¨Â®Â¾Ã§Â½Â®', education: 'Ã§â€Â± HR Ã¨Â®Â¾Ã§Â½Â®', salary: 'Ã§â€Â± HR Ã¨Â®Â¾Ã§Â½Â®', noticePeriod: 'Ã§â€Â± HR Ã¨Â®Â¾Ã§Â½Â®', screening: 'Ã¨Â¯Â·Ã¦Â·Â»Ã¥Å Â Ã¦â€šÂ¨Ã§Å¡â€žÃ¤Â¸Â»Ã¨Â¦ÂÃ§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢ËœÃ£â‚¬â€š' }
  }
};

Object.values(HR_TEMPLATES).forEach((entry) => {
  Object.keys(entry).forEach((lang) => {
    entry[lang] = { ...(HR_BASE_COPY[lang] || HR_BASE_COPY.id), ...entry[lang] };
  });
});

const HR_PRICING = {
  idr: { old: 'Rp79.000', price: 'Rp49.000', businessOld: 'Rp150.000', businessPrice: 'Rp99.000' },
  usd: { old: '$6', price: '$4', businessOld: '$10', businessPrice: '$7' }
};

const HR_STATUS_KEYS = ['new', 'shortlist', 'interview', 'accepted', 'rejected'];

function hrStatusLabel(status) {
  const key = HR_STATUS_KEYS.includes(status) ? status : 'new';
  const suffix = key.charAt(0).toUpperCase() + key.slice(1);
  return t(`hr.status${suffix}`);
}

const HR_QUESTION_COPY = {
  id: (r) => {
    const questions = [
    { id: 'recruit_name', category: '01 Ã¢â‚¬Â¢ IDENTITAS KANDIDAT', title: 'Nama lengkap sesuai CV Anda', subtitle: 'Isi nama resmi Anda sesuai dokumen dan CV.', type: 'text', placeholder: 'Nama lengkap', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 Ã¢â‚¬Â¢ KONTAK', title: 'Email aktif Anda', subtitle: 'Digunakan untuk undangan interview dan status seleksi.', type: 'text', placeholder: 'nama@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 Ã¢â‚¬Â¢ KONTAK', title: 'Nomor WhatsApp aktif Anda', subtitle: 'Tim HR akan mengabari jadwal interview via WhatsApp.', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 Ã¢â‚¬Â¢ LOKASI', title: 'Domisili / lokasi kerja Anda', subtitle: `Sesuai requirement HR: ${r.location}.`, type: 'text', placeholder: 'Kota, provinsi', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 Ã¢â‚¬Â¢ PENGALAMAN', title: `Pengalaman kerja Anda (minimal ${r.minYears} tahun)`, subtitle: 'Ringkas pengalaman relevan Anda.', type: 'textarea', placeholder: 'Contoh: 6 tahun sebagai Fullstack Engineer', defaultValue: `${r.minYears}+ tahun pengalaman relevan` },
    { id: 'recruit_education', category: '05 Ã¢â‚¬Â¢ PENDIDIKAN', title: 'Pendidikan / sertifikasi / portofolio Anda', subtitle: `Sesuai requirement HR: ${r.education}.`, type: 'text', placeholder: 'S1, sertifikasi, atau link portofolio', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 Ã¢â‚¬Â¢ SKILL & TOOLS', title: 'Skill / tools utama Anda', subtitle: `Sesuai requirement HR: ${r.skills}.`, type: 'textarea', placeholder: 'Pisahkan dengan koma', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 Ã¢â‚¬Â¢ KOMPENSASI', title: 'Ekspektasi gaji Anda', subtitle: `Rentang HR: ${r.salary}.`, type: 'text', placeholder: 'Contoh: Rp25 juta', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 Ã¢â‚¬Â¢ KESIAPAN', title: 'Notice period / kesiapan bergabung', subtitle: `Sesuai requirement HR: ${r.noticePeriod}.`, type: 'text', placeholder: 'Contoh: 30 hari', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 Ã¢â‚¬Â¢ PERTANYAAN PENYARING', title: 'Pertanyaan penyaring HR', subtitle: r.screening, type: 'textarea', placeholder: 'Tulis jawaban ringkas', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 Ã¢â‚¬Â¢ PERTANYAAN PENYARING', title: 'Screening lanjutan (Business)', subtitle: 'Jelaskan pendekatan kerja, prioritas, dan contoh hasil yang relevan.', type: 'textarea', placeholder: 'Tulis jawaban terstruktur', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 Ã¢â‚¬Â¢ PERTANYAAN PENYARING', title: 'Catatan seleksi lanjutan', subtitle: 'Tambahkan catatan untuk tim HR mengenai kelanjutan proses seleksi.', type: 'textarea', placeholder: 'Contoh: prioritas, ketersediaan, catatan HR', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 Ã¢â‚¬Â¢ DOKUMEN', title: 'Unggah CV PDF Anda', subtitle: 'PDF akan dibaca untuk auto-fill dan indikator kecocokan.', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 Ã¢â‚¬Â¢ SURAT LAMARAN', title: 'Unggah surat lamaran (cover letter)', subtitle: 'Unggah berkas atau tempel tautan Google Drive surat lamaran Anda.', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  },
  en: (r) => {
    const questions = [
    { id: 'recruit_name', category: '01 Ã¢â‚¬Â¢ CANDIDATE IDENTITY', title: 'Your full name as shown on your CV', subtitle: 'Enter your official name exactly as written in your documents.', type: 'text', placeholder: 'Full name', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 Ã¢â‚¬Â¢ CONTACT', title: 'Your active email address', subtitle: 'Used for interview invitations and selection status updates.', type: 'text', placeholder: 'name@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 Ã¢â‚¬Â¢ CONTACT', title: 'Your active WhatsApp number', subtitle: 'The HR team will contact you about interviews via WhatsApp.', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 Ã¢â‚¬Â¢ LOCATION', title: 'Your current location / work location', subtitle: `HR requirement: ${r.location}.`, type: 'text', placeholder: 'City, province', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 Ã¢â‚¬Â¢ EXPERIENCE', title: `Your work experience (minimum ${r.minYears} years)`, subtitle: 'Summarize your most relevant experience.', type: 'textarea', placeholder: 'Example: 6 years as a Fullstack Engineer', defaultValue: `${r.minYears}+ years of relevant experience` },
    { id: 'recruit_education', category: '05 Ã¢â‚¬Â¢ EDUCATION', title: 'Education / certification / portfolio', subtitle: `HR requirement: ${r.education}.`, type: 'text', placeholder: 'Degree, certification, or portfolio link', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 Ã¢â‚¬Â¢ SKILLS & TOOLS', title: 'Your main skills / tools', subtitle: `HR requirement: ${r.skills}.`, type: 'textarea', placeholder: 'Separate with commas', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 Ã¢â‚¬Â¢ COMPENSATION', title: 'Your salary expectation', subtitle: `HR range: ${r.salary}.`, type: 'text', placeholder: 'Example: IDR 25 million', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 Ã¢â‚¬Â¢ AVAILABILITY', title: 'Notice period / joining availability', subtitle: `HR requirement: ${r.noticePeriod}.`, type: 'text', placeholder: 'Example: 30 days', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 Ã¢â‚¬Â¢ SCREENING QUESTION', title: 'HR screening question', subtitle: r.screening, type: 'textarea', placeholder: 'Write a concise answer', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 Ã¢â‚¬Â¢ SCREENING QUESTION', title: 'Advanced screening (Business)', subtitle: 'Explain your working approach, priorities, and relevant results.', type: 'textarea', placeholder: 'Write a structured answer', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 Ã¢â‚¬Â¢ SCREENING QUESTION', title: 'Advanced selection note', subtitle: 'Add notes for the HR team about the next selection step.', type: 'textarea', placeholder: 'Example: priority, availability, HR notes', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 Ã¢â‚¬Â¢ DOCUMENT', title: 'Upload your PDF CV', subtitle: 'The PDF is read for autofill and a concise match indicator.', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 Ã¢â‚¬Â¢ COVER LETTER', title: 'Upload your cover letter', subtitle: 'Upload the file or paste the Google Drive link to your cover letter.', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  },
  zh: (r) => {
    const questions = [
    { id: 'recruit_name', category: '01 Ã¢â‚¬Â¢ Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¨Â¯Â·Ã¥Â¡Â«Ã¥â€ â„¢Ã§Â®â‚¬Ã¥Å½â€ Ã¤Â¸Å Ã§Å¡â€žÃ¥â€¦Â¨Ã¥ÂÂ', subtitle: 'Ã¨Â¯Â·Ã¦Å’â€°Ã¨Â¯ÂÃ¤Â»Â¶Ã¤Â¸Å Ã§Å¡â€žÃ¦Â­Â£Ã¥Â¼ÂÃ¥Â§â€œÃ¥ÂÂÃ¥Â¡Â«Ã¥â€ â„¢Ã£â‚¬â€š', type: 'text', placeholder: 'Ã¥â€¦Â¨Ã¥ÂÂ', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 Ã¢â‚¬Â¢ Ã¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼Â', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â¸Â¸Ã§â€Â¨Ã©â€šÂ®Ã§Â®Â±', subtitle: 'Ã§â€Â¨Ã¤ÂºÅ½Ã¥Ââ€˜Ã©â‚¬ÂÃ©ÂÂ¢Ã¨Â¯â€¢Ã©â€šâ‚¬Ã¨Â¯Â·Ã¥â€™Å’Ã§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬ÂÃ©â‚¬Å¡Ã§Å¸Â¥Ã£â‚¬â€š', type: 'text', placeholder: 'name@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 Ã¢â‚¬Â¢ Ã¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼Â', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â¸Â¸Ã§â€Â¨ WhatsApp Ã¥ÂÂ·Ã§Â Â', subtitle: 'HR Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¤Â¼Å¡Ã©â‚¬Å¡Ã¨Â¿â€¡ WhatsApp Ã©â‚¬Å¡Ã§Å¸Â¥Ã©ÂÂ¢Ã¨Â¯â€¢Ã¥Â®â€°Ã¦Å½â€™Ã£â‚¬â€š', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 Ã¢â‚¬Â¢ Ã¦â€°â‚¬Ã¥Å“Â¨Ã¥Å“Â°', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ§Å½Â°Ã¥Â±â€¦Ã¥Å“Â° / Ã¥Â·Â¥Ã¤Â½Å“Ã¥Å“Â°', subtitle: `HR Ã¨Â¦ÂÃ¦Â±â€šÃ¯Â¼Å¡${r.location}Ã£â‚¬â€š`, type: 'text', placeholder: 'Ã¥Å¸Å½Ã¥Â¸â€šÃ£â‚¬ÂÃ§Å“ÂÃ¤Â»Â½', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 Ã¢â‚¬Â¢ Ã¥Â·Â¥Ã¤Â½Å“Ã§Â»ÂÃ©ÂªÅ’', title: `Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â·Â¥Ã¤Â½Å“Ã§Â»ÂÃ©ÂªÅ’Ã¯Â¼Ë†Ã¨â€¡Â³Ã¥Â°â€˜ ${r.minYears} Ã¥Â¹Â´Ã¯Â¼â€°`, subtitle: 'Ã¨Â¯Â·Ã§Â®â‚¬Ã¨Â¦ÂÃ¨Â¯Â´Ã¦ËœÅ½Ã¦Å“â‚¬Ã§â€ºÂ¸Ã¥â€¦Â³Ã§Å¡â€žÃ¥Â·Â¥Ã¤Â½Å“Ã§Â»ÂÃ¥Å½â€ Ã£â‚¬â€š', type: 'textarea', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡6 Ã¥Â¹Â´Ã¥â€¦Â¨Ã¦Â Ë†Ã¥Â·Â¥Ã§Â¨â€¹Ã¥Â¸Ë†Ã§Â»ÂÃ©ÂªÅ’', defaultValue: `${r.minYears}+ Ã¥Â¹Â´Ã§â€ºÂ¸Ã¥â€¦Â³Ã§Â»ÂÃ©ÂªÅ’` },
    { id: 'recruit_education', category: '05 Ã¢â‚¬Â¢ Ã¦â€¢â„¢Ã¨â€šÂ²Ã¨Æ’Å’Ã¦â„¢Â¯', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â­Â¦Ã¥Å½â€  / Ã¨Â¯ÂÃ¤Â¹Â¦ / Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ ', subtitle: `HR Ã¨Â¦ÂÃ¦Â±â€šÃ¯Â¼Å¡${r.education}Ã£â‚¬â€š`, type: 'text', placeholder: 'Ã¥Â­Â¦Ã¥Å½â€ Ã£â‚¬ÂÃ¨Â¯ÂÃ¤Â¹Â¦Ã¦Ë†â€“Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã©â€œÂ¾Ã¦Å½Â¥', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 Ã¢â‚¬Â¢ Ã¦Å â‚¬Ã¨Æ’Â½Ã¤Â¸Å½Ã¥Â·Â¥Ã¥â€¦Â·', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¤Â¸Â»Ã¨Â¦ÂÃ¦Å â‚¬Ã¨Æ’Â½ / Ã¥Â·Â¥Ã¥â€¦Â·', subtitle: `HR Ã¨Â¦ÂÃ¦Â±â€šÃ¯Â¼Å¡${r.skills}Ã£â‚¬â€š`, type: 'textarea', placeholder: 'Ã¨Â¯Â·Ã§â€Â¨Ã©â‚¬â€”Ã¥ÂÂ·Ã¥Ë†â€ Ã©Å¡â€', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 Ã¢â‚¬Â¢ Ã¨â€“ÂªÃ¨Âµâ€žÃ¦Å“Å¸Ã¦Å“â€º', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¨â€“ÂªÃ¨Âµâ€žÃ¦Å“Å¸Ã¦Å“â€º', subtitle: `HR Ã¨Å’Æ’Ã¥â€ºÂ´Ã¯Â¼Å¡${r.salary}Ã£â‚¬â€š`, type: 'text', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡2500Ã¤Â¸â€¡Ã¥ÂÂ°Ã¥Â°Â¼Ã§â€ºÂ¾', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 Ã¢â‚¬Â¢ Ã¥Ë†Â°Ã¥Â²â€”Ã¦â€”Â¶Ã©â€”Â´', title: 'Ã©â‚¬Å¡Ã§Å¸Â¥Ã¦Å“Å¸ / Ã¥Ë†Â°Ã¥Â²â€”Ã¥â€¡â€ Ã¥Â¤â€¡Ã¦Æ’â€¦Ã¥â€ Âµ', subtitle: `HR Ã¨Â¦ÂÃ¦Â±â€šÃ¯Â¼Å¡${r.noticePeriod}Ã£â‚¬â€š`, type: 'text', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡30 Ã¥Â¤Â©', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 Ã¢â‚¬Â¢ Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢Ëœ', title: 'HR Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢Ëœ', subtitle: r.screening, type: 'textarea', placeholder: 'Ã¨Â¯Â·Ã§Â®â‚¬Ã¨Â¦ÂÃ¤Â½Å“Ã§Â­â€', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 Ã¢â‚¬Â¢ Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢Ëœ', title: 'Ã¦Â·Â±Ã¥ÂºÂ¦Ã§Â­â€ºÃ©â‚¬â€°Ã¯Â¼Ë†BusinessÃ¯Â¼â€°', subtitle: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã¥Â·Â¥Ã¤Â½Å“Ã¦â€“Â¹Ã¦Â³â€¢Ã£â‚¬ÂÃ¤Â¼ËœÃ¥â€¦Ë†Ã¤Âºâ€¹Ã©Â¡Â¹Ã¥ÂÅ Ã§â€ºÂ¸Ã¥â€¦Â³Ã¦Ë†ÂÃ¦Å¾Å“Ã£â‚¬â€š', type: 'textarea', placeholder: 'Ã¨Â¯Â·Ã§Â»â€œÃ¦Å¾â€žÃ¥Å’â€“Ã¤Â½Å“Ã§Â­â€', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 Ã¢â‚¬Â¢ Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢Ëœ', title: 'Ã©Â«ËœÃ§ÂºÂ§Ã©â‚¬â€°Ã¦â€¹â€Ã¥Â¤â€¡Ã¦Â³Â¨', subtitle: 'Ã¨Â¯Â·Ã¨Â¡Â¥Ã¥â€¦â€¦Ã§Â»â„¢ HR Ã¥â€ºÂ¢Ã©ËœÅ¸Ã§Å¡â€žÃ¥ÂÅ½Ã§Â»Â­Ã©â‚¬â€°Ã¦â€¹â€Ã¨Â¯Â´Ã¦ËœÅ½Ã£â‚¬â€š', type: 'textarea', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¤Â¼ËœÃ¥â€¦Ë†Ã§ÂºÂ§Ã£â‚¬ÂÃ¥Ë†Â°Ã¥Â²â€”Ã¦Æ’â€¦Ã¥â€ ÂµÃ£â‚¬ÂHR Ã¥Â¤â€¡Ã¦Â³Â¨', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 Ã¢â‚¬Â¢ Ã¦â€“â€¡Ã¦Â¡Â£', title: 'Ã¤Â¸Å Ã¤Â¼Â  PDF Ã§Â®â‚¬Ã¥Å½â€ ', subtitle: 'Ã§Â³Â»Ã§Â»Å¸Ã¤Â¼Å¡Ã¨Â¯Â»Ã¥Ââ€“ PDF Ã¤Â»Â¥Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã¤Â¿Â¡Ã¦ÂÂ¯Ã¥Â¹Â¶Ã§Â»â„¢Ã¥â€¡ÂºÃ¥Å’Â¹Ã©â€¦ÂÃ¦Å’â€¡Ã¦Â â€¡Ã£â‚¬â€š', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 Ã¢â‚¬Â¢ Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡', title: 'Ã¤Â¸Å Ã¤Â¼Â Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¯Â¼Ë†cover letterÃ¯Â¼â€°', subtitle: 'Ã¨Â¯Â·Ã¤Â¸Å Ã¤Â¼Â Ã¦â€“â€¡Ã¤Â»Â¶Ã¯Â¼Å’Ã¦Ë†â€“Ã§Â²ËœÃ¨Â´Â´Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã§Å¡â€ž Google Drive Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  }
};

const PRESET_LOCALE = {
  en: {
    recruit: {
      companyName: 'PT Digital Nusantara Indonesia',
      subText: 'Official Career Portal Ã¢â‚¬Â¢ Technology Talent 2026 Ã¢â‚¬Â¢ Securely connected to Google Sheet',
      categoryTag: 'OFFICIAL CAREER PORTAL',
      categoryLabel: 'Recruitment & Job Application',
      categoryDesc: 'Candidate application, portfolio, and interview schedule.',
      slug: 'digital-recruitment-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ CANDIDATE IDENTITY', title: 'What is your full name?', subtitle: 'Enter your official name as shown on your resume or ID.', placeholder: 'Type your full name here...', defaultValue: 'Nadia Utami' },
        { category: '02 Ã¢â‚¬Â¢ DIRECT CONTACT', title: 'What is your active WhatsApp number?', subtitle: 'Our People & Culture team will contact you about the interview schedule via WhatsApp.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
        { category: '03 Ã¢â‚¬Â¢ ROLE PREFERENCE', title: 'Choose the specialization you want to apply for:', subtitle: 'Pick the role most relevant to your strongest experience.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€™Â»', title: 'Lead Fullstack Developer', desc: 'React, Node.js, Go & microservices architecture' },
          { hotkey: 'B', icon: 'Ã°Å¸â€˜Â©Ã¢â‚¬ÂÃ°Å¸â€™Â¼', title: 'HR Talent Acquisition Lead', desc: 'End-to-end tech recruitment, KPIs & employer branding' },
          { hotkey: 'C', icon: 'Ã°Å¸Å¡â‚¬', title: 'Growth Marketing Lead', desc: 'Performance ads, ROAS analytics & user acquisition' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ JOINING AVAILABILITY', title: 'When can you start?', subtitle: 'Enter your first working day or the date you can join the team.', defaultValue: '2026-12-01' },
        { category: '05 Ã¢â‚¬Â¢ SUPPORTING DOCUMENT', title: 'Upload your CV or paste a document link:', subtitle: 'Choose a file from your device or provide a Google Drive/portfolio link.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    event: {
      companyName: 'Jakarta Sunset 10K Event 2026',
      subText: 'Official Event Registration Portal Ã¢â‚¬Â¢ Connected to the committee Google Sheet',
      categoryTag: 'EVENT REGISTRATION 2026',
      categoryLabel: 'Event & Race Registration',
      categoryDesc: 'Runs, seminars, community events, and digital tickets.',
      slug: 'jakarta-sunset-run-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ PARTICIPANT DETAILS', title: 'What name should appear on your certificate?', subtitle: 'This name will be printed on your bib and finisher medal.', placeholder: 'Participant full name...', defaultValue: 'Budi Pratama' },
        { category: '02 Ã¢â‚¬Â¢ E-TICKET CONFIRMATION', title: 'WhatsApp number for event ticket delivery:', subtitle: 'The QR code for race pack collection will be sent to this number.', placeholder: '0813-xxxx-xxxx', defaultValue: '0813-9988-7766' },
        { category: '03 Ã¢â‚¬Â¢ CHALLENGE CATEGORY', title: 'Choose your event distance:', subtitle: 'All participants finishing before cut-off time receive an official medal.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€˜Å¸', title: '5K Fun Run', desc: 'Relaxed, beginner-friendly route (cut-off: 60 minutes)' },
          { hotkey: 'B', icon: 'Ã°Å¸Ââ€¦', title: '10K Challenge Run', desc: 'Official competitive route (cut-off: 120 minutes)' },
          { hotkey: 'C', icon: 'Ã¢Å¡Â¡', title: '21K Half Marathon', desc: 'Endurance challenge for trained participants (cut-off: 3 hours)' }
        ], defaultIndex: 1 },
        { category: '04 Ã¢â‚¬Â¢ DATE OF BIRTH', title: 'What is your date of birth?', subtitle: 'Used for age-category validation and certificate issuance.', defaultValue: '1994-08-15' },
        { category: '05 Ã¢â‚¬Â¢ RUNNING EXPERIENCE', title: 'How often do you run? (1Ã¢â‚¬â€œ5)', subtitle: '1 = beginner, 5 = running more than three times a week.', defaultValue: 3 }
      ]
    },
    order: {
      companyName: 'Creative Studio Pre-Order & Orders',
      subText: 'Order & Pre-Order Portal Ã¢â‚¬Â¢ Recorded directly in Google Sheet',
      categoryTag: 'PRE-ORDER & ORDER',
      categoryLabel: 'Orders & Pre-Orders',
      categoryDesc: 'Product orders, pre-orders, bookings, and payment confirmation.',
      slug: 'orders-and-preorders',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ CUSTOMER IDENTITY', title: 'What is your name or business name?', subtitle: 'This name is used for order identity and the invoice.', placeholder: 'Example: Nadia Creative Studio', defaultValue: 'Nadia Creative Studio' },
        { category: '02 Ã¢â‚¬Â¢ ORDER TYPE', title: 'Choose the product or service you want to order:', subtitle: 'Select one main order that best matches your need.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Brand & Logo Design', desc: 'Identity kit, brand guide, and basic assets' },
          { hotkey: 'B', icon: 'Ã°Å¸â€œÂ¦', title: 'Product Packaging', desc: 'Box design, labels, and print-ready mockups' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ±', title: 'Digital Content & Campaign', desc: 'Instagram feed, banners, and ad materials' }
        ], defaultIndex: 0 },
        { category: '03 Ã¢â‚¬Â¢ ORDER DETAILS', title: 'Tell us your order details:', subtitle: 'Explain the quantity, size, preferences, and special notes for the seller.', placeholder: 'Example: 50 coffee packaging boxes, matte finish, logo sticker on the front...', defaultValue: 'I want eco-friendly packaging for a specialty coffee product with a modern, warm feel.' },
        { category: '04 Ã¢â‚¬Â¢ DELIVERY TARGET', title: 'What is your target delivery date?', subtitle: 'We will adjust the production schedule based on this date.', defaultValue: '2026-12-15' },
        { category: '05 Ã¢â‚¬Â¢ ORDER REFERENCE', title: 'Upload a reference or paste a document link:', subtitle: 'You may use an image/PDF file or a Drive/Figma link you have prepared.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    class: {
      companyName: 'Nusantara Creative Academy',
      subText: 'Class & Training Registration Ã¢â‚¬Â¢ Connected to Google Sheet',
      categoryTag: 'CLASS REGISTRATION 2026',
      categoryLabel: 'Class / Course Registration',
      categoryDesc: 'Class, training, workshop, and learning program registration.',
      slug: 'creative-class-registration-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ PARTICIPANT DETAILS', title: 'What is the participantÃ¢â‚¬â„¢s full name?', subtitle: 'This name will appear on the certificate and class roster.', placeholder: 'Participant full name...', defaultValue: 'Raka Pratama' },
        { category: '02 Ã¢â‚¬Â¢ PARTICIPANT CONTACT', title: 'WhatsApp number for class schedule updates:', subtitle: 'Class announcements and materials will be sent to this number.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-2222-3333' },
        { category: '03 Ã¢â‚¬Â¢ PROGRAM PREFERENCE', title: 'Choose the learning program you want to join:', subtitle: 'Each program has a different mentor, modules, and case studies.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'UI/UX Design Fundamentals', desc: 'Research, wireframes, prototypes, and visual design' },
          { hotkey: 'B', icon: 'Ã°Å¸â€™Â»', title: 'Fullstack Development', desc: 'Frontend, backend, database, and deployment' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œË†', title: 'Digital Marketing', desc: 'SEO, paid ads, analytics, and content' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ START LEARNING', title: 'When do you want to start learning?', subtitle: 'We will place you in the nearest cohort.', defaultValue: '2026-12-05' },
        { category: '05 Ã¢â‚¬Â¢ LEARNING GOAL', title: 'Briefly describe your learning goal:', subtitle: 'Tell us what you want to achieve after joining this program.', placeholder: 'Example: build a UI/UX portfolio and be ready to apply for jobs...', defaultValue: 'I want to master digital product design and build a professional portfolio.' }
      ]
    },
    survey: {
      companyName: 'Customer Research & Experience Team',
      subText: 'Short Survey & Customer Feedback Ã¢â‚¬Â¢ Data goes to Google Sheet',
      categoryTag: 'CUSTOMER INSIGHT SURVEY',
      categoryLabel: 'Survey & Customer Feedback',
      categoryDesc: 'Feedback, reviews, short surveys, and satisfaction measurement.',
      slug: 'customer-feedback-survey',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ RESPONDENT IDENTITY', title: 'Respondent name (may be anonymous):', subtitle: 'Use a nickname or leave it blank if you prefer to stay anonymous.', placeholder: 'Example: Loyal Customer', defaultValue: 'Loyal Customer' },
        { category: '02 Ã¢â‚¬Â¢ INFORMATION SOURCE', title: 'Where did you first hear about us?', subtitle: 'Pick the one source you remember most.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€œÂ±', title: 'Social Media', desc: 'Instagram, TikTok, or similar platforms' },
          { hotkey: 'B', icon: 'Ã°Å¸Â¤Â', title: 'Friend Recommendation', desc: 'Stories from friends, family, or colleagues' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ§', title: 'Ad / Email', desc: 'Digital ads, newsletters, or email promotions' },
          { hotkey: 'D', icon: 'Ã¢Å“Â¨', title: 'Other', desc: 'Any other source not listed here' }
        ], defaultIndex: 0 },
        { category: '03 Ã¢â‚¬Â¢ RATING', title: 'How satisfied are you with our service? (1Ã¢â‚¬â€œ5)', subtitle: '1 = unsatisfied, 5 = very satisfied.', defaultValue: 4 },
        { category: '04 Ã¢â‚¬Â¢ VISIT DATE', title: 'When did you last use our service?', subtitle: 'This helps us link feedback to a specific period.', defaultValue: '2026-11-20' },
        { category: '05 Ã¢â‚¬Â¢ OPEN FEEDBACK', title: 'What could we improve?', subtitle: 'Describe your experience in your own words.', placeholder: 'Write your feedback, suggestions, or appreciation here...', defaultValue: 'Friendly service and a fast process. More menu variations would be even better.' }
      ]
    },
    brief: {
      companyName: 'Creative Brief & Services Studio',
      subText: 'Project Brief & Service Request Portal Ã¢â‚¬Â¢ Connected to Google Sheet',
      categoryTag: 'CLIENT BRIEF PORTAL',
      categoryLabel: 'Client Brief & Service Request',
      categoryDesc: 'Project briefs, service requests, and client order targets.',
      slug: 'client-brief-services',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ CLIENT CONTACT', title: 'What is your name?', subtitle: 'This name is used for project follow-up communication.', placeholder: 'Full name or preferred name...', defaultValue: 'Dimas Creative' },
        { category: '02 Ã¢â‚¬Â¢ BUSINESS NAME', title: 'What is your business or brand name?', subtitle: 'Enter your brand, business, or organization name.', placeholder: 'Example: Kopi Senja Roastery', defaultValue: 'Studio Dimas' },
        { category: '03 Ã¢â‚¬Â¢ SERVICE TYPE', title: 'Choose the service you need:', subtitle: 'Select one main service as the focus of the work.', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Brand & Logo', desc: 'Visual identity, brand guide, and basic assets' },
          { hotkey: 'B', icon: 'Ã°Å¸Å’Â', title: 'Website & Landing Page', desc: 'Responsive web design and development' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ£', title: 'Content & Campaign', desc: 'Promotional materials, feeds, and digital ads' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ DELIVERY TARGET', title: 'What is your project delivery target?', subtitle: 'We will adjust estimates and the production schedule.', defaultValue: '2026-12-20' },
        { category: '05 Ã¢â‚¬Â¢ BRIEF DETAILS', title: 'Describe your project needs:', subtitle: 'Explain the goal, audience, style, and things to avoid.', placeholder: 'Example: a minimalist brand identity for a local coffee product...', defaultValue: 'I need a minimalist brand identity for a local coffee product with a warm, modern feel.' },
        { category: '06 Ã¢â‚¬Â¢ BRIEF ATTACHMENT', title: 'Upload an attachment or paste a reference link:', subtitle: 'Use a PDF/image file or a Drive/Figma link containing references.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    custom: {
      companyName: 'Custom Form',
      subText: 'Set your own title, purpose, and form details Ã¢â‚¬Â¢ Data goes straight to Google Sheet',
      categoryTag: 'CUSTOM FORM BUILDER',
      categoryLabel: 'Custom',
      categoryDesc: 'Define your own form title, purpose, and questions.',
      slug: 'custom-form',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ FORM TITLE', title: 'What is your custom form title?', subtitle: 'This title becomes the main identity of your form.', placeholder: 'Example: Community Registration Form', defaultValue: 'My Custom Form' },
        { category: '02 Ã¢â‚¬Â¢ FORM PURPOSE', title: 'What is the main purpose of this form?', subtitle: 'Briefly explain why it exists and who should fill it in.', placeholder: 'Example: collecting participants and community feedback...', defaultValue: 'Collecting participants and feedback from my audience.' },
        { category: '03 Ã¢â‚¬Â¢ COORDINATOR CONTACT', title: 'Contact number that can be reached:', subtitle: 'Used only as supporting information in the data summary.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-0000-0000' },
        { category: '04 Ã¢â‚¬Â¢ USAGE DATE', title: 'When is this form needed?', subtitle: 'Set the start date or usage deadline for the form.', defaultValue: '2026-12-15' },
        { category: '05 Ã¢â‚¬Â¢ ADDITIONAL DETAILS', title: 'Add any other important details:', subtitle: 'Include special instructions, criteria, or notes for respondents.', placeholder: 'Example: describe your experience in two paragraphs...', defaultValue: 'Fill this with instructions specific to your needs.' }
      ]
    }
  },
  zh: {
    recruit: {
      companyName: 'PT Digital Nusantara Indonesia',
      subText: 'Ã¥Â®ËœÃ¦â€“Â¹Ã¦â€¹â€ºÃ¨ÂËœÃ©â€”Â¨Ã¦Ë†Â· Ã¢â‚¬Â¢ 2026 Ã§Â§â€˜Ã¦Å â‚¬Ã¤ÂºÂºÃ¦â€°Â Ã¢â‚¬Â¢ Ã¥Â®â€°Ã¥â€¦Â¨Ã¨Â¿Å¾Ã¦Å½Â¥Ã¨â€¡Â³ Google Sheet',
      categoryTag: 'Ã¥Â®ËœÃ¦â€“Â¹Ã¦â€¹â€ºÃ¨ÂËœÃ©â€”Â¨Ã¦Ë†Â·',
      categoryLabel: 'Ã¦â€¹â€ºÃ¨ÂËœÃ¤Â¸Å½Ã¦Â±â€šÃ¨ÂÅ’Ã§â€Â³Ã¨Â¯Â·',
      categoryDesc: 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ§â€Â³Ã¨Â¯Â·Ã£â‚¬ÂÃ¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã¤Â¸Å½Ã©ÂÂ¢Ã¨Â¯â€¢Ã¥Â®â€°Ã¦Å½â€™Ã£â‚¬â€š',
      slug: 'Ã¦â€¢Â°Ã¥Â­â€”Ã¦â€¹â€ºÃ¨ÂËœ-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¨Â¯Â·Ã©â€”Â®Ã¦â€šÂ¨Ã§Å¡â€žÃ¥â€¦Â¨Ã¥ÂÂÃ¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â·Ã¨Â¾â€œÃ¥â€¦Â¥Ã§Â®â‚¬Ã¥Å½â€ Ã¦Ë†â€“Ã¨ÂºÂ«Ã¤Â»Â½Ã¨Â¯ÂÃ¤Â»Â¶Ã¤Â¸Å Ã§Å¡â€žÃ¦Â­Â£Ã¥Â¼ÂÃ¥Â§â€œÃ¥ÂÂÃ£â‚¬â€š', placeholder: 'Ã¨Â¯Â·Ã¥Å“Â¨Ã¦Â­Â¤Ã¨Â¾â€œÃ¥â€¦Â¥Ã¥â€¦Â¨Ã¥ÂÂ...', defaultValue: 'Nadia Utami' },
        { category: '02 Ã¢â‚¬Â¢ Ã§â€ºÂ´Ã¦Å½Â¥Ã¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼Â', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â¸Â¸Ã§â€Â¨ WhatsApp Ã¥ÂÂ·Ã§Â ÂÃ¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¦Ë†â€˜Ã¤Â»Â¬Ã§Å¡â€žÃ¦â€“â€¡Ã¥Å’â€“Ã¤Â¸Å½Ã¤ÂºÂºÃ¦â€°ÂÃ¥â€ºÂ¢Ã©ËœÅ¸Ã¤Â¼Å¡Ã©â‚¬Å¡Ã¨Â¿â€¡ WhatsApp Ã©â‚¬Å¡Ã§Å¸Â¥Ã©ÂÂ¢Ã¨Â¯â€¢Ã¥Â®â€°Ã¦Å½â€™Ã£â‚¬â€š', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
        { category: '03 Ã¢â‚¬Â¢ Ã¨ÂÅ’Ã¤Â½ÂÃ¦â€žÂÃ¥Ââ€˜', title: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€šÂ¨Ã¦Æ’Â³Ã§â€Â³Ã¨Â¯Â·Ã§Å¡â€žÃ¤Â¸â€œÃ¤Â¸Å¡Ã¦â€“Â¹Ã¥Ââ€˜Ã¯Â¼Å¡', subtitle: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¤Â¸Å½Ã¦â€šÂ¨Ã¦Å“â‚¬Ã¥Â¼ÂºÃ§Â»ÂÃ¥Å½â€ Ã¦Å“â‚¬Ã§â€ºÂ¸Ã¥â€¦Â³Ã§Å¡â€žÃ¨ÂÅ’Ã¤Â½ÂÃ£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€™Â»', title: 'Ã¥â€¦Â¨Ã¦Â Ë†Ã¥Â¼â‚¬Ã¥Ââ€˜Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', desc: 'ReactÃ£â‚¬ÂNode.jsÃ£â‚¬ÂGo Ã¤Â¸Å½Ã¥Â¾Â®Ã¦Å“ÂÃ¥Å Â¡Ã¦Å¾Â¶Ã¦Å¾â€ž' },
          { hotkey: 'B', icon: 'Ã°Å¸â€˜Â©Ã¢â‚¬ÂÃ°Å¸â€™Â¼', title: 'Ã¤ÂºÂºÃ¥Å â€ºÃ¨Âµâ€žÃ¦ÂºÂÃ¦â€¹â€ºÃ¨ÂËœÃ¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', desc: 'Ã¥â€¦Â¨Ã¦ÂµÂÃ§Â¨â€¹Ã§Â§â€˜Ã¦Å â‚¬Ã¦â€¹â€ºÃ¨ÂËœÃ£â‚¬ÂKPI Ã¤Â¸Å½Ã©â€ºâ€¡Ã¤Â¸Â»Ã¥â€œÂÃ§â€°Å’' },
          { hotkey: 'C', icon: 'Ã°Å¸Å¡â‚¬', title: 'Ã¥Â¢Å¾Ã©â€¢Â¿Ã¨ÂÂ¥Ã©â€â‚¬Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº', desc: 'Ã¦â€¢Ë†Ã¦Å¾Å“Ã¥Â¹Â¿Ã¥â€˜Å Ã£â‚¬ÂROAS Ã¥Ë†â€ Ã¦Å¾ÂÃ¤Â¸Å½Ã§â€Â¨Ã¦Ë†Â·Ã¥Â¢Å¾Ã©â€¢Â¿' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ Ã¥Ë†Â°Ã¥Â²â€”Ã¦â€”Â¶Ã©â€”Â´', title: 'Ã¦â€šÂ¨Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¦â€”Â¶Ã¥â‚¬â„¢Ã¥ÂÂ¯Ã¤Â»Â¥Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Â·Â¥Ã¤Â½Å“Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â·Ã¨Â¾â€œÃ¥â€¦Â¥Ã¥â€¦Â¥Ã¨ÂÅ’Ã¦â€”Â¥Ã¦Å“Å¸Ã¦Ë†â€“Ã¥ÂÂ¯Ã¤Â»Â¥Ã¥Å Â Ã¥â€¦Â¥Ã¥â€ºÂ¢Ã©ËœÅ¸Ã§Å¡â€žÃ¦â€”Â¶Ã©â€”Â´Ã£â‚¬â€š', defaultValue: '2026-12-01' },
        { category: '05 Ã¢â‚¬Â¢ Ã¦â€Â¯Ã¦Å’ÂÃ¦â€“â€¡Ã¤Â»Â¶', title: 'Ã¤Â¸Å Ã¤Â¼Â Ã§Â®â‚¬Ã¥Å½â€ Ã¦Ë†â€“Ã§Â²ËœÃ¨Â´Â´Ã¦â€“â€¡Ã¦Â¡Â£Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡', subtitle: 'Ã¤Â»Å½Ã¨Â®Â¾Ã¥Â¤â€¡Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶Ã¯Â¼Å’Ã¦Ë†â€“Ã¦ÂÂÃ¤Â¾â€º Google Drive/Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š', placeholder: 'https://drive.google.com/...' }
      ]
    },
    event: {
      companyName: '2026 Ã©â€ºâ€¦Ã¥Å Â Ã¨Â¾Â¾Ã¦â€”Â¥Ã¨ÂÂ½ 10K Ã¦Â´Â»Ã¥Å Â¨',
      subText: 'Ã¥Â®ËœÃ¦â€“Â¹Ã¦Â´Â»Ã¥Å Â¨Ã¦Å Â¥Ã¥ÂÂÃ©â€”Â¨Ã¦Ë†Â· Ã¢â‚¬Â¢ Ã¨Â¿Å¾Ã¦Å½Â¥Ã§Â»â€žÃ¥Â§â€Ã¤Â¼Å¡ Google Sheet',
      categoryTag: '2026 Ã¦Â´Â»Ã¥Å Â¨Ã¦Å Â¥Ã¥ÂÂ',
      categoryLabel: 'Ã¦Â´Â»Ã¥Å Â¨Ã¤Â¸Å½Ã¨Âµâ€ºÃ¤Âºâ€¹Ã¦Å Â¥Ã¥ÂÂ',
      categoryDesc: 'Ã¨Â·â€˜Ã¦Â­Â¥Ã£â‚¬ÂÃ§Â â€Ã¨Â®Â¨Ã¤Â¼Å¡Ã£â‚¬ÂÃ§Â¤Â¾Ã§Â¾Â¤Ã¦Â´Â»Ã¥Å Â¨Ã¤Â¸Å½Ã§â€ÂµÃ¥Â­ÂÃ©â€”Â¨Ã§Â¥Â¨Ã£â‚¬â€š',
      slug: 'Ã©â€ºâ€¦Ã¥Å Â Ã¨Â¾Â¾Ã¦â€”Â¥Ã¨ÂÂ½Ã¨Â·â€˜-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¨Â¯ÂÃ¤Â¹Â¦Ã¤Â¸Å Ã¥Âºâ€Ã¦ËœÂ¾Ã§Â¤ÂºÃ¤Â»â‚¬Ã¤Â¹Ë†Ã¥Â§â€œÃ¥ÂÂÃ¯Â¼Å¸', subtitle: 'Ã¨Â¯Â¥Ã¥Â§â€œÃ¥ÂÂÃ¥Â°â€ Ã¥ÂÂ°Ã¥Å“Â¨Ã¥ÂÂ·Ã§Â ÂÃ¥Â¸Æ’Ã¥â€™Å’Ã¥Â®Å’Ã¨Âµâ€ºÃ¥Â¥â€“Ã§â€°Å’Ã¤Â¸Å Ã£â‚¬â€š', placeholder: 'Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¥â€¦Â¨Ã¥ÂÂ...', defaultValue: 'Budi Pratama' },
        { category: '02 Ã¢â‚¬Â¢ Ã§â€ÂµÃ¥Â­ÂÃ§Â¥Â¨Ã§Â¡Â®Ã¨Â®Â¤', title: 'Ã§â€Â¨Ã¤ÂºÅ½Ã¦Å½Â¥Ã¦â€Â¶Ã¦Â´Â»Ã¥Å Â¨Ã©â€”Â¨Ã§Â¥Â¨Ã§Å¡â€ž WhatsApp Ã¥ÂÂ·Ã§Â ÂÃ¯Â¼Å¡', subtitle: 'Ã©Â¢â€ Ã¥Ââ€“Ã¦Â¯â€Ã¨Âµâ€ºÃ¥Å’â€¦Ã§Å¡â€žÃ¤ÂºÅ’Ã§Â»Â´Ã§Â ÂÃ¥Â°â€ Ã¥Ââ€˜Ã©â‚¬ÂÃ¨â€¡Â³Ã¨Â¯Â¥Ã¥ÂÂ·Ã§Â ÂÃ£â‚¬â€š', placeholder: '0813-xxxx-xxxx', defaultValue: '0813-9988-7766' },
        { category: '03 Ã¢â‚¬Â¢ Ã¦Å’â€˜Ã¦Ë†ËœÃ§Â»â€žÃ¥Ë†Â«', title: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦Â´Â»Ã¥Å Â¨Ã¨Â·ÂÃ§Â¦Â»Ã¯Â¼Å¡', subtitle: 'Ã¥Å“Â¨Ã¦Ë†ÂªÃ¦Â­Â¢Ã¦â€”Â¶Ã©â€”Â´Ã¥â€°ÂÃ¥Â®Å’Ã¨Âµâ€ºÃ§Å¡â€žÃ©â‚¬â€°Ã¦â€°â€¹Ã¥Ââ€¡Ã¥ÂÂ¯Ã¨Å½Â·Ã¥Â¾â€”Ã¥Â®ËœÃ¦â€“Â¹Ã¥Â¥â€“Ã§â€°Å’Ã£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€˜Å¸', title: '5K Ã¦Â¬Â¢Ã¤Â¹ÂÃ¨Â·â€˜', desc: 'Ã¨Â½Â»Ã¦ÂÂ¾Ã£â‚¬ÂÃ¦â€“Â°Ã¦â€°â€¹Ã¥Ââ€¹Ã¥Â¥Â½Ã¨Â·Â¯Ã§ÂºÂ¿Ã¯Â¼Ë†Ã¦Ë†ÂªÃ¦Â­Â¢Ã¯Â¼Å¡60 Ã¥Ë†â€ Ã©â€™Å¸Ã¯Â¼â€°' },
          { hotkey: 'B', icon: 'Ã°Å¸Ââ€¦', title: '10K Ã¦Å’â€˜Ã¦Ë†ËœÃ¨Â·â€˜', desc: 'Ã¦Â­Â£Ã¥Â¼ÂÃ§Â«Å¾Ã¦Å â‚¬Ã¨Â·Â¯Ã§ÂºÂ¿Ã¯Â¼Ë†Ã¦Ë†ÂªÃ¦Â­Â¢Ã¯Â¼Å¡120 Ã¥Ë†â€ Ã©â€™Å¸Ã¯Â¼â€°' },
          { hotkey: 'C', icon: 'Ã¢Å¡Â¡', title: '21K Ã¥ÂÅ Ã§Â¨â€¹Ã©Â©Â¬Ã¦â€¹â€°Ã¦ÂÂ¾', desc: 'Ã©â‚¬â€šÃ¥ÂË†Ã¨Â®Â­Ã§Â»Æ’Ã©â‚¬â€°Ã¦â€°â€¹Ã§Å¡â€žÃ¨â‚¬ÂÃ¥Å â€ºÃ¦Å’â€˜Ã¦Ë†ËœÃ¯Â¼Ë†Ã¦Ë†ÂªÃ¦Â­Â¢Ã¯Â¼Å¡3 Ã¥Â°ÂÃ¦â€”Â¶Ã¯Â¼â€°' }
        ], defaultIndex: 1 },
        { category: '04 Ã¢â‚¬Â¢ Ã¥â€¡ÂºÃ§â€Å¸Ã¦â€”Â¥Ã¦Å“Å¸', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥â€¡ÂºÃ§â€Å¸Ã¦â€”Â¥Ã¦Å“Å¸Ã¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã§â€Â¨Ã¤ÂºÅ½Ã¥Â¹Â´Ã©Â¾â€žÃ§Â»â€žÃ©ÂªÅ’Ã¨Â¯ÂÃ¥â€™Å’Ã¨Â¯ÂÃ¤Â¹Â¦Ã¥Ââ€˜Ã¦â€Â¾Ã£â‚¬â€š', defaultValue: '1994-08-15' },
        { category: '05 Ã¢â‚¬Â¢ Ã¨Â·â€˜Ã¦Â­Â¥Ã§Â»ÂÃ©ÂªÅ’', title: 'Ã¦â€šÂ¨Ã¥Â¤Å¡Ã¤Â¹â€¦Ã¨Â·â€˜Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦Â­Â¥Ã¯Â¼Å¸Ã¯Â¼Ë†1Ã¢â‚¬â€œ5Ã¯Â¼â€°', subtitle: '1 = Ã¦â€“Â°Ã¦â€°â€¹Ã¯Â¼Å’5 = Ã¦Â¯ÂÃ¥â€˜Â¨Ã¨Â·â€˜Ã¦Â­Â¥Ã¨Â¶â€¦Ã¨Â¿â€¡Ã¤Â¸â€°Ã¦Â¬Â¡Ã£â‚¬â€š', defaultValue: 3 }
      ]
    },
    order: {
      companyName: 'Ã¥Ë†â€ºÃ¦â€žÂÃ¥Â·Â¥Ã¤Â½Å“Ã¥Â®Â¤Ã©Â¢â€žÃ¥â€Â®Ã¤Â¸Å½Ã¨Â®Â¢Ã¥Ââ€¢',
      subText: 'Ã¨Â®Â¢Ã¥Ââ€¢Ã¤Â¸Å½Ã©Â¢â€žÃ¥â€Â®Ã©â€”Â¨Ã¦Ë†Â· Ã¢â‚¬Â¢ Ã§â€ºÂ´Ã¦Å½Â¥Ã¨Â®Â°Ã¥Â½â€¢Ã¥Å“Â¨ Google Sheet',
      categoryTag: 'Ã©Â¢â€žÃ¥â€Â®Ã¤Â¸Å½Ã¨Â®Â¢Ã¥Ââ€¢',
      categoryLabel: 'Ã¨Â®Â¢Ã¥Ââ€¢Ã¤Â¸Å½Ã©Â¢â€žÃ¥â€Â®',
      categoryDesc: 'Ã¤ÂºÂ§Ã¥â€œÂÃ¨Â®Â¢Ã¥Ââ€¢Ã£â‚¬ÂÃ©Â¢â€žÃ¥â€Â®Ã£â‚¬ÂÃ©Â¢â€žÃ§ÂºÂ¦Ã¤Â¸Å½Ã¤Â»ËœÃ¦Â¬Â¾Ã§Â¡Â®Ã¨Â®Â¤Ã£â‚¬â€š',
      slug: 'Ã¨Â®Â¢Ã¥Ââ€¢Ã¤Â¸Å½Ã©Â¢â€žÃ¥â€Â®',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¨Â®Â¢Ã¨Â´Â­Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â§â€œÃ¥ÂÂÃ¦Ë†â€“Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°Ã¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â¥Ã¥ÂÂÃ§Â§Â°Ã§â€Â¨Ã¤ÂºÅ½Ã¨Â®Â¢Ã¥Ââ€¢Ã¨ÂºÂ«Ã¤Â»Â½Ã¥â€™Å’Ã¥Ââ€˜Ã§Â¥Â¨Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Nadia Creative Studio', defaultValue: 'Nadia Creative Studio' },
        { category: '02 Ã¢â‚¬Â¢ Ã¨Â®Â¢Ã¥Ââ€¢Ã§Â±Â»Ã¥Å¾â€¹', title: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€šÂ¨Ã¦Æ’Â³Ã¨Â®Â¢Ã¨Â´Â­Ã§Å¡â€žÃ¤ÂºÂ§Ã¥â€œÂÃ¦Ë†â€“Ã¦Å“ÂÃ¥Å Â¡Ã¯Â¼Å¡', subtitle: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦Å“â‚¬Ã§Â¬Â¦Ã¥ÂË†Ã¦â€šÂ¨Ã©Å“â‚¬Ã¦Â±â€šÃ§Å¡â€žÃ¤Â¸Â»Ã¨Â¦ÂÃ¨Â®Â¢Ã¥Ââ€¢Ã£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Ã¥â€œÂÃ§â€°Å’Ã¤Â¸Å½Ã¦Â â€¡Ã¥Â¿â€”Ã¨Â®Â¾Ã¨Â®Â¡', desc: 'Ã¨Â§â€ Ã¨Â§â€°Ã¨Â¯â€ Ã¥Ë†Â«Ã¥Å’â€¦Ã£â‚¬ÂÃ¥â€œÂÃ§â€°Å’Ã¦Å’â€¡Ã¥Ââ€”Ã¤Â¸Å½Ã¥Å¸ÂºÃ§Â¡â‚¬Ã§Â´Â Ã¦ÂÂ' },
          { hotkey: 'B', icon: 'Ã°Å¸â€œÂ¦', title: 'Ã¤ÂºÂ§Ã¥â€œÂÃ¥Å’â€¦Ã¨Â£â€¦', desc: 'Ã¥Å’â€¦Ã¨Â£â€¦Ã§â€ºâ€™Ã£â‚¬ÂÃ¦Â â€¡Ã§Â­Â¾Ã¤Â¸Å½Ã¥ÂÂ¯Ã¥ÂÂ°Ã¥Ë†Â·Ã¦Â Â·Ã¦Å“Âº' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ±', title: 'Ã¦â€¢Â°Ã¥Â­â€”Ã¥â€ â€¦Ã¥Â®Â¹Ã¤Â¸Å½ campaign', desc: 'Instagram Ã¥â€ºÂ¾Ã¦â€“â€¡Ã£â‚¬ÂÃ¦Â¨ÂªÃ¥Â¹â€¦Ã¤Â¸Å½Ã¥Â¹Â¿Ã¥â€˜Å Ã§Â´Â Ã¦ÂÂ' }
        ], defaultIndex: 0 },
        { category: '03 Ã¢â‚¬Â¢ Ã¨Â®Â¢Ã¥Ââ€¢Ã¨Â¯Â¦Ã¦Æ’â€¦', title: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â®Â¢Ã¥Ââ€¢Ã¨Â¯Â¦Ã¦Æ’â€¦Ã¯Â¼Å¡', subtitle: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã¦â€¢Â°Ã©â€¡ÂÃ£â‚¬ÂÃ¥Â°ÂºÃ¥Â¯Â¸Ã£â‚¬ÂÃ¥ÂÂÃ¥Â¥Â½Ã¤Â»Â¥Ã¥ÂÅ Ã§Â»â„¢Ã¥Ââ€“Ã¥Â®Â¶Ã§Å¡â€žÃ§â€°Â¹Ã¥Ë†Â«Ã¥Â¤â€¡Ã¦Â³Â¨Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡50 Ã¤Â¸ÂªÃ¥â€™â€“Ã¥â€¢Â¡Ã¥Å’â€¦Ã¨Â£â€¦Ã§â€ºâ€™Ã¯Â¼Å’Ã¥â€œâ€˜Ã¥â€¦â€°Ã¥Â·Â¥Ã¨â€°ÂºÃ¯Â¼Å’Ã¦Â­Â£Ã©ÂÂ¢Ã¦Å“â€°Ã¦Â â€¡Ã¥Â¿â€”Ã¨Â´Â´Ã§ÂºÂ¸...', defaultValue: 'Ã¦Ë†â€˜Ã¥Â¸Å’Ã¦Å“â€ºÃ¤Â¸ÂºÃ§Â²Â¾Ã¥â€œÂÃ¥â€™â€“Ã¥â€¢Â¡Ã¤ÂºÂ§Ã¥â€œÂÃ¥Ë†Â¶Ã¤Â½Å“Ã§Å½Â¯Ã¤Â¿ÂÃ¥Å’â€¦Ã¨Â£â€¦Ã¯Â¼Å’Ã¥â€˜Ë†Ã§Å½Â°Ã§Å½Â°Ã¤Â»Â£Ã¨â‚¬Å’Ã¦Â¸Â©Ã¦Å¡â€“Ã§Å¡â€žÃ¦â€žÅ¸Ã¨Â§â€°Ã£â‚¬â€š' },
        { category: '04 Ã¢â‚¬Â¢ Ã¤ÂºÂ¤Ã¤Â»ËœÃ§â€ºÂ®Ã¦Â â€¡', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ§â€ºÂ®Ã¦Â â€¡Ã¤ÂºÂ¤Ã¤Â»ËœÃ¦â€”Â¥Ã¦Å“Å¸Ã¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¦Ë†â€˜Ã¤Â»Â¬Ã¤Â¼Å¡Ã¦Â Â¹Ã¦ÂÂ®Ã¦Â­Â¤Ã¦â€”Â¥Ã¦Å“Å¸Ã¨Â°Æ’Ã¦â€¢Â´Ã§â€Å¸Ã¤ÂºÂ§Ã¥Â®â€°Ã¦Å½â€™Ã£â‚¬â€š', defaultValue: '2026-12-15' },
        { category: '05 Ã¢â‚¬Â¢ Ã¨Â®Â¢Ã¥Ââ€¢Ã¥Ââ€šÃ¨â‚¬Æ’', title: 'Ã¤Â¸Å Ã¤Â¼Â Ã¥Ââ€šÃ¨â‚¬Æ’Ã¦â€“â€¡Ã¤Â»Â¶Ã¦Ë†â€“Ã§Â²ËœÃ¨Â´Â´Ã¦â€“â€¡Ã¦Â¡Â£Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡', subtitle: 'Ã¥ÂÂ¯Ã¤Â»Â¥Ã¤Â½Â¿Ã§â€Â¨Ã¥â€ºÂ¾Ã§â€°â€¡/PDF Ã¦â€“â€¡Ã¤Â»Â¶Ã¯Â¼Å’Ã¦Ë†â€“Ã¥Â·Â²Ã¥â€¡â€ Ã¥Â¤â€¡Ã¥Â¥Â½Ã§Å¡â€ž Drive/Figma Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š', placeholder: 'https://drive.google.com/...' }
      ]
    },
    class: {
      companyName: 'Ã¥Å ÂªÃ¥Â±Â±Ã¥Â¡â€Ã¦â€¹â€°Ã¥Ë†â€ºÃ¦â€žÂÃ¥Â­Â¦Ã©â„¢Â¢',
      subText: 'Ã¨Â¯Â¾Ã§Â¨â€¹Ã¤Â¸Å½Ã¥Å¸Â¹Ã¨Â®Â­Ã¦Å Â¥Ã¥ÂÂ Ã¢â‚¬Â¢ Ã¨Â¿Å¾Ã¦Å½Â¥ Google Sheet',
      categoryTag: '2026 Ã¨Â¯Â¾Ã§Â¨â€¹Ã¦Å Â¥Ã¥ÂÂ',
      categoryLabel: 'Ã¨Â¯Â¾Ã§Â¨â€¹ / Ã¥Å¸Â¹Ã¨Â®Â­Ã§ÂÂ­Ã¦Å Â¥Ã¥ÂÂ',
      categoryDesc: 'Ã¨Â¯Â¾Ã§Â¨â€¹Ã£â‚¬ÂÃ¥Å¸Â¹Ã¨Â®Â­Ã£â‚¬ÂÃ¥Â·Â¥Ã¤Â½Å“Ã¥ÂÅ Ã¤Â¸Å½Ã¥Â­Â¦Ã¤Â¹Â Ã¨Â®Â¡Ã¥Ë†â€™Ã¦Å Â¥Ã¥ÂÂÃ£â‚¬â€š',
      slug: 'Ã¥Ë†â€ºÃ¦â€žÂÃ¨Â¯Â¾Ã§Â¨â€¹Ã¦Å Â¥Ã¥ÂÂ-2026',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¥Â­Â¦Ã¥â€˜ËœÃ¥â€¦Â¨Ã¥ÂÂÃ¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â¥Ã¥Â§â€œÃ¥ÂÂÃ¥Â°â€ Ã¥â€¡ÂºÃ§Å½Â°Ã¥Å“Â¨Ã¨Â¯ÂÃ¤Â¹Â¦Ã¥â€™Å’Ã§ÂÂ­Ã§ÂºÂ§Ã¥ÂÂÃ¥Ââ€¢Ã¤Â¸Å Ã£â‚¬â€š', placeholder: 'Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¥â€¦Â¨Ã¥ÂÂ...', defaultValue: 'Raka Pratama' },
        { category: '02 Ã¢â‚¬Â¢ Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼Â', title: 'Ã§â€Â¨Ã¤ÂºÅ½Ã¦Å½Â¥Ã¦â€Â¶Ã¨Â¯Â¾Ã§Â¨â€¹Ã¥Â®â€°Ã¦Å½â€™Ã©â‚¬Å¡Ã§Å¸Â¥Ã§Å¡â€ž WhatsApp Ã¥ÂÂ·Ã§Â ÂÃ¯Â¼Å¡', subtitle: 'Ã¨Â¯Â¾Ã§Â¨â€¹Ã©â‚¬Å¡Ã§Å¸Â¥Ã¥â€™Å’Ã¨Âµâ€žÃ¦â€“â„¢Ã¥Â°â€ Ã¥Ââ€˜Ã©â‚¬ÂÃ¨â€¡Â³Ã¨Â¯Â¥Ã¥ÂÂ·Ã§Â ÂÃ£â‚¬â€š', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-2222-3333' },
        { category: '03 Ã¢â‚¬Â¢ Ã¨Â¯Â¾Ã§Â¨â€¹Ã¦â€žÂÃ¥Ââ€˜', title: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€šÂ¨Ã¦Æ’Â³Ã¥Ââ€šÃ¥Å Â Ã§Å¡â€žÃ¥Â­Â¦Ã¤Â¹Â Ã©Â¡Â¹Ã§â€ºÂ®Ã¯Â¼Å¡', subtitle: 'Ã¦Â¯ÂÃ¤Â¸ÂªÃ©Â¡Â¹Ã§â€ºÂ®Ã§Å¡â€žÃ¥Â¯Â¼Ã¥Â¸Ë†Ã£â‚¬ÂÃ¦Â¨Â¡Ã¥Ââ€”Ã¥â€™Å’Ã¦Â¡Ë†Ã¤Â¾â€¹Ã©Æ’Â½Ã¤Â¸ÂÃ¥ÂÅ’Ã£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'UI/UX Ã¨Â®Â¾Ã¨Â®Â¡Ã¥Å¸ÂºÃ§Â¡â‚¬', desc: 'Ã¨Â°Æ’Ã§Â â€Ã£â‚¬ÂÃ§ÂºÂ¿Ã¦Â¡â€ Ã¥â€ºÂ¾Ã£â‚¬ÂÃ¥Å½Å¸Ã¥Å¾â€¹Ã¤Â¸Å½Ã¨Â§â€ Ã¨Â§â€°Ã¨Â®Â¾Ã¨Â®Â¡' },
          { hotkey: 'B', icon: 'Ã°Å¸â€™Â»', title: 'Ã¥â€¦Â¨Ã¦Â Ë†Ã¥Â¼â‚¬Ã¥Ââ€˜', desc: 'Ã¥â€°ÂÃ§Â«Â¯Ã£â‚¬ÂÃ¥ÂÅ½Ã§Â«Â¯Ã£â‚¬ÂÃ¦â€¢Â°Ã¦ÂÂ®Ã¥Âºâ€œÃ¤Â¸Å½Ã©Æ’Â¨Ã§Â½Â²' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œË†', title: 'Ã¦â€¢Â°Ã¥Â­â€”Ã¨ÂÂ¥Ã©â€â‚¬', desc: 'SEOÃ£â‚¬ÂÃ¤Â»ËœÃ¨Â´Â¹Ã¥Â¹Â¿Ã¥â€˜Å Ã£â‚¬ÂÃ¦â€¢Â°Ã¦ÂÂ®Ã¥Ë†â€ Ã¦Å¾ÂÃ¤Â¸Å½Ã¥â€ â€¦Ã¥Â®Â¹' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Â­Â¦Ã¤Â¹Â ', title: 'Ã¦â€šÂ¨Ã¦Æ’Â³Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¦â€”Â¶Ã¥â‚¬â„¢Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Â­Â¦Ã¤Â¹Â Ã¯Â¼Å¸', subtitle: 'Ã¦Ë†â€˜Ã¤Â»Â¬Ã¤Â¼Å¡Ã¥Â°â€ Ã¦â€šÂ¨Ã¥Â®â€°Ã¦Å½â€™Ã¥Ë†Â°Ã¦Å“â‚¬Ã¨Â¿â€˜Ã§Å¡â€žÃ§ÂÂ­Ã§ÂºÂ§Ã£â‚¬â€š', defaultValue: '2026-12-05' },
        { category: '05 Ã¢â‚¬Â¢ Ã¥Â­Â¦Ã¤Â¹Â Ã§â€ºÂ®Ã¦Â â€¡', title: 'Ã¨Â¯Â·Ã§Â®â‚¬Ã¨Â¦ÂÃ¨Â¯Â´Ã¦ËœÅ½Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â­Â¦Ã¤Â¹Â Ã§â€ºÂ®Ã¦Â â€¡Ã¯Â¼Å¡', subtitle: 'Ã¥â€˜Å Ã¨Â¯â€°Ã¦Ë†â€˜Ã¤Â»Â¬Ã¦â€šÂ¨Ã¥Â®Å’Ã¦Ë†ÂÃ¨Â¯Â¥Ã©Â¡Â¹Ã§â€ºÂ®Ã¥ÂÅ½Ã¦Æ’Â³Ã¨Â¾Â¾Ã¦Ë†ÂÃ¤Â»â‚¬Ã¤Â¹Ë†Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¥Â»ÂºÃ§Â«â€¹ UI/UX Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã¥Â¹Â¶Ã¤Â¸ÂºÃ¦Â±â€šÃ¨ÂÅ’Ã¥ÂÅ¡Ã¥Â¥Â½Ã¥â€¡â€ Ã¥Â¤â€¡...', defaultValue: 'Ã¦Ë†â€˜Ã¦Æ’Â³Ã¦Å½Å’Ã¦ÂÂ¡Ã¦â€¢Â°Ã¥Â­â€”Ã¤ÂºÂ§Ã¥â€œÂÃ¨Â®Â¾Ã¨Â®Â¡Ã¥Â¹Â¶Ã¥Â»ÂºÃ§Â«â€¹Ã¤Â¸â€œÃ¤Â¸Å¡Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ Ã£â‚¬â€š' }
      ]
    },
    survey: {
      companyName: 'Ã¥Â®Â¢Ã¦Ë†Â·Ã§Â â€Ã§Â©Â¶Ã¤Â¸Å½Ã¤Â½â€œÃ©ÂªÅ’Ã¥â€ºÂ¢Ã©ËœÅ¸',
      subText: 'Ã§Â®â‚¬Ã§Å¸Â­Ã©â€”Â®Ã¥ÂÂ·Ã¤Â¸Å½Ã¥Â®Â¢Ã¦Ë†Â·Ã¥ÂÂÃ©Â¦Ë† Ã¢â‚¬Â¢ Ã¦â€¢Â°Ã¦ÂÂ®Ã¨Â¿â€ºÃ¥â€¦Â¥ Google Sheet',
      categoryTag: 'Ã¥Â®Â¢Ã¦Ë†Â·Ã¦Â´Å¾Ã¥Â¯Å¸Ã©â€”Â®Ã¥ÂÂ·',
      categoryLabel: 'Ã©â€”Â®Ã¥ÂÂ·Ã¤Â¸Å½Ã¥Â®Â¢Ã¦Ë†Â·Ã¥ÂÂÃ©Â¦Ë†',
      categoryDesc: 'Ã¥ÂÂÃ©Â¦Ë†Ã£â‚¬ÂÃ¨Â¯â€žÃ¤Â»Â·Ã£â‚¬ÂÃ§Â®â‚¬Ã§Å¸Â­Ã©â€”Â®Ã¥ÂÂ·Ã¤Â¸Å½Ã¦Â»Â¡Ã¦â€žÂÃ¥ÂºÂ¦Ã¦Âµâ€¹Ã©â€¡ÂÃ£â‚¬â€š',
      slug: 'Ã¥Â®Â¢Ã¦Ë†Â·Ã¥ÂÂÃ©Â¦Ë†Ã©â€”Â®Ã¥ÂÂ·',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã¤Â¿Â¡Ã¦ÂÂ¯', title: 'Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã¥Â§â€œÃ¥ÂÂÃ¯Â¼Ë†Ã¥ÂÂ¯Ã¥Å’Â¿Ã¥ÂÂÃ¯Â¼â€°Ã¯Â¼Å¡', subtitle: 'Ã¥ÂÂ¯Ã¤Â»Â¥Ã¥Â¡Â«Ã¥â€ â„¢Ã¦ËœÂµÃ§Â§Â°Ã¯Â¼â€ºÃ¥Â¦â€šÃ©Å“â‚¬Ã¥Å’Â¿Ã¥ÂÂÃ¨Â¯Â·Ã§â€¢â„¢Ã§Â©ÂºÃ£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¥Â¿Â Ã¥Â®Å¾Ã¥Â®Â¢Ã¦Ë†Â·', defaultValue: 'Ã¥Â¿Â Ã¥Â®Å¾Ã¥Â®Â¢Ã¦Ë†Â·' },
        { category: '02 Ã¢â‚¬Â¢ Ã¤Â¿Â¡Ã¦ÂÂ¯Ã¦ÂÂ¥Ã¦ÂºÂ', title: 'Ã¦â€šÂ¨Ã§Â¬Â¬Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¤Â»Å½Ã¥â€œÂªÃ©â€¡Å’Ã¤Âºâ€ Ã¨Â§Â£Ã¥Ë†Â°Ã¦Ë†â€˜Ã¤Â»Â¬Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€šÂ¨Ã¥ÂÂ°Ã¨Â±Â¡Ã¦Å“â‚¬Ã¦Â·Â±Ã§Å¡â€žÃ¤Â¸â‚¬Ã¤Â¸ÂªÃ¦ÂÂ¥Ã¦ÂºÂÃ£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸â€œÂ±', title: 'Ã§Â¤Â¾Ã¤ÂºÂ¤Ã¥Âªâ€™Ã¤Â½â€œ', desc: 'InstagramÃ£â‚¬ÂTikTok Ã¦Ë†â€“Ã§Â±Â»Ã¤Â¼Â¼Ã¥Â¹Â³Ã¥ÂÂ°' },
          { hotkey: 'B', icon: 'Ã°Å¸Â¤Â', title: 'Ã¦Å“â€¹Ã¥Ââ€¹Ã¦Å½Â¨Ã¨ÂÂ', desc: 'Ã¦ÂÂ¥Ã¨â€¡ÂªÃ¦Å“â€¹Ã¥Ââ€¹Ã£â‚¬ÂÃ¥Â®Â¶Ã¤ÂºÂºÃ¦Ë†â€“Ã¥ÂÅ’Ã¤Âºâ€¹Ã§Å¡â€žÃ¥Ë†â€ Ã¤ÂºÂ«' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ§', title: 'Ã¥Â¹Â¿Ã¥â€˜Å  / Ã©â€šÂ®Ã¤Â»Â¶', desc: 'Ã¦â€¢Â°Ã¥Â­â€”Ã¥Â¹Â¿Ã¥â€˜Å Ã£â‚¬ÂÃ¦â€“Â°Ã©â€”Â»Ã©â€šÂ®Ã¤Â»Â¶Ã¦Ë†â€“Ã©â€šÂ®Ã¤Â»Â¶Ã¤Â¿Æ’Ã©â€â‚¬' },
          { hotkey: 'D', icon: 'Ã¢Å“Â¨', title: 'Ã¥â€¦Â¶Ã¤Â»â€“', desc: 'Ã¦Â­Â¤Ã¥Â¤â€žÃ¦Å“ÂªÃ¥Ë†â€”Ã¥â€¡ÂºÃ§Å¡â€žÃ¥â€¦Â¶Ã¤Â»â€“Ã¦ÂÂ¥Ã¦ÂºÂ' }
        ], defaultIndex: 0 },
        { category: '03 Ã¢â‚¬Â¢ Ã¨Â¯â€žÃ¥Ë†â€ ', title: 'Ã¦â€šÂ¨Ã¥Â¯Â¹Ã¦Ë†â€˜Ã¤Â»Â¬Ã§Å¡â€žÃ¦Å“ÂÃ¥Å Â¡Ã¦Â»Â¡Ã¦â€žÂÃ¥Ââ€”Ã¯Â¼Å¸Ã¯Â¼Ë†1Ã¢â‚¬â€œ5Ã¯Â¼â€°', subtitle: '1 = Ã¤Â¸ÂÃ¦Â»Â¡Ã¦â€žÂÃ¯Â¼Å’5 = Ã©ÂÅ¾Ã¥Â¸Â¸Ã¦Â»Â¡Ã¦â€žÂÃ£â‚¬â€š', defaultValue: 4 },
        { category: '04 Ã¢â‚¬Â¢ Ã¨Â®Â¿Ã©â€”Â®Ã¦â€”Â¥Ã¦Å“Å¸', title: 'Ã¦â€šÂ¨Ã¦Å“â‚¬Ã¨Â¿â€˜Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¤Â½Â¿Ã§â€Â¨Ã¦Ë†â€˜Ã¤Â»Â¬Ã§Å¡â€žÃ¦Å“ÂÃ¥Å Â¡Ã¦ËœÂ¯Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¦â€”Â¶Ã¥â‚¬â„¢Ã¯Â¼Å¸', subtitle: 'Ã¦Å“â€°Ã¥Å Â©Ã¤ÂºÅ½Ã¦Ë†â€˜Ã¤Â»Â¬Ã¥Â°â€ Ã¥ÂÂÃ©Â¦Ë†Ã¥â€¦Â³Ã¨Ââ€Ã¥Ë†Â°Ã§â€°Â¹Ã¥Â®Å¡Ã¦â€”Â¶Ã©â€”Â´Ã¦Â®ÂµÃ£â‚¬â€š', defaultValue: '2026-11-20' },
        { category: '05 Ã¢â‚¬Â¢ Ã¥Â¼â‚¬Ã¦â€Â¾Ã¥ÂÂÃ©Â¦Ë†', title: 'Ã¦Ë†â€˜Ã¤Â»Â¬Ã¥ÂÂ¯Ã¤Â»Â¥Ã¦â€Â¹Ã¨Â¿â€ºÃ¤Â»â‚¬Ã¤Â¹Ë†Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â·Ã§â€Â¨Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€žÃ¨Â¯Â­Ã¨Â¨â‚¬Ã¦ÂÂÃ¨Â¿Â°Ã¤Â½â€œÃ©ÂªÅ’Ã£â‚¬â€š', placeholder: 'Ã¨Â¯Â·Ã¥Å“Â¨Ã¦Â­Â¤Ã¥â€ â„¢Ã¤Â¸â€¹Ã¥ÂÂÃ©Â¦Ë†Ã£â‚¬ÂÃ¥Â»ÂºÃ¨Â®Â®Ã¦Ë†â€“Ã¨â€šÂ¯Ã¥Â®Å¡...', defaultValue: 'Ã¦Å“ÂÃ¥Å Â¡Ã¥Ââ€¹Ã¥Â¥Â½Ã£â‚¬ÂÃ¦ÂµÂÃ§Â¨â€¹Ã¥Â¿Â«Ã©â‚¬Å¸Ã£â‚¬â€šÃ¥Â¦â€šÃ¦Å¾Å“Ã¨ÂÅ“Ã¥Ââ€¢Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€ºÂ´Ã¥Â¤Å¡Ã¥Â°Â±Ã¦â€ºÂ´Ã¥Â¥Â½Ã¤Âºâ€ Ã£â‚¬â€š' }
      ]
    },
    brief: {
      companyName: 'Ã¥Ë†â€ºÃ¦â€žÂ Brief Ã¤Â¸Å½Ã¦Å“ÂÃ¥Å Â¡Ã¥Â·Â¥Ã¤Â½Å“Ã¥Â®Â¤',
      subText: 'Ã©Â¡Â¹Ã§â€ºÂ® Brief Ã¤Â¸Å½Ã¦Å“ÂÃ¥Å Â¡Ã¨Â¯Â·Ã¦Â±â€šÃ©â€”Â¨Ã¦Ë†Â· Ã¢â‚¬Â¢ Ã¨Â¿Å¾Ã¦Å½Â¥ Google Sheet',
      categoryTag: 'Ã¥Â®Â¢Ã¦Ë†Â· Brief Ã©â€”Â¨Ã¦Ë†Â·',
      categoryLabel: 'Ã¥Â®Â¢Ã¦Ë†Â· Brief Ã¤Â¸Å½Ã¦Å“ÂÃ¥Å Â¡Ã¨Â¯Â·Ã¦Â±â€š',
      categoryDesc: 'Ã©Â¡Â¹Ã§â€ºÂ® briefÃ£â‚¬ÂÃ¦Å“ÂÃ¥Å Â¡Ã¨Â¯Â·Ã¦Â±â€šÃ¤Â¸Å½Ã¥Â®Â¢Ã¦Ë†Â·Ã¨Â®Â¢Ã¥Ââ€¢Ã§â€ºÂ®Ã¦Â â€¡Ã£â‚¬â€š',
      slug: 'Ã¥Â®Â¢Ã¦Ë†Â·-brief-Ã¦Å“ÂÃ¥Å Â¡',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¥Â®Â¢Ã¦Ë†Â·Ã¨Ââ€Ã§Â³Â»Ã¤ÂºÂº', title: 'Ã¨Â¯Â·Ã©â€”Â®Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â§â€œÃ¥ÂÂÃ¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â¥Ã¥Â§â€œÃ¥ÂÂÃ§â€Â¨Ã¤ÂºÅ½Ã©Â¡Â¹Ã§â€ºÂ®Ã¥ÂÅ½Ã§Â»Â­Ã¦Â²Å¸Ã©â‚¬Å¡Ã£â‚¬â€š', placeholder: 'Ã¥â€¦Â¨Ã¥ÂÂÃ¦Ë†â€“Ã§Â§Â°Ã¥â€˜Â¼...', defaultValue: 'Dimas Creative' },
        { category: '02 Ã¢â‚¬Â¢ Ã¤Â¼ÂÃ¤Â¸Å¡Ã¥ÂÂÃ§Â§Â°', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¤Â¼ÂÃ¤Â¸Å¡Ã¦Ë†â€“Ã¥â€œÂÃ§â€°Å’Ã¥ÂÂÃ§Â§Â°Ã¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â·Ã¥Â¡Â«Ã¥â€ â„¢Ã¥â€œÂÃ§â€°Å’Ã£â‚¬ÂÃ¤Â¼ÂÃ¤Â¸Å¡Ã¦Ë†â€“Ã§Â»â€žÃ§Â»â€¡Ã¥ÂÂÃ§Â§Â°Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Kopi Senja Roastery', defaultValue: 'Studio Dimas' },
        { category: '03 Ã¢â‚¬Â¢ Ã¦Å“ÂÃ¥Å Â¡Ã§Â±Â»Ã¥Å¾â€¹', title: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€šÂ¨Ã©Å“â‚¬Ã¨Â¦ÂÃ§Å¡â€žÃ¦Å“ÂÃ¥Å Â¡Ã¯Â¼Å¡', subtitle: 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¤Â¸â‚¬Ã©Â¡Â¹Ã¤Â¸Â»Ã¨Â¦ÂÃ¦Å“ÂÃ¥Å Â¡Ã¤Â½Å“Ã¤Â¸ÂºÃ¥Â·Â¥Ã¤Â½Å“Ã©â€¡ÂÃ§â€šÂ¹Ã£â‚¬â€š', options: [
          { hotkey: 'A', icon: 'Ã°Å¸Å½Â¨', title: 'Ã¥â€œÂÃ§â€°Å’Ã¤Â¸Å½Ã¦Â â€¡Ã¥Â¿â€”', desc: 'Ã¨Â§â€ Ã¨Â§â€°Ã¨Â¯â€ Ã¥Ë†Â«Ã£â‚¬ÂÃ¥â€œÂÃ§â€°Å’Ã¦Å’â€¡Ã¥Ââ€”Ã¤Â¸Å½Ã¥Å¸ÂºÃ§Â¡â‚¬Ã§Â´Â Ã¦ÂÂ' },
          { hotkey: 'B', icon: 'Ã°Å¸Å’Â', title: 'Ã§Â½â€˜Ã§Â«â„¢Ã¤Â¸Å½Ã¨ÂÂ½Ã¥Å“Â°Ã©Â¡Âµ', desc: 'Ã¥â€œÂÃ¥Âºâ€Ã¥Â¼ÂÃ§Â½â€˜Ã§Â«â„¢Ã¨Â®Â¾Ã¨Â®Â¡Ã¤Â¸Å½Ã¥Â¼â‚¬Ã¥Ââ€˜' },
          { hotkey: 'C', icon: 'Ã°Å¸â€œÂ£', title: 'Ã¥â€ â€¦Ã¥Â®Â¹Ã¤Â¸Å½ campaign', desc: 'Ã¦Å½Â¨Ã¥Â¹Â¿Ã§Â´Â Ã¦ÂÂÃ£â‚¬ÂÃ¥â€ºÂ¾Ã¦â€“â€¡Ã¤Â¸Å½Ã¦â€¢Â°Ã¥Â­â€”Ã¥Â¹Â¿Ã¥â€˜Å ' }
        ], defaultIndex: 0 },
        { category: '04 Ã¢â‚¬Â¢ Ã¤ÂºÂ¤Ã¤Â»ËœÃ§â€ºÂ®Ã¦Â â€¡', title: 'Ã©Â¡Â¹Ã§â€ºÂ®Ã§Å¡â€žÃ¤ÂºÂ¤Ã¤Â»ËœÃ§â€ºÂ®Ã¦Â â€¡Ã¦ËœÂ¯Ã¯Â¼Å¸', subtitle: 'Ã¦Ë†â€˜Ã¤Â»Â¬Ã¤Â¼Å¡Ã¦ÂÂ®Ã¦Â­Â¤Ã¨Â°Æ’Ã¦â€¢Â´Ã©Â¢â€žÃ¤Â¼Â°Ã¥â€™Å’Ã§â€Å¸Ã¤ÂºÂ§Ã¥Â®â€°Ã¦Å½â€™Ã£â‚¬â€š', defaultValue: '2026-12-20' },
        { category: '05 Ã¢â‚¬Â¢ Brief Ã¨Â¯Â¦Ã¦Æ’â€¦', title: 'Ã¨Â¯Â·Ã¦ÂÂÃ¨Â¿Â°Ã¦â€šÂ¨Ã§Å¡â€žÃ©Â¡Â¹Ã§â€ºÂ®Ã©Å“â‚¬Ã¦Â±â€šÃ¯Â¼Å¡', subtitle: 'Ã¨Â¯Â·Ã¨Â¯Â´Ã¦ËœÅ½Ã§â€ºÂ®Ã¦Â â€¡Ã£â‚¬ÂÃ¥Ââ€”Ã¤Â¼â€”Ã£â‚¬ÂÃ©Â£Å½Ã¦Â Â¼Ã¤Â»Â¥Ã¥ÂÅ Ã©Å“â‚¬Ã¨Â¦ÂÃ©ÂÂ¿Ã¥â€¦ÂÃ§Å¡â€žÃ¤Âºâ€¹Ã©Â¡Â¹Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¥â€™â€“Ã¥â€¢Â¡Ã¤ÂºÂ§Ã¥â€œÂÃ¦â€°â€œÃ©â‚¬Â Ã¦Å¾ÂÃ§Â®â‚¬Ã¥â€œÂÃ§â€°Å’Ã¥Â½Â¢Ã¨Â±Â¡...', defaultValue: 'Ã¦Ë†â€˜Ã©Å“â‚¬Ã¨Â¦ÂÃ¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¥â€™â€“Ã¥â€¢Â¡Ã¤ÂºÂ§Ã¥â€œÂÃ¦â€°â€œÃ©â‚¬Â Ã¦Å¾ÂÃ§Â®â‚¬Ã¥â€œÂÃ§â€°Å’Ã¥Â½Â¢Ã¨Â±Â¡Ã¯Â¼Å’Ã¥â€˜Ë†Ã§Å½Â°Ã¦Â¸Â©Ã¦Å¡â€“Ã¨â‚¬Å’Ã§Å½Â°Ã¤Â»Â£Ã§Å¡â€žÃ¦â€žÅ¸Ã¨Â§â€°Ã£â‚¬â€š' },
        { category: '06 Ã¢â‚¬Â¢ Brief Ã©â„¢â€žÃ¤Â»Â¶', title: 'Ã¤Â¸Å Ã¤Â¼Â Ã©â„¢â€žÃ¤Â»Â¶Ã¦Ë†â€“Ã§Â²ËœÃ¨Â´Â´Ã¥Ââ€šÃ¨â‚¬Æ’Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡', subtitle: 'Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨ PDF/Ã¥â€ºÂ¾Ã§â€°â€¡Ã¦â€“â€¡Ã¤Â»Â¶Ã¦Ë†â€“Ã¥Å’â€¦Ã¥ÂÂ«Ã¥Ââ€šÃ¨â‚¬Æ’Ã¥â€ â€¦Ã¥Â®Â¹Ã§Å¡â€ž Drive/Figma Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š', placeholder: 'https://drive.google.com/...' }
      ]
    },
    custom: {
      companyName: 'Ã¨â€¡ÂªÃ©â‚¬â€°Ã¨Â¡Â¨Ã¥Ââ€¢',
      subText: 'Ã¨â€¡ÂªÃ¨Â¡Å’Ã¨Â®Â¾Ã§Â½Â®Ã¦Â â€¡Ã©Â¢ËœÃ£â‚¬ÂÃ§â€ºÂ®Ã§Å¡â€žÃ¥â€™Å’Ã¨Â¡Â¨Ã¥Ââ€¢Ã§Â»â€ Ã¨Å â€š Ã¢â‚¬Â¢ Ã¦â€¢Â°Ã¦ÂÂ®Ã§â€ºÂ´Ã¦Å½Â¥Ã¨Â¿â€ºÃ¥â€¦Â¥ Google Sheet',
      categoryTag: 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦Å¾â€žÃ¥Â»ÂºÃ¥â„¢Â¨',
      categoryLabel: 'Ã¨â€¡ÂªÃ©â‚¬â€°',
      categoryDesc: 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦Â â€¡Ã©Â¢ËœÃ£â‚¬ÂÃ§â€ºÂ®Ã§Å¡â€žÃ¥â€™Å’Ã©â€”Â®Ã©Â¢ËœÃ£â‚¬â€š',
      slug: 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¡Â¨Ã¥Ââ€¢',
      questions: [
        { category: '01 Ã¢â‚¬Â¢ Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦Â â€¡Ã©Â¢Ëœ', title: 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦Â â€¡Ã©Â¢ËœÃ¦ËœÂ¯Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¯Â¼Å¸', subtitle: 'Ã¨Â¯Â¥Ã¦Â â€¡Ã©Â¢ËœÃ¥Â°â€ Ã¦Ë†ÂÃ¤Â¸ÂºÃ¨Â¡Â¨Ã¥Ââ€¢Ã§Å¡â€žÃ¤Â¸Â»Ã¨Â¦ÂÃ¦Â â€¡Ã¨Â¯â€ Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã§Â¤Â¾Ã§Â¾Â¤Ã¦Å Â¥Ã¥ÂÂÃ¨Â¡Â¨', defaultValue: 'Ã¦Ë†â€˜Ã§Å¡â€žÃ¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¡Â¨Ã¥Ââ€¢' },
        { category: '02 Ã¢â‚¬Â¢ Ã¨Â¡Â¨Ã¥Ââ€¢Ã§â€ºÂ®Ã§Å¡â€ž', title: 'Ã¨Â¿â„¢Ã¤Â¸ÂªÃ¨Â¡Â¨Ã¥Ââ€¢Ã§Å¡â€žÃ¤Â¸Â»Ã¨Â¦ÂÃ§â€ºÂ®Ã§Å¡â€žÃ¦ËœÂ¯Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¯Â¼Å¸', subtitle: 'Ã§Â®â‚¬Ã¨Â¦ÂÃ¨Â¯Â´Ã¦ËœÅ½Ã¤Â¸ÂºÃ¤Â»â‚¬Ã¤Â¹Ë†Ã¥Ë†â€ºÃ¥Â»ÂºÃ¥Â®Æ’Ã¤Â»Â¥Ã¥ÂÅ Ã¨Â°ÂÃ¥Âºâ€Ã¥Â¡Â«Ã¥â€ â„¢Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¦â€Â¶Ã©â€ºâ€ Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¥â€™Å’Ã§Â¤Â¾Ã§Â¾Â¤Ã¥ÂÂÃ©Â¦Ë†...', defaultValue: 'Ã¦â€Â¶Ã©â€ºâ€ Ã¥Ââ€šÃ¤Â¸Å½Ã¨â‚¬â€¦Ã¥â€™Å’Ã¥Ââ€”Ã¤Â¼â€”Ã¥ÂÂÃ©Â¦Ë†Ã£â‚¬â€š' },
        { category: '03 Ã¢â‚¬Â¢ Ã¥ÂÂÃ¨Â°Æ’Ã¤ÂºÂºÃ¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼Â', title: 'Ã¥ÂÂ¯Ã¨Ââ€Ã§Â³Â»Ã§Å¡â€žÃ§â€ÂµÃ¨Â¯ÂÃ¥ÂÂ·Ã§Â ÂÃ¯Â¼Å¡', subtitle: 'Ã¤Â»â€¦Ã¤Â½Å“Ã¤Â¸ÂºÃ¦â€¢Â°Ã¦ÂÂ®Ã¦â€˜ËœÃ¨Â¦ÂÃ¤Â¸Â­Ã§Å¡â€žÃ¨Â¾â€¦Ã¥Å Â©Ã¤Â¿Â¡Ã¦ÂÂ¯Ã£â‚¬â€š', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-0000-0000' },
        { category: '04 Ã¢â‚¬Â¢ Ã¤Â½Â¿Ã§â€Â¨Ã¦â€”Â¶Ã©â€”Â´', title: 'Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¦â€”Â¶Ã¥â‚¬â„¢Ã©Å“â‚¬Ã¨Â¦ÂÃ¨Â¿â„¢Ã¤Â¸ÂªÃ¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å¸', subtitle: 'Ã¨Â®Â¾Ã§Â½Â®Ã¨Â¡Â¨Ã¥Ââ€¢Ã§Å¡â€žÃ¥Â¼â‚¬Ã¥Â§â€¹Ã¦â€”Â¥Ã¦Å“Å¸Ã¦Ë†â€“Ã¤Â½Â¿Ã§â€Â¨Ã¦Ë†ÂªÃ¦Â­Â¢Ã¦â€”Â¶Ã©â€”Â´Ã£â‚¬â€š', defaultValue: '2026-12-15' },
        { category: '05 Ã¢â‚¬Â¢ Ã¥â€¦Â¶Ã¤Â»â€“Ã¨Â¯Â¦Ã¦Æ’â€¦', title: 'Ã¦Â·Â»Ã¥Å Â Ã¥â€¦Â¶Ã¤Â»â€“Ã©â€¡ÂÃ¨Â¦ÂÃ§Â»â€ Ã¨Å â€šÃ¯Â¼Å¡', subtitle: 'Ã¥Â¡Â«Ã¥â€ â„¢Ã§Â»â„¢Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã§Å¡â€žÃ§â€°Â¹Ã¥Ë†Â«Ã¨Â¯Â´Ã¦ËœÅ½Ã£â‚¬ÂÃ¦Â â€¡Ã¥â€¡â€ Ã¦Ë†â€“Ã¥Â¤â€¡Ã¦Â³Â¨Ã£â‚¬â€š', placeholder: 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡Ã¨Â¯Â·Ã§â€Â¨Ã¤Â¸Â¤Ã¦Â®ÂµÃ¨Â¯ÂÃ¦ÂÂÃ¨Â¿Â°Ã¦â€šÂ¨Ã§Å¡â€žÃ§Â»ÂÃ¥Å½â€ ...', defaultValue: 'Ã¨Â¯Â·Ã¦Â Â¹Ã¦ÂÂ®Ã¦â€šÂ¨Ã§Å¡â€žÃ¥â€¦Â·Ã¤Â½â€œÃ©Å“â‚¬Ã¦Â±â€šÃ¥Â¡Â«Ã¥â€ â„¢Ã¨Â¯Â´Ã¦ËœÅ½Ã£â‚¬â€š' }
      ]
    }
  }
};

const MAIN_SECTION_IDS = ['top', 'kategori', 'harga', 'faq'];
const INFO_PANEL_IDS = {
  security: 'panel-keamanan',
  how: 'panel-cara',
  demo: 'panel-demo',
  custom: 'panel-custom',
  hrBuilder: 'panel-hr-builder'
};

const ROLE_KEYWORDS = {
  A: ['react', 'node', 'go', 'fullstack', 'frontend', 'backend', 'microservice'],
  B: ['recruitment', 'hr', 'talent', 'people', 'employer', 'kpi', 'culture'],
  C: ['growth', 'marketing', 'ads', 'roas', 'analytics', 'acquisition', 'campaign']
};

const I18N = {
  id: {
    'meta.title': 'iziForm Ã¢â‚¬â€ Form SaaS Multibahasa',
    'brand.tier': 'SaaS Studio',
    'nav.aria': 'Navigasi utama',
    'nav.categories': 'Kategori',
    'nav.security': 'Keamanan',
    'nav.how': 'Cara Pakai',
    'nav.demo': 'Demo',
    'nav.pricing': 'Harga',
    'nav.faq': 'FAQ',
    'panel.back': 'Kembali ke Kategori',
    'panel.demoDesc': 'Pilih alur interaktif di bawah untuk mencoba form dengan data contoh tanpa mengubah pengaturan Sheet Anda.',
    'header.settings': 'Pengaturan Sheet',
    'common.copy': 'Salin',
    'common.copyLink': 'Salin Link',
    'common.close': 'Tutup',
    'common.cancel': 'Batal',
    'common.chooseFile': 'Choose File',
    'lang.label': 'Bahasa',
    'lang.aria': 'Pilih bahasa tampilan',
    'lang.allTiers': 'Bahasa sistem ID / EN / Ã¤Â¸Â­Ã¦â€“â€¡ tersedia untuk semua tier & kedua sisi',
    'controls.display': 'Tampilan',
    'controls.displayAria': 'Buka pengaturan tampilan',
    'controls.theme': 'Aksen UI',
    'controls.font': 'Font',
    'controls.fontAria': 'Pilih font tampilan',
    'theme.silicon': 'Silicon Clean',
    'theme.midnight': 'Midnight Gold',
    'theme.cyber': 'Cyber Neo',
    'theme.terracotta': 'Terracotta',
    'font.jakarta': 'Jakarta Sans (Modern)',
    'font.outfit': 'Outfit (Tech Ceria)',
    'font.space': 'Space Grotesk (Trendy)',
    'font.playfair': 'Playfair (Mewah & Serif)',
    'hero.eyebrow': 'Form berkelas Ã¢â‚¬Â¢ Data otomatis Ã¢â‚¬Â¢ Sheet milik Anda',
    'hero.title': 'Mau bikin form untuk apa hari ini?',
    'hero.desc': 'Ubah pertanyaan yang kaku menjadi pengalaman form yang mewah dan menyenangkan. Setiap jawaban masuk langsung ke Google Sheet akun Anda sendiri.',
    'hero.choose': 'Pilih Kategori',
    'hero.connect': 'Hubungkan Sheet',
    'hero.proofCategories': '<b>7</b> kategori siap pakai',
    'hero.proofInputs': '<b>7</b> tipe input interaktif',
    'hero.proofThemes': '<b>4</b> tema premium',
    'hero.livePreview': 'LIVE PREVIEW',
    'hero.previewKicker': 'REKRUTMEN & LAMARAN KERJA',
    'hero.previewQuestion': 'Siapa nama lengkap Anda?',
    'hero.previewAnswer': 'Nadia Utami',
    'hero.previewOptionA': '<b>A</b> Lead Fullstack',
    'hero.previewOptionB': '<b>B</b> HR Talent Lead',
    'hero.previewOptionC': '<b>C</b> Growth Lead',
    'hero.previewSaved': 'Tersimpan otomatis',
    'hero.chipInteractive': 'Interaktif',
    'hero.chipSheet': 'Google Sheet',
    'categories.eyebrow': 'Pilih Kategori',
    'categories.title': 'Satu kategori, satu alur form yang utuh.',
    'categories.desc': 'Klik kartu untuk membuka form dan langsung masuk ke alur yang dipilih. Termasuk kategori Pilihan Sendiri.',
    'categories.open': 'Buka Form',
    'pricing.startFrom': 'Mulai dari',
    'custom.eyebrow': 'Jalur Custom',
    'custom.title': 'Pilih jalur custom yang paling pas.',
    'custom.desc': 'Custom Sendiri dikerjakan mandiri; Custom Request memakai scope dan estimasi load yang terkunci sejak awal.',
    'custom.options': 'Lihat Opsi Custom',
    'custom.selfLabel': 'Custom Sendiri',
    'custom.selfTitle': 'Dikerjakan mandiri oleh pengguna',
    'custom.selfDesc': 'Pilih level dasar atau kapasitas mandiri yang lebih lengkap tanpa menunggu pengerjaan tim.',
    'custom.free': 'Free (dasar)',
    'custom.selfFreeDesc': 'Struktur field standar, 1 form aktif, dan 50 respon/bulan.',
    'custom.paid': 'Berbayar',
    'custom.selfPaidDesc': 'Field tambahan, kapasitas lebih besar, dan opsi branding mandiri.',
    'custom.requestLabel': 'Custom Request',
    'custom.requestTitle': 'Khusus berbayar dengan scope terkunci sejak awal',
    'custom.requestDesc': 'Cocok saat struktur data atau alur perlu disiapkan tim dengan batas scope yang jelas.',
    'custom.light': 'Ringan',
    'custom.lightDesc': 'Penyesuaian field & struktur kolom Google Sheet terarah.',
    'custom.lightBorder': 'Scope & revisi ringan: 1 putaran terarah.',
    'custom.load': 'Estimasi load',
    'custom.loadLight': '1Ã¢â‚¬â€œ3 hari kerja',
    'custom.complex': 'Kompleks',
    'custom.complexDesc': 'Logika/alur form & struktur data lebih mendalam.',
    'custom.complexBorder': 'Scope terkunci di awal & revisi terarah 2 putaran.',
    'custom.loadComplex': '3Ã¢â‚¬â€œ5 hari kerja / sesuai slot',
    'custom.bordering': 'Batas ruang lingkup',
    'custom.borderNote': 'Perubahan di luar scope yang disepakati akan masuk penyesuaian terpisah.',
    'custom.startSelf': 'Buka Custom Sendiri',
    'custom.preview': 'Pratinjau Form',
    'hr.builderEyebrow': 'HR Builder',
    'hr.builderTitle': 'Susun requirement, portal kandidat langsung menyesuaikan.',
    'hr.builderDesc': 'Atur detail lowongan dan batas requirement. Portal Kandidat otomatis merefleksikan field, badge, dan pertanyaan penyaring.',
    'hr.builderOption': 'Buka HR Builder',
    'hr.companyName': 'Nama perusahaan',
    'hr.companyLogo': 'Logo / foto perusahaan',
    'hr.logoHint': 'Kosongkan untuk memakai inisial otomatis.',
    'hr.logoClear': 'Hapus Logo',
    'hr.sideA': 'Portal HR',
    'hr.sideB': 'Portal Kandidat',
    'hr.companyPresetLabel': 'Preset perusahaan sampel',
    'hr.block.identity': '1. Identitas & Profil Perusahaan',
    'hr.block.overview': '2. Job Overview',
    'hr.block.requirement': '3. Requirement',
    'hr.block.qualification': '4. Qualification',
    'hr.block.screening': '5. Screening Questions & Form Rules',
    'hr.block.benefit': '6. Benefit',
    'hr.block.cardbox': '7. Daftar Cardbox Isian Pelamar',
    'hr.industry': 'Industri / bidang usaha',
    'hr.description': 'Deskripsi singkat perusahaan',
    'hr.website': 'Website resmi',
    'hr.banner': 'Banner header',
    'hr.bannerHint': 'Kosongkan untuk memakai gradasi otomatis.',
    'hr.bannerClear': 'Hapus Banner',
    'hr.uploadDragLogo': 'Tarik logo ke sini',
    'hr.uploadDragBanner': 'Tarik banner ke sini',
    'hr.uploadOrBrowse': 'atau klik untuk memilih file',
    'hr.uploadInvalidType': 'File harus berupa gambar PNG, JPG, WEBP, atau SVG.',
    'hr.uploadTooLarge': 'Ukuran file terlalu besar. Maksimal {size} MB.',
    'hr.uploadReadError': 'Gambar gagal dibaca. Coba file lain.',
    'hr.identityItemsTitle': 'Item detail posisi / profil perusahaan',
    'hr.identityItemsHint': 'Hanya item yang terisi yang tampil di Portal Kandidat dan bisa dihapus.',
    'hr.identityItemLabel': 'Label item',
    'hr.identityItemValue': 'Nilai item',
    'hr.identityItemNew': 'Item baru',
    'hr.identityItemAdd': 'Tambah item detail',
    'hr.identityItemRemove': 'Hapus item',
    'hr.identityItemsEmpty': 'Belum ada item detail tambahan.',
    'hr.roleSummary': 'Ringkasan peran',
    'hr.responsibilities': 'Tanggung jawab utama',
    'hr.jobType': 'Tipe kerja',
    'hr.jobTypeFullTime': 'Full-time',
    'hr.jobTypeContract': 'Contract',
    'hr.jobTypeHybrid': 'Hybrid',
    'hr.jobTypeOnsite': 'On-site',
    'hr.jobTypePartTime': 'Part-time',
    'hr.jobTypeInternship': 'Internship',
    'hr.jobTypeRemote': 'Remote',
    'hr.mustHave': 'Syarat mutlak / wajib',
    'hr.qualification': 'Kualifikasi latar belakang',
    'hr.certification': 'Sertifikasi',
    'hr.plusPoints': 'Nilai plus',
    'hr.matchThreshold': 'Batas kriteria Match Score',
    'hr.uiTemplateLabel': 'Template UI HR',
    'hr.uiPreviewLabel': 'Pratinjau langsung',
    'hr.uiTier': 'Tier',
    'hr.uiTemplate.clean01': 'Free Tier Ã¢â‚¬â€ Netral',
    'hr.uiTemplate.clean02': 'Free Tier Ã¢â‚¬â€ Kertas Simpel',
    'hr.uiTemplate.softDusk': 'Free Tier Ã¢â‚¬â€ Gelap Lembut',
    'hr.uiTemplateSelect': 'Pilih template UI',
    'hr.uiPreviewLarge': 'Preview besar',
    'hr.uiPreviewLargeTitle': 'Pratinjau template UI',
    'hr.uiApplyPortal': 'Terapkan ke Portal Kandidat',
    'hr.uiPreviewTagline': 'Tampilan portal kandidat mengikuti template yang dipilih.',
    'hr.capabilityFree': 'Free: form standar & dokumen dasar Ã¢â‚¬Â¢ tanpa auto-fill CV atau skor kecocokan Ã¢â‚¬Â¢ template dasar Ã¢â‚¬Â¢ Bahasa Indonesia',
    'hr.capabilityPro': 'Pro: auto-fill CV ringkas Ã¢â‚¬Â¢ kecocokan Tinggi/Sedang/Rendah Ã¢â‚¬Â¢ rekap terstruktur Ã¢â‚¬Â¢ template Pro Ã¢â‚¬Â¢ output bahasa Google Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.capabilityBusiness': 'Business: screening menyeluruh Ã¢â‚¬Â¢ seleksi lanjutan Ã¢â‚¬Â¢ semua template termasuk Veilo Ã¢â‚¬Â¢ output bahasa Google Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.templateAccess': 'Akses template: {tier}',
    'hr.templateLocked': 'Template {tier} memerlukan paket {tier}. Pilih paket tersebut untuk membukanya.',
    'hr.templateLockedOption': 'Terkunci Ã¢â‚¬Â¢ {tier}',
    'hr.uiTemplate.pro01': 'Pro Ã¢â‚¬â€ Warm Editorial Batik Accent',
    'hr.uiTemplate.pro02': 'Pro Ã¢â‚¬â€ Crisp Studio Frame',
    'hr.uiTemplate.pro03': 'Pro Ã¢â‚¬â€ Soft Executive Heritage',
    'hr.uiTemplate.business01': 'Business Tier Ã¢â‚¬â€ Obsidian Executive',
    'hr.uiTemplate.business02': 'Business Tier Ã¢â‚¬â€ Ivory & Champagne Atelier',
    'hr.uiTemplate.business03': 'Business Tier Ã¢â‚¬â€ Nordic Slate & Cobalt',
    'hr.uiTemplate.business04': 'Business Tier Ã¢â‚¬â€ Veilo',
    'hr.veiloLineTwo': 'Karier yang jelas, langkah yang percaya diri.',
    'hr.veiloLineThree': 'Tumbuh bersama tim yang tepat.',
    'hr.fontPairLabel': 'Font pairing Portal Kandidat',
    'hr.fontPairTemplate': 'Ikuti template',
    'hr.fontPairEditorial': 'Fraunces + Plus Jakarta Sans',
    'hr.fontPairStudio': 'Space Grotesk + Inter',
    'hr.fontPairExecutive': 'Playfair Display + Outfit',
    'hr.fontPairHeritage': 'Cormorant Garamond + DM Sans',
    'hr.fontPairLocked': 'Terkunci pada Free',
    'portal.applyNow': 'Lamar Sekarang',
    'portal.aboutCompany': 'Tentang Perusahaan',
    'portal.jobOverview': 'Ringkasan Posisi',
    'portal.jobInfoBlockTitle': 'Informasi Posisi & Kualifikasi',
    'portal.jobFactsTitle': 'Informasi Posisi',
    'portal.qualificationFactsTitle': 'Kualifikasi & Screening',
    'portal.requirements': 'Requirement',
    'portal.qualifications': 'Qualification',
    'portal.industryLabel': 'Industri',
    'portal.websiteLabel': 'Website',
    'portal.responsibilitiesLabel': 'Tanggung jawab',
    'portal.jobTypeLabel': 'Tipe kerja',
    'portal.mustHaveLabel': 'Syarat wajib',
    'portal.educationLabel': 'Pendidikan',
    'portal.certificationLabel': 'Sertifikasi',
    'portal.plusPointsLabel': 'Nilai plus',
    'portal.cvDropTitle': 'Tarik & lepas CV PDF di sini',
    'portal.cvDropHint': 'atau klik untuk memilih berkas Ã¢â‚¬Â¢ auto-fill otomatis',
    'portal.cvDropHintFree': 'atau klik untuk memilih berkas Ã¢â‚¬Â¢ unggah dokumen dasar',
    'portal.cvDragActive': 'Lepaskan untuk memindai CV',
    'portal.applicationPanel': 'Formulir Lamaran',
    'portal.companyLabel': 'Perusahaan',
    'portal.companyProfile': 'Profil Perusahaan',
    'portal.positionApplied': 'Posisi yang dilamar',
    'portal.workLocation': 'Lokasi / tipe kerja',
    'hr.templateLabel': 'Template posisi cepat',
    'hr.templateTech': 'Teknologi',
    'hr.templatePeople': 'HR / People',
    'hr.templateGrowth': 'Growth',
    'hr.templateCustom': 'Custom',
    'hr.position': 'Nama posisi',
    'hr.location': 'Domisili / lokasi kerja',
    'hr.minYears': 'Minimal tahun pengalaman',
    'hr.skills': 'Skill / tools utama',
    'hr.education': 'Pendidikan / sertifikasi / portofolio',
    'hr.salary': 'Ekspektasi gaji',
    'hr.notice': 'Notice period',
    'hr.screening': 'Pertanyaan penyaring',
    'hr.previewTitle': 'Pratinjau rekap Google Sheet HR',
    'hr.previewDesc': 'Kolom ini yang masuk ke Sheet HR, termasuk kecocokan dan status seleksi kandidat.',
    'hr.sheetColumns': 'Kolom Sheet',
    'hr.statusLabel': 'Status seleksi',
    'hr.statusNew': 'Baru Masuk',
    'hr.statusShortlist': 'Shortlist',
    'hr.statusInterview': 'Interview',
    'hr.statusAccepted': 'Diterima',
    'hr.statusRejected': 'Ditolak',
    'hr.matchStatus': 'Status kecocokan',
    'hr.statusHint': 'Klik status untuk menyaring kandidat dan menandai kandidat terakhir; status ini ikut tersimpan ke Sheet HR.',
    'hr.recapGuideTitle': 'Panduan kolom rekap',
    'hr.recapGuideHint': 'Kolom mengikuti field yang aktif di cardbox. Sel kosong ditampilkan sebagai "-".',
    'hr.colCandidateHint': 'Identitas dan kontak kandidat dari jawaban Portal Kandidat.',
    'hr.matchStatusHint': 'Tingkat kecocokan CV: Tinggi, Sedang, atau Rendah, lengkap dengan skor bila tersedia.',
    'hr.colSelectionHint': 'Status seleksi terpilih; berubah saat HR menekan pill status.',
    'hr.colBenefitHint': 'Benefit yang diisi HR di pengaturan posisi; kosong berarti Belum diisi.',
    'hr.colCustomHint': 'Jawaban untuk kolom tambahan buatan HR yang tampil di cardbox.',
    'hr.colDocumentsHint': 'Tautan atau nama berkas CV dan surat lamaran dari Google Drive HR.',
    'hr.colScreeningDetail': 'Screening lanjutan',
    'hr.colScreeningDetailHint': 'Jawaban screening lanjutan dan catatan seleksi khusus Business.',
    'hr.noCandidateHint': 'Belum ada pengiriman dari Portal Kandidat. Bagikan link portal untuk melihat baris contoh di sini.',
    'hr.noCandidateForStatus': 'Belum ada kandidat dengan status {status}.',
    'hr.priceDesc': 'Akses builder + portal kandidat sekali pakai.',
    'hr.pricingTitle': 'Pro',
    'hr.accordionJobDetails': 'Detail Posisi & Profil Perusahaan',
    'hr.accordionFormSettings': 'Pengaturan Form & Dokumen Pelamar',
    'hr.accordionUiTemplate': 'Tampilan UI, Font & Template',
    'hr.packageFreeChip': 'Free aktif',
    'hr.packageFreeSwitch': 'Ganti ke Free',
    'hr.packageSelect': 'Pilih',
    'hr.packageFreeLabel': 'Free',
    'hr.packageFreeSummary': '1 form aktif Ã‚Â· 50 respon/bulan Ã‚Â· Google Sheet milik HR Ã‚Â· watermark iziForm.',
    'hr.starterName': 'Pro Tier',
    'hr.packageDraft': 'Paket belum diaktivasi',
    'hr.packageActive': 'Paket aktif',
    'hr.packageActiveTier': 'Paket aktif Ã‚Â· {tier}',
    'hr.packageSelectedTier': '{tier} Tier Ã‚Â· Dipilih',
    'hr.packageSelectedPending': 'Menunggu pembayaran Ã¢â‚¬â€ ringkasan form tetap bisa dibuka.',
    'hr.packageReady': 'Form HR siap digunakan',
    'hr.packageChange': 'Ubah paket',
    'hr.packageContinue': 'Lanjutkan paket ini',
    'hr.packageContinueCheckout': 'Lanjutkan ke setup HR',
    'hr.packageModalEyebrow': 'Setup Paket HR',
    'hr.packageModalTitle': 'Setup {tier} Tier',
    'hr.packageModalDesc': 'Periksa ringkasan paket dan tujuan penyimpanan sebelum form HR dinyatakan siap.',
    'hr.packageCompany': 'Nama Perusahaan',
    'hr.packageCompanyPlaceholder': 'Nama perusahaan sesuai data HR',
    'hr.packageEmail': 'Email Penyimpanan / HR',
    'hr.packageEmailPlaceholder': 'nama@email.com',
    'hr.packageEmailHint': 'Email Google pemilik Google Sheet dan Google Drive HR.',
    'hr.packageSheetConfirm': 'Google Sheet HR dipakai sebagai tujuan rekap',
    'hr.packageDriveConfirm': 'Google Drive HR dipakai untuk CV & surat lamaran',
    'hr.packageNotes': 'Catatan opsional',
    'hr.packageNotesPlaceholder': 'Contoh: kebutuhan kolom tambahan atau catatan tim',
    'hr.packageConfirm': 'Konfirmasi & Selesaikan Form',
    'hr.packageErrorCompany': 'Nama perusahaan wajib diisi.',
    'hr.packageErrorEmail': 'Email HR tidak valid.',
    'hr.packageErrorStorage': 'Konfirmasi Google Sheet dan Google Drive HR terlebih dahulu.',
    'hr.packageSuccessTitle': 'Setup HR selesai',
    'hr.packageSuccessDesc': 'Paket aktif dan form HR siap digunakan.',
    'hr.packageReceiptPlan': 'Paket terpilih',
    'hr.packageReceiptName': 'Nama perusahaan',
    'hr.packageReceiptEmail': 'Email HR',
    'hr.packageReceiptStorage': 'Tujuan penyimpanan',
    'hr.packageReceiptStorageValue': 'Google Sheet HR + Google Drive HR',
    'hr.packageReceiptNotes': 'Catatan',
    'hr.packageDone': 'Selesai',
    'hr.finishCta': 'Simpan & Tinjau Form',
    'hr.packageViewFinishing': 'Lihat Ringkasan & Tindak Lanjut',
    'hr.finishingEyebrow': 'Tahap Akhir HR',
    'hr.finishingTitle': 'Ringkasan & tindak lanjut setup HR',
    'hr.finishingDesc': 'Periksa hasil konfigurasi sebelum membuka portal kandidat atau menyalin ringkasan.',
    'hr.finishingReady': 'Siap Pakai',
    'hr.finishingDraft': 'Belum Selesai',
    'hr.finishingPackage': 'Paket & pembayaran',
    'hr.finishingPaymentConfirmed': 'Aktif Ã‚Â· pembayaran terkonfirmasi',
    'hr.finishingPaymentFree': 'Aktif Ã‚Â· tanpa pembayaran',
    'hr.finishingPaymentPending': 'Menunggu pembayaran',
    'hr.finishingPaymentStatus': 'Status pembayaran',
    'hr.finishingRole': 'Posisi & perusahaan',
    'hr.finishingFields': 'Field pelamar',
    'hr.finishingFieldsCount': '{visible} dari {total} field tampil Ã‚Â· {custom} kolom tambahan Ã‚Â· {required} wajib',
    'hr.finishingAppearance': 'Template & font',
    'hr.finishingStorage': 'Tujuan penyimpanan HR',
    'hr.finishingSheetDetail': '1 Google Sheet milik HR Ã‚Â· Rekap Kandidat, Screening, Detail',
    'hr.finishingDriveDetail': 'Google Drive milik HR Ã‚Â· CV & surat lamaran',
    'hr.finishingPreview': 'Lihat Portal Pelamar',
    'hr.finishingCopy': 'Salin Link Form',
    'hr.finishingBack': 'Kembali ke Pengaturan HR',
    'hr.finishingNoteDraft': 'Lanjutkan konfirmasi paket agar status Siap Pakai dan link siap dibagikan.',
    'hr.finishingFreeTierDesc': 'Paket gratis siap dipakai Ã¢â‚¬â€ form HR & portal kandidat dapat langsung digunakan.',
    'hr.finishingCopied': 'Ringkasan HR dan link portal disalin.',
    'hr.finishingCopyFailed': 'Clipboard tidak tersedia. Link portal: {url}',
    'hr.finishingSummaryTitle': 'Ringkasan Setup HR',
    'hr.finishingPortalLink': 'Link portal',
    'hr.cardboxAlignment': 'Cardbox mengikuti {plan} Ã‚Â· {capability}',
    'hr.sheetIntegrationTitle': 'Kesiapan Google Sheet HR',
    'hr.sheetIntegrationHint': 'Atur endpoint Apps Script dan akun Google HR. Link pelamar membawa pengaturan ini agar submission masuk ke Sheet Anda. Untuk Pro/Business, pilih bahasa output Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡).',
    'hr.sheetEmailLabel': 'Email akun Google HR',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet endpoint',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'hr.sheetDriveLabel': 'Folder Google Drive HR (opsional)',
    'hr.sheetOutputLanguageLabel': 'Bahasa output Google Sheet pelamar',
    'hr.sheetOutputLanguageHint': 'Fitur bahasa output Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡) tersedia di paket Pro & Business. Bahasa sistem tetap tersedia untuk semua tier & kedua sisi.',
    'hr.sheetOutputLanguageLocked': 'Tersedia di Pro/Business',
    'hr.sheetTest': 'Tes Koneksi',
    'hr.sheetSave': 'Simpan Integrasi',
    'hr.sheetTabsTitle': 'Struktur tab Google Sheet',
    'hr.sheetTabsHint': 'Kolom otomatis menyesuaikan paket aktif dan cardbox yang tampil. Label output Sheet bisa memakai bahasa ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ pada paket Pro/Business.',
    'hr.sheetStatusIdle': 'Belum diuji. Endpoint kosong berarti mode simulasi.',
    'hr.sheetStatusReady': 'Tersambung Ã‚Â· {message}',
    'hr.sheetStatusFailed': 'Endpoint tersimpan, tetapi tes gagal: {message}',
    'hr.finishingLinkLabel': 'Link portal pelamar (siap dibagikan)',
    'hr.finishingLinkHint': 'Link ini membawa posisi, pertanyaan, bahasa sistem, template, dan integrasi Sheet HR. Bahasa output Sheet pelamar mengikuti paket & pengaturan HR.',
    'hr.finishingCopyLink': 'Salin Link Pelamar',
    'hr.finishingOpenLink': 'Buka Link',
    'hr.finishingLinkReady': 'Link siap dipakai di tab atau perangkat lain.',
    'hr.finishingLinkCopied': 'Link pelamar disalin.',
    'hr.finishingLinkCopyFailed': 'Gagal menyalin otomatis. Salin manual dari kolom link.',
    'hr.packageBadgeDraft': 'Paket: belum aktif',
    'hr.packageBadgeActive': '{plan} Tier - Aktif',
    'hr.tierFreeLabel': 'Free Tier',
    'hr.tierFreeCta': 'Free Tier, Continue',
    'hr.tierProCta': 'Pro Tier',
    'hr.tierBusinessCta': 'Business Tier',
    'hr.tierProNote': 'Mohon untuk menyelesaikan pembayaran Pro agar paket aktif dan form HR siap dipakai.',
    'hr.tierBusinessNote': 'Mohon untuk menyelesaikan pembayaran Business agar paket aktif dan form HR siap dipakai.',
    'hr.tierProPaymentCta': 'Pro Ã¢â‚¬â€ Lanjut Pembayaran',
    'hr.tierBusinessPaymentCta': 'Business Ã¢â‚¬â€ Lanjut Pembayaran',
    'hr.templatePaymentRequired': 'Template {template} membutuhkan paket {tier} Tier. Silakan selesaikan pembayaran untuk menggunakannya.',
    'hr.packageStorageStatus': 'Status Storage HR',
    'hr.packageSheetReady': 'Google Sheet HR: aktif',
    'hr.packageSheetPending': 'Google Sheet HR: belum diisi',
    'hr.packageDriveReady': 'Google Drive HR: aktif',
    'hr.packageDrivePending': 'Google Drive HR: belum diisi',
    'hr.benefit': 'Benefit / tunjangan',
    'hr.benefitPlaceholder': 'Contoh: BPJS, asuransi, flexible working, learning budget',
    'hr.benefitHint': 'Kosongkan untuk menyembunyikan bagian Benefit di portal kandidat.',
    'hr.noBenefit': 'Belum diisi',
    'hr.customFieldsTitle': 'Kolom tambahan pelamar',
    'hr.customFieldsDesc': 'Tambah field di luar standar; tampil otomatis di Portal Kandidat dan rekap Sheet HR.',
    'hr.customFieldNew': 'Kolom baru',
    'hr.customFieldLabel': 'Nama label kolom',
    'hr.customFieldType': 'Jenis input',
    'hr.customFieldTypeText': 'Input teks',
    'hr.customFieldTypeNote': 'Catatan panjang',
    'hr.customFieldRequired': 'Wajib diisi',
    'hr.customFieldAdd': 'Tambah kolom',
    'hr.customFieldRemove': 'Hapus',
    'hr.customFieldsEmpty': 'Belum ada kolom tambahan.',
    'hr.cardboxReset': 'Reset tampilan',
    'hr.cardboxDesc': 'Semua cardbox yang diisi pelamar di Portal Kandidat, lengkap dengan status tampil, wajib/opsional, sumber field, dan hubungannya dengan rekap Google Sheet HR.',
    'hr.cardboxFootnote': 'Perubahan di sini langsung diterapkan ke cardbox Portal Kandidat dan payload Sheet HR. Status wajib CV tetap mengikuti Bagian 5.',
    'hr.cardboxCount': '{visible} dari {total} cardbox tampil di Portal Kandidat',
    'hr.cardboxVisible': 'Tampil di Portal Kandidat',
    'hr.cardboxHidden': 'Disembunyikan',
    'hr.cardboxSourceStandard': 'Field standar HR',
    'hr.cardboxSourceCustom': 'Kolom kustom HR',
    'hr.cardboxSheetIncluded': 'Masuk rekap & Sheet',
    'hr.cardboxSheetExcluded': 'Tidak masuk Sheet',
    'hr.cardboxCvRule': 'diatur di Bagian 5',
    'hr.cardboxShow': 'Tampil',
    'hr.cardboxAtLeastOne': 'Minimal satu cardbox harus tetap tampil di Portal Kandidat.',
    'hr.cardboxResetDone': 'Status cardbox dikembalikan ke pengaturan awal',
    'hr.cardboxItemsTitle': 'Item tambahan buatan HR',
    'hr.cardboxAddItem': 'Tambah item',
    'hr.cardboxEdit': 'Atur',
    'hr.cardboxDelete': 'Hapus',
    'hr.cardboxCoverRule': 'diatur di dalam cardbox ini',
    'hr.coverLetterTitle': 'Upload Surat Lamaran',
    'hr.coverLetterDesc': 'Aktifkan cardbox unggah surat lamaran di Portal Kandidat. Berkas atau tautan Google Drive ikut masuk ke 1 Google Sheet dan Drive HR.',
    'hr.coverLetterEnabled': 'Aktifkan upload surat lamaran',
    'hr.coverLetterRequired': 'Wajib unggah surat lamaran',
    'hr.coverLetterHint': 'Saat nonaktif, cardbox surat lamaran tidak tampil di Portal Kandidat dan tidak masuk rekap.',
    'hr.coverLetterUploadHint': 'Pilih berkas dari perangkat Anda atau tempel tautan Google Drive surat lamaran di atas.',
    'hr.additionalQuestions': 'INFORMASI TAMBAHAN',
    'hr.customFieldInputPlaceholder': 'Tulis jawaban Anda',
    'hr.customFieldNotePlaceholder': 'Tulis jawaban Anda dengan detail',
    'hr.colBenefit': 'Benefit',
    'hr.colCustom': 'Kolom tambahan',
    'hr.colDocuments': 'Dokumen',
    'hr.docCv': 'CV',
    'hr.docCover': 'Surat lamaran',
    'hr.benefitPortal': 'Portal lamaran Portal Kandidat aktif',
    'hr.benefitCv': 'Auto-fill PDF CV + kecocokan Tinggi/Sedang/Rendah',
    'hr.benefitSheet': 'Rekap 1 Google Sheet HR + output bahasa pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.benefitMultiRole': 'Multi-posisi & tim HR',
    'hr.benefitBusinessTemplate': 'Template portal karier Business',
    'hr.benefitFilter': 'Rekap & penyaringan kandidat + output bahasa Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.noCandidate': 'Belum ada kandidat masuk. Kirim link portal untuk mulai menerima lamaran.',
    'hr.colCandidate': 'Kandidat',
    'hr.colMatch': 'Kecocokan',
    'hr.colSelection': 'Seleksi',
    'portal.eyebrow': 'Portal Kandidat',
    'portal.title': 'Lamaran Anda, jelas dan terstruktur.',
    'portal.progress': 'Progres lamaran',
    'portal.cvTitle': 'CV PDF',
    'portal.cvDesc': 'Auto-fill data & indikator kecocokan ringkas.',
    'portal.cvReady': 'CV terbaca',
    'portal.cvEmpty': 'Belum ada CV diunggah',
    'portal.jumpCv': 'Isi CV',
    'portal.requirementLabel': 'Requirement posisi',
    'portal.matchLabel': 'Kecocokan',
    'cv.levelHigh': 'Tinggi',
    'cv.levelMedium': 'Sedang',
    'toast.hrTemplate': 'Template diterapkan',
    'toast.hrStatus': 'Status seleksi diperbarui',
    'showcase.hrBuilderTitle': 'Alur HR Builder',
    'showcase.hrBuilderDesc': 'Requirement HR otomatis tercermin di portal kandidat.',
    'sync.eyebrow': 'Google Account & Sheet Sync',
    'sync.title': 'Data Anda, Sheet Anda sendiri.',
    'sync.desc': 'Hubungkan email Google dan webhook Google Sheet Anda. Setiap submission dikirim sebagai payload JSON langsung ke sheet milik masing-masing pengguna.',
    'sync.googleEmail': 'Email Google',
    'sync.sheetWebhook': 'Sheet Webhook',
    'sync.webhookUrl': 'Google Sheet Webhook URL',
    'sync.gform': 'Link Google Form',
    'sync.gformOptional': 'Link Google Form (opsional)',
    'sync.emailPlaceholder': 'nama@email.com',
    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'sync.gformPlaceholder': 'https://docs.google.com/forms/d/e/.../viewform',
    'sync.save': 'Simpan Koneksi',
    'sync.ownership': 'iziForm tidak menyimpan salinan permanen jawaban Anda. Sheet tetap berada di bawah akun dan kontrol Anda sendiri.',
    'sync.driveFolder': 'Folder Google Drive HR (opsional)',
    'sync.drivePlaceholder': 'https://drive.google.com/drive/folders/...',
    'sync.driveHint': 'Tautan folder ikut dalam payload dokumen agar Apps Script HR menyimpan CV & surat lamaran ke Drive Anda.',
    'sync.note': 'iziForm tidak meminta kata sandi Google. Cukup email untuk identitas akun dan URL webhook Apps Script yang Anda buat sendiri.',
    'sync.notConnected': 'Belum terhubung',
    'sync.googleFilled': 'Email terisi',
    'sync.googleEmpty': 'Belum diisi',
    'sync.sheetFilled': 'Webhook aktif',
    'sync.sheetEmpty': 'Belum diisi',
    'sync.hintReady': 'Status: webhook aktif Ã¢â‚¬â€ submission dikirim ke Sheet Anda.',
    'sync.hintSimulated': 'Status: webhook belum diisi Ã¢â‚¬â€ submission berjalan dalam mode simulasi lokal.',
    'sync.pasteActive': 'Webhook: aktif',
    'sync.pasteSimulated': 'Webhook: belum diisi (mode simulasi)',
    'sync.headerConnected': 'Google & Sheet terhubung',
    'sync.headerEmailOnly': 'Email Google terhubung',
    'sync.headerSheetOnly': 'Sheet terhubung',
    'sync.sendSimulated': 'Webhook belum diisi Ã¢â‚¬â€ data tersimpan sebagai simulasi lokal.',
    'sync.sendOk': 'Data JSON berhasil dikirim ke webhook Google Sheet.',
    'sync.sendHttpError': 'Gagal mengirim ke webhook (HTTP {status}).',
    'sync.sendUnreachable': 'Webhook tidak dapat dijangkau Ã¢â‚¬â€ periksa URL atau CORS.',
    'security.eyebrow': 'Keamanan Data',
    'security.title': 'Data tetap milik Anda, dari awal sampai akhir.',
    'security.desc': 'Alurnya sederhana dan transparan: jawaban dikirim langsung dari browser ke webhook Google Sheet yang Anda pasang sendiri.',
    'security.directTitle': 'Langsung ke Sheet Anda',
    'security.directDesc': 'Payload JSON dikirim ke URL webhook milik Anda. Tidak ada penyimpanan pusat yang tersembunyi di iziForm.',
    'security.controlTitle': 'Akses di tangan Anda',
    'security.controlDesc': 'Anda menentukan siapa yang bisa melihat atau mengubah Sheet, serta kapan akses dicabut.',
    'security.clearTitle': 'Transparan & dapat diaudit',
    'security.clearDesc': 'Setiap submission menampilkan status pengiriman. Jika webhook kosong, iziForm menyebutnya sebagai simulasi lokal.',
    'security.strip': 'Semua kategori memakai prinsip yang sama: email untuk identitas, webhook untuk penyimpanan, kontrol penuh di tangan Anda.',
    'how.eyebrow': 'Cara Penggunaan',
    'how.title': 'Tiga langkah dari ide ke Sheet terisi.',
    'how.desc': 'Tidak perlu coding, tidak perlu desain ulang. Cukup pilih, hubungkan, dan bagikan.',
    'how.step1Title': 'Pilih Kategori',
    'how.step1Desc': 'Pilih rekrutmen, event, pesanan, kelas, survei, brief, atau buat kategori Pilihan Sendiri.',
    'how.step2Title': 'Hubungkan Email & Sheet',
    'how.step2Desc': 'Isi email Google dan webhook Apps Script agar jawaban masuk ke sheet akun Anda.',
    'how.step3Title': 'Bagikan Link & Pantau Sheet',
    'how.step3Desc': 'Salin tautan unik kategori, lalu pantau setiap jawaban langsung di Google Sheet.',
    'showcase.eyebrow': 'Showcase Gallery',
    'showcase.title': 'Lihat hasilnya, bukan cuma bayangkan.',
    'showcase.desc': 'Kartu demo di bawah membuka alur form asli dengan data contoh.',
    'showcase.demoLabel': 'Demo Interaktif',
    'showcase.recruitTitle': 'Alur Lamaran Kerja',
    'showcase.recruitDesc': 'Identitas kandidat, PDF CV, dan indikator kecocokan.',
    'showcase.eventTitle': 'Pendaftaran Event',
    'showcase.eventDesc': 'Pilih jarak lomba dan konfirmasi e-tiket.',
    'showcase.surveyTitle': 'Survei Pelanggan',
    'showcase.surveyDesc': 'Rating, masukan, dan ringkasan otomatis.',
    'pricing.eyebrow': 'Harga',
    'pricing.title': 'Bayar sekali, langsung pakai.',
    'pricing.desc': 'Bahasa sistem ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ tersedia di semua paket & kedua sisi. Paket Pro/Business menambah output bahasa di Google Sheet pelamar. Data tetap masuk ke Google Sheet akun Anda sendiri.',
    'pricing.compactNote': 'Sekali pakai tanpa langganan Ã‚Â· Free tetap tersedia',
    'pricing.singlePass': 'Sekali Pakai',
    'pricing.promoBadge': 'PROMO NEW LAUNCHING',
    'pricing.perForm': '/form',
    'pricing.perProject': '/proyek',
    'pricing.freeRibbon': 'PAKET AWAL',
    'pricing.free': 'Free',
    'pricing.freeScope': 'PAKET AWAL',
    'pricing.freeNote': 'Untuk mencoba dan kebutuhan personal.',
    'pricing.freeBenefit1': '1 Form Aktif',
    'pricing.freeBenefit2': '50 respon/bulan',
    'pricing.freeBenefit3': 'Tersambung ke Google Sheet',
    'pricing.freeBenefit4': 'Watermark iziForm',
    'pricing.freeCta': 'Mulai Gratis',
    'pricing.proRibbon': 'Pro',
    'pricing.pro': 'Pro',
    'pricing.proBenefit1': 'Respon Tanpa Batas',
    'pricing.proBenefit2': 'Hapus Watermark iziForm',
    'pricing.proBenefit3': 'PDF CV Auto-Fill',
    'pricing.proBenefit4': 'Semua Tipe Input',
    'pricing.proBenefit5': 'Branding Kustom',
    'pricing.choosePro': 'Pilih Pro',
    'pricing.businessRibbon': 'Business',
    'pricing.business': 'Business',
    'pricing.businessBenefit1': 'Semua Fitur PRO + AI Candidate Match Score & Ranking',
    'pricing.businessBenefit2': 'Akses Multi-Admin/Tim',
    'pricing.businessBenefit3': 'Multi-Form 1 Proyek',
    'pricing.businessBenefit4': 'Prioritas Support',
    'pricing.chooseBusiness': 'Pilih Business',
    'payment.aria': 'Pilih metode pembayaran dan mata uang',
    'payment.idr': 'QRIS Ã‚Â· IDR',
    'payment.usd': 'Global Ã‚Â· USD',
    'checkout.eyebrow': 'Checkout Paket',
    'checkout.title': 'Pilih metode pembayaran',
    'checkout.desc': 'Ringkasan paket terpilih dan harga sesuai kurs aktif. Anda bisa mengganti metode di sini.',
    'checkout.webDesc': 'Lanjutkan pembayaran Global / USD melalui halaman checkout.',
    'checkout.webCta': 'Lanjutkan ke Web ($)',
    'toast.paymentMethod': 'Metode pembayaran: {name}',
    'qris.paymentEyebrow': 'Pembayaran QRIS',
    'qris.paymentTitle': 'Bayar paket iziForm',
    'qris.paymentDesc': 'Scan kode QRIS, transfer sesuai nominal, lalu konfirmasi. Bukti transfer opsional dan hanya disimpan di browser Anda.',
    'qris.paymentSummary': 'Ringkasan Pembayaran',
    'qris.paymentMerchant': 'Merchant / QMID',
    'qris.merchantFallback': 'IZIFORM-QRIS',
    'qris.proofLabel': 'Bukti transfer (opsional)',
    'qris.transferHint': 'Jika QRIS belum dipasang, atur gambar kode QRIS melalui menu Dukung Kami terlebih dahulu.',
    'qris.confirm': 'Saya sudah transfer',
    'toast.qrisPaymentConfirmed': 'Konfirmasi diterima untuk {plan}. Cek Google Sheet Anda setelah pembayaran diverifikasi.',
    'toast.qrisProofSaved': 'Bukti transfer dipilih: {name}',
    'toast.qrisMerchantSaved': 'Merchant QRIS tersimpan.',
    'support.aria': 'Pilih metode dukungan',
    'support.qris': 'QRIS (IDR)',
    'support.web': 'Web / Global ($)',
    'support.webDesc': 'Dukung kami lewat halaman Web / Global dengan kartu atau metode pembayaran internasional.',
    'support.webCta': 'Dukung via Web ($)',
    'support.webHint': 'Tautan ini adalah placeholder checkout sampai tautan pembayaran final tersedia.',
    'toast.supportMethod': 'Metode dukungan: {name}',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Pertanyaan yang paling sering ditanyakan.',
    'faq.q1': 'Apakah data tersimpan di Google Sheet saya sendiri?',
    'faq.a1': 'Ya. Anda menentukan sendiri email Google dan URL webhook Sheet. iziForm hanya mengirim payload JSON ke webhook tersebut saat responden menekan submit.',
    'faq.q2': 'Apakah perlu tahu coding untuk memakainya?',
    'faq.a2': 'Tidak. Pilih kategori, isi email dan webhook, lalu bagikan tautan. Tampilan form dan alur pertanyaannya sudah disiapkan.',
    'faq.q3': 'Bagaimana jika webhook belum diisi?',
    'faq.a3': 'Form tetap bisa dicoba. Submission akan berstatus simulasi lokal sampai Anda menyimpan webhook Google Sheet yang aktif.',
    'faq.q4': 'Bisakah mengganti tema dan bahasa?',
    'faq.a4': 'Bisa. Bahasa sistem ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ tersedia sejak awal untuk semua tier dan kedua sisi. Fitur bahasa output di Google Sheet pelamar (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡) tersedia pada paket Pro dan Business.',
    'faq.q5': 'Apa bedanya Pro dan Business?',
    'faq.a5': 'Pro fokus pada satu form atau satu batch. Business untuk tim serta kampanye/event besar, dengan multi-form, kolaborasi tim, dan kerapian operasional.',
    'faq.q6': 'Apakah Free benar-benar tetap tersedia?',
    'faq.a6': 'Ya. Free adalah paket awal tanpa biaya dan tetap tersedia saat Anda memilih paket Sekali Pakai untuk Pro atau Business.',
    'faq.q7': 'Apakah CV PDF dibaca di perangkat saya?',
    'faq.a7': 'Ya. Upaya pembacaan PDF dilakukan di browser. Jika teks tidak dapat diekstrak, iziForm menampilkan fallback agar data pelamar tetap bisa diisi manual.',
    'sim.badge': 'Mode Simulasi',
    'sim.desc': 'Data contoh sudah diisi. Anda bisa mengubahnya, lalu jalankan sampai selesai.',
    'sim.finish': 'Jalankan Sampai Selesai',
    'form.back': 'Kembali ke Dashboard',
    'form.backShort': 'Dashboard',
    'form.active': 'Form aktif:',
    'form.change': 'Ganti Kategori',
    'form.bannerAlt': 'Brand Banner',
    'form.ribbonTitle': 'Official Career Portal',
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia Ã¢â‚¬Â¢ Talent Acquisition 2026',
    'form.open': 'Open Registration',
    'form.verified': 'Terverifikasi',
    'form.previous': 'Sebelumnya',
    'form.required': 'Wajib',
    'form.optional': 'Opsional',
    'form.continue': 'Lanjutkan',
    'form.submit': 'Kirim ke Google Sheet',
    'form.finishApplication': 'Selesaikan & Kirim Lamaran',
    'form.hint': 'Pilih kartu atau tekan',
    'form.questionCounter': 'Pertanyaan {current} dari {total}',
    'form.ratingSelect': 'Pilih rating',
    'form.noDocument': 'Belum ada dokumen dipilih',
    'form.linkPrefix': 'Link: {value}',
    'footer.desc': 'Form berkelas, data tetap di Google Sheet Anda.',
    'footer.copy': 'Ã‚Â© 2026 iziForm. Dibuat untuk form yang lebih manusiawi.',
    'modal.eyebrow': 'Pengaturan Akun & Sheet',
    'modal.title': 'Hubungkan Google Sheet Anda',
    'modal.desc': 'Isi identitas email Google, tautan form, dan webhook Apps Script. Data submission dikirim ke webhook ini.',
    'modal.save': 'Simpan Pengaturan',
    'modal.resetSheet': '断开 / 重置 Sheet',
    'success.title': 'Form berhasil dikirim!',
    'success.desc': 'Payload JSON jawaban responden dikirim ke webhook Google Sheet yang Anda simpan. Jika webhook kosong, statusnya adalah simulasi lokal.',
    'success.summary': 'Data Ringkasan:',
    'success.respondent': 'Responden: {name} Ã¢â‚¬Â¢ Form: {form}',
    'success.sending': 'Status sync: menyiapkan payload...',
    'success.statusPrefix': 'Status sync: ',
    'success.applicantLink': 'Link form: {url}',
    'success.sent': 'Terkirim',
    'success.simulated': 'Simulasi',
    'success.failed': 'Gagal',
    'qris.supportButton': 'Dukung Kami',
    'qris.supportNote': 'Dukungan sukarela, tidak memengaruhi fitur.',
    'qris.eyebrow': 'Dukungan Sukarela',
    'qris.title': 'Dukung Kami',
    'qris.desc': 'Jika iziForm membantu pekerjaan Anda, Anda bisa memberi dukungan lewat QRIS atau tautan Web / Global. Sepenuhnya opsional dan tidak memengaruhi fitur apa pun.',
    'qris.empty': 'QRIS belum dipasang. Unggah gambar kode QRIS Anda.',
    'qris.merchant': 'Nama merchant / QMID',
    'qris.merchantPlaceholder': 'Contoh: IZIFORM-QRIS',
    'qris.image': 'Pasang gambar QRIS',
    'qris.hint': 'Gambar hanya ditampilkan di browser Anda untuk pratinjau; tidak diunggah ke server.',
    'cv.badge': 'Analisis CV',
    'cv.title': 'Indikator Kecocokan Kandidat',
    'cv.subtitle': 'Ringkasan kecocokan terhadap kriteria posisi yang dipilih.',
    'cv.uploadPrompt': 'Unggah CV PDF untuk mengisi data otomatis dan melihat skor kecocokan.',
    'cv.unreadable': 'PDF tidak terbaca sebagai teks. Silakan isi data pelamar secara manual.',
    'cv.scoreLabel': 'Skor kecocokan',
    'cv.levelExcellent': 'Sangat cocok',
    'cv.levelGood': 'Cocok',
    'cv.levelFair': 'Cukup relevan',
    'cv.levelLow': 'Rendah',
    'cv.matchedLabel': 'Kata kunci yang cocok',
    'cv.noMatch': 'Belum ada kata kunci yang terdeteksi',
    'cv.fieldsFilled': 'Field terisi otomatis',
    'cv.autofilledBadge': 'Dari CV',
    'hr.cvBasicHint': 'Unggah berkas atau tempel tautan dokumen Anda.',
    'toast.cvAutofillLocked': 'Auto-fill CV tersedia pada paket Pro dan Business.',
    'cv.missingFields': 'Perlu dilengkapi manual',
    'cv.payloadLabel': 'Kecocokan CV',
    'toast.invalidEmail': 'Format email Google belum valid.',
    'toast.invalidUrl': 'URL harus diawali http:// atau https://.',
    'toast.hrSheetSaved': 'Integrasi Sheet HR tersimpan.',
    'toast.hrSheetInvalid': 'Periksa kembali email serta URL endpoint Sheet/Drive.',
    'toast.hrSheetTestOk': 'Koneksi Sheet HR berhasil diuji.',
    'toast.hrSheetTestFailed': 'Tes koneksi gagal. Endpoint tetap tersimpan.',
    'toast.sharedConfigLoaded': 'Konfigurasi HR dari link pelamar diterapkan.',
    'toast.settingsSavedWebhook': 'Pengaturan tersimpan. Webhook aktif Ã¢â‚¬â€ data dikirim saat submit.',
    'toast.settingsSavedSim': 'Pengaturan tersimpan. Webhook kosong Ã¢â‚¬â€ submission berstatus simulasi.',
    'toast.backDashboard': 'Kembali ke dashboard kategori',
    'toast.sheetReset': 'Koneksi Google Sheet direset. Isi ulang saat siap terhubung.',
    'toast.switchCategory': 'Beralih ke kategori: {name}',
    'toast.simulationStarted': 'Mode simulasi aktif Ã¢â‚¬â€ data contoh sudah diisi.',
    'toast.simulationFinished': 'Simulasi selesai. Periksa ringkasan pengiriman.',
    'toast.pdfReading': 'Membaca teks PDF CV di browser...',
    'toast.pdfAutofilled': 'CV terbaca. Data pelamar diisi otomatis.',
    'toast.pdfUnreadable': 'Teks PDF tidak terbaca. Silakan isi data manual.',
    'toast.pdfError': 'PDF gagal dibaca. Silakan isi data manual.',
    'toast.cvRequired': 'CV PDF wajib diunggah sebelum melanjutkan.',
    'toast.required': 'Field ini wajib diisi',
    'toast.requiredFieldsMissing': 'Lengkapi kolom wajib sebelum mengirim',
    'toast.hrFreeMode': 'Mode dasar Free aktif Ã¢â‚¬â€ template Netral dipilih.',
    'toast.hrPackageSelected': 'Paket {plan} dipilih Ã¢â‚¬â€ lanjutkan pembayaran di ringkasan.',
    'toast.hrPackageCancelled': 'Paket {plan} dibatalkan Ã¢â‚¬â€ kembali ke Free.',
    'toast.hrFreeFinishingConfirmed': 'Free Tier dikonfirmasi Ã¢â‚¬â€ form HR siap dipakai.',
    'toast.hrPackageConfirmed': 'Paket {plan} aktif. Form HR siap digunakan.',
    'toast.theme': 'Tema UI diubah: {name}',
    'toast.font': 'Font aktif: {name}',
    'toast.language': 'Bahasa diubah: {name}',
    'toast.languageLocked': 'Bahasa sistem ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ tersedia untuk semua tier.',
    'toast.copied': 'Link tersalin: {url}',
    'toast.link': 'Link: {url}',
    'toast.copyFailed': 'Salin otomatis tidak tersedia. Gunakan link yang ditampilkan.'
  },
  en: {
    'meta.title': 'iziForm Ã¢â‚¬â€ Multilingual Form SaaS',
    'brand.tier': 'SaaS Studio',
    'nav.aria': 'Main navigation',
    'nav.categories': 'Categories',
    'nav.security': 'Security',
    'nav.how': 'How it works',
    'nav.demo': 'Demo',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',
    'panel.back': 'Back to Categories',
    'panel.demoDesc': 'Choose an interactive flow below to try a form with sample data without changing your Sheet settings.',
    'header.settings': 'Sheet settings',
    'common.copy': 'Copy',
    'common.copyLink': 'Copy link',
    'common.close': 'Close',
    'common.cancel': 'Cancel',
    'common.chooseFile': 'Choose File',
    'lang.label': 'Language',
    'lang.aria': 'Choose display language',
    'lang.allTiers': 'System languages ID / EN / Ã¤Â¸Â­Ã¦â€“â€¡ are available for all tiers & both sides',
    'controls.display': 'Appearance',
    'controls.displayAria': 'Open appearance settings',
    'controls.theme': 'UI accent',
    'controls.font': 'Font',
    'controls.fontAria': 'Choose display font',
    'theme.silicon': 'Silicon Clean',
    'theme.midnight': 'Midnight Gold',
    'theme.cyber': 'Cyber Neo',
    'theme.terracotta': 'Terracotta',
    'font.jakarta': 'Jakarta Sans (Modern)',
    'font.outfit': 'Outfit (Playful Tech)',
    'font.space': 'Space Grotesk (Trendy)',
    'font.playfair': 'Playfair (Luxury Serif)',
    'hero.eyebrow': 'Elegant forms Ã¢â‚¬Â¢ Automatic data Ã¢â‚¬Â¢ Your own Sheet',
    'hero.title': 'What form do you want to create today?',
    'hero.desc': 'Turn rigid questions into a polished, enjoyable form experience. Every answer goes straight into your own Google Sheet account.',
    'hero.choose': 'Choose a category',
    'hero.connect': 'Connect Sheet',
    'hero.proofCategories': '<b>7</b> ready categories',
    'hero.proofInputs': '<b>7</b> interactive input types',
    'hero.proofThemes': '<b>4</b> premium themes',
    'hero.livePreview': 'LIVE PREVIEW',
    'hero.previewKicker': 'RECRUITMENT & JOB APPLICATION',
    'hero.previewQuestion': 'What is your full name?',
    'hero.previewAnswer': 'Nadia Utami',
    'hero.previewOptionA': '<b>A</b> Lead Fullstack',
    'hero.previewOptionB': '<b>B</b> HR Talent Lead',
    'hero.previewOptionC': '<b>C</b> Growth Lead',
    'hero.previewSaved': 'Saved automatically',
    'hero.chipInteractive': 'Interactive',
    'hero.chipSheet': 'Google Sheet',
    'categories.eyebrow': 'Choose a category',
    'categories.title': 'One category, one complete form flow.',
    'categories.desc': 'Click a card to open the form and enter the selected flow directly. Includes a Custom category.',
    'categories.open': 'Open form',
    'pricing.startFrom': 'Start from',
    'custom.eyebrow': 'Custom Paths',
    'custom.title': 'Choose the custom path that fits.',
    'custom.desc': 'DIY Custom is self-served; Custom Request uses a locked scope and workload estimate from the start.',
    'custom.options': 'View Custom Options',
    'custom.selfLabel': 'DIY Custom',
    'custom.selfTitle': 'Completed by the user',
    'custom.selfDesc': 'Choose a basic level or a richer self-serve capacity without waiting for the team.',
    'custom.free': 'Free (basic)',
    'custom.selfFreeDesc': 'Standard fields, 1 active form, and 50 responses/month.',
    'custom.paid': 'Paid',
    'custom.selfPaidDesc': 'Extra fields, larger capacity, and self-serve branding options.',
    'custom.requestLabel': 'Custom Request',
    'custom.requestTitle': 'Paid only with scope locked from the start',
    'custom.requestDesc': 'For cases where the team prepares the data structure or flow within clear scope limits.',
    'custom.light': 'Light',
    'custom.lightDesc': 'Targeted field and Google Sheet column structure adjustments.',
    'custom.lightBorder': 'Scope & light revision: 1 focused round.',
    'custom.load': 'Estimated load',
    'custom.loadLight': '1Ã¢â‚¬â€œ3 business days',
    'custom.complex': 'Complex',
    'custom.complexDesc': 'Deeper form logic/flow and data structure.',
    'custom.complexBorder': 'Scope locked up front & 2 focused revision rounds.',
    'custom.loadComplex': '3Ã¢â‚¬â€œ5 business days / by slot',
    'custom.bordering': 'Scope boundary',
    'custom.borderNote': 'Changes outside the agreed scope are handled as a separate adjustment.',
    'custom.startSelf': 'Open DIY Custom',
    'custom.preview': 'Preview Form',
    'hr.builderEyebrow': 'HR Builder',
    'hr.builderTitle': 'Set the requirements once; the candidate portal follows.',
    'hr.builderDesc': 'Define job details and requirement limits. Side B automatically reflects fields, badges, and screening questions.',
    'hr.builderOption': 'Open HR Builder',
    'hr.companyName': 'Company name',
    'hr.companyLogo': 'Company logo / photo',
    'hr.logoHint': 'Leave empty to use automatic initials.',
    'hr.logoClear': 'Clear Logo',
    'hr.sideA': 'HR Portal',
    'hr.sideB': 'Candidate Portal',
    'hr.companyPresetLabel': 'Sample company presets',
    'hr.block.identity': '1. Identity & Company Profile',
    'hr.block.overview': '2. Job Overview',
    'hr.block.requirement': '3. Requirement',
    'hr.block.qualification': '4. Qualification',
    'hr.block.screening': '5. Screening Questions & Form Rules',
    'hr.block.benefit': '6. Benefits',
    'hr.block.cardbox': '7. Candidate Form Cardbox List',
    'hr.industry': 'Industry / field',
    'hr.description': 'Company short description',
    'hr.website': 'Official website',
    'hr.banner': 'Header banner',
    'hr.bannerHint': 'Leave empty to use automatic gradient.',
    'hr.bannerClear': 'Clear Banner',
    'hr.uploadDragLogo': 'Drop the logo here',
    'hr.uploadDragBanner': 'Drop the banner here',
    'hr.uploadOrBrowse': 'or click to choose a file',
    'hr.uploadInvalidType': 'Only PNG, JPG, WEBP, or SVG image files are supported.',
    'hr.uploadTooLarge': 'File is too large. Maximum {size} MB.',
    'hr.uploadReadError': 'The image could not be read. Try another file.',
    'hr.identityItemsTitle': 'Position / company profile detail items',
    'hr.identityItemsHint': 'Only filled items appear on the candidate portal and can be removed.',
    'hr.identityItemLabel': 'Item label',
    'hr.identityItemValue': 'Item value',
    'hr.identityItemNew': 'New item',
    'hr.identityItemAdd': 'Add detail item',
    'hr.identityItemRemove': 'Remove item',
    'hr.identityItemsEmpty': 'No additional detail items yet.',
    'hr.roleSummary': 'Role summary',
    'hr.responsibilities': 'Key responsibilities',
    'hr.jobType': 'Work type',
    'hr.jobTypeFullTime': 'Full-time',
    'hr.jobTypeContract': 'Contract',
    'hr.jobTypeHybrid': 'Hybrid',
    'hr.jobTypeOnsite': 'On-site',
    'hr.jobTypePartTime': 'Part-time',
    'hr.jobTypeInternship': 'Internship',
    'hr.jobTypeRemote': 'Remote',
    'hr.mustHave': 'Must-have requirements',
    'hr.qualification': 'Background qualification',
    'hr.certification': 'Certification',
    'hr.plusPoints': 'Plus points',
    'hr.matchThreshold': 'Match Score threshold',
    'hr.uiTemplateLabel': 'HR UI template',
    'hr.uiPreviewLabel': 'Live preview',
    'hr.uiTier': 'Tier',
    'hr.uiTemplate.clean01': 'Free Tier Ã¢â‚¬â€ Neutral',
    'hr.uiTemplate.clean02': 'Free Tier Ã¢â‚¬â€ Simple Paper',
    'hr.uiTemplate.softDusk': 'Free Tier Ã¢â‚¬â€ Soft Dusk',
    'hr.uiTemplateSelect': 'Choose UI template',
    'hr.uiPreviewLarge': 'Large preview',
    'hr.uiPreviewLargeTitle': 'UI template preview',
    'hr.uiApplyPortal': 'Apply to candidate portal',
    'hr.uiPreviewTagline': 'The candidate portal follows the selected template.',
    'hr.capabilityFree': 'Free: standard form & basic documents Ã¢â‚¬Â¢ no CV autofill or match score Ã¢â‚¬Â¢ basic templates Ã¢â‚¬Â¢ Indonesian only',
    'hr.capabilityPro': 'Pro: concise CV autofill Ã¢â‚¬Â¢ High/Medium/Low match Ã¢â‚¬Â¢ structured recap Ã¢â‚¬Â¢ Pro templates Ã¢â‚¬Â¢ applicant Google Sheet language output (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.capabilityBusiness': 'Business: deeper screening Ã¢â‚¬Â¢ advanced selection Ã¢â‚¬Â¢ all templates including Veilo Ã¢â‚¬Â¢ applicant Google Sheet language output (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.templateAccess': 'Template access: {tier}',
    'hr.templateLocked': 'The {tier} template requires the {tier} plan. Choose that plan to unlock it.',
    'hr.templateLockedOption': 'Locked Ã¢â‚¬Â¢ {tier}',
    'hr.uiTemplate.pro01': 'Pro Ã¢â‚¬â€ Warm Editorial Batik Accent',
    'hr.uiTemplate.pro02': 'Pro Ã¢â‚¬â€ Crisp Studio Frame',
    'hr.uiTemplate.pro03': 'Pro Ã¢â‚¬â€ Soft Executive Heritage',
    'hr.uiTemplate.business01': 'Business Tier Ã¢â‚¬â€ Obsidian Executive',
    'hr.uiTemplate.business02': 'Business Tier Ã¢â‚¬â€ Ivory & Champagne Atelier',
    'hr.uiTemplate.business03': 'Business Tier Ã¢â‚¬â€ Nordic Slate & Cobalt',
    'hr.uiTemplate.business04': 'Business Tier Ã¢â‚¬â€ Veilo',
    'hr.veiloLineTwo': 'A clearer career move, made simple.',
    'hr.veiloLineThree': 'Grow with the right team.',
    'hr.fontPairLabel': 'Candidate portal font pairing',
    'hr.fontPairTemplate': 'Follow template',
    'hr.fontPairEditorial': 'Fraunces + Plus Jakarta Sans',
    'hr.fontPairStudio': 'Space Grotesk + Inter',
    'hr.fontPairExecutive': 'Playfair Display + Outfit',
    'hr.fontPairHeritage': 'Cormorant Garamond + DM Sans',
    'hr.fontPairLocked': 'Locked on Free',
    'portal.applyNow': 'Apply Now',
    'portal.aboutCompany': 'About the Company',
    'portal.jobOverview': 'Job Overview',
    'portal.jobInfoBlockTitle': 'Job & qualification information',
    'portal.jobFactsTitle': 'Job information',
    'portal.qualificationFactsTitle': 'Qualifications & screening',
    'portal.requirements': 'Requirements',
    'portal.qualifications': 'Qualifications',
    'portal.industryLabel': 'Industry',
    'portal.websiteLabel': 'Website',
    'portal.responsibilitiesLabel': 'Responsibilities',
    'portal.jobTypeLabel': 'Work type',
    'portal.mustHaveLabel': 'Must-have',
    'portal.educationLabel': 'Education',
    'portal.certificationLabel': 'Certification',
    'portal.plusPointsLabel': 'Plus points',
    'portal.cvDropTitle': 'Drag & drop your PDF CV here',
    'portal.cvDropHint': 'or click to choose a file Ã¢â‚¬Â¢ automatic auto-fill',
    'portal.cvDropHintFree': 'or click to choose a file Ã¢â‚¬Â¢ basic document upload',
    'portal.cvDragActive': 'Release to scan the CV',
    'portal.applicationPanel': 'Application Form',
    'portal.companyLabel': 'Company',
    'portal.companyProfile': 'Company Profile',
    'portal.positionApplied': 'Applied position',
    'portal.workLocation': 'Location / work type',
    'hr.templateLabel': 'Quick role templates',
    'hr.templateTech': 'Technology',
    'hr.templatePeople': 'HR / People',
    'hr.templateGrowth': 'Growth',
    'hr.templateCustom': 'Custom',
    'hr.position': 'Position name',
    'hr.location': 'Domisili / work location',
    'hr.minYears': 'Minimum years of experience',
    'hr.skills': 'Main skills / tools',
    'hr.education': 'Education / certification / portfolio',
    'hr.salary': 'Salary expectation',
    'hr.notice': 'Notice period',
    'hr.screening': 'Screening question',
    'hr.previewTitle': 'HR Google Sheet recap preview',
    'hr.previewDesc': 'These are the columns saved to the HR Sheet, including candidate match and selection status.',
    'hr.sheetColumns': 'Sheet columns',
    'hr.statusLabel': 'Selection status',
    'hr.statusNew': 'New',
    'hr.statusShortlist': 'Shortlist',
    'hr.statusInterview': 'Interview',
    'hr.statusAccepted': 'Accepted',
    'hr.statusRejected': 'Rejected',
    'hr.matchStatus': 'Match status',
    'hr.statusHint': 'Click a status to filter the recap and mark the latest candidate; the status is also saved to the HR Sheet.',
    'hr.recapGuideTitle': 'Recap column guide',
    'hr.recapGuideHint': 'Columns follow the fields visible in the cardbox. Empty cells are shown as "-".',
    'hr.colCandidateHint': 'Candidate identity and contact details from Side B answers.',
    'hr.matchStatusHint': 'CV match level: High, Medium, or Low, with a score when available.',
    'hr.colSelectionHint': 'Selected selection status; updates when an HR status pill is pressed.',
    'hr.colBenefitHint': 'Benefits set by HR in the role settings; blank means Not specified.',
    'hr.colCustomHint': 'Answers to HR-added custom fields shown in the cardbox.',
    'hr.colDocumentsHint': 'Links or file names for the CV and cover letter from HR Google Drive.',
    'hr.colScreeningDetail': 'Advanced screening',
    'hr.colScreeningDetailHint': 'Business-only advanced screening answers and selection notes.',
    'hr.noCandidateHint': 'No submission from Side B yet. Share the portal link to see a sample row here.',
    'hr.noCandidateForStatus': 'No candidate with status {status} yet.',
    'hr.priceDesc': 'One-time builder + candidate portal access.',
    'hr.pricingTitle': 'Pro',
    'hr.accordionJobDetails': 'Job Details & Company Profile',
    'hr.accordionFormSettings': 'Applicant Form & Document Settings',
    'hr.accordionUiTemplate': 'UI, Font & Template',
    'hr.packageFreeChip': 'Free active',
    'hr.packageFreeSwitch': 'Switch to Free',
    'hr.packageSelect': 'Select',
    'hr.packageFreeLabel': 'Free',
    'hr.packageFreeSummary': '1 active form Ã‚Â· 50 responses/month Ã‚Â· HR-owned Google Sheet Ã‚Â· iziForm watermark.',
    'hr.starterName': 'Pro Tier',
    'hr.packageDraft': 'Package not activated',
    'hr.packageActive': 'Package active',
    'hr.packageActiveTier': 'Active package Ã‚Â· {tier}',
    'hr.packageSelectedTier': '{tier} Tier Ã‚Â· Selected',
    'hr.packageSelectedPending': 'Payment pending Ã¢â‚¬â€ the form recap stays accessible.',
    'hr.packageReady': 'HR form is ready to use',
    'hr.packageChange': 'Change package',
    'hr.packageContinue': 'Continue this package',
    'hr.packageContinueCheckout': 'Continue to HR setup',
    'hr.packageModalEyebrow': 'HR Package Setup',
    'hr.packageModalTitle': '{tier} Tier setup',
    'hr.packageModalDesc': 'Review the package summary and storage destination before marking the HR form ready.',
    'hr.packageCompany': 'Company Name',
    'hr.packageCompanyPlaceholder': 'Company name from HR data',
    'hr.packageEmail': 'Storage / HR Email',
    'hr.packageEmailPlaceholder': 'name@email.com',
    'hr.packageEmailHint': 'The Google email that owns the HR Sheet and Drive.',
    'hr.packageSheetConfirm': 'HR Google Sheet is used as the recap destination',
    'hr.packageDriveConfirm': 'HR Google Drive is used for CV & cover letter',
    'hr.packageNotes': 'Optional notes',
    'hr.packageNotesPlaceholder': 'Example: extra columns or team notes',
    'hr.packageConfirm': 'Confirm & Finish Form',
    'hr.packageErrorCompany': 'Company name is required.',
    'hr.packageErrorEmail': 'Enter a valid HR email.',
    'hr.packageErrorStorage': 'Confirm HR Google Sheet and Drive first.',
    'hr.packageSuccessTitle': 'HR setup complete',
    'hr.packageSuccessDesc': 'The package is active and the HR form is ready to use.',
    'hr.packageReceiptPlan': 'Selected package',
    'hr.packageReceiptName': 'Company name',
    'hr.packageReceiptEmail': 'HR email',
    'hr.packageReceiptStorage': 'Storage destination',
    'hr.packageReceiptStorageValue': 'HR Google Sheet + HR Google Drive',
    'hr.packageReceiptNotes': 'Notes',
    'hr.packageDone': 'Done',
    'hr.finishCta': 'Save & Review Form',
    'hr.packageViewFinishing': 'View Recap & Next Steps',
    'hr.finishingEyebrow': 'HR Finishing',
    'hr.finishingTitle': 'HR setup recap & next steps',
    'hr.finishingDesc': 'Review the configuration before opening the candidate portal or copying the recap.',
    'hr.finishingReady': 'Ready to Use',
    'hr.finishingDraft': 'Not Finished',
    'hr.finishingPackage': 'Package & payment',
    'hr.finishingPaymentConfirmed': 'Active Ã‚Â· payment confirmed',
    'hr.finishingPaymentFree': 'Active Ã‚Â· no payment',
    'hr.finishingPaymentPending': 'Payment pending',
    'hr.finishingPaymentStatus': 'Payment status',
    'hr.finishingRole': 'Position & company',
    'hr.finishingFields': 'Applicant fields',
    'hr.finishingFieldsCount': '{visible} of {total} fields shown Ã‚Â· {custom} custom fields Ã‚Â· {required} required',
    'hr.finishingAppearance': 'Template & font',
    'hr.finishingStorage': 'HR storage destination',
    'hr.finishingSheetDetail': '1 HR-owned Google Sheet Ã‚Â· Candidate Recap, Screening, Details',
    'hr.finishingDriveDetail': 'HR-owned Google Drive Ã‚Â· CV & cover letter',
    'hr.finishingPreview': 'View Applicant Portal',
    'hr.finishingCopy': 'Copy Form Link',
    'hr.finishingBack': 'Back to HR Settings',
    'hr.finishingNoteDraft': 'Continue the package confirmation to mark it Ready to Use and share the portal link.',
    'hr.finishingFreeTierDesc': 'Free Tier is ready Ã¢â‚¬â€ the HR form and candidate portal can be used right away.',
    'hr.finishingCopied': 'HR recap and portal link copied.',
    'hr.finishingCopyFailed': 'Clipboard unavailable. Portal link: {url}',
    'hr.finishingSummaryTitle': 'HR Setup Recap',
    'hr.finishingPortalLink': 'Portal link',
    'hr.cardboxAlignment': 'Cardboxes follow {plan} Ã‚Â· {capability}',
    'hr.sheetIntegrationTitle': 'HR Google Sheet readiness',
    'hr.sheetIntegrationHint': 'Set the Apps Script endpoint and HR Google account. The applicant link carries this setup. For Pro/Business, choose applicant Sheet output language (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡).',
    'hr.sheetEmailLabel': 'HR Google account email',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet endpoint',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'hr.sheetDriveLabel': 'HR Google Drive folder (optional)',
    'hr.sheetOutputLanguageLabel': 'Applicant Google Sheet output language',
    'hr.sheetOutputLanguageHint': 'Applicant Sheet output language (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡) is available on Pro & Business. System language remains available for all tiers & both sides.',
    'hr.sheetOutputLanguageLocked': 'Available on Pro/Business',
    'hr.sheetTest': 'Test Connection',
    'hr.sheetSave': 'Save Integration',
    'hr.sheetTabsTitle': 'Google Sheet tab structure',
    'hr.sheetTabsHint': 'Columns follow the active package and visible cardboxes. Sheet output labels can use ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ on Pro/Business.',
    'hr.sheetStatusIdle': 'Not tested yet. An empty endpoint means simulation mode.',
    'hr.sheetStatusReady': 'Connected Ã‚Â· {message}',
    'hr.sheetStatusFailed': 'Endpoint saved, but the test failed: {message}',
    'hr.finishingLinkLabel': 'Applicant portal link (ready to share)',
    'hr.finishingLinkHint': 'This link carries position, questions, system language, template, and HR Sheet integration. Applicant Sheet output language follows the package & HR setting.',
    'hr.finishingCopyLink': 'Copy Applicant Link',
    'hr.finishingOpenLink': 'Open Link',
    'hr.finishingLinkReady': 'The link is ready for another tab or device.',
    'hr.finishingLinkCopied': 'Applicant link copied.',
    'hr.finishingLinkCopyFailed': 'Automatic copy failed. Copy the link from the field manually.',
    'hr.packageBadgeDraft': 'Package: not active',
    'hr.packageBadgeActive': '{plan} Tier - Active',
    'hr.tierFreeLabel': 'Free Tier',
    'hr.tierFreeCta': 'Free Tier, Continue',
    'hr.tierProCta': 'Pro Tier',
    'hr.tierBusinessCta': 'Business Tier',
    'hr.tierProNote': 'Please complete the Pro payment so the package is active and the HR form is ready.',
    'hr.tierBusinessNote': 'Please complete the Business payment so the package is active and the HR form is ready.',
    'hr.tierProPaymentCta': 'Pro Ã¢â‚¬â€ Continue to Payment',
    'hr.tierBusinessPaymentCta': 'Business Ã¢â‚¬â€ Continue to Payment',
    'hr.templatePaymentRequired': 'The {template} template requires the {tier} Tier package. Please complete the payment to use it.',
    'hr.packageStorageStatus': 'HR Storage Status',
    'hr.packageSheetReady': 'HR Google Sheet: active',
    'hr.packageSheetPending': 'HR Google Sheet: not set',
    'hr.packageDriveReady': 'HR Google Drive: active',
    'hr.packageDrivePending': 'HR Google Drive: not set',
    'hr.benefit': 'Benefits / perks',
    'hr.benefitPlaceholder': 'Example: health insurance, flexible work, learning budget',
    'hr.benefitHint': 'Leave blank to hide the Benefits section on the candidate portal.',
    'hr.noBenefit': 'Not specified',
    'hr.customFieldsTitle': 'Additional applicant fields',
    'hr.customFieldsDesc': 'Add fields beyond the defaults; they appear on the Candidate Portal and in the HR Sheet recap.',
    'hr.customFieldNew': 'New field',
    'hr.customFieldLabel': 'Field label',
    'hr.customFieldType': 'Input type',
    'hr.customFieldTypeText': 'Text input',
    'hr.customFieldTypeNote': 'Long note',
    'hr.customFieldRequired': 'Required',
    'hr.customFieldAdd': 'Add field',
    'hr.customFieldRemove': 'Remove',
    'hr.customFieldsEmpty': 'No additional fields yet.',
    'hr.cardboxReset': 'Reset view',
    'hr.cardboxDesc': 'Every cardbox filled by candidates on Side B, with visibility, required/optional status, field source, and its link to the HR Google Sheet recap.',
    'hr.cardboxFootnote': 'Changes here apply instantly to the Side B cardboxes and the Sheet payload. The CV required rule still follows Section 5.',
    'hr.cardboxCount': '{visible} of {total} cardboxes shown on Side B',
    'hr.cardboxVisible': 'Shown on Side B',
    'hr.cardboxHidden': 'Hidden',
    'hr.cardboxSourceStandard': 'Standard HR field',
    'hr.cardboxSourceCustom': 'HR custom field',
    'hr.cardboxSheetIncluded': 'In recap & Sheet',
    'hr.cardboxSheetExcluded': 'Excluded from Sheet',
    'hr.cardboxCvRule': 'set in Section 5',
    'hr.cardboxShow': 'Show',
    'hr.cardboxAtLeastOne': 'At least one cardbox must stay visible on Side B.',
    'hr.cardboxResetDone': 'Cardbox statuses restored to defaults',
    'hr.cardboxItemsTitle': 'HR-added items',
    'hr.cardboxAddItem': 'Add item',
    'hr.cardboxEdit': 'Edit',
    'hr.cardboxDelete': 'Remove',
    'hr.cardboxCoverRule': 'set in this cardbox',
    'hr.coverLetterTitle': 'Cover Letter Upload',
    'hr.coverLetterDesc': 'Enable the cover letter upload cardbox on Side B. Files or Google Drive links are sent to the HR Sheet and Drive.',
    'hr.coverLetterEnabled': 'Enable cover letter upload',
    'hr.coverLetterRequired': 'Require cover letter upload',
    'hr.coverLetterHint': 'When disabled, the cover letter cardbox is hidden on Side B and excluded from the recap.',
    'hr.coverLetterUploadHint': 'Choose a file from your device or paste the Google Drive link above.',
    'hr.additionalQuestions': 'ADDITIONAL INFORMATION',
    'hr.customFieldInputPlaceholder': 'Write your answer',
    'hr.customFieldNotePlaceholder': 'Write your answer with details',
    'hr.colBenefit': 'Benefits',
    'hr.colCustom': 'Additional fields',
    'hr.colDocuments': 'Documents',
    'hr.docCv': 'CV',
    'hr.docCover': 'Cover letter',
    'hr.benefitPortal': 'Candidate Portal application enabled',
    'hr.benefitCv': 'PDF CV auto-fill + High/Medium/Low match',
    'hr.benefitSheet': 'Recap in 1 HR Google Sheet + applicant language output (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.benefitMultiRole': 'Multi-role & HR team',
    'hr.benefitBusinessTemplate': 'Business career portal template',
    'hr.benefitFilter': 'Flexible recap and filtering + applicant Sheet language output (ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡)',
    'hr.noCandidate': 'No candidate yet. Share the portal link to start receiving applications.',
    'hr.colCandidate': 'Candidate',
    'hr.colMatch': 'Match',
    'hr.colSelection': 'Selection',
    'portal.eyebrow': 'Candidate Portal',
    'portal.title': 'Your application, clear and structured.',
    'portal.progress': 'Application progress',
    'portal.cvTitle': 'PDF CV',
    'portal.cvDesc': 'Autofill details with a concise match indicator.',
    'portal.cvReady': 'CV read',
    'portal.cvEmpty': 'No CV uploaded yet',
    'portal.jumpCv': 'Fill CV',
    'portal.requirementLabel': 'Role requirement',
    'portal.matchLabel': 'Match',
    'cv.levelHigh': 'High',
    'cv.levelMedium': 'Medium',
    'toast.hrTemplate': 'Template applied',
    'toast.hrStatus': 'Selection status updated',
    'showcase.hrBuilderTitle': 'HR Builder flow',
    'showcase.hrBuilderDesc': 'HR requirements are reflected automatically in the candidate portal.',
    'sync.eyebrow': 'Google Account & Sheet Sync',
    'sync.title': 'Your data, your own Sheet.',
    'sync.desc': 'Connect your Google email and Google Sheet webhook. Each submission is sent as JSON directly to each userÃ¢â‚¬â„¢s own sheet.',
    'sync.googleEmail': 'Google email',
    'sync.sheetWebhook': 'Sheet webhook',
    'sync.webhookUrl': 'Google Sheet webhook URL',
    'sync.gform': 'Google Form link',
    'sync.gformOptional': 'Google Form link (optional)',
    'sync.emailPlaceholder': 'name@email.com',
    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'sync.gformPlaceholder': 'https://docs.google.com/forms/d/e/.../viewform',
    'sync.save': 'Save connection',
    'sync.ownership': 'iziForm keeps no permanent copy of your answers. Your Sheet stays under your own account and control.',
    'sync.driveFolder': 'HR Google Drive folder (optional)',
    'sync.drivePlaceholder': 'https://drive.google.com/drive/folders/...',
    'sync.driveHint': 'The folder link is included in the document payload so your Apps Script saves the CV and cover letter to your Drive.',
    'sync.note': 'iziForm never asks for your Google password. Only your email for identity and your own Apps Script webhook URL.',
    'sync.notConnected': 'Not connected',
    'sync.googleFilled': 'Email set',
    'sync.googleEmpty': 'Not set',
    'sync.sheetFilled': 'Webhook active',
    'sync.sheetEmpty': 'Not set',
    'sync.hintReady': 'Status: webhook active Ã¢â‚¬â€ submissions are sent to your Sheet.',
    'sync.hintSimulated': 'Status: webhook empty Ã¢â‚¬â€ submissions run in local simulation mode.',
    'sync.pasteActive': 'Webhook: active',
    'sync.pasteSimulated': 'Webhook: not set (simulation mode)',
    'sync.headerConnected': 'Google & Sheet connected',
    'sync.headerEmailOnly': 'Google email connected',
    'sync.headerSheetOnly': 'Sheet connected',
    'sync.sendSimulated': 'Webhook is empty Ã¢â‚¬â€ data is kept as a local simulation.',
    'sync.sendOk': 'JSON data was sent to the Google Sheet webhook.',
    'sync.sendHttpError': 'Failed to send to webhook (HTTP {status}).',
    'sync.sendUnreachable': 'Webhook is unreachable Ã¢â‚¬â€ check the URL or CORS.',
    'security.eyebrow': 'Data Security',
    'security.title': 'Your data stays yours, end to end.',
    'security.desc': 'The flow is simple and transparent: answers travel from the browser straight to the Google Sheet webhook you set up.',
    'security.directTitle': 'Straight to your Sheet',
    'security.directDesc': 'The JSON payload is sent to your webhook URL. iziForm has no hidden central storage of responses.',
    'security.controlTitle': 'Access stays with you',
    'security.controlDesc': 'You decide who can view or edit the Sheet, and when access is revoked.',
    'security.clearTitle': 'Transparent and auditable',
    'security.clearDesc': 'Every submission shows its delivery status. If the webhook is empty, iziForm clearly labels it a local simulation.',
    'security.strip': 'Every category follows the same rule: email for identity, webhook for storage, full control in your hands.',
    'how.eyebrow': 'How it works',
    'how.title': 'Three steps from idea to filled Sheet.',
    'how.desc': 'No coding, no redesign. Just pick, connect, and share.',
    'how.step1Title': 'Pick a category',
    'how.step1Desc': 'Choose recruitment, event, order, class, survey, brief, or create your own Custom category.',
    'how.step2Title': 'Connect email & Sheet',
    'how.step2Desc': 'Add your Google email and Apps Script webhook so answers land in your account.',
    'how.step3Title': 'Share the link & check the Sheet',
    'how.step3Desc': 'Copy the unique category link and monitor every answer directly in Google Sheet.',
    'showcase.eyebrow': 'Showcase Gallery',
    'showcase.title': 'See the result, not just the idea.',
    'showcase.desc': 'The demo cards below open real form flows with sample data.',
    'showcase.demoLabel': 'Interactive demo',
    'showcase.recruitTitle': 'Application flow',
    'showcase.recruitDesc': 'Candidate identity, PDF CV, and match indicator.',
    'showcase.eventTitle': 'Event registration',
    'showcase.eventDesc': 'Pick a race distance and confirm the e-ticket.',
    'showcase.surveyTitle': 'Customer survey',
    'showcase.surveyDesc': 'Rating, feedback, and automatic summary.',
    'pricing.eyebrow': 'Pricing',
    'pricing.title': 'Pay once, use it right away.',
    'pricing.desc': 'System languages ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ are available on all plans & both sides. Pro/Business add applicant Google Sheet language output. Your data still flows into your own Google Sheet account.',
    'pricing.compactNote': 'Single pass, no subscription Ã‚Â· Free stays available',
    'pricing.singlePass': 'Single Pass',
    'pricing.promoBadge': 'PROMO NEW LAUNCHING',
    'pricing.perForm': '/form',
    'pricing.perProject': '/project',
    'pricing.freeRibbon': 'STARTER PLAN',
    'pricing.free': 'Free',
    'pricing.freeScope': 'STARTER PLAN',
    'pricing.freeNote': 'For trying iziForm and personal use.',
    'pricing.freeBenefit1': '1 Active Form',
    'pricing.freeBenefit2': '50 responses/month',
    'pricing.freeBenefit3': 'Connected to Google Sheet',
    'pricing.freeBenefit4': 'iziForm watermark',
    'pricing.freeCta': 'Start free',
    'pricing.proRibbon': 'Pro',
    'pricing.pro': 'Pro',
    'pricing.proBenefit1': 'Unlimited Responses',
    'pricing.proBenefit2': 'Remove iziForm Watermark',
    'pricing.proBenefit3': 'PDF CV Auto-Fill',
    'pricing.proBenefit4': 'All Input Types',
    'pricing.proBenefit5': 'Custom Branding',
    'pricing.choosePro': 'Choose Pro',
    'pricing.businessRibbon': 'Business',
    'pricing.business': 'Business',
    'pricing.businessBenefit1': 'All PRO features + AI Candidate Match Score & Ranking',
    'pricing.businessBenefit2': 'Multi-Admin/Team Access',
    'pricing.businessBenefit3': 'Multi-Form in 1 Project',
    'pricing.businessBenefit4': 'Priority Support',
    'pricing.chooseBusiness': 'Choose Business',
    'payment.aria': 'Choose payment method and currency',
    'payment.idr': 'QRIS Ã‚Â· IDR',
    'payment.usd': 'Global Ã‚Â· USD',
    'checkout.eyebrow': 'Package checkout',
    'checkout.title': 'Choose a payment method',
    'checkout.desc': 'Review your selected package and active-currency price. You can switch methods here.',
    'checkout.webDesc': 'Continue Global / USD payment on the checkout page.',
    'checkout.webCta': 'Continue to Web ($)',
    'toast.paymentMethod': 'Payment method: {name}',
    'qris.paymentEyebrow': 'QRIS Payment',
    'qris.paymentTitle': 'Pay for your iziForm package',
    'qris.paymentDesc': 'Scan the QRIS code, transfer the exact amount, then confirm. Payment proof is optional and stays in your browser.',
    'qris.paymentSummary': 'Payment Summary',
    'qris.paymentMerchant': 'Merchant / QMID',
    'qris.merchantFallback': 'IZIFORM-QRIS',
    'qris.proofLabel': 'Payment proof (optional)',
    'qris.transferHint': 'If QRIS is not set yet, install your QR code first from the Support Us menu.',
    'qris.confirm': 'I have transferred',
    'toast.qrisPaymentConfirmed': 'Confirmation received for {plan}. Check your Google Sheet after payment verification.',
    'toast.qrisProofSaved': 'Payment proof selected: {name}',
    'toast.qrisMerchantSaved': 'QRIS merchant saved.',
    'support.aria': 'Choose support method',
    'support.qris': 'QRIS (IDR)',
    'support.web': 'Web / Global ($)',
    'support.webDesc': 'Support us through the Web / Global page with a card or international payment method.',
    'support.webCta': 'Support via Web ($)',
    'support.webHint': 'This link is a checkout placeholder until the final payment link is available.',
    'toast.supportMethod': 'Support method: {name}',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions people ask most.',
    'faq.q1': 'Is my data stored in my own Google Sheet?',
    'faq.a1': 'Yes. You set your Google email and Sheet webhook yourself. iziForm only sends the JSON payload to that webhook when a respondent submits.',
    'faq.q2': 'Do I need to know how to code?',
    'faq.a2': 'No. Pick a category, fill in your email and webhook, then share the link. The form display and question flow are ready.',
    'faq.q3': 'What if the webhook is empty?',
    'faq.a3': 'The form still works. Submissions are labeled as a local simulation until you save an active Google Sheet webhook.',
    'faq.q4': 'Can I switch themes and language?',
    'faq.a4': 'Yes. Use the controls at the top to switch theme accents and Indonesian; English is available on the Pro and Business plans.',
    'faq.q5': 'What is the difference between Pro and Business?',
    'faq.a5': 'Pro focuses on one form or one batch. Business is for teams and larger campaigns/events, with multi-form flows, team collaboration, and tidy operations.',
    'faq.q6': 'Is Free really still available?',
    'faq.a6': 'Yes. Free is the no-cost starting plan and stays available when you choose a Single Pass package for Pro or Business.',
    'faq.q7': 'Is the PDF CV read on my device?',
    'faq.a7': 'Yes. Text extraction is attempted in your browser. If the PDF cannot be read, iziForm shows a clear fallback so details can still be filled manually.',
    'sim.badge': 'Simulation mode',
    'sim.desc': 'Sample data is prefilled. You can edit it, then run the flow to completion.',
    'sim.finish': 'Run to completion',
    'form.back': 'Back to dashboard',
    'form.backShort': 'Dashboard',
    'form.active': 'Active form:',
    'form.change': 'Change category',
    'form.bannerAlt': 'Brand banner',
    'form.ribbonTitle': 'Official Career Portal',
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia Ã¢â‚¬Â¢ Talent Acquisition 2026',
    'form.open': 'Open Registration',
    'form.verified': 'Verified',
    'form.previous': 'Previous',
    'form.required': 'Required',
    'form.optional': 'Optional',
    'form.continue': 'Continue',
    'form.submit': 'Send to Google Sheet',
    'form.finishApplication': 'Finish & Submit Application',
    'form.hint': 'Pick a card or press',
    'form.questionCounter': 'Question {current} of {total}',
    'form.ratingSelect': 'Choose a rating',
    'form.noDocument': 'No document selected yet',
    'form.linkPrefix': 'Link: {value}',
    'footer.desc': 'Elegant forms, with data kept in your Google Sheet.',
    'footer.copy': 'Ã‚Â© 2026 iziForm. Built for more human forms.',
    'modal.eyebrow': 'Account & Sheet settings',
    'modal.title': 'Connect your Google Sheet',
    'modal.desc': 'Fill in your Google email, form link, and Apps Script webhook. Submission data is sent to this webhook.',
    'modal.save': 'Save settings',
    'modal.resetSheet': 'Disconnect / Reset Sheet',
    'success.title': 'Form submitted!',
    'success.desc': 'The respondentÃ¢â‚¬â„¢s JSON payload is sent to the Google Sheet webhook you saved. If the webhook is empty, it stays a local simulation.',
    'success.summary': 'Summary data:',
    'success.respondent': 'Respondent: {name} Ã¢â‚¬Â¢ Form: {form}',
    'success.sending': 'Sync status: preparing payload...',
    'success.statusPrefix': 'Sync status: ',
    'success.applicantLink': 'Form link: {url}',
    'success.sent': 'Sent',
    'success.simulated': 'Simulation',
    'success.failed': 'Failed',
    'qris.supportButton': 'Support Us',
    'qris.supportNote': 'Voluntary support, does not affect any feature.',
    'qris.eyebrow': 'Voluntary support',
    'qris.title': 'Support Us',
    'qris.desc': 'If iziForm helped your work, you can support it via QRIS or the Web / Global link. Completely optional and it never affects any feature.',
    'qris.empty': 'No QRIS installed yet. Upload your QR code image.',
    'qris.merchant': 'Merchant name / QMID',
    'qris.merchantPlaceholder': 'Example: IZIFORM-QRIS',
    'qris.image': 'Install QRIS image',
    'qris.hint': 'The image is previewed only in your browser; it is not uploaded to a server.',
    'cv.badge': 'CV analysis',
    'cv.title': 'Candidate match indicator',
    'cv.subtitle': 'A simple summary against the selected role criteria.',
    'cv.uploadPrompt': 'Upload a PDF CV to autofill details and see the match score.',
    'cv.unreadable': 'The PDF could not be read as text. Please fill in applicant details manually.',
    'cv.scoreLabel': 'Match score',
    'cv.levelExcellent': 'Excellent match',
    'cv.levelGood': 'Good match',
    'cv.levelFair': 'Somewhat relevant',
    'cv.levelLow': 'Low',
    'cv.matchedLabel': 'Matched keywords',
    'cv.noMatch': 'No keywords detected yet',
    'cv.fieldsFilled': 'Autofilled fields',
    'cv.autofilledBadge': 'From CV',
    'hr.cvBasicHint': 'Upload a file or paste your document link.',
    'toast.cvAutofillLocked': 'CV autofill is available on the Pro and Business plans.',
    'cv.missingFields': 'Needs manual completion',
    'cv.payloadLabel': 'CV match',
    'toast.invalidEmail': 'The Google email format is not valid.',
    'toast.invalidUrl': 'The URL must start with http:// or https://.',
    'toast.hrSheetSaved': 'HR Sheet integration saved.',
    'toast.hrSheetInvalid': 'Check the email and Sheet/Drive endpoint URLs again.',
    'toast.hrSheetTestOk': 'HR Sheet connection tested successfully.',
    'toast.hrSheetTestFailed': 'Connection test failed. The endpoint is still saved.',
    'toast.sharedConfigLoaded': 'HR configuration from the applicant link applied.',
    'toast.settingsSavedWebhook': 'Settings saved. Webhook active Ã¢â‚¬â€ data is sent on submit.',
    'toast.settingsSavedSim': 'Settings saved. Webhook empty Ã¢â‚¬â€ submissions stay in simulation mode.',
    'toast.backDashboard': 'Back to the category dashboard',
    'toast.sheetReset': 'Google Sheet connection reset. Fill it in again when ready to connect.',
    'toast.switchCategory': 'Switched to category: {name}',
    'toast.simulationStarted': 'Simulation mode is on Ã¢â‚¬â€ sample data is prefilled.',
    'toast.simulationFinished': 'Simulation finished. Check the delivery summary.',
    'toast.pdfReading': 'Reading CV PDF text in your browser...',
    'toast.pdfAutofilled': 'CV read. Applicant details were autofilled.',
    'toast.pdfUnreadable': 'PDF text could not be read. Please fill in the details manually.',
    'toast.pdfError': 'The PDF could not be processed. Please fill in the details manually.',
    'toast.cvRequired': 'A PDF CV is required before continuing.',
    'toast.required': 'This field is required',
    'toast.requiredFieldsMissing': 'Complete the required fields before submitting',
    'toast.hrFreeMode': 'Free basic mode enabled Ã¢â‚¬â€ Neutral template selected.',
    'toast.hrPackageSelected': '{plan} selected Ã¢â‚¬â€ continue payment from the recap.',
    'toast.hrPackageCancelled': '{plan} cancelled Ã¢â‚¬â€ switched back to Free.',
    'toast.hrFreeFinishingConfirmed': 'Free Tier confirmed Ã¢â‚¬â€ the HR form is ready to use.',
    'toast.hrPackageConfirmed': '{plan} is active. The HR form is ready to use.',
    'toast.theme': 'UI theme changed: {name}',
    'toast.font': 'Active font: {name}',
    'toast.language': 'Language changed: {name}',
    'toast.languageLocked': 'System languages ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ are available for all tiers.',
    'toast.copied': 'Link copied: {url}',
    'toast.link': 'Link: {url}',
    'toast.copyFailed': 'Auto-copy is unavailable. Use the displayed link instead.'
  },
  zh: {
    'meta.title': 'iziForm Ã¢â‚¬â€ Ã¥Â¤Å¡Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¨Â¡Â¨Ã¥Ââ€¢ SaaS',
    'brand.tier': 'SaaS Ã¥Â·Â¥Ã¤Â½Å“Ã¥Â®Â¤',
    'nav.aria': 'Ã¤Â¸Â»Ã¥Â¯Â¼Ã¨Ë†Âª',
    'nav.categories': 'Ã¥Ë†â€ Ã§Â±Â»',
    'nav.security': 'Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Â®â€°Ã¥â€¦Â¨',
    'nav.how': 'Ã¤Â½Â¿Ã§â€Â¨Ã¦â€“Â¹Ã¦Â³â€¢',
    'nav.demo': 'Ã¦Â¼â€Ã§Â¤Âº',
    'nav.pricing': 'Ã¤Â»Â·Ã¦Â Â¼',
    'nav.faq': 'Ã¥Â¸Â¸Ã¨Â§ÂÃ©â€”Â®Ã©Â¢Ëœ',
    'panel.back': 'Ã¨Â¿â€Ã¥â€ºÅ¾Ã¥Ë†â€ Ã§Â±Â»',
    'panel.demoDesc': 'Ã¥Å“Â¨Ã¤Â¸â€¹Ã¦â€“Â¹Ã©â‚¬â€°Ã¦â€¹Â©Ã¤Âºâ€™Ã¥Å Â¨Ã¦ÂµÂÃ§Â¨â€¹Ã¯Â¼Å’Ã¥ÂÂ³Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨Ã§Â¤ÂºÃ¤Â¾â€¹Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â½â€œÃ©ÂªÅ’Ã¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å’Ã¤Â¸ÂÃ¤Â¼Å¡Ã¦â€ºÂ´Ã¦â€Â¹Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼Ã¨Â®Â¾Ã§Â½Â®Ã£â‚¬â€š',
    'header.settings': 'Ã¨Â¡Â¨Ã¦Â Â¼Ã¨Â®Â¾Ã§Â½Â®',
    'common.copy': 'Ã¥Â¤ÂÃ¥Ë†Â¶',
    'common.copyLink': 'Ã¥Â¤ÂÃ¥Ë†Â¶Ã©â€œÂ¾Ã¦Å½Â¥',
    'common.close': 'Ã¥â€¦Â³Ã©â€”Â­',
    'common.cancel': 'Ã¥Ââ€“Ã¦Â¶Ë†',
    'common.chooseFile': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶',
    'lang.label': 'Ã¨Â¯Â­Ã¨Â¨â‚¬',
    'lang.aria': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦ËœÂ¾Ã§Â¤ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬',
    'lang.allTiers': 'Ã§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬ ID / EN / Ã¤Â¸Â­Ã¦â€“â€¡ Ã¥Â¯Â¹Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¥ÂÅ’Ã¦â€“Â¹Ã¥Â¼â‚¬Ã¦â€Â¾',
    'controls.display': 'Ã¥Â¤â€“Ã¨Â§â€š',
    'controls.displayAria': 'Ã¦â€°â€œÃ¥Â¼â‚¬Ã¥Â¤â€“Ã¨Â§â€šÃ¨Â®Â¾Ã§Â½Â®',
    'controls.theme': 'Ã§â€¢Å’Ã©ÂÂ¢Ã©â€¦ÂÃ¨â€°Â²',
    'controls.font': 'Ã¥Â­â€”Ã¤Â½â€œ',
    'controls.fontAria': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦ËœÂ¾Ã§Â¤ÂºÃ¥Â­â€”Ã¤Â½â€œ',
    'theme.silicon': 'Silicon Clean',
    'theme.midnight': 'Midnight Gold',
    'theme.cyber': 'Cyber Neo',
    'theme.terracotta': 'Terracotta',
    'font.jakarta': 'Jakarta SansÃ¯Â¼Ë†Ã§Å½Â°Ã¤Â»Â£Ã¯Â¼â€°',
    'font.outfit': 'OutfitÃ¯Â¼Ë†Ã§Â§â€˜Ã¦Å â‚¬Ã¦Â´Â»Ã¦Â³Â¼Ã¯Â¼â€°',
    'font.space': 'Space GroteskÃ¯Â¼Ë†Ã¦Â½Â®Ã¦ÂµÂÃ¯Â¼â€°',
    'font.playfair': 'PlayfairÃ¯Â¼Ë†Ã¤Â¼ËœÃ©â€ºâ€¦Ã¨Â¡Â¬Ã§ÂºÂ¿Ã¯Â¼â€°',
    'hero.eyebrow': 'Ã§Â²Â¾Ã¨â€¡Â´Ã¨Â¡Â¨Ã¥Ââ€¢ Ã¢â‚¬Â¢ Ã¨â€¡ÂªÃ¥Å Â¨Ã¦â€¢Â°Ã¦ÂÂ® Ã¢â‚¬Â¢ Ã¥Â±Å¾Ã¤ÂºÅ½Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼',
    'hero.title': 'Ã¤Â»Å Ã¥Â¤Â©Ã¦Æ’Â³Ã¥Ë†â€ºÃ¥Â»ÂºÃ¤Â»â‚¬Ã¤Â¹Ë†Ã¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å¸',
    'hero.desc': 'Ã¦Å Å Ã§â€Å¸Ã§Â¡Â¬Ã§Å¡â€žÃ©â€”Â®Ã©Â¢ËœÃ¥ÂËœÃ¦Ë†ÂÃ§Â²Â¾Ã¨â€¡Â´Ã¥ÂË†Ã¦â€žâ€°Ã¥Â¿Â«Ã§Å¡â€žÃ¥Â¡Â«Ã¥â€ â„¢Ã¤Â½â€œÃ©ÂªÅ’Ã£â‚¬â€šÃ¦Â¯ÂÃ¦ÂÂ¡Ã¥â€ºÅ¾Ã§Â­â€Ã©Æ’Â½Ã¤Â¼Å¡Ã§â€ºÂ´Ã¦Å½Â¥Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€ž Google Sheet Ã¨Â´Â¦Ã¥ÂÂ·Ã£â‚¬â€š',
    'hero.choose': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¥Ë†â€ Ã§Â±Â»',
    'hero.connect': 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã¨Â¡Â¨Ã¦Â Â¼',
    'hero.proofCategories': '<b>7</b> Ã¤Â¸ÂªÃ§Å½Â°Ã¦Ë†ÂÃ¥Ë†â€ Ã§Â±Â»',
    'hero.proofInputs': '<b>7</b> Ã§Â§ÂÃ¤ÂºÂ¤Ã¤Âºâ€™Ã¨Â¾â€œÃ¥â€¦Â¥',
    'hero.proofThemes': '<b>4</b> Ã¥Â¥â€”Ã©Â«ËœÃ§ÂºÂ§Ã¤Â¸Â»Ã©Â¢Ëœ',
    'hero.livePreview': 'Ã¥Â®Å¾Ã¦â€”Â¶Ã©Â¢â€žÃ¨Â§Ë†',
    'hero.previewKicker': 'Ã¦â€¹â€ºÃ¨ÂËœÃ¤Â¸Å½Ã¦Â±â€šÃ¨ÂÅ’Ã§â€Â³Ã¨Â¯Â·',
    'hero.previewQuestion': 'Ã¨Â¯Â·Ã©â€”Â®Ã¦â€šÂ¨Ã§Å¡â€žÃ¥â€¦Â¨Ã¥ÂÂÃ¦ËœÂ¯Ã¯Â¼Å¸',
    'hero.previewAnswer': 'Nadia Utami',
    'hero.previewOptionA': '<b>A</b> Ã¥â€¦Â¨Ã¦Â Ë†Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº',
    'hero.previewOptionB': '<b>B</b> Ã¤ÂºÂºÃ¥Å â€ºÃ¨Âµâ€žÃ¦ÂºÂÃ¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº',
    'hero.previewOptionC': '<b>C</b> Ã¥Â¢Å¾Ã©â€¢Â¿Ã¨Â´Å¸Ã¨Â´Â£Ã¤ÂºÂº',
    'hero.previewSaved': 'Ã¨â€¡ÂªÃ¥Å Â¨Ã¤Â¿ÂÃ¥Â­Ëœ',
    'hero.chipInteractive': 'Ã¤ÂºÂ¤Ã¤Âºâ€™Ã¥Â¼Â',
    'hero.chipSheet': 'Google Sheet',
    'categories.eyebrow': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¥Ë†â€ Ã§Â±Â»',
    'categories.title': 'Ã¤Â¸â‚¬Ã¤Â¸ÂªÃ¥Ë†â€ Ã§Â±Â»Ã¯Â¼Å’Ã¤Â¸â‚¬Ã¥Â¥â€”Ã¥Â®Å’Ã¦â€¢Â´Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦ÂµÂÃ§Â¨â€¹Ã£â‚¬â€š',
    'categories.desc': 'Ã§â€šÂ¹Ã¥â€¡Â»Ã¥ÂÂ¡Ã§â€°â€¡Ã¦â€°â€œÃ¥Â¼â‚¬Ã¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å’Ã§â€ºÂ´Ã¦Å½Â¥Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦â€°â‚¬Ã©â‚¬â€°Ã¦ÂµÂÃ§Â¨â€¹Ã£â‚¬â€šÃ¤Â¹Å¸Ã¥Å’â€¦Ã¥ÂÂ«Ã¢â‚¬Å“Ã¨â€¡ÂªÃ©â‚¬â€°Ã¥Ë†â€ Ã§Â±Â»Ã¢â‚¬ÂÃ£â‚¬â€š',
    'categories.open': 'Ã¦â€°â€œÃ¥Â¼â‚¬Ã¨Â¡Â¨Ã¥Ââ€¢',
    'pricing.startFrom': 'Ã¨ÂµÂ·Ã¤Â»Â·',
    'custom.eyebrow': 'Ã¥Â®Å¡Ã¥Ë†Â¶Ã¨Â·Â¯Ã¥Â¾â€ž',
    'custom.title': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦Å“â‚¬Ã©â‚¬â€šÃ¥ÂË†Ã¦â€šÂ¨Ã§Å¡â€žÃ¥Â®Å¡Ã¥Ë†Â¶Ã¨Â·Â¯Ã¥Â¾â€žÃ£â‚¬â€š',
    'custom.desc': 'Ã¨â€¡ÂªÃ©â‚¬â€°Ã¥Â®Å¡Ã¥Ë†Â¶Ã§â€Â±Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¨Â¡Å’Ã¥Â®Å’Ã¦Ë†ÂÃ¯Â¼â€ºÃ¥Â®Å¡Ã¥Ë†Â¶Ã¨Â¯Â·Ã¦Â±â€šÃ¤Â»Å½Ã¤Â¸â‚¬Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Â°Â±Ã©â€ÂÃ¥Â®Å¡Ã¨Å’Æ’Ã¥â€ºÂ´Ã¤Â¸Å½Ã¥Â·Â¥Ã¦Å“Å¸Ã©Â¢â€žÃ¤Â¼Â°Ã£â‚¬â€š',
    'custom.options': 'Ã¦Å¸Â¥Ã§Å“â€¹Ã¥Â®Å¡Ã¥Ë†Â¶Ã©â‚¬â€°Ã©Â¡Â¹',
    'custom.selfLabel': 'Ã¨â€¡ÂªÃ©â‚¬â€°Ã¥Â®Å¡Ã¥Ë†Â¶',
    'custom.selfTitle': 'Ã§â€Â±Ã§â€Â¨Ã¦Ë†Â·Ã¨â€¡ÂªÃ¨Â¡Å’Ã¥Â®Å’Ã¦Ë†Â',
    'custom.selfDesc': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¥Å¸ÂºÃ§Â¡â‚¬Ã§â€°Ë†Ã¦Å“Â¬Ã¦Ë†â€“Ã¦â€ºÂ´Ã¥Â®Å’Ã¦â€¢Â´Ã§Å¡â€žÃ¨â€¡ÂªÃ¥Å Â©Ã¥Â®Â¹Ã©â€¡ÂÃ¯Â¼Å’Ã¦â€”Â Ã©Å“â‚¬Ã§Â­â€°Ã¥Â¾â€¦Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¥Â¤â€žÃ§Ââ€ Ã£â‚¬â€š',
    'custom.free': 'Ã¥â€¦ÂÃ¨Â´Â¹Ã¯Â¼Ë†Ã¥Å¸ÂºÃ§Â¡â‚¬Ã¯Â¼â€°',
    'custom.selfFreeDesc': 'Ã¦Â â€¡Ã¥â€¡â€ Ã¥Â­â€”Ã¦Â®ÂµÃ£â‚¬Â1 Ã¤Â¸ÂªÃ¤Â½Â¿Ã§â€Â¨Ã¤Â¸Â­Ã¨Â¡Â¨Ã¥Ââ€¢Ã£â‚¬ÂÃ¦Â¯ÂÃ¦Å“Ë† 50 Ã¤Â»Â½Ã¥â€ºÅ¾Ã¥Â¤ÂÃ£â‚¬â€š',
    'custom.paid': 'Ã¤Â»ËœÃ¨Â´Â¹',
    'custom.selfPaidDesc': 'Ã¦â€ºÂ´Ã¥Â¤Å¡Ã¥Â­â€”Ã¦Â®ÂµÃ£â‚¬ÂÃ¦â€ºÂ´Ã¥Â¤Â§Ã¥Â®Â¹Ã©â€¡ÂÃ¥ÂÅ Ã¨â€¡ÂªÃ¥Å Â©Ã¥â€œÂÃ§â€°Å’Ã©â‚¬â€°Ã©Â¡Â¹Ã£â‚¬â€š',
    'custom.requestLabel': 'Ã¥Â®Å¡Ã¥Ë†Â¶Ã¨Â¯Â·Ã¦Â±â€š',
    'custom.requestTitle': 'Ã¤Â»â€¦Ã¤Â»ËœÃ¨Â´Â¹Ã¯Â¼Å’Ã¨Å’Æ’Ã¥â€ºÂ´Ã¤Â»Å½Ã¤Â¸â‚¬Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥ÂÂ³Ã©â€ÂÃ¥Â®Å¡',
    'custom.requestDesc': 'Ã©â‚¬â€šÃ§â€Â¨Ã¤ÂºÅ½Ã©Å“â‚¬Ã¨Â¦ÂÃ¥â€ºÂ¢Ã©ËœÅ¸Ã¥Å“Â¨Ã¦ËœÅ½Ã§Â¡Â®Ã¨Å’Æ’Ã¥â€ºÂ´Ã¥â€ â€¦Ã¥â€¡â€ Ã¥Â¤â€¡Ã¦â€¢Â°Ã¦ÂÂ®Ã§Â»â€œÃ¦Å¾â€žÃ¦Ë†â€“Ã¦ÂµÂÃ§Â¨â€¹Ã§Å¡â€žÃ¦Æ’â€¦Ã¥â€ ÂµÃ£â‚¬â€š',
    'custom.light': 'Ã¨Â½Â»Ã©â€¡Â',
    'custom.lightDesc': 'Ã©â€™Ë†Ã¥Â¯Â¹Ã¦â‚¬Â§Ã¨Â°Æ’Ã¦â€¢Â´Ã¥Â­â€”Ã¦Â®ÂµÃ¤Â¸Å½ Google Sheet Ã¥Ë†â€”Ã§Â»â€œÃ¦Å¾â€žÃ£â‚¬â€š',
    'custom.lightBorder': 'Ã¨Å’Æ’Ã¥â€ºÂ´Ã¤Â¸Å½Ã¨Â½Â»Ã©â€¡ÂÃ¤Â¿Â®Ã¨Â®Â¢Ã¯Â¼Å¡1 Ã¨Â½Â®Ã¥Â®Å¡Ã¥Ââ€˜Ã¨Â°Æ’Ã¦â€¢Â´Ã£â‚¬â€š',
    'custom.load': 'Ã©Â¢â€žÃ¨Â®Â¡Ã¥Â·Â¥Ã¦Å“Å¸',
    'custom.loadLight': '1Ã¢â‚¬â€œ3 Ã¤Â¸ÂªÃ¥Â·Â¥Ã¤Â½Å“Ã¦â€”Â¥',
    'custom.complex': 'Ã¥Â¤ÂÃ¦Ââ€š',
    'custom.complexDesc': 'Ã¦â€ºÂ´Ã¦Â·Â±Ã¥â€¦Â¥Ã§Å¡â€žÃ¨Â¡Â¨Ã¥Ââ€¢Ã©â‚¬Â»Ã¨Â¾â€˜/Ã¦ÂµÂÃ§Â¨â€¹Ã¤Â¸Å½Ã¦â€¢Â°Ã¦ÂÂ®Ã§Â»â€œÃ¦Å¾â€žÃ£â‚¬â€š',
    'custom.complexBorder': 'Ã¨Å’Æ’Ã¥â€ºÂ´Ã¥â€¦Ë†Ã¨Â¡Å’Ã©â€ÂÃ¥Â®Å¡Ã¯Â¼Å’Ã¥ÂÂ« 2 Ã¨Â½Â®Ã¥Â®Å¡Ã¥Ââ€˜Ã¤Â¿Â®Ã¨Â®Â¢Ã£â‚¬â€š',
    'custom.loadComplex': '3Ã¢â‚¬â€œ5 Ã¤Â¸ÂªÃ¥Â·Â¥Ã¤Â½Å“Ã¦â€”Â¥ / Ã¨Â§â€ Ã¦Å½â€™Ã¦Å“Å¸',
    'custom.bordering': 'Ã¨Å’Æ’Ã¥â€ºÂ´Ã¨Â¾Â¹Ã§â€¢Å’',
    'custom.borderNote': 'Ã¨Â¶â€¦Ã¥â€¡ÂºÃ§ÂºÂ¦Ã¥Â®Å¡Ã¨Å’Æ’Ã¥â€ºÂ´Ã§Å¡â€žÃ¤Â¿Â®Ã¦â€Â¹Ã¥Â°â€ Ã¦Å’â€°Ã¥Ââ€¢Ã§â€¹Â¬Ã¨Â°Æ’Ã¦â€¢Â´Ã¥Â¤â€žÃ§Ââ€ Ã£â‚¬â€š',
    'custom.startSelf': 'Ã¦â€°â€œÃ¥Â¼â‚¬Ã¨â€¡ÂªÃ©â‚¬â€°Ã¥Â®Å¡Ã¥Ë†Â¶',
    'custom.preview': 'Ã©Â¢â€žÃ¨Â§Ë†Ã¨Â¡Â¨Ã¥Ââ€¢',
    'hr.builderEyebrow': 'HR Ã¦Å¾â€žÃ¥Â»ÂºÃ¥â„¢Â¨',
    'hr.builderTitle': 'Ã¨Â®Â¾Ã§Â½Â®Ã¥Â¥Â½Ã¨Â¦ÂÃ¦Â±â€šÃ¯Â¼Å’Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¥ÂÂ³Ã¥Ë†Â»Ã¥ÂÅ’Ã¦Â­Â¥Ã£â‚¬â€š',
    'hr.builderDesc': 'Ã¥Â®Å¡Ã¤Â¹â€°Ã¨ÂÅ’Ã¤Â½ÂÃ¨Â¯Â¦Ã¦Æ’â€¦Ã¤Â¸Å½Ã¨Â¦ÂÃ¦Â±â€šÃ¨Â¾Â¹Ã§â€¢Å’Ã£â‚¬â€šÃ¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ§Â«Â¯Ã¤Â¼Å¡Ã¨â€¡ÂªÃ¥Å Â¨Ã¥ÂÂÃ¦ËœÂ Ã¥Â­â€”Ã¦Â®ÂµÃ£â‚¬ÂÃ¦Â â€¡Ã§Â­Â¾Ã¤Â¸Å½Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢ËœÃ£â‚¬â€š',
    'hr.builderOption': 'Ã¦â€°â€œÃ¥Â¼â‚¬ HR Ã¦Å¾â€žÃ¥Â»ÂºÃ¥â„¢Â¨',
    'hr.companyName': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°',
    'hr.companyLogo': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¦Â â€¡Ã¥Â¿â€” / Ã§â€¦Â§Ã§â€°â€¡',
    'hr.logoHint': 'Ã§â€¢â„¢Ã§Â©ÂºÃ¥Ë†â„¢Ã¤Â½Â¿Ã§â€Â¨Ã¨â€¡ÂªÃ¥Å Â¨Ã©Â¦â€“Ã¥Â­â€”Ã¦Â¯ÂÃ£â‚¬â€š',
    'hr.logoClear': 'Ã¦Â¸â€¦Ã©â„¢Â¤Ã¦Â â€¡Ã¥Â¿â€”',
    'hr.sideA': 'HR Ã©â€”Â¨Ã¦Ë†Â·',
    'hr.sideB': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·',
    'hr.companyPresetLabel': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã§Â¤ÂºÃ¤Â¾â€¹Ã©Â¢â€žÃ¨Â®Â¾',
    'hr.block.identity': '1. Ã¨ÂºÂ«Ã¤Â»Â½Ã¤Â¸Å½Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¨Âµâ€žÃ¦â€“â„¢',
    'hr.block.overview': '2. Ã¨ÂÅ’Ã¤Â½ÂÃ¦Â¦â€šÃ¨Â§Ë†',
    'hr.block.requirement': '3. Ã¤Â»Â»Ã¨ÂÅ’Ã¨Â¦ÂÃ¦Â±â€š',
    'hr.block.qualification': '4. Ã¨Âµâ€žÃ¦Â Â¼Ã¦ÂÂ¡Ã¤Â»Â¶',
    'hr.block.screening': '5. Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢ËœÃ¤Â¸Å½Ã¨Â¡Â¨Ã¥Ââ€¢Ã¨Â§â€žÃ¥Ë†â„¢',
    'hr.block.benefit': '6. Ã§Â¦ÂÃ¥Ë†Â© / Ã¥Â¾â€¦Ã©Ââ€¡',
    'hr.block.cardbox': '7. Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¨Â¡Â¨Ã¥Ââ€¢Ã¥ÂÂ¡Ã§â€°â€¡Ã¥Ë†â€”Ã¨Â¡Â¨',
    'hr.industry': 'Ã¨Â¡Å’Ã¤Â¸Å¡ / Ã¤Â¸Å¡Ã¥Å Â¡Ã©Â¢â€ Ã¥Å¸Å¸',
    'hr.description': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã§Â®â‚¬Ã¤Â»â€¹',
    'hr.website': 'Ã¥Â®ËœÃ¦â€“Â¹Ã§Â½â€˜Ã§Â«â„¢',
    'hr.banner': 'Ã©Â¡ÂµÃ§Å“â€°Ã¦Â¨ÂªÃ¥Â¹â€¦',
    'hr.bannerHint': 'Ã§â€¢â„¢Ã§Â©ÂºÃ¥Ë†â„¢Ã¤Â½Â¿Ã§â€Â¨Ã¨â€¡ÂªÃ¥Å Â¨Ã¦Â¸ÂÃ¥ÂËœÃ£â‚¬â€š',
    'hr.bannerClear': 'Ã¦Â¸â€¦Ã©â„¢Â¤Ã¦Â¨ÂªÃ¥Â¹â€¦',
    'hr.uploadDragLogo': 'Ã¥Â°â€ Ã¦Â â€¡Ã¥Â¿â€”Ã¦â€¹â€“Ã¥Ë†Â°Ã¦Â­Â¤Ã¥Â¤â€ž',
    'hr.uploadDragBanner': 'Ã¥Â°â€ Ã¦Â¨ÂªÃ¥Â¹â€¦Ã¦â€¹â€“Ã¥Ë†Â°Ã¦Â­Â¤Ã¥Â¤â€ž',
    'hr.uploadOrBrowse': 'Ã¦Ë†â€“Ã§â€šÂ¹Ã¥â€¡Â»Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶',
    'hr.uploadInvalidType': 'Ã¤Â»â€¦Ã¦â€Â¯Ã¦Å’Â PNGÃ£â‚¬ÂJPGÃ£â‚¬ÂWEBP Ã¦Ë†â€“ SVG Ã¥â€ºÂ¾Ã§â€°â€¡Ã¦â€“â€¡Ã¤Â»Â¶Ã£â‚¬â€š',
    'hr.uploadTooLarge': 'Ã¦â€“â€¡Ã¤Â»Â¶Ã¨Â¿â€¡Ã¥Â¤Â§Ã¯Â¼Å’Ã¦Å“â‚¬Ã¥Â¤Â§ {size} MBÃ£â‚¬â€š',
    'hr.uploadReadError': 'Ã¦â€”Â Ã¦Â³â€¢Ã¨Â¯Â»Ã¥Ââ€“Ã¥â€ºÂ¾Ã§â€°â€¡Ã¯Â¼Å’Ã¨Â¯Â·Ã¦ÂÂ¢Ã¤Â¸â‚¬Ã¤Â¸ÂªÃ¦â€“â€¡Ã¤Â»Â¶Ã£â‚¬â€š',
    'hr.identityItemsTitle': 'Ã¨ÂÅ’Ã¤Â½Â / Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¨Âµâ€žÃ¦â€“â„¢Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã©Â¡Â¹',
    'hr.identityItemsHint': 'Ã¥ÂÂªÃ¦Å“â€°Ã¥Â¡Â«Ã¥â€ â„¢Ã§Å¡â€žÃ©Â¡Â¹Ã§â€ºÂ®Ã¤Â¼Å¡Ã¦ËœÂ¾Ã§Â¤ÂºÃ¥Å“Â¨Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¯Â¼Å’Ã¥Â¹Â¶Ã¥ÂÂ¯Ã©Å¡ÂÃ¦â€”Â¶Ã¥Ë†Â Ã©â„¢Â¤Ã£â‚¬â€š',
    'hr.identityItemLabel': 'Ã©Â¡Â¹Ã§â€ºÂ®Ã¥ÂÂÃ§Â§Â°',
    'hr.identityItemValue': 'Ã©Â¡Â¹Ã§â€ºÂ®Ã¥â€ â€¦Ã¥Â®Â¹',
    'hr.identityItemNew': 'Ã¦â€“Â°Ã©Â¡Â¹Ã§â€ºÂ®',
    'hr.identityItemAdd': 'Ã¦Â·Â»Ã¥Å Â Ã¨Â¯Â¦Ã¦Æ’â€¦Ã©Â¡Â¹',
    'hr.identityItemRemove': 'Ã¥Ë†Â Ã©â„¢Â¤Ã©Â¡Â¹Ã§â€ºÂ®',
    'hr.identityItemsEmpty': 'Ã¦Å¡â€šÃ¦â€”Â Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¨Â¯Â¦Ã¦Æ’â€¦Ã©Â¡Â¹Ã£â‚¬â€š',
    'hr.roleSummary': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¦â€˜ËœÃ¨Â¦Â',
    'hr.responsibilities': 'Ã¤Â¸Â»Ã¨Â¦ÂÃ¨ÂÅ’Ã¨Â´Â£',
    'hr.jobType': 'Ã¥Â·Â¥Ã¤Â½Å“Ã§Â±Â»Ã¥Å¾â€¹',
    'hr.jobTypeFullTime': 'Ã¥â€¦Â¨Ã¨ÂÅ’',
    'hr.jobTypeContract': 'Ã¥ÂË†Ã¥ÂÅ’Ã¥Ë†Â¶',
    'hr.jobTypeHybrid': 'Ã¦Â·Â·Ã¥ÂË†Ã¥Å Å¾Ã¥â€¦Â¬',
    'hr.jobTypeOnsite': 'Ã§Å½Â°Ã¥Å“ÂºÃ¥Å Å¾Ã¥â€¦Â¬',
    'hr.jobTypePartTime': 'Ã¥â€¦Â¼Ã¨ÂÅ’',
    'hr.jobTypeInternship': 'Ã¥Â®Å¾Ã¤Â¹Â ',
    'hr.jobTypeRemote': 'Ã¨Â¿Å“Ã§Â¨â€¹',
    'hr.mustHave': 'Ã¥Â¿â€¦Ã¥Â¤â€¡Ã¦ÂÂ¡Ã¤Â»Â¶',
    'hr.qualification': 'Ã¨Æ’Å’Ã¦â„¢Â¯Ã¨Âµâ€žÃ¨Â´Â¨',
    'hr.certification': 'Ã¨Â¯ÂÃ¤Â¹Â¦',
    'hr.plusPoints': 'Ã¥Å Â Ã¥Ë†â€ Ã©Â¡Â¹',
    'hr.matchThreshold': 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥Ë†â€ Ã©â€”Â¨Ã¦Â§â€º',
    'hr.uiTemplateLabel': 'HR Ã§â€¢Å’Ã©ÂÂ¢Ã¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.uiPreviewLabel': 'Ã¥Â®Å¾Ã¦â€”Â¶Ã©Â¢â€žÃ¨Â§Ë†',
    'hr.uiTier': 'Ã¥Â±â€šÃ§ÂºÂ§',
    'hr.uiTemplate.clean01': 'Free Tier Ã¢â‚¬â€ Ã¤Â¸Â­Ã¦â‚¬Â§',
    'hr.uiTemplate.clean02': 'Free Tier Ã¢â‚¬â€ Ã§Â®â‚¬Ã¦Â´ÂÃ§ÂºÂ¸Ã¥Â¼Â ',
    'hr.uiTemplate.softDusk': 'Free Tier Ã¢â‚¬â€ Ã¦Å¸â€Ã¥â€™Å’Ã¦Å¡â€”Ã¨â€°Â²',
    'hr.uiTemplateSelect': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã§â€¢Å’Ã©ÂÂ¢Ã¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.uiPreviewLarge': 'Ã¥Â¤Â§Ã¥â€ºÂ¾Ã©Â¢â€žÃ¨Â§Ë†',
    'hr.uiPreviewLargeTitle': 'Ã§â€¢Å’Ã©ÂÂ¢Ã¦Â¨Â¡Ã¦ÂÂ¿Ã©Â¢â€žÃ¨Â§Ë†',
    'hr.uiApplyPortal': 'Ã¥Âºâ€Ã§â€Â¨Ã¥Ë†Â°Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ§Â«Â¯',
    'hr.uiPreviewTagline': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¥Â°â€ Ã¨Â·Å¸Ã©Å¡ÂÃ¦â€°â‚¬Ã©â‚¬â€°Ã¦Â¨Â¡Ã¦ÂÂ¿Ã£â‚¬â€š',
    'hr.capabilityFree': 'FreeÃ¯Â¼Å¡Ã¦Â â€¡Ã¥â€¡â€ Ã¨Â¡Â¨Ã¥Ââ€¢Ã¤Â¸Å½Ã¥Å¸ÂºÃ§Â¡â‚¬Ã¦â€“â€¡Ã¦Â¡Â£ Ã¢â‚¬Â¢ Ã¦â€”Â Ã§Â®â‚¬Ã¥Å½â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦Ã¦Ë†â€“Ã¥Å’Â¹Ã©â€¦ÂÃ¥Ë†â€ Ã¦â€¢Â° Ã¢â‚¬Â¢ Ã¥Å¸ÂºÃ§Â¡â‚¬Ã¦Â¨Â¡Ã¦ÂÂ¿ Ã¢â‚¬Â¢ Ã¤Â»â€¦Ã¥ÂÂ°Ã¥Â°Â¼Ã¨Â¯Â­',
    'hr.capabilityPro': 'ProÃ¯Â¼Å¡Ã§Â®â‚¬Ã¥Å½â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦ Ã¢â‚¬Â¢ Ã©Â«Ëœ/Ã¤Â¸Â­/Ã¤Â½Å½Ã¥Å’Â¹Ã©â€¦Â Ã¢â‚¬Â¢ Ã§Â»â€œÃ¦Å¾â€žÃ¥Å’â€“Ã¦Â±â€¡Ã¦â‚¬Â» Ã¢â‚¬Â¢ Pro Ã¦Â¨Â¡Ã¦ÂÂ¿ Ã¢â‚¬Â¢ Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Google Sheet Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¨Â¾â€œÃ¥â€¡ÂºÃ¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°',
    'hr.capabilityBusiness': 'BusinessÃ¯Â¼Å¡Ã¦Â·Â±Ã¥ÂºÂ¦Ã§Â­â€ºÃ©â‚¬â€° Ã¢â‚¬Â¢ Ã©Â«ËœÃ§ÂºÂ§Ã©â‚¬â€°Ã¦â€¹â€ Ã¢â‚¬Â¢ Ã¥â€¦Â¨Ã©Æ’Â¨Ã¦Â¨Â¡Ã¦ÂÂ¿Ã¥ÂÂ« Veilo Ã¢â‚¬Â¢ Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Google Sheet Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¨Â¾â€œÃ¥â€¡ÂºÃ¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°',
    'hr.templateAccess': 'Ã¦Â¨Â¡Ã¦ÂÂ¿Ã¦ÂÆ’Ã©â„¢ÂÃ¯Â¼Å¡{tier}',
    'hr.templateLocked': '{tier} Ã¦Â¨Â¡Ã¦ÂÂ¿Ã©Å“â‚¬Ã¨Â¦Â {tier} Ã¥Â¥â€”Ã©Â¤ÂÃ£â‚¬â€šÃ©â‚¬â€°Ã¦â€¹Â©Ã¨Â¯Â¥Ã¥Â¥â€”Ã©Â¤ÂÃ¥ÂÂ³Ã¥ÂÂ¯Ã¨Â§Â£Ã©â€ÂÃ£â‚¬â€š',
    'hr.templateLockedOption': 'Ã¥Â·Â²Ã©â€ÂÃ¥Â®Å¡ Ã¢â‚¬Â¢ {tier}',
    'hr.uiTemplate.pro01': 'Pro Ã¢â‚¬â€ Ã¦Å¡â€“Ã¨â€°Â²Ã§Â¼â€“Ã¨Â¾â€˜Ã¨Å“Â¡Ã¦Å¸â€œ',
    'hr.uiTemplate.pro02': 'Pro Ã¢â‚¬â€ Ã¦Â¸â€¦Ã¦â„¢Â°Ã¥Â·Â¥Ã¤Â½Å“Ã¥Â®Â¤Ã¦Â¡â€ Ã§ÂºÂ¿',
    'hr.uiTemplate.pro03': 'Pro Ã¢â‚¬â€ Ã¦Å¸â€Ã¥â€™Å’Ã¤Â¼Â Ã¦â€°Â¿Ã¨Â¡Å’Ã¦â€Â¿Ã©Â£Å½',
    'hr.uiTemplate.business01': 'Business Tier Ã¢â‚¬â€ Ã©Â»â€˜Ã¦â€ºÅ“Ã¨Â¡Å’Ã¦â€Â¿Ã©Â£Å½',
    'hr.uiTemplate.business02': 'Business Tier Ã¢â‚¬â€ Ã¨Â±Â¡Ã§â€°â„¢Ã©Â¦â„¢Ã¦Â§Å¸Ã¥Â·Â¥Ã¥ÂÅ ',
    'hr.uiTemplate.business03': 'Business Tier Ã¢â‚¬â€ Ã¥Å’â€”Ã¦Â¬Â§Ã§Å¸Â³Ã¦ÂÂ¿Ã©â€™Â´Ã¨â€œÂ',
    'hr.uiTemplate.business04': 'Business Tier Ã¢â‚¬â€ Veilo',
    'hr.veiloLineTwo': 'Ã¦â€ºÂ´Ã¦Â¸â€¦Ã¦â„¢Â°Ã§Å¡â€žÃ¨ÂÅ’Ã¤Â¸Å¡Ã¤Â¸â€¹Ã¤Â¸â‚¬Ã¦Â­Â¥Ã£â‚¬â€š',
    'hr.veiloLineThree': 'Ã¤Â¸Å½Ã¥ÂË†Ã©â‚¬â€šÃ§Å¡â€žÃ¥â€ºÂ¢Ã©ËœÅ¸Ã¤Â¸â‚¬Ã¨ÂµÂ·Ã¦Ë†ÂÃ©â€¢Â¿Ã£â‚¬â€š',
    'hr.fontPairLabel': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¥Â­â€”Ã¤Â½â€œÃ¦ÂÂ­Ã©â€¦Â',
    'hr.fontPairTemplate': 'Ã¨Â·Å¸Ã©Å¡ÂÃ¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.fontPairEditorial': 'Fraunces Ã¨Â¡Â¬Ã§ÂºÂ¿ + Plus Jakarta Sans',
    'hr.fontPairStudio': 'Space Grotesk + Inter',
    'hr.fontPairExecutive': 'Playfair Display Ã¨Â¡Â¬Ã§ÂºÂ¿ + Outfit',
    'hr.fontPairHeritage': 'Cormorant Garamond Ã¨Â¡Â¬Ã§ÂºÂ¿ + DM Sans',
    'hr.fontPairLocked': 'Ã¥â€¦ÂÃ¨Â´Â¹Ã§â€°Ë†Ã©â€ÂÃ¥Â®Å¡',
    'portal.applyNow': 'Ã§Â«â€¹Ã¥ÂÂ³Ã§â€Â³Ã¨Â¯Â·',
    'portal.aboutCompany': 'Ã¥â€¦Â³Ã¤ÂºÅ½Ã¥â€¦Â¬Ã¥ÂÂ¸',
    'portal.jobOverview': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¦Â¦â€šÃ¨Â§Ë†',
    'portal.jobInfoBlockTitle': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¤Â¸Å½Ã¨Âµâ€žÃ¦Â Â¼Ã¤Â¿Â¡Ã¦ÂÂ¯',
    'portal.jobFactsTitle': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¤Â¿Â¡Ã¦ÂÂ¯',
    'portal.qualificationFactsTitle': 'Ã¨Âµâ€žÃ¦Â Â¼Ã¤Â¸Å½Ã§Â­â€ºÃ©â‚¬â€°',
    'portal.requirements': 'Ã¤Â»Â»Ã¨ÂÅ’Ã¨Â¦ÂÃ¦Â±â€š',
    'portal.qualifications': 'Ã¨Âµâ€žÃ¦Â Â¼Ã¦ÂÂ¡Ã¤Â»Â¶',
    'portal.industryLabel': 'Ã¨Â¡Å’Ã¤Â¸Å¡',
    'portal.websiteLabel': 'Ã§Â½â€˜Ã§Â«â„¢',
    'portal.responsibilitiesLabel': 'Ã¨ÂÅ’Ã¨Â´Â£',
    'portal.jobTypeLabel': 'Ã¥Â·Â¥Ã¤Â½Å“Ã§Â±Â»Ã¥Å¾â€¹',
    'portal.mustHaveLabel': 'Ã¥Â¿â€¦Ã¥Â¤â€¡Ã¦ÂÂ¡Ã¤Â»Â¶',
    'portal.educationLabel': 'Ã¥Â­Â¦Ã¥Å½â€ ',
    'portal.certificationLabel': 'Ã¨Â¯ÂÃ¤Â¹Â¦',
    'portal.plusPointsLabel': 'Ã¥Å Â Ã¥Ë†â€ Ã©Â¡Â¹',
    'portal.cvDropTitle': 'Ã¥Â°â€  PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¦â€¹â€“Ã¦â€Â¾Ã¥Ë†Â°Ã¦Â­Â¤Ã¥Â¤â€ž',
    'portal.cvDropHint': 'Ã¦Ë†â€“Ã§â€šÂ¹Ã¥â€¡Â»Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶ Ã¢â‚¬Â¢ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦',
    'portal.cvDropHintFree': 'Ã¦Ë†â€“Ã§â€šÂ¹Ã¥â€¡Â»Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶ Ã¢â‚¬Â¢ Ã¥Å¸ÂºÃ§Â¡â‚¬Ã¦â€“â€¡Ã¦Â¡Â£Ã¤Â¸Å Ã¤Â¼Â ',
    'portal.cvDragActive': 'Ã¦ÂÂ¾Ã¥Â¼â‚¬Ã¤Â»Â¥Ã¦â€°Â«Ã¦ÂÂÃ§Â®â‚¬Ã¥Å½â€ ',
    'portal.applicationPanel': 'Ã§â€Â³Ã¨Â¯Â·Ã¨Â¡Â¨',
    'portal.companyLabel': 'Ã¥â€¦Â¬Ã¥ÂÂ¸',
    'portal.companyProfile': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã§Â®â‚¬Ã¤Â»â€¹',
    'portal.positionApplied': 'Ã§â€Â³Ã¨Â¯Â·Ã¨ÂÅ’Ã¤Â½Â',
    'portal.workLocation': 'Ã¥Å“Â°Ã§â€šÂ¹ / Ã¥Â·Â¥Ã¤Â½Å“Ã§Â±Â»Ã¥Å¾â€¹',
    'hr.templateLabel': 'Ã¥Â¿Â«Ã©â‚¬Å¸Ã¨ÂÅ’Ã¤Â½ÂÃ¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.templateTech': 'Ã¦Å â‚¬Ã¦Å“Â¯',
    'hr.templatePeople': 'HR / Ã¤ÂºÂºÃ¥Å â€º',
    'hr.templateGrowth': 'Ã¥Â¢Å¾Ã©â€¢Â¿',
    'hr.templateCustom': 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°',
    'hr.position': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¥ÂÂÃ§Â§Â°',
    'hr.location': 'Ã§Å½Â°Ã¥Â±â€¦Ã¥Å“Â° / Ã¥Â·Â¥Ã¤Â½Å“Ã¥Å“Â°Ã§â€šÂ¹',
    'hr.minYears': 'Ã¦Å“â‚¬Ã¤Â½Å½Ã¥Â·Â¥Ã¤Â½Å“Ã¥Â¹Â´Ã©â„¢Â',
    'hr.skills': 'Ã¤Â¸Â»Ã¨Â¦ÂÃ¦Å â‚¬Ã¨Æ’Â½ / Ã¥Â·Â¥Ã¥â€¦Â·',
    'hr.education': 'Ã¥Â­Â¦Ã¥Å½â€  / Ã¨Â¯ÂÃ¤Â¹Â¦ / Ã¤Â½Å“Ã¥â€œÂÃ©â€ºâ€ ',
    'hr.salary': 'Ã¨â€“ÂªÃ¨Âµâ€žÃ¦Å“Å¸Ã¦Å“â€º',
    'hr.notice': 'Ã©â‚¬Å¡Ã§Å¸Â¥Ã¦Å“Å¸',
    'hr.screening': 'Ã§Â­â€ºÃ©â‚¬â€°Ã©â€”Â®Ã©Â¢Ëœ',
    'hr.previewTitle': 'HR Google Sheet Ã¦Â±â€¡Ã¦â‚¬Â»Ã©Â¢â€žÃ¨Â§Ë†',
    'hr.previewDesc': 'Ã¨Â¿â„¢Ã¤Âºâ€ºÃ¥Ë†â€”Ã¤Â¼Å¡Ã¤Â¿ÂÃ¥Â­ËœÃ¨â€¡Â³ HR Ã¨Â¡Â¨Ã¦Â Â¼Ã¯Â¼Å’Ã¥Å’â€¦Ã¦â€¹Â¬Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¥Å’Â¹Ã©â€¦ÂÃ¥ÂºÂ¦Ã¤Â¸Å½Ã§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬ÂÃ£â‚¬â€š',
    'hr.sheetColumns': 'Ã¨Â¡Â¨Ã¦Â Â¼Ã¥Ë†â€”',
    'hr.statusLabel': 'Ã§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬Â',
    'hr.statusNew': 'Ã¦â€“Â°Ã¥â€¦Â¥Ã¥Âºâ€œ',
    'hr.statusShortlist': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¥ÂÂÃ¥Ââ€¢',
    'hr.statusInterview': 'Ã©ÂÂ¢Ã¨Â¯â€¢Ã¤Â¸Â­',
    'hr.statusAccepted': 'Ã¥Â·Â²Ã¥Â½â€¢Ã§â€Â¨',
    'hr.statusRejected': 'Ã¦Å“ÂªÃ©â‚¬Å¡Ã¨Â¿â€¡',
    'hr.matchStatus': 'Ã¥Å’Â¹Ã©â€¦ÂÃ§Å Â¶Ã¦â‚¬Â',
    'hr.statusHint': 'Ã§â€šÂ¹Ã¥â€¡Â»Ã§Å Â¶Ã¦â‚¬ÂÃ¥ÂÂ¯Ã§Â­â€ºÃ©â‚¬â€°Ã¦Â±â€¡Ã¦â‚¬Â»Ã¥Â¹Â¶Ã¦Â â€¡Ã¨Â®Â°Ã¦Å“â‚¬Ã¦â€“Â°Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¯Â¼â€ºÃ§Å Â¶Ã¦â‚¬ÂÃ¤Â¹Å¸Ã¤Â¼Å¡Ã¥â€ â„¢Ã¥â€¦Â¥ HR Ã¨Â¡Â¨Ã¦Â Â¼Ã£â‚¬â€š',
    'hr.recapGuideTitle': 'Ã¦Â±â€¡Ã¦â‚¬Â»Ã¥Ë†â€”Ã¨Â¯Â´Ã¦ËœÅ½',
    'hr.recapGuideHint': 'Ã¥Ë†â€”Ã¤Â¼Å¡Ã¨Â·Å¸Ã©Å¡ÂÃ¥ÂÂ¡Ã§â€°â€¡Ã¤Â¸Â­Ã¥ÂÂ¯Ã¨Â§ÂÃ§Å¡â€žÃ¥Â­â€”Ã¦Â®ÂµÃ£â‚¬â€šÃ§Â©ÂºÃ§â„¢Â½Ã¥Ââ€¢Ã¥â€¦Æ’Ã¦Â Â¼Ã¦ËœÂ¾Ã§Â¤ÂºÃ¤Â¸Âº "-"Ã£â‚¬â€š',
    'hr.colCandidateHint': 'Ã¦ÂÂ¥Ã¨â€¡Âª B Ã¤Â¾Â§Ã¥â€ºÅ¾Ã§Â­â€Ã§Å¡â€žÃ¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¨ÂºÂ«Ã¤Â»Â½Ã¤Â¸Å½Ã¨Ââ€Ã§Â³Â»Ã¦â€“Â¹Ã¥Â¼ÂÃ£â‚¬â€š',
    'hr.matchStatusHint': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Å’Â¹Ã©â€¦ÂÃ§Â­â€°Ã§ÂºÂ§Ã¯Â¼Å¡Ã©Â«ËœÃ£â‚¬ÂÃ¤Â¸Â­Ã¦Ë†â€“Ã¤Â½Å½Ã¯Â¼â€ºÃ¦Å“â€°Ã¥Ë†â€ Ã¦â€¢Â°Ã¦â€”Â¶Ã¤Â¼Å¡Ã¤Â¸â‚¬Ã¥Â¹Â¶Ã¦ËœÂ¾Ã§Â¤ÂºÃ£â‚¬â€š',
    'hr.colSelectionHint': 'Ã¥Â½â€œÃ¥â€°ÂÃ©â‚¬â€°Ã¦â€¹Â©Ã§Å¡â€žÃ§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬ÂÃ¯Â¼â€ºÃ§â€šÂ¹Ã¥â€¡Â» HR Ã§Å Â¶Ã¦â‚¬ÂÃ¦Å’â€°Ã©â€™Â®Ã¥ÂÅ½Ã¤Â¼Å¡Ã¦â€ºÂ´Ã¦â€“Â°Ã£â‚¬â€š',
    'hr.colBenefitHint': 'HR Ã¥Å“Â¨Ã¨ÂÅ’Ã¤Â½ÂÃ¨Â®Â¾Ã§Â½Â®Ã¤Â¸Â­Ã¥Â¡Â«Ã¥â€ â„¢Ã§Å¡â€žÃ§Â¦ÂÃ¥Ë†Â©Ã¯Â¼â€ºÃ§Â©ÂºÃ§â„¢Â½Ã¨Â¡Â¨Ã§Â¤ÂºÃ¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢Ã£â‚¬â€š',
    'hr.colCustomHint': 'Ã¥ÂÂ¡Ã§â€°â€¡Ã¤Â¸Â­Ã¦ËœÂ¾Ã§Â¤ÂºÃ§Å¡â€ž HR Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¥Â­â€”Ã¦Â®ÂµÃ¥â€ºÅ¾Ã§Â­â€Ã£â‚¬â€š',
    'hr.colDocumentsHint': 'Ã¦ÂÂ¥Ã¨â€¡Âª HR Google Drive Ã§Å¡â€žÃ§Â®â‚¬Ã¥Å½â€ Ã¤Â¸Å½Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã©â€œÂ¾Ã¦Å½Â¥Ã¦Ë†â€“Ã¦â€“â€¡Ã¤Â»Â¶Ã¥ÂÂÃ£â‚¬â€š',
    'hr.colScreeningDetail': 'Ã¦Â·Â±Ã¥ÂºÂ¦Ã§Â­â€ºÃ©â‚¬â€°',
    'hr.colScreeningDetailHint': 'Ã¤Â»â€¦Ã©â‚¬â€šÃ§â€Â¨Ã¤ÂºÅ½ Business Ã§Å¡â€žÃ¦Â·Â±Ã¥ÂºÂ¦Ã§Â­â€ºÃ©â‚¬â€°Ã§Â­â€Ã¦Â¡Ë†Ã¤Â¸Å½Ã©â‚¬â€°Ã¦â€¹â€Ã¥Â¤â€¡Ã¦Â³Â¨Ã£â‚¬â€š',
    'hr.noCandidateHint': 'B Ã¤Â¾Â§Ã¨Â¿ËœÃ¦Â²Â¡Ã¦Å“â€°Ã¦ÂÂÃ¤ÂºÂ¤Ã£â‚¬â€šÃ¥Ë†â€ Ã¤ÂºÂ«Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã¥ÂÅ½Ã¯Â¼Å’Ã¨Â¿â„¢Ã©â€¡Å’Ã¤Â¼Å¡Ã¦ËœÂ¾Ã§Â¤ÂºÃ§Â¤ÂºÃ¤Â¾â€¹Ã¨Â¡Å’Ã£â‚¬â€š',
    'hr.noCandidateForStatus': 'Ã¦Å¡â€šÃ¦â€”Â Ã§Å Â¶Ã¦â‚¬ÂÃ¤Â¸Âº {status} Ã§Å¡â€žÃ¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ£â‚¬â€š',
    'hr.priceDesc': 'Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦â‚¬Â§Ã¥Â¼â‚¬Ã©â‚¬Å¡Ã¦Å¾â€žÃ¥Â»ÂºÃ¥â„¢Â¨ + Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã£â‚¬â€š',
    'hr.pricingTitle': 'Pro',
    'hr.accordionJobDetails': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¨Â¯Â¦Ã¦Æ’â€¦Ã¤Â¸Å½Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¨Âµâ€žÃ¦â€“â„¢',
    'hr.accordionFormSettings': 'Ã§â€Â³Ã¨Â¯Â·Ã¨Â¡Â¨Ã¤Â¸Å½Ã§â€Â³Ã¨Â¯Â·Ã¤ÂºÂºÃ¨Âµâ€žÃ¦â€“â„¢Ã¨Â®Â¾Ã§Â½Â®',
    'hr.accordionUiTemplate': 'Ã§â€¢Å’Ã©ÂÂ¢Ã£â‚¬ÂÃ¥Â­â€”Ã¤Â½â€œÃ¤Â¸Å½Ã¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.packageFreeChip': 'Ã¥â€¦ÂÃ¨Â´Â¹Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨',
    'hr.packageFreeSwitch': 'Ã¥Ë†â€¡Ã¦ÂÂ¢Ã¥â€ºÅ¾ Free',
    'hr.packageSelect': 'Ã©â‚¬â€°Ã¦â€¹Â©',
    'hr.packageFreeLabel': 'Free',
    'hr.packageFreeSummary': '1 Ã¤Â¸ÂªÃ¨Â¡Â¨Ã¥Ââ€¢ Ã‚Â· Ã¦Â¯ÂÃ¦Å“Ë† 50 Ã¤Â»Â½Ã¥â€ºÅ¾Ã¥Â¤Â Ã‚Â· HR Ã¨â€¡ÂªÃ¦Å“â€° Google Sheet Ã‚Â· iziForm Ã¦Â°Â´Ã¥ÂÂ°Ã£â‚¬â€š',
    'hr.starterName': 'Pro Tier',
    'hr.packageDraft': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â°Å¡Ã¦Å“ÂªÃ¦Â¿â‚¬Ã¦Â´Â»',
    'hr.packageActive': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â»',
    'hr.packageActiveTier': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â» Ã‚Â· {tier}',
    'hr.packageSelectedTier': '{tier} Tier Ã‚Â· Ã¥Â·Â²Ã©â‚¬â€°Ã¦â€¹Â©',
    'hr.packageSelectedPending': 'Ã§Â­â€°Ã¥Â¾â€¦Ã¤Â»ËœÃ¦Â¬Â¾ Ã¢â‚¬â€ Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â»ÂÃ¥ÂÂ¯Ã¦Å¸Â¥Ã§Å“â€¹Ã£â‚¬â€š',
    'hr.packageReady': 'HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥Â·Â²Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨',
    'hr.packageChange': 'Ã¦â€ºÂ´Ã¦ÂÂ¢Ã¥Â¥â€”Ã©Â¤Â',
    'hr.packageContinue': 'Ã§Â»Â§Ã§Â»Â­Ã¦Â­Â¤Ã¥Â¥â€”Ã©Â¤Â',
    'hr.packageContinueCheckout': 'Ã§Â»Â§Ã§Â»Â­Ã¥Â®Å’Ã¦Ë†Â HR Ã¨Â®Â¾Ã§Â½Â®',
    'hr.packageModalEyebrow': 'HR Ã¥Â¥â€”Ã©Â¤ÂÃ¨Â®Â¾Ã§Â½Â®',
    'hr.packageModalTitle': '{tier} Tier Ã¨Â®Â¾Ã§Â½Â®',
    'hr.packageModalDesc': 'Ã¥Å“Â¨Ã¦Â â€¡Ã¨Â®Â° HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥ÂÂ¯Ã§â€Â¨Ã¥â€°ÂÃ¯Â¼Å’Ã¨Â¯Â·Ã§Â¡Â®Ã¨Â®Â¤Ã¥Â¥â€”Ã©Â¤ÂÃ¦â€˜ËœÃ¨Â¦ÂÃ¤Â¸Å½Ã¥Â­ËœÃ¥â€šÂ¨Ã§â€ºÂ®Ã¦Â â€¡Ã£â‚¬â€š',
    'hr.packageCompany': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°',
    'hr.packageCompanyPlaceholder': 'HR Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¸Â­Ã§Å¡â€žÃ¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°',
    'hr.packageEmail': 'Ã¥Â­ËœÃ¥â€šÂ¨ / HR Ã©â€šÂ®Ã§Â®Â±',
    'hr.packageEmailPlaceholder': 'name@email.com',
    'hr.packageEmailHint': 'Ã¦â€¹Â¥Ã¦Å“â€° HR Google Sheet Ã¤Â¸Å½ Drive Ã§Å¡â€ž Google Ã©â€šÂ®Ã§Â®Â±Ã£â‚¬â€š',
    'hr.packageSheetConfirm': 'Ã¤Â½Â¿Ã§â€Â¨ HR Google Sheet Ã¤Â½Å“Ã¤Â¸ÂºÃ¦Â±â€¡Ã¦â‚¬Â»Ã§â€ºÂ®Ã¦Â â€¡',
    'hr.packageDriveConfirm': 'Ã¤Â½Â¿Ã§â€Â¨ HR Google Drive Ã¤Â¿ÂÃ¥Â­ËœÃ§Â®â‚¬Ã¥Å½â€ Ã¤Â¸Å½Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡',
    'hr.packageNotes': 'Ã¥ÂÂ¯Ã©â‚¬â€°Ã¥Â¤â€¡Ã¦Â³Â¨',
    'hr.packageNotesPlaceholder': 'Ã¤Â¾â€¹Ã¥Â¦â€šÃ¯Â¼Å¡Ã©Â¢ÂÃ¥Â¤â€“Ã¥Ë†â€”Ã©Å“â‚¬Ã¦Â±â€šÃ¦Ë†â€“Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¥Â¤â€¡Ã¦Â³Â¨',
    'hr.packageConfirm': 'Ã§Â¡Â®Ã¨Â®Â¤Ã¥Â¹Â¶Ã¥Â®Å’Ã¦Ë†ÂÃ¨Â¡Â¨Ã¥Ââ€¢',
    'hr.packageErrorCompany': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°Ã¥Â¿â€¦Ã¥Â¡Â«Ã£â‚¬â€š',
    'hr.packageErrorEmail': 'Ã¨Â¯Â·Ã¨Â¾â€œÃ¥â€¦Â¥Ã¦Å“â€°Ã¦â€¢Ë†Ã§Å¡â€ž HR Ã©â€šÂ®Ã§Â®Â±Ã£â‚¬â€š',
    'hr.packageErrorStorage': 'Ã¨Â¯Â·Ã¥â€¦Ë†Ã§Â¡Â®Ã¨Â®Â¤ HR Google Sheet Ã¤Â¸Å½ DriveÃ£â‚¬â€š',
    'hr.packageSuccessTitle': 'HR Ã¨Â®Â¾Ã§Â½Â®Ã¥Â®Å’Ã¦Ë†Â',
    'hr.packageSuccessDesc': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â»Ã¯Â¼Å’HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥Â·Â²Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨Ã£â‚¬â€š',
    'hr.packageReceiptPlan': 'Ã¥Â·Â²Ã©â‚¬â€°Ã¥Â¥â€”Ã©Â¤Â',
    'hr.packageReceiptName': 'Ã¥â€¦Â¬Ã¥ÂÂ¸Ã¥ÂÂÃ§Â§Â°',
    'hr.packageReceiptEmail': 'HR Ã©â€šÂ®Ã§Â®Â±',
    'hr.packageReceiptStorage': 'Ã¥Â­ËœÃ¥â€šÂ¨Ã§â€ºÂ®Ã¦Â â€¡',
    'hr.packageReceiptStorageValue': 'HR Google Sheet + HR Google Drive',
    'hr.packageReceiptNotes': 'Ã¥Â¤â€¡Ã¦Â³Â¨',
    'hr.packageDone': 'Ã¥Â®Å’Ã¦Ë†Â',
    'hr.finishCta': 'Ã¤Â¿ÂÃ¥Â­ËœÃ¥Â¹Â¶Ã¦Å¸Â¥Ã§Å“â€¹Ã¨Â¡Â¨Ã¥Ââ€¢',
    'hr.packageViewFinishing': 'Ã¦Å¸Â¥Ã§Å“â€¹Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Å½Ã¥ÂÅ½Ã§Â»Â­Ã¦â€œÂÃ¤Â½Å“',
    'hr.finishingEyebrow': 'HR Ã¦â€Â¶Ã¥Â°Â¾Ã©ËœÂ¶Ã¦Â®Âµ',
    'hr.finishingTitle': 'HR Ã¨Â®Â¾Ã§Â½Â®Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Å½Ã¥ÂÅ½Ã§Â»Â­Ã¦â€œÂÃ¤Â½Å“',
    'hr.finishingDesc': 'Ã¥Å“Â¨Ã¦â€°â€œÃ¥Â¼â‚¬Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¦Ë†â€“Ã¥Â¤ÂÃ¥Ë†Â¶Ã¦Â±â€¡Ã¦â‚¬Â»Ã¥â€°ÂÃ¯Â¼Å’Ã¨Â¯Â·Ã¦Â£â‚¬Ã¦Å¸Â¥Ã©â€¦ÂÃ§Â½Â®Ã§Â»â€œÃ¦Å¾Å“Ã£â‚¬â€š',
    'hr.finishingReady': 'Ã¥ÂÂ¯Ã¦Å â€¢Ã¥â€¦Â¥Ã¤Â½Â¿Ã§â€Â¨',
    'hr.finishingDraft': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¥Â®Å’Ã¦Ë†Â',
    'hr.finishingPackage': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¤Â»ËœÃ¦Â¬Â¾',
    'hr.finishingPaymentConfirmed': 'Ã¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â» Ã‚Â· Ã¤Â»ËœÃ¦Â¬Â¾Ã¥Â·Â²Ã§Â¡Â®Ã¨Â®Â¤',
    'hr.finishingPaymentFree': 'Ã¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â» Ã‚Â· Ã¦â€”Â Ã©Å“â‚¬Ã¤Â»ËœÃ¦Â¬Â¾',
    'hr.finishingPaymentPending': 'Ã§Â­â€°Ã¥Â¾â€¦Ã¤Â»ËœÃ¦Â¬Â¾',
    'hr.finishingPaymentStatus': 'Ã¤Â»ËœÃ¦Â¬Â¾Ã§Å Â¶Ã¦â‚¬Â',
    'hr.finishingRole': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¤Â¸Å½Ã¥â€¦Â¬Ã¥ÂÂ¸',
    'hr.finishingFields': 'Ã§â€Â³Ã¨Â¯Â·Ã¤ÂºÂºÃ¥Â­â€”Ã¦Â®Âµ',
    'hr.finishingFieldsCount': 'Ã¦ËœÂ¾Ã§Â¤Âº {visible} / {total} Ã¤Â¸ÂªÃ¥Â­â€”Ã¦Â®Âµ Ã‚Â· {custom} Ã¤Â¸ÂªÃ¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¥Â­â€”Ã¦Â®Âµ Ã‚Â· {required} Ã¤Â¸ÂªÃ¥Â¿â€¦Ã¥Â¡Â«',
    'hr.finishingAppearance': 'Ã¦Â¨Â¡Ã¦ÂÂ¿Ã¤Â¸Å½Ã¥Â­â€”Ã¤Â½â€œ',
    'hr.finishingStorage': 'HR Ã¥Â­ËœÃ¥â€šÂ¨Ã§â€ºÂ®Ã¦Â â€¡',
    'hr.finishingSheetDetail': '1 Ã¤Â¸Âª HR Ã¨â€¡ÂªÃ¦Å“â€°Ã§Å¡â€ž Google Sheet Ã‚Â· Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¦Â±â€¡Ã¦â‚¬Â»Ã£â‚¬ÂÃ§Â­â€ºÃ©â‚¬â€°Ã£â‚¬ÂÃ¨Â¯Â¦Ã¦Æ’â€¦',
    'hr.finishingDriveDetail': 'HR Ã¨â€¡ÂªÃ¦Å“â€°Ã§Å¡â€ž Google Drive Ã‚Â· Ã§Â®â‚¬Ã¥Å½â€ Ã¤Â¸Å½Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡',
    'hr.finishingPreview': 'Ã¦Å¸Â¥Ã§Å“â€¹Ã§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€”Â¨Ã¦Ë†Â·',
    'hr.finishingCopy': 'Ã¥Â¤ÂÃ¥Ë†Â¶Ã¨Â¡Â¨Ã¥Ââ€¢Ã©â€œÂ¾Ã¦Å½Â¥',
    'hr.finishingBack': 'Ã¨Â¿â€Ã¥â€ºÅ¾ HR Ã¨Â®Â¾Ã§Â½Â®',
    'hr.finishingNoteDraft': 'Ã§Â»Â§Ã§Â»Â­Ã¥Â®Å’Ã¦Ë†ÂÃ¥Â¥â€”Ã©Â¤ÂÃ§Â¡Â®Ã¨Â®Â¤Ã¥ÂÅ½Ã¯Â¼Å’Ã¦â€°ÂÃ¤Â¼Å¡Ã¦Â â€¡Ã¨Â®Â°Ã¤Â¸ÂºÃ¥ÂÂ¯Ã¦Å â€¢Ã¥â€¦Â¥Ã¤Â½Â¿Ã§â€Â¨Ã¥Â¹Â¶Ã¥Ë†â€ Ã¤ÂºÂ«Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š',
    'hr.finishingFreeTierDesc': 'Free Tier Ã¥Â·Â²Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨ Ã¢â‚¬â€ HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¤Â¸Å½Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¥ÂÂ¯Ã¤Â»Â¥Ã§Â«â€¹Ã¥ÂÂ³Ã¥ÂÂ¯Ã§â€Â¨Ã£â‚¬â€š',
    'hr.finishingCopied': 'HR Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Å½Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã¥Â·Â²Ã¥Â¤ÂÃ¥Ë†Â¶Ã£â‚¬â€š',
    'hr.finishingCopyFailed': 'Ã¥â€°ÂªÃ¨Â´Â´Ã¦ÂÂ¿Ã¤Â¸ÂÃ¥ÂÂ¯Ã§â€Â¨Ã£â‚¬â€šÃ©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡{url}',
    'hr.finishingSummaryTitle': 'HR Ã¨Â®Â¾Ã§Â½Â®Ã¦Â±â€¡Ã¦â‚¬Â»',
    'hr.finishingPortalLink': 'Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥',
    'hr.cardboxAlignment': 'Ã¥ÂÂ¡Ã§â€°â€¡Ã¦Â¡â€ Ã¨Â·Å¸Ã©Å¡Â {plan} Ã‚Â· {capability}',
    'hr.sheetIntegrationTitle': 'HR Google Sheet Ã¥Â°Â±Ã§Â»ÂªÃ§Å Â¶Ã¦â‚¬Â',
    'hr.sheetIntegrationHint': 'Ã¨Â®Â¾Ã§Â½Â® Apps Script Ã§Â«Â¯Ã§â€šÂ¹Ã¤Â¸Å½ HR Google Ã¨Â´Â¦Ã¥ÂÂ·Ã£â‚¬â€šÃ§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€œÂ¾Ã¦Å½Â¥Ã¤Â¼Å¡Ã¦ÂÂºÃ¥Â¸Â¦Ã¦Â­Â¤Ã©â€¦ÂÃ§Â½Â®Ã£â‚¬â€šPro/Business Ã¥ÂÂ¯Ã©â‚¬â€°Ã¦â€¹Â©Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬Ã¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°Ã£â‚¬â€š',
    'hr.sheetEmailLabel': 'HR Google Ã¨Â´Â¦Ã¥ÂÂ·Ã©â€šÂ®Ã§Â®Â±',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet Ã§Â«Â¯Ã§â€šÂ¹',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'hr.sheetDriveLabel': 'HR Google Drive Ã¦â€“â€¡Ã¤Â»Â¶Ã¥Â¤Â¹Ã¯Â¼Ë†Ã¥ÂÂ¯Ã©â‚¬â€°Ã¯Â¼â€°',
    'hr.sheetOutputLanguageLabel': 'Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Google Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬',
    'hr.sheetOutputLanguageHint': 'Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬Ã¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°Ã©â‚¬â€šÃ§â€Â¨Ã¤ÂºÅ½ Pro Ã¤Â¸Å½ BusinessÃ£â‚¬â€šÃ§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¥Â¯Â¹Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¥ÂÅ’Ã¦â€“Â¹Ã¥Â§â€¹Ã§Â»Ë†Ã¥Â¼â‚¬Ã¦â€Â¾Ã£â‚¬â€š',
    'hr.sheetOutputLanguageLocked': 'Pro/Business Ã¥ÂÂ¯Ã§â€Â¨',
    'hr.sheetTest': 'Ã¦Âµâ€¹Ã¨Â¯â€¢Ã¨Â¿Å¾Ã¦Å½Â¥',
    'hr.sheetSave': 'Ã¤Â¿ÂÃ¥Â­ËœÃ©â€ºâ€ Ã¦Ë†Â',
    'hr.sheetTabsTitle': 'Google Sheet Ã¦Â â€¡Ã§Â­Â¾Ã§Â»â€œÃ¦Å¾â€ž',
    'hr.sheetTabsHint': 'Ã¥Ë†â€”Ã¤Â¼Å¡Ã©Å¡ÂÃ¥Â½â€œÃ¥â€°ÂÃ¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¦ËœÂ¾Ã§Â¤ÂºÃ§Å¡â€žÃ¥ÂÂ¡Ã§â€°â€¡Ã¦Â¡â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¨Â°Æ’Ã¦â€¢Â´Ã£â‚¬â€šPro/Business Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨ ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ Ã§Å¡â€ž Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¦Â â€¡Ã§Â­Â¾Ã£â‚¬â€š',
    'hr.sheetStatusIdle': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¦Âµâ€¹Ã¨Â¯â€¢Ã£â‚¬â€šÃ§Â«Â¯Ã§â€šÂ¹Ã¤Â¸ÂºÃ§Â©ÂºÃ¦â€”Â¶Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¦Â¨Â¡Ã¥Â¼ÂÃ£â‚¬â€š',
    'hr.sheetStatusReady': 'Ã¥Â·Â²Ã¨Â¿Å¾Ã¦Å½Â¥ Ã‚Â· {message}',
    'hr.sheetStatusFailed': 'Ã§Â«Â¯Ã§â€šÂ¹Ã¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ¯Â¼Å’Ã¤Â½â€ Ã¦Âµâ€¹Ã¨Â¯â€¢Ã¥Â¤Â±Ã¨Â´Â¥Ã¯Â¼Å¡{message}',
    'hr.finishingLinkLabel': 'Ã§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Ë†Ã¥ÂÂ¯Ã¥Ë†â€ Ã¤ÂºÂ«Ã¯Â¼â€°',
    'hr.finishingLinkHint': 'Ã¦Â­Â¤Ã©â€œÂ¾Ã¦Å½Â¥Ã¦ÂÂºÃ¥Â¸Â¦Ã¨ÂÅ’Ã¤Â½ÂÃ£â‚¬ÂÃ©â€”Â®Ã©Â¢ËœÃ£â‚¬ÂÃ§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬Ã£â‚¬ÂÃ¦Â¨Â¡Ã¦ÂÂ¿Ã¤Â¸Å½ HR Sheet Ã©â€ºâ€ Ã¦Ë†ÂÃ£â‚¬â€šÃ¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬Ã©ÂÂµÃ¥Â¾ÂªÃ¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½ HR Ã¨Â®Â¾Ã§Â½Â®Ã£â‚¬â€š',
    'hr.finishingCopyLink': 'Ã¥Â¤ÂÃ¥Ë†Â¶Ã§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€œÂ¾Ã¦Å½Â¥',
    'hr.finishingOpenLink': 'Ã¦â€°â€œÃ¥Â¼â‚¬Ã©â€œÂ¾Ã¦Å½Â¥',
    'hr.finishingLinkReady': 'Ã©â€œÂ¾Ã¦Å½Â¥Ã¥ÂÂ¯Ã¥Å“Â¨Ã¥â€¦Â¶Ã¤Â»â€“Ã¦Â â€¡Ã§Â­Â¾Ã©Â¡ÂµÃ¦Ë†â€“Ã¨Â®Â¾Ã¥Â¤â€¡Ã¤Â¸Å Ã¤Â½Â¿Ã§â€Â¨Ã£â‚¬â€š',
    'hr.finishingLinkCopied': 'Ã§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€œÂ¾Ã¦Å½Â¥Ã¥Â·Â²Ã¥Â¤ÂÃ¥Ë†Â¶Ã£â‚¬â€š',
    'hr.finishingLinkCopyFailed': 'Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¤ÂÃ¥Ë†Â¶Ã¥Â¤Â±Ã¨Â´Â¥Ã¯Â¼Å’Ã¨Â¯Â·Ã¤Â»Å½Ã©â€œÂ¾Ã¦Å½Â¥Ã¨Â¾â€œÃ¥â€¦Â¥Ã¦Â¡â€ Ã¦â€°â€¹Ã¥Å Â¨Ã¥Â¤ÂÃ¥Ë†Â¶Ã£â‚¬â€š',
    'hr.packageBadgeDraft': 'Ã¥Â¥â€”Ã©Â¤ÂÃ¯Â¼Å¡Ã¦Å“ÂªÃ¦Â¿â‚¬Ã¦Â´Â»',
    'hr.packageBadgeActive': '{plan} Ã¥Â¥â€”Ã©Â¤Â - Ã¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â»',
    'hr.tierFreeLabel': 'Free Tier',
    'hr.tierFreeCta': 'Free Tier, Continue',
    'hr.tierProCta': 'Pro Tier',
    'hr.tierBusinessCta': 'Business Tier',
    'hr.tierProNote': 'Ã¨Â¯Â·Ã¥Â®Å’Ã¦Ë†Â Pro Ã¤Â»ËœÃ¦Â¬Â¾Ã¯Â¼Å’Ã¤Â»Â¥Ã¥ÂÂ¯Ã§â€Â¨Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â¹Â¶Ã¨Â®Â© HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥ÂÂ¯Ã§â€Â¨Ã£â‚¬â€š',
    'hr.tierBusinessNote': 'Ã¨Â¯Â·Ã¥Â®Å’Ã¦Ë†Â Business Ã¤Â»ËœÃ¦Â¬Â¾Ã¯Â¼Å’Ã¤Â»Â¥Ã¥ÂÂ¯Ã§â€Â¨Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â¹Â¶Ã¨Â®Â© HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥ÂÂ¯Ã§â€Â¨Ã£â‚¬â€š',
    'hr.tierProPaymentCta': 'Pro Ã¢â‚¬â€ Ã§Â»Â§Ã§Â»Â­Ã¤Â»ËœÃ¦Â¬Â¾',
    'hr.tierBusinessPaymentCta': 'Business Ã¢â‚¬â€ Ã§Â»Â§Ã§Â»Â­Ã¤Â»ËœÃ¦Â¬Â¾',
    'hr.templatePaymentRequired': 'Ã¦Â¨Â¡Ã¦ÂÂ¿ {template} Ã©Å“â‚¬Ã¨Â¦Â {tier} Tier Ã¥Â¥â€”Ã©Â¤ÂÃ£â‚¬â€šÃ¨Â¯Â·Ã¥Â®Å’Ã¦Ë†ÂÃ¤Â»ËœÃ¦Â¬Â¾Ã¥ÂÅ½Ã¥â€ ÂÃ¤Â½Â¿Ã§â€Â¨Ã¨Â¯Â¥Ã¦Â¨Â¡Ã¦ÂÂ¿Ã£â‚¬â€š',
    'hr.packageStorageStatus': 'HR Ã¥Â­ËœÃ¥â€šÂ¨Ã§Å Â¶Ã¦â‚¬Â',
    'hr.packageSheetReady': 'HR Google SheetÃ¯Â¼Å¡Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨',
    'hr.packageSheetPending': 'HR Google SheetÃ¯Â¼Å¡Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢',
    'hr.packageDriveReady': 'HR Google DriveÃ¯Â¼Å¡Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨',
    'hr.packageDrivePending': 'HR Google DriveÃ¯Â¼Å¡Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢',
    'hr.benefit': 'Ã§Â¦ÂÃ¥Ë†Â© / Ã¥Â¾â€¦Ã©Ââ€¡',
    'hr.benefitPlaceholder': 'Ã¤Â¾â€¹Ã¥Â¦â€šÃ¯Â¼Å¡Ã§Â¤Â¾Ã¤Â¿ÂÃ£â‚¬ÂÃ¥â€¢â€ Ã¤Â¸Å¡Ã¤Â¿ÂÃ©â„¢Â©Ã£â‚¬ÂÃ¥Â¼Â¹Ã¦â‚¬Â§Ã¥Å Å¾Ã¥â€¦Â¬Ã£â‚¬ÂÃ¥Â­Â¦Ã¤Â¹Â Ã¦Â´Â¥Ã¨Â´Â´',
    'hr.benefitHint': 'Ã§â€¢â„¢Ã§Â©ÂºÃ¥ÂÂ³Ã¥ÂÂ¯Ã¥Å“Â¨Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã©Å¡ÂÃ¨â€”ÂÃ§Â¦ÂÃ¥Ë†Â©Ã¥Å’ÂºÃ¥Ââ€”Ã£â‚¬â€š',
    'hr.noBenefit': 'Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢',
    'hr.customFieldsTitle': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â„¢â€žÃ¥Å Â Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.customFieldsDesc': 'Ã¦Â·Â»Ã¥Å Â Ã¦Â â€¡Ã¥â€¡â€ Ã¥Â­â€”Ã¦Â®ÂµÃ¤Â»Â¥Ã¥Â¤â€“Ã§Å¡â€žÃ©Â¡Â¹Ã§â€ºÂ®Ã¯Â¼â€ºÃ¤Â¼Å¡Ã¨â€¡ÂªÃ¥Å Â¨Ã¦ËœÂ¾Ã§Â¤ÂºÃ¥Å“Â¨ B Ã¤Â¾Â§Ã¥â€™Å’ HR Sheet Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Â­Ã£â‚¬â€š',
    'hr.customFieldNew': 'Ã¦â€“Â°Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.customFieldLabel': 'Ã¥Â­â€”Ã¦Â®ÂµÃ¥ÂÂÃ§Â§Â°',
    'hr.customFieldType': 'Ã¨Â¾â€œÃ¥â€¦Â¥Ã§Â±Â»Ã¥Å¾â€¹',
    'hr.customFieldTypeText': 'Ã¦â€“â€¡Ã¦Å“Â¬Ã¨Â¾â€œÃ¥â€¦Â¥',
    'hr.customFieldTypeNote': 'Ã©â€¢Â¿Ã¦â€“â€¡Ã¦Å“Â¬',
    'hr.customFieldRequired': 'Ã¥Â¿â€¦Ã¥Â¡Â«',
    'hr.customFieldAdd': 'Ã¦Â·Â»Ã¥Å Â Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.customFieldRemove': 'Ã¥Ë†Â Ã©â„¢Â¤',
    'hr.customFieldsEmpty': 'Ã¦Å¡â€šÃ¦â€”Â Ã©â„¢â€žÃ¥Å Â Ã¥Â­â€”Ã¦Â®ÂµÃ£â‚¬â€š',
    'hr.cardboxReset': 'Ã©â€¡ÂÃ§Â½Â®Ã¦ËœÂ¾Ã§Â¤Âº',
    'hr.cardboxDesc': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¥Å“Â¨ B Ã¤Â¾Â§Ã¥Â¡Â«Ã¥â€ â„¢Ã§Å¡â€žÃ¦â€°â‚¬Ã¦Å“â€°Ã¥ÂÂ¡Ã§â€°â€¡Ã¯Â¼Å’Ã¥Å’â€¦Ã¥ÂÂ«Ã¦ËœÂ¾Ã§Â¤ÂºÃ§Å Â¶Ã¦â‚¬ÂÃ£â‚¬ÂÃ¥Â¿â€¦Ã¥Â¡Â«/Ã©â‚¬â€°Ã¥Â¡Â«Ã£â‚¬ÂÃ¥Â­â€”Ã¦Â®ÂµÃ¦ÂÂ¥Ã¦ÂºÂÃ¯Â¼Å’Ã¤Â»Â¥Ã¥ÂÅ Ã¤Â¸Å½ HR Google Sheet Ã¦Â±â€¡Ã¦â‚¬Â»Ã§Å¡â€žÃ¥â€¦Â³Ã¨Ââ€Ã£â‚¬â€š',
    'hr.cardboxFootnote': 'Ã¦Â­Â¤Ã¥Â¤â€žÃ§Å¡â€žÃ¦â€ºÂ´Ã¦â€Â¹Ã¤Â¼Å¡Ã§Â«â€¹Ã¥ÂÂ³Ã¥Âºâ€Ã§â€Â¨Ã¥Ë†Â° B Ã¤Â¾Â§Ã¥ÂÂ¡Ã§â€°â€¡Ã¤Â¸Å½ Sheet Ã¦â€¢Â°Ã¦ÂÂ®Ã£â‚¬â€šÃ§Â®â‚¬Ã¥Å½â€ Ã¥Â¿â€¦Ã¥Â¡Â«Ã¨Â§â€žÃ¥Ë†â„¢Ã¤Â»ÂÃ¤Â»Â¥Ã§Â¬Â¬ 5 Ã¨Å â€šÃ¤Â¸ÂºÃ¥â€¡â€ Ã£â‚¬â€š',
    'hr.cardboxCount': 'B Ã¤Â¾Â§Ã¦ËœÂ¾Ã§Â¤Âº {visible} / {total} Ã¥Â¼Â Ã¥ÂÂ¡Ã§â€°â€¡',
    'hr.cardboxVisible': 'Ã¥Å“Â¨ B Ã¤Â¾Â§Ã¦ËœÂ¾Ã§Â¤Âº',
    'hr.cardboxHidden': 'Ã¥Â·Â²Ã©Å¡ÂÃ¨â€”Â',
    'hr.cardboxSourceStandard': 'HR Ã¦Â â€¡Ã¥â€¡â€ Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.cardboxSourceCustom': 'HR Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.cardboxSheetIncluded': 'Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Å½ Sheet',
    'hr.cardboxSheetExcluded': 'Ã¤Â¸ÂÃ¨Â¿â€ºÃ¥â€¦Â¥ Sheet',
    'hr.cardboxCvRule': 'Ã§â€Â±Ã§Â¬Â¬ 5 Ã¨Å â€šÃ¨Â®Â¾Ã§Â½Â®',
    'hr.cardboxShow': 'Ã¦ËœÂ¾Ã§Â¤Âº',
    'hr.cardboxAtLeastOne': 'B Ã¤Â¾Â§Ã¨â€¡Â³Ã¥Â°â€˜Ã©Å“â‚¬Ã¨Â¦ÂÃ¤Â¿ÂÃ§â€¢â„¢Ã¤Â¸â‚¬Ã¥Â¼Â Ã¥ÂÂ¯Ã¨Â§ÂÃ¥ÂÂ¡Ã§â€°â€¡Ã£â‚¬â€š',
    'hr.cardboxResetDone': 'Ã¥ÂÂ¡Ã§â€°â€¡Ã§Å Â¶Ã¦â‚¬ÂÃ¥Â·Â²Ã¦ÂÂ¢Ã¥Â¤ÂÃ©Â»ËœÃ¨Â®Â¤',
    'hr.cardboxItemsTitle': 'HR Ã¦Â·Â»Ã¥Å Â Ã§Å¡â€žÃ¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã©Â¡Â¹Ã§â€ºÂ®',
    'hr.cardboxAddItem': 'Ã¦Â·Â»Ã¥Å Â Ã©Â¡Â¹Ã§â€ºÂ®',
    'hr.cardboxEdit': 'Ã§Â¼â€“Ã¨Â¾â€˜',
    'hr.cardboxDelete': 'Ã¥Ë†Â Ã©â„¢Â¤',
    'hr.cardboxCoverRule': 'Ã¥Å“Â¨Ã¦Â­Â¤Ã¥ÂÂ¡Ã§â€°â€¡Ã¤Â¸Â­Ã¨Â®Â¾Ã§Â½Â®',
    'hr.coverLetterTitle': 'Ã¤Â¸Å Ã¤Â¼Â Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡',
    'hr.coverLetterDesc': 'Ã¥Å“Â¨ B Ã¤Â¾Â§Ã¥ÂÂ¯Ã§â€Â¨Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¤Â¸Å Ã¤Â¼Â Ã¥ÂÂ¡Ã§â€°â€¡Ã£â‚¬â€šÃ¦â€“â€¡Ã¤Â»Â¶Ã¦Ë†â€“ Google Drive Ã©â€œÂ¾Ã¦Å½Â¥Ã¤Â¼Å¡Ã¤Â¸â‚¬Ã¥Â¹Â¶Ã¨Â¿â€ºÃ¥â€¦Â¥ HR Ã§Å¡â€ž Sheet Ã¥â€™Å’ DriveÃ£â‚¬â€š',
    'hr.coverLetterEnabled': 'Ã¥ÂÂ¯Ã§â€Â¨Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¤Â¸Å Ã¤Â¼Â ',
    'hr.coverLetterRequired': 'Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¥Â¿â€¦Ã¤Â¼Â ',
    'hr.coverLetterHint': 'Ã¥â€¦Â³Ã©â€”Â­Ã¦â€”Â¶Ã¯Â¼Å’Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¥ÂÂ¡Ã§â€°â€¡Ã¤Â¸ÂÃ¤Â¼Å¡Ã¥â€¡ÂºÃ§Å½Â°Ã¥Å“Â¨ B Ã¤Â¾Â§Ã¯Â¼Å’Ã¤Â¹Å¸Ã¤Â¸ÂÃ¤Â¼Å¡Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦Â±â€¡Ã¦â‚¬Â»Ã£â‚¬â€š',
    'hr.coverLetterUploadHint': 'Ã¨Â¯Â·Ã¤Â»Å½Ã¨Â®Â¾Ã¥Â¤â€¡Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¤Â»Â¶Ã¯Â¼Å’Ã¦Ë†â€“Ã¥Å“Â¨Ã¤Â¸Å Ã¦â€“Â¹Ã§Â²ËœÃ¨Â´Â´Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã§Å¡â€ž Google Drive Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š',
    'hr.additionalQuestions': 'Ã©â„¢â€žÃ¥Å Â Ã¤Â¿Â¡Ã¦ÂÂ¯',
    'hr.customFieldInputPlaceholder': 'Ã¨Â¯Â·Ã¨Â¾â€œÃ¥â€¦Â¥Ã¦â€šÂ¨Ã§Å¡â€žÃ§Â­â€Ã¦Â¡Ë†',
    'hr.customFieldNotePlaceholder': 'Ã¨Â¯Â·Ã¨Â¯Â¦Ã§Â»â€ Ã¦ÂÂÃ¨Â¿Â°Ã¦â€šÂ¨Ã§Å¡â€žÃ§Â­â€Ã¦Â¡Ë†',
    'hr.colBenefit': 'Ã§Â¦ÂÃ¥Ë†Â©',
    'hr.colCustom': 'Ã©â„¢â€žÃ¥Å Â Ã¥Â­â€”Ã¦Â®Âµ',
    'hr.colDocuments': 'Ã¦â€“â€¡Ã¦Â¡Â£',
    'hr.docCv': 'Ã§Â®â‚¬Ã¥Å½â€ ',
    'hr.docCover': 'Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡',
    'hr.benefitPortal': 'Ã¥ÂÂ¯Ã§â€Â¨ B Ã¤Â¾Â§Ã§â€Â³Ã¨Â¯Â·Ã©â€”Â¨Ã¦Ë†Â·',
    'hr.benefitCv': 'PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦ + Ã©Â«Ëœ/Ã¤Â¸Â­/Ã¤Â½Å½Ã¥Å’Â¹Ã©â€¦Â',
    'hr.benefitSheet': 'Ã¦Â±â€¡Ã¦â‚¬Â»Ã¨â€¡Â³ 1 Ã¤Â¸Âª HR Google Sheet + Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¨Â¾â€œÃ¥â€¡ÂºÃ¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°',
    'hr.benefitMultiRole': 'Ã¥Â¤Å¡Ã¨ÂÅ’Ã¤Â½ÂÃ¤Â¸Å½ HR Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¦â€Â¯Ã¦Å’Â',
    'hr.benefitBusinessTemplate': 'Business Ã§ÂºÂ§Ã¦â€¹â€ºÃ¨ÂËœÃ©â€”Â¨Ã¦Ë†Â·Ã¦Â¨Â¡Ã¦ÂÂ¿',
    'hr.benefitFilter': 'Ã¦â€ºÂ´Ã§ÂÂµÃ¦Â´Â»Ã§Å¡â€žÃ¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Å½Ã§Â­â€ºÃ©â‚¬â€° + Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Sheet Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¨Â¾â€œÃ¥â€¡ÂºÃ¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°',
    'hr.noCandidate': 'Ã¦Å¡â€šÃ¦â€”Â Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ£â‚¬â€šÃ¥Ë†â€ Ã¤ÂºÂ«Ã©â€”Â¨Ã¦Ë†Â·Ã©â€œÂ¾Ã¦Å½Â¥Ã¥ÂÂ³Ã¥ÂÂ¯Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¦Å½Â¥Ã¦â€Â¶Ã§â€Â³Ã¨Â¯Â·Ã£â‚¬â€š',
    'hr.colCandidate': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂº',
    'hr.colMatch': 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥ÂºÂ¦',
    'hr.colSelection': 'Ã§Â­â€ºÃ©â‚¬â€°',
    'portal.eyebrow': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·',
    'portal.title': 'Ã¦â€šÂ¨Ã§Å¡â€žÃ§â€Â³Ã¨Â¯Â·Ã¯Â¼Å’Ã¦Â¸â€¦Ã¦â„¢Â°Ã¤Â¸â€Ã¦Å“â€°Ã¦ÂÂ¡Ã§Ââ€ Ã£â‚¬â€š',
    'portal.progress': 'Ã§â€Â³Ã¨Â¯Â·Ã¨Â¿â€ºÃ¥ÂºÂ¦',
    'portal.cvTitle': 'PDF Ã§Â®â‚¬Ã¥Å½â€ ',
    'portal.cvDesc': 'Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã¤Â¿Â¡Ã¦ÂÂ¯Ã¥Â¹Â¶Ã§Â»â„¢Ã¥â€¡ÂºÃ§Â®â‚¬Ã¨Â¦ÂÃ¥Å’Â¹Ã©â€¦ÂÃ¦Å’â€¡Ã¦Â â€¡Ã£â‚¬â€š',
    'portal.cvReady': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Â·Â²Ã¨Â¯Â»Ã¥Ââ€“',
    'portal.cvEmpty': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¤Â¸Å Ã¤Â¼Â Ã§Â®â‚¬Ã¥Å½â€ ',
    'portal.jumpCv': 'Ã¥Â¡Â«Ã¥â€ â„¢Ã§Â®â‚¬Ã¥Å½â€ ',
    'portal.requirementLabel': 'Ã¨ÂÅ’Ã¤Â½ÂÃ¨Â¦ÂÃ¦Â±â€š',
    'portal.matchLabel': 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥ÂºÂ¦',
    'cv.levelHigh': 'Ã©Â«Ëœ',
    'cv.levelMedium': 'Ã¤Â¸Â­',
    'toast.hrTemplate': 'Ã¦Â¨Â¡Ã¦ÂÂ¿Ã¥Â·Â²Ã¥Âºâ€Ã§â€Â¨',
    'toast.hrStatus': 'Ã§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬ÂÃ¥Â·Â²Ã¦â€ºÂ´Ã¦â€“Â°',
    'showcase.hrBuilderTitle': 'HR Ã¦Å¾â€žÃ¥Â»ÂºÃ¥â„¢Â¨Ã¦ÂµÂÃ§Â¨â€¹',
    'showcase.hrBuilderDesc': 'HR Ã¨Â¦ÂÃ¦Â±â€šÃ¤Â¼Å¡Ã¨â€¡ÂªÃ¥Å Â¨Ã¥ÂÂÃ¦ËœÂ Ã¥Å“Â¨Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ©â€”Â¨Ã¦Ë†Â·Ã¤Â¸Â­Ã£â‚¬â€š',
    'sync.eyebrow': 'Google Ã¨Â´Â¦Ã¥ÂÂ·Ã¤Â¸Å½Ã¨Â¡Â¨Ã¦Â Â¼Ã¥ÂÅ’Ã¦Â­Â¥',
    'sync.title': 'Ã¦â€šÂ¨Ã§Å¡â€žÃ¦â€¢Â°Ã¦ÂÂ®Ã¯Â¼Å’Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼Ã£â‚¬â€š',
    'sync.desc': 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã¦â€šÂ¨Ã§Å¡â€ž Google Ã©â€šÂ®Ã§Â®Â±Ã¥â€™Å’ Google Sheet WebhookÃ£â‚¬â€šÃ¦Â¯ÂÃ¦Â¬Â¡Ã¦ÂÂÃ¤ÂºÂ¤Ã©Æ’Â½Ã¤Â¼Å¡Ã¤Â»Â¥ JSON Ã§â€ºÂ´Ã¦Å½Â¥Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦Â¯ÂÃ¤Â½ÂÃ§â€Â¨Ã¦Ë†Â·Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼Ã£â‚¬â€š',
    'sync.googleEmail': 'Google Ã©â€šÂ®Ã§Â®Â±',
    'sync.sheetWebhook': 'Ã¨Â¡Â¨Ã¦Â Â¼ Webhook',
    'sync.webhookUrl': 'Google Sheet Webhook Ã¥Å“Â°Ã¥Ââ‚¬',
    'sync.gform': 'Google Ã¨Â¡Â¨Ã¥Ââ€¢Ã©â€œÂ¾Ã¦Å½Â¥',
    'sync.gformOptional': 'Google Ã¨Â¡Â¨Ã¥Ââ€¢Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Ë†Ã¥ÂÂ¯Ã©â‚¬â€°Ã¯Â¼â€°',
    'sync.emailPlaceholder': 'name@email.com',
    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'sync.gformPlaceholder': 'https://docs.google.com/forms/d/e/.../viewform',
    'sync.save': 'Ã¤Â¿ÂÃ¥Â­ËœÃ¨Â¿Å¾Ã¦Å½Â¥',
    'sync.ownership': 'iziForm Ã¤Â¸ÂÃ¤Â¿ÂÃ¥Â­ËœÃ¦â€šÂ¨Ã§Å¡â€žÃ¦Â°Â¸Ã¤Â¹â€¦Ã§Â­â€Ã¦Â¡Ë†Ã¥â€°Â¯Ã¦Å“Â¬Ã£â‚¬â€šÃ¨Â¡Â¨Ã¦Â Â¼Ã¥Â§â€¹Ã§Â»Ë†Ã¤Â½ÂÃ¤ÂºÅ½Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â´Â¦Ã¥ÂÂ·Ã¥â€™Å’Ã§Â®Â¡Ã¦Å½Â§Ã¤Â¹â€¹Ã¤Â¸â€¹Ã£â‚¬â€š',
    'sync.driveFolder': 'HR Ã§Å¡â€ž Google Drive Ã¦â€“â€¡Ã¤Â»Â¶Ã¥Â¤Â¹Ã¯Â¼Ë†Ã¥ÂÂ¯Ã©â‚¬â€°Ã¯Â¼â€°',
    'sync.drivePlaceholder': 'https://drive.google.com/drive/folders/...',
    'sync.driveHint': 'Ã¨Â¯Â¥Ã¦â€“â€¡Ã¤Â»Â¶Ã¥Â¤Â¹Ã©â€œÂ¾Ã¦Å½Â¥Ã¤Â¼Å¡Ã©Å¡ÂÃ¦â€“â€¡Ã¦Â¡Â£Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Ââ€˜Ã©â‚¬ÂÃ¯Â¼Å’Ã¤Â¾Â¿Ã¤ÂºÅ½ Apps Script Ã¥Â°â€  CV Ã¥â€™Å’Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã¥Â­ËœÃ¥â€¦Â¥Ã¦â€šÂ¨Ã§Å¡â€ž DriveÃ£â‚¬â€š',
    'sync.note': 'iziForm Ã¤Â¸ÂÃ¤Â¼Å¡Ã§Â´Â¢Ã¨Â¦Â Google Ã¥Â¯â€ Ã§Â ÂÃ£â‚¬â€šÃ¥ÂÂªÃ©Å“â‚¬Ã©â€šÂ®Ã§Â®Â±Ã§â€Â¨Ã¤ÂºÅ½Ã¨ÂºÂ«Ã¤Â»Â½Ã¨Â¯â€ Ã¥Ë†Â«Ã¯Â¼Å’Ã¤Â»Â¥Ã¥ÂÅ Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã¥Ë†â€ºÃ¥Â»ÂºÃ§Å¡â€ž Apps Script Webhook Ã¥Å“Â°Ã¥Ââ‚¬Ã£â‚¬â€š',
    'sync.notConnected': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¨Â¿Å¾Ã¦Å½Â¥',
    'sync.googleFilled': 'Ã©â€šÂ®Ã§Â®Â±Ã¥Â·Â²Ã¥Â¡Â«Ã¥â€ â„¢',
    'sync.googleEmpty': 'Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢',
    'sync.sheetFilled': 'Webhook Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨',
    'sync.sheetEmpty': 'Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢',
    'sync.hintReady': 'Ã§Å Â¶Ã¦â‚¬ÂÃ¯Â¼Å¡Webhook Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨ Ã¢â‚¬â€ Ã¦ÂÂÃ¤ÂºÂ¤Ã¥â€ â€¦Ã¥Â®Â¹Ã¥Â°â€ Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼Ã£â‚¬â€š',
    'sync.hintSimulated': 'Ã§Å Â¶Ã¦â‚¬ÂÃ¯Â¼Å¡Webhook Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢ Ã¢â‚¬â€ Ã¦ÂÂÃ¤ÂºÂ¤Ã¥â€ â€¦Ã¥Â®Â¹Ã¤Â»Â¥Ã¦Å“Â¬Ã¥Å“Â°Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¦â€“Â¹Ã¥Â¼ÂÃ¨Â¿ÂÃ¨Â¡Å’Ã£â‚¬â€š',
    'sync.pasteActive': 'WebhookÃ¯Â¼Å¡Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨',
    'sync.pasteSimulated': 'WebhookÃ¯Â¼Å¡Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢Ã¯Â¼Ë†Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¦Â¨Â¡Ã¥Â¼ÂÃ¯Â¼â€°',
    'sync.headerConnected': 'Google Ã¤Â¸Å½Ã¨Â¡Â¨Ã¦Â Â¼Ã¥Â·Â²Ã¨Â¿Å¾Ã¦Å½Â¥',
    'sync.headerEmailOnly': 'Google Ã©â€šÂ®Ã§Â®Â±Ã¥Â·Â²Ã¨Â¿Å¾Ã¦Å½Â¥',
    'sync.headerSheetOnly': 'Ã¨Â¡Â¨Ã¦Â Â¼Ã¥Â·Â²Ã¨Â¿Å¾Ã¦Å½Â¥',
    'sync.sendSimulated': 'Webhook Ã¦Å“ÂªÃ¥Â¡Â«Ã¥â€ â„¢ Ã¢â‚¬â€ Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¿ÂÃ§â€¢â„¢Ã¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¦Â¨Â¡Ã¦â€¹Å¸Ã£â‚¬â€š',
    'sync.sendOk': 'JSON Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Â·Â²Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â° Google Sheet WebhookÃ£â‚¬â€š',
    'sync.sendHttpError': 'Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â° Webhook Ã¥Â¤Â±Ã¨Â´Â¥Ã¯Â¼Ë†HTTP {status}Ã¯Â¼â€°Ã£â‚¬â€š',
    'sync.sendUnreachable': 'Ã¦â€”Â Ã¦Â³â€¢Ã¨Â®Â¿Ã©â€”Â® Webhook Ã¢â‚¬â€ Ã¨Â¯Â·Ã¦Â£â‚¬Ã¦Å¸Â¥Ã©â€œÂ¾Ã¦Å½Â¥Ã¦Ë†â€“ CORSÃ£â‚¬â€š',
    'security.eyebrow': 'Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Â®â€°Ã¥â€¦Â¨',
    'security.title': 'Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â»Å½Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Ë†Â°Ã§Â»â€œÃ¦ÂÅ¸Ã©Æ’Â½Ã¥Â½â€™Ã¦â€šÂ¨Ã¦â€°â‚¬Ã¦Å“â€°Ã£â‚¬â€š',
    'security.desc': 'Ã¦ÂµÂÃ§Â¨â€¹Ã§Â®â‚¬Ã¥Ââ€¢Ã©â‚¬ÂÃ¦ËœÅ½Ã¯Â¼Å¡Ã¥â€ºÅ¾Ã§Â­â€Ã¤Â»Å½Ã¦ÂµÂÃ¨Â§Ë†Ã¥â„¢Â¨Ã§â€ºÂ´Ã¦Å½Â¥Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã¨Â®Â¾Ã§Â½Â®Ã§Å¡â€ž Google Sheet WebhookÃ£â‚¬â€š',
    'security.directTitle': 'Ã§â€ºÂ´Ã¨Â¾Â¾Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â¡Â¨Ã¦Â Â¼',
    'security.directDesc': 'JSON Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¼Å¡Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦â€šÂ¨Ã§Å¡â€ž Webhook Ã¥Å“Â°Ã¥Ââ‚¬Ã£â‚¬â€šiziForm Ã¦Â²Â¡Ã¦Å“â€°Ã©Å¡ÂÃ¨â€”ÂÃ§Å¡â€žÃ¤Â¸Â­Ã¥Â¿Æ’Ã¥Å’â€“Ã§Â­â€Ã¦Â¡Ë†Ã¥Â­ËœÃ¥â€šÂ¨Ã£â‚¬â€š',
    'security.controlTitle': 'Ã¨Â®Â¿Ã©â€”Â®Ã¦ÂÆ’Ã©â„¢ÂÃ§â€Â±Ã¦â€šÂ¨Ã¦Å½Å’Ã¦Å½Â§',
    'security.controlDesc': 'Ã§â€Â±Ã¦â€šÂ¨Ã¥â€ Â³Ã¥Â®Å¡Ã¨Â°ÂÃ¥ÂÂ¯Ã¤Â»Â¥Ã¦Å¸Â¥Ã§Å“â€¹Ã¦Ë†â€“Ã¤Â¿Â®Ã¦â€Â¹Ã¨Â¡Â¨Ã¦Â Â¼Ã¯Â¼Å’Ã¤Â»Â¥Ã¥ÂÅ Ã¤Â½â€¢Ã¦â€”Â¶Ã¦â€™Â¤Ã©â€â‚¬Ã¨Â®Â¿Ã©â€”Â®Ã£â‚¬â€š',
    'security.clearTitle': 'Ã©â‚¬ÂÃ¦ËœÅ½Ã¤Â¸â€Ã¥ÂÂ¯Ã¥Â®Â¡Ã¨Â®Â¡',
    'security.clearDesc': 'Ã¦Â¯ÂÃ¦Â¬Â¡Ã¦ÂÂÃ¤ÂºÂ¤Ã©Æ’Â½Ã¤Â¼Å¡Ã¦ËœÂ¾Ã§Â¤ÂºÃ¥Ââ€˜Ã©â‚¬ÂÃ§Å Â¶Ã¦â‚¬ÂÃ£â‚¬â€šÃ¥Â¦â€šÃ¦Å¾Å“ Webhook Ã¤Â¸ÂºÃ§Â©ÂºÃ¯Â¼Å’iziForm Ã¤Â¼Å¡Ã¦ËœÅ½Ã§Â¡Â®Ã¦Â â€¡Ã¦Â³Â¨Ã¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¦Â¨Â¡Ã¦â€¹Å¸Ã£â‚¬â€š',
    'security.strip': 'Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Ë†â€ Ã§Â±Â»Ã©ÂÂµÃ¥Â¾ÂªÃ¥ÂÅ’Ã¤Â¸â‚¬Ã¥Å½Å¸Ã¥Ë†â„¢Ã¯Â¼Å¡Ã©â€šÂ®Ã§Â®Â±Ã§â€Â¨Ã¤ÂºÅ½Ã¨ÂºÂ«Ã¤Â»Â½Ã¯Â¼Å’Webhook Ã§â€Â¨Ã¤ÂºÅ½Ã¥Â­ËœÃ¥â€šÂ¨Ã¯Â¼Å’Ã¥Â®Å’Ã¦â€¢Â´Ã¦Å½Â§Ã¥Ë†Â¶Ã¦ÂÆ’Ã¥Å“Â¨Ã¦â€šÂ¨Ã¦â€°â€¹Ã¤Â¸Â­Ã£â‚¬â€š',
    'how.eyebrow': 'Ã¤Â½Â¿Ã§â€Â¨Ã¦â€“Â¹Ã¦Â³â€¢',
    'how.title': 'Ã¤Â»Å½Ã¦Æ’Â³Ã¦Â³â€¢Ã¥Ë†Â°Ã¨Â¡Â¨Ã¦Â Â¼Ã¥Â¡Â«Ã¥â€¦â€¦Ã¯Â¼Å’Ã¥ÂÂªÃ©Å“â‚¬Ã¤Â¸â€°Ã¦Â­Â¥Ã£â‚¬â€š',
    'how.desc': 'Ã¦â€”Â Ã©Å“â‚¬Ã§Â¼â€“Ã§Â¨â€¹Ã¯Â¼Å’Ã¦â€”Â Ã©Å“â‚¬Ã©â€¡ÂÃ¦â€“Â°Ã¨Â®Â¾Ã¨Â®Â¡Ã£â‚¬â€šÃ©â‚¬â€°Ã¦â€¹Â©Ã£â‚¬ÂÃ¨Â¿Å¾Ã¦Å½Â¥Ã£â‚¬ÂÃ¥Ë†â€ Ã¤ÂºÂ«Ã¥ÂÂ³Ã¥ÂÂ¯Ã£â‚¬â€š',
    'how.step1Title': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¥Ë†â€ Ã§Â±Â»',
    'how.step1Desc': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€¹â€ºÃ¨ÂËœÃ£â‚¬ÂÃ¦Â´Â»Ã¥Å Â¨Ã£â‚¬ÂÃ¨Â®Â¢Ã¥Ââ€¢Ã£â‚¬ÂÃ¨Â¯Â¾Ã§Â¨â€¹Ã£â‚¬ÂÃ©â€”Â®Ã¥ÂÂ·Ã£â‚¬ÂÃ©Â¡Â¹Ã§â€ºÂ®Ã§Â®â‚¬Ã¦Å Â¥Ã¯Â¼Å’Ã¦Ë†â€“Ã¥Ë†â€ºÃ¥Â»ÂºÃ¨â€¡ÂªÃ©â‚¬â€°Ã¥Ë†â€ Ã§Â±Â»Ã£â‚¬â€š',
    'how.step2Title': 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã©â€šÂ®Ã§Â®Â±Ã¤Â¸Å½Ã¨Â¡Â¨Ã¦Â Â¼',
    'how.step2Desc': 'Ã¥Â¡Â«Ã¥â€ â„¢ Google Ã©â€šÂ®Ã§Â®Â±Ã¥â€™Å’ Apps Script WebhookÃ¯Â¼Å’Ã¨Â®Â©Ã§Â­â€Ã¦Â¡Ë†Ã¨Â¿â€ºÃ¥â€¦Â¥Ã¦â€šÂ¨Ã§Å¡â€žÃ¨Â´Â¦Ã¥ÂÂ·Ã£â‚¬â€š',
    'how.step3Title': 'Ã¥Ë†â€ Ã¤ÂºÂ«Ã©â€œÂ¾Ã¦Å½Â¥Ã¥Â¹Â¶Ã¦Å¸Â¥Ã§Å“â€¹Ã¨Â¡Â¨Ã¦Â Â¼',
    'how.step3Desc': 'Ã¥Â¤ÂÃ¥Ë†Â¶Ã¥Ë†â€ Ã§Â±Â»Ã¤Â¸â€œÃ¥Â±Å¾Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å’Ã§â€ºÂ´Ã¦Å½Â¥Ã¥Å“Â¨ Google Sheet Ã¤Â¸Â­Ã¦Å¸Â¥Ã§Å“â€¹Ã¦Â¯ÂÃ¦ÂÂ¡Ã¥â€ºÅ¾Ã§Â­â€Ã£â‚¬â€š',
    'showcase.eyebrow': 'Ã¦Â¡Ë†Ã¤Â¾â€¹Ã¥Â±â€¢Ã§Â¤Âº',
    'showcase.title': 'Ã§Å“â€¹Ã¥Ë†Â°Ã§Â»â€œÃ¦Å¾Å“Ã¯Â¼Å’Ã¨â‚¬Å’Ã¤Â¸ÂÃ¥ÂÂªÃ¦ËœÂ¯Ã¦Æ’Â³Ã¨Â±Â¡Ã£â‚¬â€š',
    'showcase.desc': 'Ã¤Â¸â€¹Ã¦â€“Â¹Ã¦Â¼â€Ã§Â¤ÂºÃ¥ÂÂ¡Ã§â€°â€¡Ã¤Â¼Å¡Ã¦â€°â€œÃ¥Â¼â‚¬Ã¥Â¸Â¦Ã¦Å“â€°Ã§Â¤ÂºÃ¤Â¾â€¹Ã¦â€¢Â°Ã¦ÂÂ®Ã§Å¡â€žÃ§Å“Å¸Ã¥Â®Å¾Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦ÂµÂÃ§Â¨â€¹Ã£â‚¬â€š',
    'showcase.demoLabel': 'Ã¤ÂºÂ¤Ã¤Âºâ€™Ã¦Â¼â€Ã§Â¤Âº',
    'showcase.recruitTitle': 'Ã¦Â±â€šÃ¨ÂÅ’Ã§â€Â³Ã¨Â¯Â·Ã¦ÂµÂÃ§Â¨â€¹',
    'showcase.recruitDesc': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯Ã£â‚¬ÂPDF Ã§Â®â‚¬Ã¥Å½â€ Ã¥â€™Å’Ã¥Å’Â¹Ã©â€¦ÂÃ¥ÂºÂ¦Ã¦Å’â€¡Ã¦Â â€¡Ã£â‚¬â€š',
    'showcase.eventTitle': 'Ã¦Â´Â»Ã¥Å Â¨Ã¦Å Â¥Ã¥ÂÂ',
    'showcase.eventDesc': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦Â¯â€Ã¨Âµâ€ºÃ¨Â·ÂÃ§Â¦Â»Ã¥Â¹Â¶Ã§Â¡Â®Ã¨Â®Â¤Ã§â€ÂµÃ¥Â­ÂÃ§Â¥Â¨Ã£â‚¬â€š',
    'showcase.surveyTitle': 'Ã¥Â®Â¢Ã¦Ë†Â·Ã©â€”Â®Ã¥ÂÂ·',
    'showcase.surveyDesc': 'Ã¨Â¯â€žÃ¥Ë†â€ Ã£â‚¬ÂÃ¥ÂÂÃ©Â¦Ë†Ã¤Â¸Å½Ã¨â€¡ÂªÃ¥Å Â¨Ã¦Â±â€¡Ã¦â‚¬Â»Ã£â‚¬â€š',
    'pricing.eyebrow': 'Ã¤Â»Â·Ã¦Â Â¼',
    'pricing.title': 'Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¤Â»ËœÃ¨Â´Â¹Ã¯Â¼Å’Ã§Â«â€¹Ã¥ÂÂ³Ã¤Â½Â¿Ã§â€Â¨Ã£â‚¬â€š',
    'pricing.desc': 'Ã§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬ ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ Ã¥Â¯Â¹Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¥ÂÅ’Ã¦â€“Â¹Ã¥Â¼â‚¬Ã¦â€Â¾Ã£â‚¬â€šPro/Business Ã¥Â¢Å¾Ã¥Å Â Ã¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Google Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬Ã£â‚¬â€šÃ¦â€¢Â°Ã¦ÂÂ®Ã¤Â»ÂÃ¤Â¼Å¡Ã¥â€ â„¢Ã¥â€¦Â¥Ã¦â€šÂ¨Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€ž Google Sheet Ã¨Â´Â¦Ã¥ÂÂ·Ã£â‚¬â€š',
    'pricing.compactNote': 'Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦â‚¬Â§Ã¨Â´Â­Ã¤Â¹Â°Ã¯Â¼Å’Ã¦â€”Â Ã¨Â®Â¢Ã©Ëœâ€¦ Ã‚Â· Ã¥â€¦ÂÃ¨Â´Â¹Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â»ÂÃ¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨',
    'pricing.singlePass': 'Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦â‚¬Â§',
    'pricing.promoBadge': 'PROMO NEW LAUNCHING',
    'pricing.perForm': '/Ã¨Â¡Â¨Ã¥Ââ€¢',
    'pricing.perProject': '/Ã©Â¡Â¹Ã§â€ºÂ®',
    'pricing.freeRibbon': 'Ã¨ÂµÂ·Ã¦Â­Â¥Ã¥Â¥â€”Ã©Â¤Â',
    'pricing.free': 'Free',
    'pricing.freeScope': 'Ã¨ÂµÂ·Ã¦Â­Â¥Ã¥Â¥â€”Ã©Â¤Â',
    'pricing.freeNote': 'Ã§â€Â¨Ã¤ÂºÅ½Ã¤Â½â€œÃ©ÂªÅ’Ã¥â€™Å’Ã¦Â»Â¡Ã¨Â¶Â³Ã¤Â¸ÂªÃ¤ÂºÂºÃ©Å“â‚¬Ã¦Â±â€šÃ£â‚¬â€š',
    'pricing.freeBenefit1': '1 Ã¤Â¸ÂªÃ¤Â½Â¿Ã§â€Â¨Ã¤Â¸Â­Ã¨Â¡Â¨Ã¥Ââ€¢',
    'pricing.freeBenefit2': 'Ã¦Â¯ÂÃ¦Å“Ë† 50 Ã¤Â»Â½Ã¥â€ºÅ¾Ã¥Â¤Â',
    'pricing.freeBenefit3': 'Ã¨Â¿Å¾Ã¦Å½Â¥ Google Sheet',
    'pricing.freeBenefit4': 'iziForm Ã¦Â°Â´Ã¥ÂÂ°',
    'pricing.freeCta': 'Ã¥â€¦ÂÃ¨Â´Â¹Ã¥Â¼â‚¬Ã¥Â§â€¹',
    'pricing.proRibbon': 'Pro',
    'pricing.pro': 'Pro',
    'pricing.proBenefit1': 'Ã¦â€”Â Ã©â„¢ÂÃ¥â€ºÅ¾Ã¥Â¤Â',
    'pricing.proBenefit2': 'Ã§Â§Â»Ã©â„¢Â¤ iziForm Ã¦Â°Â´Ã¥ÂÂ°',
    'pricing.proBenefit3': 'PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦',
    'pricing.proBenefit4': 'Ã¦â€°â‚¬Ã¦Å“â€°Ã¨Â¾â€œÃ¥â€¦Â¥Ã§Â±Â»Ã¥Å¾â€¹',
    'pricing.proBenefit5': 'Ã¨â€¡ÂªÃ¥Â®Å¡Ã¤Â¹â€°Ã¥â€œÂÃ§â€°Å’',
    'pricing.choosePro': 'Ã©â‚¬â€°Ã¦â€¹Â© Pro',
    'pricing.businessRibbon': 'Business',
    'pricing.business': 'Business',
    'pricing.businessBenefit1': 'Ã¥Å’â€¦Ã¥ÂÂ«Ã¥â€¦Â¨Ã©Æ’Â¨ PRO Ã¥Å Å¸Ã¨Æ’Â½ + AI Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¥Å’Â¹Ã©â€¦ÂÃ¨Â¯â€žÃ¥Ë†â€ Ã¤Â¸Å½Ã¦Å½â€™Ã¥ÂÂ',
    'pricing.businessBenefit2': 'Ã¥Â¤Å¡Ã§Â®Â¡Ã§Ââ€ Ã¥â€˜Ëœ/Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¨Â®Â¿Ã©â€”Â®',
    'pricing.businessBenefit3': '1 Ã¤Â¸ÂªÃ©Â¡Â¹Ã§â€ºÂ®Ã¥â€ â€¦Ã¥Â¤Å¡Ã¨Â¡Â¨Ã¥Ââ€¢',
    'pricing.businessBenefit4': 'Ã¤Â¼ËœÃ¥â€¦Ë†Ã¦â€Â¯Ã¦Å’Â',
    'pricing.chooseBusiness': 'Ã©â‚¬â€°Ã¦â€¹Â© Business',
    'payment.aria': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€Â¯Ã¤Â»ËœÃ¦â€“Â¹Ã¥Â¼ÂÃ¥â€™Å’Ã¨Â´Â§Ã¥Â¸Â',
    'payment.idr': 'QRIS Ã‚Â· IDR',
    'payment.usd': 'Global Ã‚Â· USD',
    'checkout.eyebrow': 'Ã¥Â¥â€”Ã©Â¤ÂÃ§Â»â€œÃ¨Â´Â¦',
    'checkout.title': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€Â¯Ã¤Â»ËœÃ¦â€“Â¹Ã¥Â¼Â',
    'checkout.desc': 'Ã¦Å¸Â¥Ã§Å“â€¹Ã¥Â·Â²Ã©â‚¬â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¥ÂÅ Ã¥Â½â€œÃ¥â€°ÂÃ¥Â¸ÂÃ§Â§ÂÃ¤Â»Â·Ã¦Â Â¼Ã£â‚¬â€šÃ¦â€šÂ¨Ã¥ÂÂ¯Ã¤Â»Â¥Ã¥Å“Â¨Ã¦Â­Â¤Ã¥Â¤â€žÃ¥Ë†â€¡Ã¦ÂÂ¢Ã¦â€Â¯Ã¤Â»ËœÃ¦â€“Â¹Ã¥Â¼ÂÃ£â‚¬â€š',
    'checkout.webDesc': 'Ã©â‚¬Å¡Ã¨Â¿â€¡Ã§Â»â€œÃ¨Â´Â¦Ã©Â¡ÂµÃ©ÂÂ¢Ã§Â»Â§Ã§Â»Â­ Global / USD Ã¦â€Â¯Ã¤Â»ËœÃ£â‚¬â€š',
    'checkout.webCta': 'Ã¥â€°ÂÃ¥Â¾â‚¬Ã§Â½â€˜Ã©Â¡ÂµÃ¦â€Â¯Ã¤Â»Ëœ ($)',
    'toast.paymentMethod': 'Ã¦â€Â¯Ã¤Â»ËœÃ¦â€“Â¹Ã¥Â¼ÂÃ¯Â¼Å¡{name}',
    'qris.paymentEyebrow': 'QRIS Ã¦â€Â¯Ã¤Â»Ëœ',
    'qris.paymentTitle': 'Ã¦â€Â¯Ã¤Â»Ëœ iziForm Ã¥Â¥â€”Ã©Â¤Â',
    'qris.paymentDesc': 'Ã¦â€°Â«Ã¦ÂÂ QRIS Ã§Â ÂÃ¯Â¼Å’Ã¦Å’â€°Ã©â€¡â€˜Ã©Â¢ÂÃ¨Â½Â¬Ã¨Â´Â¦Ã¯Â¼Å’Ã§â€žÂ¶Ã¥ÂÅ½Ã§Â¡Â®Ã¨Â®Â¤Ã£â‚¬â€šÃ¦â€Â¯Ã¤Â»ËœÃ¥â€¡Â­Ã¨Â¯ÂÃ¤Â¸ÂºÃ¥ÂÂ¯Ã©â‚¬â€°Ã©Â¡Â¹Ã¯Â¼Å’Ã¤Â»â€¦Ã¤Â¿ÂÃ¥Â­ËœÃ¥Å“Â¨Ã¦â€šÂ¨Ã§Å¡â€žÃ¦ÂµÂÃ¨Â§Ë†Ã¥â„¢Â¨Ã¤Â¸Â­Ã£â‚¬â€š',
    'qris.paymentSummary': 'Ã¦â€Â¯Ã¤Â»ËœÃ¦â€˜ËœÃ¨Â¦Â',
    'qris.paymentMerchant': 'Ã¥â€¢â€ Ã¦Ë†Â· / QMID',
    'qris.merchantFallback': 'IZIFORM-QRIS',
    'qris.proofLabel': 'Ã¦â€Â¯Ã¤Â»ËœÃ¥â€¡Â­Ã¨Â¯ÂÃ¯Â¼Ë†Ã¥ÂÂ¯Ã©â‚¬â€°Ã¯Â¼â€°',
    'qris.transferHint': 'Ã¥Â¦â€šÃ¦Å¾Å“Ã¥Â°Å¡Ã¦Å“ÂªÃ¨Â®Â¾Ã§Â½Â® QRISÃ¯Â¼Å’Ã¨Â¯Â·Ã¥â€¦Ë†Ã¤Â»Å½Ã¢â‚¬Å“Ã¦â€Â¯Ã¦Å’ÂÃ¦Ë†â€˜Ã¤Â»Â¬Ã¢â‚¬ÂÃ¨ÂÅ“Ã¥Ââ€¢Ã¥Â®â€°Ã¨Â£â€¦Ã¤ÂºÅ’Ã§Â»Â´Ã§Â ÂÃ¥â€ºÂ¾Ã§â€°â€¡Ã£â‚¬â€š',
    'qris.confirm': 'Ã¦Ë†â€˜Ã¥Â·Â²Ã¨Â½Â¬Ã¨Â´Â¦',
    'toast.qrisPaymentConfirmed': 'Ã¥Â·Â²Ã¦â€Â¶Ã¥Ë†Â° {plan} Ã§Å¡â€žÃ§Â¡Â®Ã¨Â®Â¤Ã£â‚¬â€šÃ¤Â»ËœÃ¦Â¬Â¾Ã©ÂªÅ’Ã¨Â¯ÂÃ¥ÂÅ½Ã¨Â¯Â·Ã¦Å¸Â¥Ã§Å“â€¹Ã¦â€šÂ¨Ã§Å¡â€ž Google SheetÃ£â‚¬â€š',
    'toast.qrisProofSaved': 'Ã¥Â·Â²Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€Â¯Ã¤Â»ËœÃ¥â€¡Â­Ã¨Â¯ÂÃ¯Â¼Å¡{name}',
    'toast.qrisMerchantSaved': 'QRIS Ã¥â€¢â€ Ã¦Ë†Â·Ã¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ£â‚¬â€š',
    'support.aria': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¦â€Â¯Ã¦Å’ÂÃ¦â€“Â¹Ã¥Â¼Â',
    'support.qris': 'QRIS (IDR)',
    'support.web': 'Web / Global ($)',
    'support.webDesc': 'Ã©â‚¬Å¡Ã¨Â¿â€¡ Web / Global Ã©Â¡ÂµÃ©ÂÂ¢Ã¤Â½Â¿Ã§â€Â¨Ã©â€œÂ¶Ã¨Â¡Å’Ã¥ÂÂ¡Ã¦Ë†â€“Ã¥â€ºÂ½Ã©â„¢â€¦Ã¦â€Â¯Ã¤Â»ËœÃ¦â€“Â¹Ã¥Â¼ÂÃ¦â€Â¯Ã¦Å’ÂÃ¦Ë†â€˜Ã¤Â»Â¬Ã£â‚¬â€š',
    'support.webCta': 'Ã©â‚¬Å¡Ã¨Â¿â€¡ Web Ã¦â€Â¯Ã¦Å’Â ($)',
    'support.webHint': 'Ã¨Â¯Â¥Ã©â€œÂ¾Ã¦Å½Â¥Ã¤Â¸ÂºÃ§Â»â€œÃ¨Â´Â¦Ã¥ÂÂ Ã¤Â½ÂÃ©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å’Ã¦Å“â‚¬Ã§Â»Ë†Ã¦â€Â¯Ã¤Â»ËœÃ©â€œÂ¾Ã¦Å½Â¥Ã¥ÂÂ¯Ã§â€Â¨Ã¥ÂÅ½Ã¥ÂÂ³Ã¥ÂÂ¯Ã¦â€ºÂ¿Ã¦ÂÂ¢Ã£â‚¬â€š',
    'toast.supportMethod': 'Ã¦â€Â¯Ã¦Å’ÂÃ¦â€“Â¹Ã¥Â¼ÂÃ¯Â¼Å¡{name}',
    'faq.eyebrow': 'Ã¥Â¸Â¸Ã¨Â§ÂÃ©â€”Â®Ã©Â¢Ëœ',
    'faq.title': 'Ã¥Â¤Â§Ã¥Â®Â¶Ã¦Å“â‚¬Ã¥Â¸Â¸Ã©â€”Â®Ã§Å¡â€žÃ©â€”Â®Ã©Â¢ËœÃ£â‚¬â€š',
    'faq.q1': 'Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¼Å¡Ã¤Â¿ÂÃ¥Â­ËœÃ¥Å“Â¨Ã¦Ë†â€˜Ã¨â€¡ÂªÃ¥Â·Â±Ã§Å¡â€ž Google Sheet Ã¥Ââ€”Ã¯Â¼Å¸',
    'faq.a1': 'Ã¤Â¼Å¡Ã£â‚¬â€šÃ¦â€šÂ¨Ã¨â€¡ÂªÃ¨Â¡Å’Ã¨Â®Â¾Ã§Â½Â® Google Ã©â€šÂ®Ã§Â®Â±Ã¥â€™Å’Ã¨Â¡Â¨Ã¦Â Â¼ WebhookÃ£â‚¬â€šÃ¥ÂÂªÃ¦Å“â€°Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã¦ÂÂÃ¤ÂºÂ¤Ã¦â€”Â¶Ã¯Â¼Å’iziForm Ã¦â€°ÂÃ¤Â¼Å¡Ã¦Å Å  JSON Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¨Â¯Â¥ WebhookÃ£â‚¬â€š',
    'faq.q2': 'Ã©Å“â‚¬Ã¨Â¦ÂÃ¦â€¡â€šÃ§Â¼â€“Ã§Â¨â€¹Ã¥Ââ€”Ã¯Â¼Å¸',
    'faq.a2': 'Ã¤Â¸ÂÃ©Å“â‚¬Ã¨Â¦ÂÃ£â‚¬â€šÃ©â‚¬â€°Ã¦â€¹Â©Ã¥Ë†â€ Ã§Â±Â»Ã¯Â¼Å’Ã¥Â¡Â«Ã¥â€ â„¢Ã©â€šÂ®Ã§Â®Â±Ã¥â€™Å’ WebhookÃ¯Â¼Å’Ã§â€žÂ¶Ã¥ÂÅ½Ã¥Ë†â€ Ã¤ÂºÂ«Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€šÃ¨Â¡Â¨Ã¥Ââ€¢Ã¥Â¤â€“Ã¨Â§â€šÃ¥â€™Å’Ã©â€”Â®Ã©Â¢ËœÃ¦ÂµÂÃ§Â¨â€¹Ã¥Â·Â²Ã§Â»ÂÃ¥â€¡â€ Ã¥Â¤â€¡Ã¥Â¥Â½Ã£â‚¬â€š',
    'faq.q3': 'Ã¥Â¦â€šÃ¦Å¾Å“ Webhook Ã¦Â²Â¡Ã¥Â¡Â«Ã¥â€ â„¢Ã¦â‚¬Å½Ã¤Â¹Ë†Ã¥Å Å¾Ã¯Â¼Å¸',
    'faq.a3': 'Ã¨Â¡Â¨Ã¥Ââ€¢Ã¤Â»ÂÃ¥ÂÂ¯Ã¤Â½â€œÃ©ÂªÅ’Ã£â‚¬â€šÃ¥Å“Â¨Ã¤Â¿ÂÃ¥Â­ËœÃ¦Å“â€°Ã¦â€¢Ë†Ã§Å¡â€ž Google Sheet Webhook Ã¤Â¹â€¹Ã¥â€°ÂÃ¯Â¼Å’Ã¦ÂÂÃ¤ÂºÂ¤Ã¤Â¼Å¡Ã¦Â â€¡Ã¦Â³Â¨Ã¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¦Â¨Â¡Ã¦â€¹Å¸Ã£â‚¬â€š',
    'faq.q4': 'Ã¥ÂÂ¯Ã¤Â»Â¥Ã¦â€ºÂ´Ã¦ÂÂ¢Ã¤Â¸Â»Ã©Â¢ËœÃ¥â€™Å’Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¥Ââ€”Ã¯Â¼Å¸',
    'faq.a4': 'Ã¥ÂÂ¯Ã¤Â»Â¥Ã£â‚¬â€šÃ§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬ ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ Ã¥Â¯Â¹Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¤Â¸Å½Ã¥ÂÅ’Ã¦â€“Â¹Ã¤Â»Å½Ã¤Â¸â‚¬Ã¥Â¼â‚¬Ã¥Â§â€¹Ã¥Â°Â±Ã¥Â¼â‚¬Ã¦â€Â¾Ã£â‚¬â€šÃ¦Â±â€šÃ¨ÂÅ’Ã¨â‚¬â€¦ Google Sheet Ã¨Â¾â€œÃ¥â€¡ÂºÃ¨Â¯Â­Ã¨Â¨â‚¬Ã¯Â¼Ë†ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡Ã¯Â¼â€°Ã©â‚¬â€šÃ§â€Â¨Ã¤ÂºÅ½ Pro Ã¤Â¸Å½ BusinessÃ£â‚¬â€š',
    'faq.q5': 'Pro Ã¥â€™Å’ Business Ã¦Å“â€°Ã¤Â»â‚¬Ã¤Â¹Ë†Ã¥Å’ÂºÃ¥Ë†Â«Ã¯Â¼Å¸',
    'faq.a5': 'Pro Ã¨ÂÅ¡Ã§â€žÂ¦Ã¤Â¸â‚¬Ã¤Â¸ÂªÃ¨Â¡Â¨Ã¥Ââ€¢Ã¦Ë†â€“Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦â€°Â¹Ã¦Â¬Â¡Ã£â‚¬â€šBusiness Ã©ÂÂ¢Ã¥Ââ€˜Ã¥â€ºÂ¢Ã©ËœÅ¸Ã¤Â¸Å½Ã¦â€ºÂ´Ã¥Â¤Â§Ã¥Å¾â€¹Ã¦Â´Â»Ã¥Å Â¨Ã¯Â¼Å’Ã¦â€Â¯Ã¦Å’ÂÃ¥Â¤Å¡Ã¨Â¡Â¨Ã¥Ââ€¢Ã£â‚¬ÂÃ¥â€ºÂ¢Ã©ËœÅ¸Ã¥ÂÂÃ¤Â½Å“Ã¥â€™Å’Ã¦â€¢Â´Ã©Â½ÂÃ§Å¡â€žÃ¨Â¿ÂÃ¨ÂÂ¥Ã§Â®Â¡Ã§Ââ€ Ã£â‚¬â€š',
    'faq.q6': 'Free Ã§Å“Å¸Ã§Å¡â€žÃ¤Â»ÂÃ§â€žÂ¶Ã¥ÂÂ¯Ã§â€Â¨Ã¥Ââ€”Ã¯Â¼Å¸',
    'faq.a6': 'Ã¦ËœÂ¯Ã§Å¡â€žÃ£â‚¬â€šFree Ã¦ËœÂ¯Ã¥â€¦ÂÃ¨Â´Â¹Ã¨ÂµÂ·Ã¦Â­Â¥Ã¥Â¥â€”Ã©Â¤ÂÃ¯Â¼Å’Ã¤Â¸Âº Pro Ã¦Ë†â€“ Business Ã©â‚¬â€°Ã¦â€¹Â©Ã¤Â¸â‚¬Ã¦Â¬Â¡Ã¦â‚¬Â§Ã¥Â¥â€”Ã©Â¤ÂÃ¦â€”Â¶Ã¥Â®Æ’Ã¤Â¾ÂÃ§â€žÂ¶Ã¥ÂÂ¯Ã§â€Â¨Ã£â‚¬â€š',
    'faq.q7': 'PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¦ËœÂ¯Ã¥Å“Â¨Ã¦Ë†â€˜Ã§Å¡â€žÃ¨Â®Â¾Ã¥Â¤â€¡Ã¤Â¸Å Ã¨Â¯Â»Ã¥Ââ€“Ã¥Ââ€”Ã¯Â¼Å¸',
    'faq.a7': 'Ã¦ËœÂ¯Ã§Å¡â€žÃ£â‚¬â€šÃ¦â€“â€¡Ã¦Å“Â¬Ã¦ÂÂÃ¥Ââ€“Ã¤Â¼Å¡Ã¥Å“Â¨Ã¦ÂµÂÃ¨Â§Ë†Ã¥â„¢Â¨Ã¤Â¸Â­Ã¥Â°ÂÃ¨Â¯â€¢Ã¥Â®Å’Ã¦Ë†ÂÃ£â‚¬â€šÃ¥Â¦â€šÃ¦Å¾Å“Ã¦â€”Â Ã¦Â³â€¢Ã¨Â¯Â»Ã¥Ââ€“ PDFÃ¯Â¼Å’iziForm Ã¤Â¼Å¡Ã§Â»â„¢Ã¥â€¡ÂºÃ¦ËœÅ½Ã§Â¡Â®Ã¦ÂÂÃ§Â¤ÂºÃ¯Â¼Å’Ã¦â€šÂ¨Ã¤Â»ÂÃ¥ÂÂ¯Ã¦â€°â€¹Ã¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã£â‚¬â€š',
    'sim.badge': 'Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¦Â¨Â¡Ã¥Â¼Â',
    'sim.desc': 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Â·Â²Ã©Â¢â€žÃ¥Â¡Â«Ã£â‚¬â€šÃ¦â€šÂ¨Ã¥ÂÂ¯Ã¤Â»Â¥Ã¤Â¿Â®Ã¦â€Â¹Ã¯Â¼Å’Ã§â€žÂ¶Ã¥ÂÅ½Ã¨Â¿ÂÃ¨Â¡Å’Ã¥Ë†Â°Ã§Â»â€œÃ¦ÂÅ¸Ã£â‚¬â€š',
    'sim.finish': 'Ã¨Â¿ÂÃ¨Â¡Å’Ã¥Ë†Â°Ã§Â»â€œÃ¦ÂÅ¸',
    'form.back': 'Ã¨Â¿â€Ã¥â€ºÅ¾Ã¤Â»ÂªÃ¨Â¡Â¨Ã§â€ºËœ',
    'form.backShort': 'Ã¤Â»ÂªÃ¨Â¡Â¨Ã§â€ºËœ',
    'form.active': 'Ã¥Â½â€œÃ¥â€°ÂÃ¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å¡',
    'form.change': 'Ã¦â€ºÂ´Ã¦ÂÂ¢Ã¥Ë†â€ Ã§Â±Â»',
    'form.bannerAlt': 'Ã¥â€œÂÃ§â€°Å’Ã¦Â¨ÂªÃ¥Â¹â€¦',
    'form.ribbonTitle': 'Ã¥Â®ËœÃ¦â€“Â¹Ã¦â€¹â€ºÃ¨ÂËœÃ©â€”Â¨Ã¦Ë†Â·',
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia Ã¢â‚¬Â¢ 2026 Ã¤ÂºÂºÃ¦â€°ÂÃ¦â€¹â€ºÃ¨ÂËœ',
    'form.open': 'Ã¥Â¼â‚¬Ã¦â€Â¾Ã¦Å Â¥Ã¥ÂÂ',
    'form.verified': 'Ã¥Â·Â²Ã©ÂªÅ’Ã¨Â¯Â',
    'form.previous': 'Ã¤Â¸Å Ã¤Â¸â‚¬Ã¦Â­Â¥',
    'form.required': 'Ã¥Â¿â€¦Ã¥Â¡Â«',
    'form.optional': 'Ã©â‚¬â€°Ã¥Â¡Â«',
    'form.continue': 'Ã§Â»Â§Ã§Â»Â­',
    'form.submit': 'Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â° Google Sheet',
    'form.finishApplication': 'Ã¥Â®Å’Ã¦Ë†ÂÃ¥Â¹Â¶Ã¦ÂÂÃ¤ÂºÂ¤Ã§â€Â³Ã¨Â¯Â·',
    'form.hint': 'Ã©â‚¬â€°Ã¦â€¹Â©Ã¥ÂÂ¡Ã§â€°â€¡Ã¦Ë†â€“Ã¦Å’â€°',
    'form.questionCounter': 'Ã§Â¬Â¬ {current} Ã©Â¢ËœÃ¯Â¼Å’Ã¥â€¦Â± {total} Ã©Â¢Ëœ',
    'form.ratingSelect': 'Ã¨Â¯Â·Ã©â‚¬â€°Ã¦â€¹Â©Ã¨Â¯â€žÃ¥Ë†â€ ',
    'form.noDocument': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ©â‚¬â€°Ã¦â€¹Â©Ã¦â€“â€¡Ã¦Â¡Â£',
    'form.linkPrefix': 'Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡{value}',
    'footer.desc': 'Ã§Â²Â¾Ã¨â€¡Â´Ã¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å’Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¿ÂÃ§â€¢â„¢Ã¥Å“Â¨Ã¦â€šÂ¨Ã§Å¡â€ž Google SheetÃ£â‚¬â€š',
    'footer.copy': 'Ã‚Â© 2026 iziFormÃ£â‚¬â€šÃ¤Â¸ÂºÃ¦â€ºÂ´Ã¤ÂºÂºÃ¦â‚¬Â§Ã¥Å’â€“Ã§Å¡â€žÃ¨Â¡Â¨Ã¥Ââ€¢Ã¨â‚¬Å’Ã¦â€°â€œÃ©â‚¬Â Ã£â‚¬â€š',
    'modal.eyebrow': 'Ã¨Â´Â¦Ã¥ÂÂ·Ã¤Â¸Å½Ã¨Â¡Â¨Ã¦Â Â¼Ã¨Â®Â¾Ã§Â½Â®',
    'modal.title': 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã¦â€šÂ¨Ã§Å¡â€ž Google Sheet',
    'modal.desc': 'Ã¥Â¡Â«Ã¥â€ â„¢ Google Ã©â€šÂ®Ã§Â®Â±Ã£â‚¬ÂÃ¨Â¡Â¨Ã¥Ââ€¢Ã©â€œÂ¾Ã¦Å½Â¥Ã¥â€™Å’ Apps Script WebhookÃ£â‚¬â€šÃ¦ÂÂÃ¤ÂºÂ¤Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¼Å¡Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦Â­Â¤ WebhookÃ£â‚¬â€š',
    'modal.save': 'Ã¤Â¿ÂÃ¥Â­ËœÃ¨Â®Â¾Ã§Â½Â®',
    'success.title': 'Ã¨Â¡Â¨Ã¥Ââ€¢Ã¦ÂÂÃ¤ÂºÂ¤Ã¦Ë†ÂÃ¥Å Å¸Ã¯Â¼Â',
    'success.desc': 'Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã§Å¡â€ž JSON Ã¦â€¢Â°Ã¦ÂÂ®Ã¤Â¼Å¡Ã¥Ââ€˜Ã©â‚¬ÂÃ¥Ë†Â°Ã¦â€šÂ¨Ã¤Â¿ÂÃ¥Â­ËœÃ§Å¡â€ž Google Sheet WebhookÃ£â‚¬â€šÃ¥Â¦â€šÃ¦Å¾Å“ Webhook Ã¤Â¸ÂºÃ§Â©ÂºÃ¯Â¼Å’Ã¥Ë†â„¢Ã§Å Â¶Ã¦â‚¬ÂÃ¤Â¸ÂºÃ¦Å“Â¬Ã¥Å“Â°Ã¦Â¨Â¡Ã¦â€¹Å¸Ã£â‚¬â€š',
    'success.summary': 'Ã¦â€¢Â°Ã¦ÂÂ®Ã¦â€˜ËœÃ¨Â¦ÂÃ¯Â¼Å¡',
    'success.respondent': 'Ã¥Ââ€”Ã¨Â®Â¿Ã¨â‚¬â€¦Ã¯Â¼Å¡{name} Ã¢â‚¬Â¢ Ã¨Â¡Â¨Ã¥Ââ€¢Ã¯Â¼Å¡{form}',
    'success.sending': 'Ã¥ÂÅ’Ã¦Â­Â¥Ã§Å Â¶Ã¦â‚¬ÂÃ¯Â¼Å¡Ã¦Â­Â£Ã¥Å“Â¨Ã¥â€¡â€ Ã¥Â¤â€¡Ã¦â€¢Â°Ã¦ÂÂ®...',
    'success.statusPrefix': 'Ã¥ÂÅ’Ã¦Â­Â¥Ã§Å Â¶Ã¦â‚¬ÂÃ¯Â¼Å¡',
    'success.applicantLink': 'Ã¨Â¡Â¨Ã¥Ââ€¢Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡{url}',
    'success.sent': 'Ã¥Â·Â²Ã¥Ââ€˜Ã©â‚¬Â',
    'success.simulated': 'Ã¦Â¨Â¡Ã¦â€¹Å¸',
    'success.failed': 'Ã¥Â¤Â±Ã¨Â´Â¥',
    'qris.supportButton': 'Ã¦â€Â¯Ã¦Å’ÂÃ¦Ë†â€˜Ã¤Â»Â¬',
    'qris.supportNote': 'Ã¨â€¡ÂªÃ¦â€žÂ¿Ã¦â€Â¯Ã¦Å’ÂÃ¯Â¼Å’Ã¤Â¸ÂÃ¥Â½Â±Ã¥â€œÂÃ¤Â»Â»Ã¤Â½â€¢Ã¥Å Å¸Ã¨Æ’Â½Ã£â‚¬â€š',
    'qris.eyebrow': 'Ã¨â€¡ÂªÃ¦â€žÂ¿Ã¦â€Â¯Ã¦Å’Â',
    'qris.title': 'Ã¦â€Â¯Ã¦Å’ÂÃ¦Ë†â€˜Ã¤Â»Â¬',
    'qris.desc': 'Ã¥Â¦â€šÃ¦Å¾Å“ iziForm Ã¥Â¸Â®Ã¥Ë†Â°Ã¤Âºâ€ Ã¦â€šÂ¨Ã¯Â¼Å’Ã¥ÂÂ¯Ã¤Â»Â¥Ã©â‚¬Å¡Ã¨Â¿â€¡ QRIS Ã¦Ë†â€“ Web / Global Ã©â€œÂ¾Ã¦Å½Â¥Ã§Â»â„¢Ã¤ÂºË†Ã¦â€Â¯Ã¦Å’ÂÃ£â‚¬â€šÃ¥Â®Å’Ã¥â€¦Â¨Ã¨â€¡ÂªÃ¦â€žÂ¿Ã¯Â¼Å’Ã¤Â¸ÂÃ¤Â¼Å¡Ã¥Â½Â±Ã¥â€œÂÃ¤Â»Â»Ã¤Â½â€¢Ã¥Å Å¸Ã¨Æ’Â½Ã£â‚¬â€š',
    'qris.empty': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¥Â®â€°Ã¨Â£â€¦ QRISÃ£â‚¬â€šÃ¨Â¯Â·Ã¤Â¸Å Ã¤Â¼Â Ã¦â€šÂ¨Ã§Å¡â€žÃ¤ÂºÅ’Ã§Â»Â´Ã§Â ÂÃ¥â€ºÂ¾Ã§â€°â€¡Ã£â‚¬â€š',
    'qris.merchant': 'Ã¥â€¢â€ Ã¦Ë†Â·Ã¥ÂÂÃ§Â§Â° / QMID',
    'qris.merchantPlaceholder': 'Ã§Â¤ÂºÃ¤Â¾â€¹Ã¯Â¼Å¡IZIFORM-QRIS',
    'qris.image': 'Ã¥Â®â€°Ã¨Â£â€¦ QRIS Ã¥â€ºÂ¾Ã§â€°â€¡',
    'qris.hint': 'Ã¥â€ºÂ¾Ã§â€°â€¡Ã¤Â»â€¦Ã¥Å“Â¨Ã¦â€šÂ¨Ã§Å¡â€žÃ¦ÂµÂÃ¨Â§Ë†Ã¥â„¢Â¨Ã¤Â¸Â­Ã©Â¢â€žÃ¨Â§Ë†Ã¯Â¼Å’Ã¤Â¸ÂÃ¤Â¼Å¡Ã¤Â¸Å Ã¤Â¼Â Ã¥Ë†Â°Ã¦Å“ÂÃ¥Å Â¡Ã¥â„¢Â¨Ã£â‚¬â€š',
    'cv.badge': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Ë†â€ Ã¦Å¾Â',
    'cv.title': 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¥Å’Â¹Ã©â€¦ÂÃ¦Å’â€¡Ã¦Â â€¡',
    'cv.subtitle': 'Ã¤Â¾ÂÃ¦ÂÂ®Ã¦â€°â‚¬Ã©â‚¬â€°Ã¨ÂÅ’Ã¤Â½ÂÃ¦Â â€¡Ã¥â€¡â€ Ã§â€Å¸Ã¦Ë†ÂÃ§Å¡â€žÃ§Â®â‚¬Ã¨Â¦ÂÃ¥Å’Â¹Ã©â€¦ÂÃ¦â€˜ËœÃ¨Â¦ÂÃ£â‚¬â€š',
    'cv.uploadPrompt': 'Ã¤Â¸Å Ã¤Â¼Â  PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¥ÂÂ¯Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã¤Â¿Â¡Ã¦ÂÂ¯Ã¥Â¹Â¶Ã¦Å¸Â¥Ã§Å“â€¹Ã¥Å’Â¹Ã©â€¦ÂÃ¥Ë†â€ Ã¦â€¢Â°Ã£â‚¬â€š',
    'cv.unreadable': 'Ã¦â€”Â Ã¦Â³â€¢Ã¥Â°â€  PDF Ã¨Â¯Â»Ã¥Ââ€“Ã¤Â¸ÂºÃ¦â€“â€¡Ã¦Å“Â¬Ã£â‚¬â€šÃ¨Â¯Â·Ã¦â€°â€¹Ã¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã§â€Â³Ã¨Â¯Â·Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯Ã£â‚¬â€š',
    'cv.scoreLabel': 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥Ë†â€ Ã¦â€¢Â°',
    'cv.levelExcellent': 'Ã©ÂÅ¾Ã¥Â¸Â¸Ã¥Å’Â¹Ã©â€¦Â',
    'cv.levelGood': 'Ã¦Â¯â€Ã¨Â¾Æ’Ã¥Å’Â¹Ã©â€¦Â',
    'cv.levelFair': 'Ã©Æ’Â¨Ã¥Ë†â€ Ã§â€ºÂ¸Ã¥â€¦Â³',
    'cv.levelLow': 'Ã¤Â½Å½',
    'cv.matchedLabel': 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥â€¦Â³Ã©â€Â®Ã¨Â¯Â',
    'cv.noMatch': 'Ã¥Â°Å¡Ã¦Å“ÂªÃ¦Â£â‚¬Ã¦Âµâ€¹Ã¥Ë†Â°Ã¥â€¦Â³Ã©â€Â®Ã¨Â¯Â',
    'cv.fieldsFilled': 'Ã¥Â·Â²Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢',
    'cv.autofilledBadge': 'Ã¦ÂÂ¥Ã¨â€¡ÂªÃ§Â®â‚¬Ã¥Å½â€ ',
    'hr.cvBasicHint': 'Ã¨Â¯Â·Ã¤Â¸Å Ã¤Â¼Â Ã¦â€“â€¡Ã¤Â»Â¶Ã¦Ë†â€“Ã§Â²ËœÃ¨Â´Â´Ã¦â€“â€¡Ã¦Â¡Â£Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š',
    'toast.cvAutofillLocked': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€¦â€¦Ã©â‚¬â€šÃ§â€Â¨Ã¤ÂºÅ½ Pro Ã¥â€™Å’ Business Ã¥Â¥â€”Ã©Â¤ÂÃ£â‚¬â€š',
    'cv.missingFields': 'Ã©Å“â‚¬Ã¦â€°â€¹Ã¥Å Â¨Ã¨Â¡Â¥Ã¥â€¦â€¦',
    'cv.payloadLabel': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Å’Â¹Ã©â€¦ÂÃ¥ÂºÂ¦',
    'toast.invalidEmail': 'Google Ã©â€šÂ®Ã§Â®Â±Ã¦Â Â¼Ã¥Â¼ÂÃ¦â€”Â Ã¦â€¢Ë†Ã£â‚¬â€š',
    'toast.invalidUrl': 'Ã©â€œÂ¾Ã¦Å½Â¥Ã¥Â¿â€¦Ã©Â¡Â»Ã¤Â»Â¥ http:// Ã¦Ë†â€“ https:// Ã¥Â¼â‚¬Ã¥Â¤Â´Ã£â‚¬â€š',
    'toast.hrSheetSaved': 'HR Sheet Ã©â€ºâ€ Ã¦Ë†ÂÃ¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ£â‚¬â€š',
    'toast.hrSheetInvalid': 'Ã¨Â¯Â·Ã¥â€ ÂÃ¦Â¬Â¡Ã¦Â£â‚¬Ã¦Å¸Â¥Ã©â€šÂ®Ã§Â®Â±Ã¤Â¸Å½ Sheet/Drive Ã§Â«Â¯Ã§â€šÂ¹Ã©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š',
    'toast.hrSheetTestOk': 'HR Sheet Ã¨Â¿Å¾Ã¦Å½Â¥Ã¦Âµâ€¹Ã¨Â¯â€¢Ã¦Ë†ÂÃ¥Å Å¸Ã£â‚¬â€š',
    'toast.hrSheetTestFailed': 'Ã¨Â¿Å¾Ã¦Å½Â¥Ã¦Âµâ€¹Ã¨Â¯â€¢Ã¥Â¤Â±Ã¨Â´Â¥Ã¯Â¼Å’Ã§Â«Â¯Ã§â€šÂ¹Ã¤Â»ÂÃ¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ£â‚¬â€š',
    'toast.sharedConfigLoaded': 'Ã¥Â·Â²Ã¥Âºâ€Ã§â€Â¨Ã§â€Â³Ã¨Â¯Â·Ã¨â‚¬â€¦Ã©â€œÂ¾Ã¦Å½Â¥Ã¤Â¸Â­Ã§Å¡â€ž HR Ã©â€¦ÂÃ§Â½Â®Ã£â‚¬â€š',
    'toast.settingsSavedWebhook': 'Ã¨Â®Â¾Ã§Â½Â®Ã¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ£â‚¬â€šWebhook Ã¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨ Ã¢â‚¬â€ Ã¦ÂÂÃ¤ÂºÂ¤Ã¦â€”Â¶Ã¤Â¼Å¡Ã¥Ââ€˜Ã©â‚¬ÂÃ¦â€¢Â°Ã¦ÂÂ®Ã£â‚¬â€š',
    'toast.settingsSavedSim': 'Ã¨Â®Â¾Ã§Â½Â®Ã¥Â·Â²Ã¤Â¿ÂÃ¥Â­ËœÃ£â‚¬â€šWebhook Ã¤Â¸ÂºÃ§Â©Âº Ã¢â‚¬â€ Ã¦ÂÂÃ¤ÂºÂ¤Ã¤Â¿ÂÃ¦Å’ÂÃ¦Â¨Â¡Ã¦â€¹Å¸Ã§Å Â¶Ã¦â‚¬ÂÃ£â‚¬â€š',
    'toast.backDashboard': 'Ã¨Â¿â€Ã¥â€ºÅ¾Ã¥Ë†â€ Ã§Â±Â»Ã¤Â»ÂªÃ¨Â¡Â¨Ã§â€ºËœ',
    'toast.sheetReset': 'Google Sheet å·²é‡ç½®ã€‚å‡†å¤‡è¿žæŽ¥æ—¶è¯·é‡æ–°å¡«å†™ã€‚',
    'toast.switchCategory': 'Ã¥Â·Â²Ã¥Ë†â€¡Ã¦ÂÂ¢Ã¥Ë†Â°Ã¥Ë†â€ Ã§Â±Â»Ã¯Â¼Å¡{name}',
    'toast.simulationStarted': 'Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¦Â¨Â¡Ã¥Â¼ÂÃ¥Â·Â²Ã¥Â¼â‚¬Ã¥ÂÂ¯ Ã¢â‚¬â€ Ã§Â¤ÂºÃ¤Â¾â€¹Ã¦â€¢Â°Ã¦ÂÂ®Ã¥Â·Â²Ã©Â¢â€žÃ¥Â¡Â«Ã£â‚¬â€š',
    'toast.simulationFinished': 'Ã¦Â¨Â¡Ã¦â€¹Å¸Ã¥Â®Å’Ã¦Ë†ÂÃ£â‚¬â€šÃ¨Â¯Â·Ã¦Å¸Â¥Ã§Å“â€¹Ã¥Ââ€˜Ã©â‚¬ÂÃ¦â€˜ËœÃ¨Â¦ÂÃ£â‚¬â€š',
    'toast.pdfReading': 'Ã¦Â­Â£Ã¥Å“Â¨Ã¦ÂµÂÃ¨Â§Ë†Ã¥â„¢Â¨Ã¤Â¸Â­Ã¨Â¯Â»Ã¥Ââ€“ PDF Ã§Â®â‚¬Ã¥Å½â€ Ã¦â€“â€¡Ã¦Å“Â¬...',
    'toast.pdfAutofilled': 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Â·Â²Ã¨Â¯Â»Ã¥Ââ€“Ã¯Â¼Å’Ã§â€Â³Ã¨Â¯Â·Ã¤ÂºÂºÃ¤Â¿Â¡Ã¦ÂÂ¯Ã¥Â·Â²Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã£â‚¬â€š',
    'toast.pdfUnreadable': 'Ã¦â€”Â Ã¦Â³â€¢Ã¨Â¯Â»Ã¥Ââ€“ PDF Ã¦â€“â€¡Ã¦Å“Â¬Ã¯Â¼Å’Ã¨Â¯Â·Ã¦â€°â€¹Ã¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã¤Â¿Â¡Ã¦ÂÂ¯Ã£â‚¬â€š',
    'toast.pdfError': 'PDF Ã¥Â¤â€žÃ§Ââ€ Ã¥Â¤Â±Ã¨Â´Â¥Ã¯Â¼Å’Ã¨Â¯Â·Ã¦â€°â€¹Ã¥Å Â¨Ã¥Â¡Â«Ã¥â€ â„¢Ã¤Â¿Â¡Ã¦ÂÂ¯Ã£â‚¬â€š',
    'toast.cvRequired': 'Ã§Â»Â§Ã§Â»Â­Ã¤Â¹â€¹Ã¥â€°ÂÃ¥Â¿â€¦Ã©Â¡Â»Ã¤Â¸Å Ã¤Â¼Â  PDF Ã§Â®â‚¬Ã¥Å½â€ Ã£â‚¬â€š',
    'toast.required': 'Ã¦Â­Â¤Ã©Â¡Â¹Ã¤Â¸ÂºÃ¥Â¿â€¦Ã¥Â¡Â«Ã©Â¡Â¹',
    'toast.requiredFieldsMissing': 'Ã¦ÂÂÃ¤ÂºÂ¤Ã¥â€°ÂÃ¨Â¯Â·Ã¥Â¡Â«Ã¥â€ â„¢Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¿â€¦Ã¥Â¡Â«Ã©Â¡Â¹',
    'toast.hrFreeMode': 'Ã¥â€¦ÂÃ¨Â´Â¹Ã¦Â¨Â¡Ã¥Â¼ÂÃ¥Â·Â²Ã¥ÂÂ¯Ã§â€Â¨ Ã¢â‚¬â€ Ã¥Â·Â²Ã©â‚¬â€°Ã¦â€¹Â©Ã¤Â¸Â­Ã¦â‚¬Â§Ã¦Â¨Â¡Ã¦ÂÂ¿Ã£â‚¬â€š',
    'toast.hrPackageSelected': 'Ã¥Â·Â²Ã©â‚¬â€°Ã¦â€¹Â© {plan} Ã¢â‚¬â€ Ã¨Â¯Â·Ã¥Å“Â¨Ã¦Â±â€¡Ã¦â‚¬Â»Ã¤Â¸Â­Ã§Â»Â§Ã§Â»Â­Ã¤Â»ËœÃ¦Â¬Â¾Ã£â‚¬â€š',
    'toast.hrPackageCancelled': 'Ã¥Â·Â²Ã¥Ââ€“Ã¦Â¶Ë† {plan} Ã¢â‚¬â€ Ã¥Â·Â²Ã¥Ë†â€¡Ã¥â€ºÅ¾ FreeÃ£â‚¬â€š',
    'toast.hrFreeFinishingConfirmed': 'Free Tier Ã¥Â·Â²Ã§Â¡Â®Ã¨Â®Â¤ Ã¢â‚¬â€ HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥Â·Â²Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨Ã£â‚¬â€š',
    'toast.hrPackageConfirmed': '{plan} Ã¥Â·Â²Ã¦Â¿â‚¬Ã¦Â´Â»Ã¯Â¼Å’HR Ã¨Â¡Â¨Ã¥Ââ€¢Ã¥Â·Â²Ã¥ÂÂ¯Ã¤Â½Â¿Ã§â€Â¨Ã£â‚¬â€š',
    'toast.theme': 'Ã§â€¢Å’Ã©ÂÂ¢Ã¤Â¸Â»Ã©Â¢ËœÃ¥Â·Â²Ã¦â€ºÂ´Ã¦â€Â¹Ã¯Â¼Å¡{name}',
    'toast.font': 'Ã¥Â½â€œÃ¥â€°ÂÃ¥Â­â€”Ã¤Â½â€œÃ¯Â¼Å¡{name}',
    'toast.language': 'Ã¨Â¯Â­Ã¨Â¨â‚¬Ã¥Â·Â²Ã¦â€ºÂ´Ã¦â€Â¹Ã¯Â¼Å¡{name}',
    'toast.languageLocked': 'Ã§Â³Â»Ã§Â»Å¸Ã¨Â¯Â­Ã¨Â¨â‚¬ ID/EN/Ã¤Â¸Â­Ã¦â€“â€¡ Ã¥Â¯Â¹Ã¦â€°â‚¬Ã¦Å“â€°Ã¥Â¥â€”Ã©Â¤ÂÃ¥Â¼â‚¬Ã¦â€Â¾Ã£â‚¬â€š',
    'toast.copied': 'Ã©â€œÂ¾Ã¦Å½Â¥Ã¥Â·Â²Ã¥Â¤ÂÃ¥Ë†Â¶Ã¯Â¼Å¡{url}',
    'toast.link': 'Ã©â€œÂ¾Ã¦Å½Â¥Ã¯Â¼Å¡{url}',
    'toast.copyFailed': 'Ã¦â€”Â Ã¦Â³â€¢Ã¨â€¡ÂªÃ¥Å Â¨Ã¥Â¤ÂÃ¥Ë†Â¶Ã¯Â¼Å’Ã¨Â¯Â·Ã¤Â½Â¿Ã§â€Â¨Ã¦ËœÂ¾Ã§Â¤ÂºÃ§Å¡â€žÃ©â€œÂ¾Ã¦Å½Â¥Ã£â‚¬â€š'
  }
};

let advanceTimer = null;
let lastRenderedQuestionKey = null;

const FONT_STACKS = {
  'Plus Jakarta Sans': "'Plus Jakarta Sans', sans-serif",
  'Outfit': "'Outfit', sans-serif",
  'Space Grotesk': "'Space Grotesk', sans-serif",
  'Playfair Display': "'Playfair Display', Georgia, serif"
};

const FONT_I18N_KEYS = {
  'Plus Jakarta Sans': 'font.jakarta',
  'Outfit': 'font.outfit',
  'Space Grotesk': 'font.space',
  'Playfair Display': 'font.playfair'
};

const LANGUAGE_LABELS = {
  id: 'Bahasa Indonesia',
  en: 'English',
  zh: 'Ã¤Â¸Â­Ã¦â€“â€¡'
};

function t(key, vars) {
  const active = I18N[state.currentLanguage] || I18N.id;
  let value = active[key] !== undefined ? active[key] : (I18N.id[key] !== undefined ? I18N.id[key] : key);
  if (vars) {
    Object.entries(vars).forEach(([name, replacement]) => {
      value = value.split(`{${name}}`).join(String(replacement));
    });
  }
  return value;
}

function escapeHtml(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getPreset(key) {
  const base = state.presets[key] || state.presets.recruit;
  const locale = (PRESET_LOCALE[state.currentLanguage] || {})[key];
  let result = base;
  if (locale) {
    result = {
      ...base,
      ...locale,
      questions: base.questions.map((question, index) => ({
        ...question,
        ...(locale.questions && locale.questions[index] ? locale.questions[index] : {})
      }))
    };
  }
  if (key === 'recruit') {
    const requirement = state.hrRequirement || HR_TEMPLATES.tech[state.currentLanguage] || HR_TEMPLATES.tech.id;
    const fixedQuestions = getHrQuestionCopyForPlan();
    const customQuestions = getHrCustomFieldsRaw().map((field, index) => ({
      id: field.id,
      category: `${String(fixedQuestions.length + index + 1).padStart(2, '0')} Ã¢â‚¬Â¢ ${t('hr.additionalQuestions')}`,
      title: field.label,
      subtitle: field.required ? t('form.required') : t('form.optional'),
      type: field.type,
      placeholder: field.type === 'textarea' ? t('hr.customFieldNotePlaceholder') : t('hr.customFieldInputPlaceholder'),
      defaultValue: '',
      required: field.required
    }));
    const questionMap = new Map([...fixedQuestions, ...customQuestions].map((question) => [question.id, question]));
    const questions = getHrCardboxManifest()
      .filter((item) => item.visible)
      .map((item) => {
        const question = questionMap.get(item.id);
        return question ? { ...question, required: item.required } : null;
      })
      .filter(Boolean);
    result = {
      ...result,
      companyName: state.hrCompanyName || result.companyName,
      companyLogo: state.hrCompanyLogo,
      logo: getHrCompanyInitials(),
      subText: `Official Career Portal Ã¢â‚¬Â¢ ${requirement.position} Ã¢â‚¬Â¢ ${requirement.location}`,
      questions
    };
  }
  return result;
}

function applyFontStack() {
  const stack = FONT_STACKS[state.currentFont] || FONT_STACKS['Plus Jakarta Sans'];
  document.body.style.fontFamily = state.currentLanguage === 'zh' ? `'Noto Sans SC', ${stack}` : stack;
}

function updateDisplayTrigger() {
  const value = document.getElementById('display-trigger-value');
  if (value) value.textContent = t(`theme.${state.currentTheme}`);
}

function toggleDisplayMenu() {
  const menu = document.getElementById('display-menu');
  const button = document.getElementById('display-menu-btn');
  if (!menu || !button) return;
  const shouldOpen = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  button.setAttribute('aria-expanded', String(shouldOpen));
}

function closeDisplayMenu() {
  const menu = document.getElementById('display-menu');
  const button = document.getElementById('display-menu-btn');
  if (menu) menu.classList.add('hidden');
  if (button) button.setAttribute('aria-expanded', 'false');
}

function applyTranslations() {
  document.title = t('meta.title');
  document.documentElement.lang = state.currentLanguage === 'zh' ? 'zh-CN' : state.currentLanguage;
  document.documentElement.dataset.langTheme = state.currentLanguage;
  document.body.dataset.langTheme = state.currentLanguage;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.innerHTML = t(element.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.setAttribute('placeholder', t(element.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.setAttribute('title', t(element.getAttribute('data-i18n-title')));
  });

  ['id', 'en', 'zh'].forEach((lang) => {
    const button = document.getElementById(`lang-${lang}`);
    if (!button) return;
    const active = lang === state.currentLanguage;
    button.classList.toggle('active', active);
    button.classList.remove('locked');
    button.disabled = false;
    button.setAttribute('aria-pressed', String(active));
    button.title = '';
  });

  const languageNote = document.getElementById('language-plan-note');
  if (languageNote) {
    languageNote.textContent = t('lang.allTiers');
    languageNote.classList.remove('locked');
  }

  applyFontStack();
}

function defaultPaymentMethodForLanguage(lang) {
  return lang === 'id' ? 'idr' : 'usd';
}

function refreshLanguageUi() {
  applyTranslations();
  renderHrUiTemplateGallery();
  renderHrFontPairControl();
  renderHrUiPreview();
  renderHrCardboxOverview();
  renderCvMatchPanel();
  renderCandidatePortal();
  updateDisplayTrigger();
  updateCandidatePortalOffsets();
}

function setLanguage(lang, options = {}) {
  const preserveTemplate = options.preserveTemplate === true;
  const silent = options.silent === true;
  if (!I18N[lang]) return;
  const previousLanguage = state.currentLanguage;
  state.currentLanguage = lang;
  if (!state.paymentMethodManuallySet) state.paymentMethod = defaultPaymentMethodForLanguage(lang);
  if (!preserveTemplate && lang !== previousLanguage && state.hrTemplateKey !== 'custom') {
    applyHrTemplate(state.hrTemplateKey, true);
  }
  refreshLanguageUi();
  renderPaymentMethod();
  renderPricing();
  if (state.view === 'form') {
    renderActivePresetHeader();
    renderCurrentQuestion();
    updateFloatingDock();
  } else {
    renderDashboard();
  }
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrStatusList();
  renderHrRecapGuide();
  renderHrRecap();
  if (!silent) showToast(t('toast.language', { name: LANGUAGE_LABELS[lang] || lang.toUpperCase() }));
}

function enforceHrLanguagePlan() {
  if (!I18N[state.currentLanguage]) state.currentLanguage = 'id';
  applyTranslations();
  const languageNote = document.getElementById('language-plan-note');
  if (languageNote) {
    languageNote.textContent = t('lang.allTiers');
    languageNote.classList.remove('locked');
  }
}

function seedSimulationAnswers(presetKey) {
  const p = getPreset(presetKey);
  p.questions.forEach((question) => {
    if (state.userResponses[question.id] !== undefined) return;
    if (question.type === 'choice') state.userResponses[question.id] = question.defaultIndex !== undefined ? question.defaultIndex : 0;
    else if (question.type === 'rating') state.userResponses[question.id] = question.defaultValue !== undefined ? question.defaultValue : 0;
    else if (question.type === 'file') state.userResponses[question.id] = { kind: 'link', name: '', size: 0, type: 'url', url: question.placeholder || '' };
    else state.userResponses[question.id] = question.defaultValue !== undefined ? question.defaultValue : '';
  });
}

function previewCategory(presetKey) {
  chooseCategory(presetKey, true);
}

function finishSimulation() {
  if (state.view !== 'form') return;
  seedSimulationAnswers(state.activePresetKey);
  const p = getPreset(state.activePresetKey);
  state.currentStepIndex = p.questions.length - 1;
  renderCurrentQuestion();
  showToast(t('toast.simulationFinished'));
  setTimeout(() => triggerFormSubmissionSuccess(), 140);
}

function setSupportMethod(method, silent = false) {
  const nextMethod = method === 'web' ? 'web' : 'qris';
  state.supportMethod = nextMethod;
  [
    ['qris', 'support-tab-qris', 'support-panel-qris'],
    ['web', 'support-tab-web', 'support-panel-web']
  ].forEach(([key, tabId, panelId]) => {
    const tab = document.getElementById(tabId);
    const panel = document.getElementById(panelId);
    const active = key === nextMethod;
    if (tab) {
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    }
    if (panel) panel.classList.toggle('hidden', !active);
  });
  if (!silent) showToast(t('toast.supportMethod', { name: t(nextMethod === 'web' ? 'support.web' : 'support.qris') }));
}

function openSupportModal() {
  clearAdvanceTimer();
  setSupportMethod(state.paymentMethod === 'usd' ? 'web' : 'qris', true);
  const modal = document.getElementById('qris-modal');
  if (modal) modal.classList.remove('hidden');
  updateQrisPreview();
}

function openQrisModal() {
  openSupportModal();
  setSupportMethod('qris', true);
}

function closeQrisModal() {
  const modal = document.getElementById('qris-modal');
  if (modal) modal.classList.add('hidden');
}

function updateQrisPreview(previewId = 'qris-preview') {
  const preview = document.getElementById(previewId);
  if (!preview) return;
  preview.textContent = '';
  if (state.qrisImageUrl) {
    const image = document.createElement('img');
    image.src = state.qrisImageUrl;
    image.alt = 'QRIS';
    preview.appendChild(image);
  } else {
    preview.textContent = t('qris.empty');
  }
}

function previewQrisImage(file) {
  if (!file) return;
  if (state.qrisImageUrl) URL.revokeObjectURL(state.qrisImageUrl);
  state.qrisImageUrl = URL.createObjectURL(file);
  updateQrisPreview();
  updateQrisPreview('payment-qris-preview');
}

async function extractPdfTextLegacy(file) {
  const buffer = await file.arrayBuffer();
  const raw = new TextDecoder('latin1').decode(buffer);
  const streamRegex = /stream\r?\n([\s\S]*?)endstream/g;
  const streams = [];
  let streamMatch;
  while ((streamMatch = streamRegex.exec(raw)) !== null) {
    streams.push(streamMatch[1].replace(/^\r?\n/, '').replace(/\r?\n$/, ''));
  }

  const decoded = [];
  for (const stream of streams) {
    let content = stream;
    if (typeof DecompressionStream !== 'undefined' && /[\x00-\x08\x0e-\x1f]/.test(content)) {
      try {
        const bytes = new Uint8Array(content.length);
        for (let i = 0; i < content.length; i += 1) bytes[i] = content.charCodeAt(i) & 0xff;
        const decompressor = new DecompressionStream('deflate');
        const writer = decompressor.writable.getWriter();
        writer.write(bytes);
        writer.close();
        const output = await new Response(decompressor.readable).arrayBuffer();
        content = new TextDecoder('latin1').decode(output);
      } catch (err) {
        content = '';
      }
    }
    decoded.push(content);
  }

  const text = decoded.join('\n');
  const values = [];
  const stringRegex = /\((?:\\.|[^\\()])*\)/g;
  let stringMatch;
  while ((stringMatch = stringRegex.exec(text)) !== null) {
    values.push(stringMatch[0].slice(1, -1)
      .replace(/\\([()\\])/g, '$1')
      .replace(/\\n/g, ' ')
      .replace(/\\r/g, ' '));
  }
  return values.join(' ').replace(/\s+/g, ' ').trim();
}

async function extractPdfText(file) {
  if (window.pdfjsLib && window.pdfjsLib.getDocument) {
    try {
      const buffer = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
      const pages = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        pages.push(content.items.map((item) => item.str || '').join(' '));
      }
      const text = pages.join('\n').replace(/\s+/g, ' ').trim();
      if (text) return text;
    } catch (err) {
      return extractPdfTextLegacy(file);
    }
  }
  return extractPdfTextLegacy(file);
}

function computeCandidateMatch(text) {
  const requirement = currentHrRequirement();
  const lower = text.toLowerCase();
  const skills = requirement.skills.split(/[,Ã¯Â¼Å’Ã£â‚¬Â|]/).map((item) => item.trim().toLowerCase()).filter(Boolean);
  const matched = skills.filter((keyword) => lower.includes(keyword));
  const hasEmail = /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(text);
  const hasPhone = /(?:\+?62|0)[\d\s-]{8,16}/.test(text);
  const yearMatch = text.match(/(\d{1,2})\+?\s*(?:tahun|years|Ã¥Â¹Â´)/i);
  const foundYears = yearMatch ? Number(yearMatch[1]) : 0;
  const minYears = Number(requirement.minYears) || 0;
  const meetsYears = foundYears >= minYears;
  const hasEducation = /s1|bachelor|bootcamp|sertifikasi|certification|Ã¦Å“Â¬Ã§Â§â€˜|Ã¨Â®Â­Ã§Â»Æ’Ã¨ÂÂ¥|Ã¨Â¯ÂÃ¤Â¹Â¦/i.test(text);
  const score = Math.min(100, 20 + Math.min(matched.length * 12, 48) + (hasEmail ? 10 : 0) + (hasPhone ? 10 : 0) + (meetsYears ? 12 : 0) + (hasEducation ? 8 : 0));
  const threshold = requirement.matchThreshold === 'high' ? 80 : requirement.matchThreshold === 'low' ? 50 : 70;
  const levelKey = score >= threshold ? 'cv.levelHigh' : score >= threshold - 25 ? 'cv.levelMedium' : 'cv.levelLow';
  return { matched, score, level: t(levelKey), role: requirement.position };
}

function applyCvAutofill(text) {
  if (!hasHrCapability('pro')) {
    showToast(t('toast.cvAutofillLocked'));
    return;
  }
  const nameMatch = text.match(/(?:nama|name)[\s:]*([A-Za-z\\u00C0-\\u024F' .]{3,60})/i);
  const emailMatch = text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  const phoneMatch = text.match(/(?:\+?62|0)[\d\s-]{8,16}/);
  const cityMatch = text.match(/(?:domisili|location|kota|city)[\s:]*([A-Za-z\\u00C0-\\u024F' .]{3,40})/i);
  const educationMatch = text.match(/(?:pendidikan|education|degree|Ã¥Â­Â¦Ã¥Å½â€ )[\s:]*([A-Za-zÃƒâ‚¬-ÃƒÂ¿' .0-9]{3,60})/i);
  const yearMatch = text.match(/(\d{1,2})\+?\s*(?:tahun|years|Ã¥Â¹Â´)/i);
  const match = computeCandidateMatch(text);
  const filled = [];
  const setValue = (id, value) => {
    if (!value) return;
    state.userResponses[id] = String(value).trim().replace(/\s+/g, ' ');
    filled.push(id);
  };

  setValue('recruit_name', nameMatch && nameMatch[1]);
  setValue('recruit_email', emailMatch && emailMatch[0]);
  setValue('recruit_wa', phoneMatch && phoneMatch[0]);
  setValue('recruit_domisili', cityMatch && cityMatch[1]);
  setValue('recruit_education', educationMatch && educationMatch[1]);
  setValue('recruit_experience', yearMatch ? `${yearMatch[1]}+ tahun` : '');
  setValue('recruit_skills', match.matched.join(', '));

  state.cvParse = {
    text,
    filled,
    matched: match.matched,
    score: match.score,
    level: match.level,
    role: match.role,
    requirement: currentHrRequirement()
  };
  renderCurrentQuestion();
}

function renderCvMatchPanel() {
  const panel = document.getElementById('cv-match-panel');
  if (!panel) return;
  const hasUpload = Boolean(state.userResponses['recruit_cv']);
  if (state.activePresetKey !== 'recruit' || !hasHrCapability('pro') || !hasUpload || !state.cvParse) {
    panel.classList.add('hidden');
    panel.innerHTML = '';
    return;
  }

  const matched = state.cvParse.matched && state.cvParse.matched.length
    ? state.cvParse.matched.join(' Ã‚Â· ')
    : t('cv.noMatch');
  const filled = state.cvParse.filled && state.cvParse.filled.length
    ? state.cvParse.filled.join(', ')
    : '-';
  panel.innerHTML = `
    <span class="cv-badge">${escapeHtml(t('cv.badge'))}</span>
    <strong class="cv-title">${escapeHtml(t('cv.title'))}</strong>
    <span class="cv-subtitle">${escapeHtml(t('cv.subtitle'))}</span>
    <div class="cv-score-row">
      <span class="cv-score">${state.cvParse.score}</span>
      <span class="cv-score-label">${escapeHtml(t('cv.scoreLabel'))} Ã‚Â· ${escapeHtml(state.cvParse.level)}</span>
    </div>
    <div class="cv-match-track"><span style="width: ${state.cvParse.score}%"></span></div>
    <p class="cv-meta"><b>${escapeHtml(t('cv.matchedLabel'))}:</b> ${escapeHtml(matched)}</p>
    <p class="cv-meta"><b>${escapeHtml(t('cv.fieldsFilled'))}:</b> ${escapeHtml(filled)}</p>
  `;
  panel.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  loadSheetSettingsFromStorage();
  state.paymentMethod = defaultPaymentMethodForLanguage(state.currentLanguage);
  applyHrTemplate(state.hrTemplateKey, true);
  applyTranslations();
  updateDisplayTrigger();
  renderDashboard();
  renderSyncStatus();
  renderPaymentMethod();
  renderPricing();
  updateQrisPreview();
  setupHrPackageTriggers();
  setupHrFinishingTriggers();
  setupHrUploadDropzones();
  setupKeyboardNavigation();
  if (applyHrSharedConfigFromUrl()) showToast(t('toast.sharedConfigLoaded'));
  window.addEventListener('resize', updateCandidatePortalOffsets);
  observeCandidatePortalOffsets();
  if (document.fonts?.ready) document.fonts.ready.then(updateCandidatePortalOffsets);
  document.addEventListener('click', (event) => {
    const control = document.getElementById('display-control');
    if (!control || control.contains(event.target)) return;
    closeDisplayMenu();
  });
});

function toggleViews() {
  const dashboard = document.getElementById('dashboard-view');
  const form = document.getElementById('form-view');
  const ribbon = document.getElementById('hr-career-ribbon');
  const portal = document.getElementById('candidate-portal');
  const stickyHeader = document.getElementById('candidate-company-sticky');
  const careerShell = document.getElementById('career-portal-shell');
  const formSideSwitcher = document.getElementById('recruit-side-switcher-form');
  const ribbonTitle = document.getElementById('hr-ribbon-title');
  const ribbonStatus = document.getElementById('hr-ribbon-status');
  const banner = document.getElementById('simulation-banner');
  const landingNav = document.getElementById('landing-nav');
  const dashboardButton = document.getElementById('header-dashboard-btn');
  const linkPill = document.getElementById('header-link-pill-wrap');
  const isForm = state.view === 'form';
  const isApplicantFullTemplate = isForm && state.activePresetKey === 'recruit' && state.hrActiveSide === 'b';

  document.body.classList.toggle('applicant-full-template', isApplicantFullTemplate);

  const languageControl = document.getElementById('language-control');
  const hideApplicantLanguageToggle = isApplicantFullTemplate;

  if (dashboard) dashboard.classList.toggle('hidden', state.view !== 'dashboard');
  if (form) form.classList.toggle('hidden', !isForm);
  if (banner) banner.classList.toggle('hidden', !(isForm && state.isSimulation) || isApplicantFullTemplate);
  if (ribbon) ribbon.classList.toggle('hidden', !(isForm && state.activePresetKey === 'recruit') || isApplicantFullTemplate);
  if (portal) portal.classList.toggle('hidden', !(isForm && state.activePresetKey === 'recruit'));
  if (stickyHeader) stickyHeader.classList.toggle('hidden', !(isForm && state.activePresetKey === 'recruit'));
  if (careerShell) careerShell.classList.toggle('hidden', !(isForm && state.activePresetKey === 'recruit'));
  const formNavRow = document.getElementById('form-nav-row');
  const workspaceGuide = document.getElementById('workspace-guide');
  const appHeader = document.querySelector('.app-header');
  const appSubheader = document.querySelector('.app-subheader');
  if (formSideSwitcher) formSideSwitcher.classList.toggle('hidden', !(isForm && state.activePresetKey === 'recruit') || isApplicantFullTemplate);
  if (formNavRow) formNavRow.classList.toggle('hidden', isApplicantFullTemplate);
  if (workspaceGuide) workspaceGuide.classList.toggle('hidden', isApplicantFullTemplate);
  if (landingNav) landingNav.classList.toggle('hidden', isForm || isApplicantFullTemplate);
  if (dashboardButton) dashboardButton.classList.toggle('hidden', !isForm || isApplicantFullTemplate);
  if (linkPill) linkPill.classList.toggle('hidden', !isForm || isApplicantFullTemplate);
  if (languageControl) languageControl.classList.toggle('hidden', hideApplicantLanguageToggle);
  if (appHeader) appHeader.classList.toggle('hidden', isApplicantFullTemplate);
  if (appSubheader) appSubheader.classList.toggle('hidden', isApplicantFullTemplate);
  if (ribbonTitle && isForm) ribbonTitle.textContent = t('form.ribbonTitle');
  if (ribbonStatus && isForm) ribbonStatus.textContent = getPreset(state.activePresetKey).subText;
  renderInfoPanels();
  renderHrSideSwitcher();
  renderCompanyIdentity();
  renderCandidatePortal();
  updateCandidatePortalOffsets();
}

function renderInfoPanels() {
  const hasPanel = Boolean(state.activePanel) && Object.prototype.hasOwnProperty.call(INFO_PANEL_IDS, state.activePanel);
  document.body.dataset.hrBuilder = state.activePanel === 'hrBuilder' ? 'open' : 'closed';
  MAIN_SECTION_IDS.forEach((id) => {
    const section = document.getElementById(id);
    if (section) section.classList.toggle('hidden', hasPanel);
  });
  Object.entries(INFO_PANEL_IDS).forEach(([key, id]) => {
    const panel = document.getElementById(id);
    if (panel) panel.classList.toggle('hidden', key !== state.activePanel);
  });
}

function openInfoPanel(panelKey) {
  if (!Object.prototype.hasOwnProperty.call(INFO_PANEL_IDS, panelKey)) return;
  clearAdvanceTimer();
  if (panelKey === 'hrBuilder') {
    state.activePresetKey = 'recruit';
    state.hrActiveSide = 'a';
  }
  state.view = 'dashboard';
  state.activePanel = panelKey;
  toggleViews();
  if (panelKey === 'hrBuilder') renderHrBuilder();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeInfoPanel() {
  openMainSection('kategori');
}

function openMainSection(sectionId) {
  state.activePanel = '';
  renderInfoPanels();
  scrollToSection(sectionId);
}

function renderDashboard() {
  clearAdvanceTimer();
  state.hrActiveSide = 'a';
  state.view = 'dashboard';
  state.currentStepIndex = 0;
  state.userResponses = {};
  state.isSimulation = false;
  state.cvParse = null;
  document.body.dataset.preset = 'dashboard';

  const grid = document.getElementById('category-grid');
  if (grid) {
    grid.innerHTML = Object.keys(state.presets).map((key, index) => {
      const p = getPreset(key);
      return `
        <article class="category-card-wrap">
          <button type="button" onclick="chooseCategory('${key}', false)"
                  class="category-card" aria-label="${escapeHtml(t('categories.open'))}: ${escapeHtml(p.categoryLabel)}">
            <span class="category-index">${String(index + 1).padStart(2, '0')}</span>
            <span class="category-icon" aria-hidden="true">${escapeHtml(p.categoryIcon)}</span>
            <span class="category-card-copy">
              <span class="category-card-label">${escapeHtml(p.categoryLabel)}</span>
              <span class="category-card-desc">${escapeHtml(p.categoryDesc)}</span>
            </span>
            <span class="category-arrow" aria-hidden="true">&rarr;</span>
          </button>
          ${key === 'custom' ? `<button type="button" onclick="openInfoPanel('custom')" class="custom-options-btn">${escapeHtml(t('custom.options'))}</button>` : ''}
          ${key === 'recruit' ? `<span id="hr-package-dashboard-badge" class="category-package-badge"></span>` : ''}
        </article>
      `;
    }).join('');
  }

  renderHrPackageStatus();
  toggleViews();
  renderSyncStatus();
  renderCvMatchPanel();

  const headerPill = document.getElementById('header-link-pill');
  if (headerPill) headerPill.textContent = 'iziform.app';
}

function scrollToSection(sectionId) {
  if (state.activePanel) {
    state.activePanel = '';
    renderInfoPanels();
  }
  const target = document.getElementById(sectionId);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderPaymentMethod() {
  [
    ['payment-idr-btn', 'checkout-idr-btn', 'custom-idr-btn', 'idr'],
    ['payment-usd-btn', 'checkout-usd-btn', 'custom-usd-btn', 'usd']
  ].forEach(([headerId, checkoutId, customId, method]) => {
    const active = method === state.paymentMethod;
    [headerId, checkoutId, customId].forEach((id) => {
      const button = document.getElementById(id);
      if (!button) return;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  });
  renderCustomTiers();
  renderHrPricing();
}

function setPaymentMethod(method, manual = true) {
  const nextMethod = method === 'usd' ? 'usd' : 'idr';
  state.paymentMethod = nextMethod;
  if (manual) state.paymentMethodManuallySet = true;
  renderPaymentMethod();
  renderPricing();
  renderCheckoutPayment();
  showToast(t('toast.paymentMethod', { name: t(nextMethod === 'usd' ? 'payment.usd' : 'payment.idr') }));
}

function setCheckoutPaymentMethod(method) {
  setPaymentMethod(method, true);
}

function renderCustomTiers() {
  Object.values(CUSTOM_PRICING).forEach((plan) => {
    const element = document.getElementById(plan.id);
    if (element) element.textContent = plan[state.paymentMethod];
  });
  const lightLoad = document.getElementById('custom-light-load');
  if (lightLoad) lightLoad.textContent = t('custom.loadLight');
  const complexLoad = document.getElementById('custom-complex-load');
  if (complexLoad) complexLoad.textContent = t('custom.loadComplex');
}

function currentHrRequirement() {
  return state.hrRequirement || HR_TEMPLATES.tech[state.currentLanguage] || HR_TEMPLATES.tech.id;
}

function cloneHrRequirement(source = currentHrRequirement()) {
  const base = source || {};
  return {
    ...base,
    customFields: (Array.isArray(base.customFields) ? base.customFields : []).map((field) => ({ ...field }))
  };
}

function getHrBenefitText() {
  return String(currentHrRequirement().benefit || '').trim();
}

function getHrCustomFieldsRaw() {
  const fields = currentHrRequirement().customFields;
  if (!Array.isArray(fields)) return [];
  return fields
    .filter((field) => field && typeof field.label === 'string' && field.label.trim() && field.id)
    .map((field) => ({
      id: String(field.id),
      label: field.label.trim(),
      type: field.type === 'textarea' ? 'textarea' : 'text',
      required: Boolean(field.required)
    }));
}

function getHrCardboxSetting(id) {
  return state.hrCardboxSettings[id] || {};
}

function isHrCardboxVisible(id) {
  if (id === 'recruit_cover_letter') return currentHrRequirement().coverLetterEnabled === true;
  return getHrCardboxSetting(id).visible !== false;
}

function getHrCardboxManifest() {
  const requirement = currentHrRequirement();
  const fixed = getHrQuestionCopyForPlan().map((question) => ({
    id: question.id,
    category: question.category,
    title: question.title,
    source: 'standard',
    required: question.id === 'recruit_cv' ? requirement.cvRequired !== false : Boolean(getHrCardboxSetting(question.id).required),
    customIndex: -1
  }));
  if (!fixed.some((question) => question.id === 'recruit_cover_letter')) {
    fixed.push({
      id: 'recruit_cover_letter',
      category: `11 Ã¢â‚¬Â¢ ${t('hr.coverLetterTitle')}`,
      title: t('hr.coverLetterTitle'),
      source: 'standard',
      required: Boolean(requirement.coverLetterRequired),
      customIndex: -1
    });
  }
  const custom = getHrCustomFieldsRaw().map((field, index) => ({
    id: field.id,
    category: `${String(fixed.length + index + 1).padStart(2, '0')} Ã¢â‚¬Â¢ ${t('hr.additionalQuestions')}`,
    title: field.label,
    source: 'custom',
    required: field.required,
    customIndex: index
  }));
  return [...fixed, ...custom].map((item) => {
    let visible = isHrCardboxVisible(item.id);
    let required = item.required;
    if (item.id === 'recruit_cover_letter') {
      visible = requirement.coverLetterEnabled === true;
      required = visible && requirement.coverLetterRequired === true;
    }
    return { ...item, visible, required, special: item.id === 'recruit_cover_letter' ? 'coverLetter' : '' };
  });
}

function getHrCustomFields() {
  return getHrCustomFieldsRaw().filter((field) => isHrCardboxVisible(field.id));
}

function renderHrCardboxOverview() {
  setTextById('hr-capability-note', getHrCapabilityCopy());
  setTextById('hr-package-capability-detail', getHrCapabilityCopy());
  const list = document.getElementById('hr-cardbox-list');
  if (!list) return;
  const manifest = getHrCardboxManifest();
  const visibleCount = manifest.filter((item) => item.visible).length;
  const summary = document.getElementById('hr-cardbox-summary');
  if (summary) {
    const plan = getHrCapabilityPlan();
    summary.innerHTML = `
      <span class="hr-cardbox-summary-pill">${escapeHtml(t('hr.cardboxCount', { visible: visibleCount, total: manifest.length }))}</span>
      <span class="hr-cardbox-summary-pill hr-cardbox-summary-pill-plan">${escapeHtml(t('hr.cardboxAlignment', { plan: getHrTierDisplayLabel(plan), capability: getHrCapabilityCopyForPlan(plan) }))}</span>`;
  }
  list.innerHTML = manifest.map((item) => {
    const requiredLabel = item.required ? t('form.required') : t('form.optional');
    const statusLabel = item.visible ? t('hr.cardboxVisible') : t('hr.cardboxHidden');
    const sourceLabel = item.source === 'custom' ? t('hr.cardboxSourceCustom') : t('hr.cardboxSourceStandard');
    const sheetLabel = item.visible ? t('hr.cardboxSheetIncluded') : t('hr.cardboxSheetExcluded');
    const cvLocked = item.id === 'recruit_cv';
    const coverSpecial = item.special === 'coverLetter';
    const requiredDisabled = cvLocked || (coverSpecial && !item.visible);
    const ruleLabel = cvLocked ? t('hr.cardboxCvRule') : coverSpecial ? t('hr.cardboxCoverRule') : '';
    const visibleChecked = item.visible ? ' checked' : '';
    const requiredChecked = item.required ? ' checked' : '';
    const itemActions = item.customIndex >= 0 ? `
          <button type="button" class="hr-cardbox-mini" onclick="focusHrCustomItem(${item.customIndex})">${escapeHtml(t('hr.cardboxEdit'))}</button>
          <button type="button" class="hr-cardbox-mini danger" onclick="removeHrCustomField(${item.customIndex})">${escapeHtml(t('hr.cardboxDelete'))}</button>` : '';
    return `
      <div class="hr-cardbox-row ${item.visible ? '' : 'is-hidden'}">
        <div class="hr-cardbox-main">
          <b>${escapeHtml(item.title)}</b>
          <small>${escapeHtml(item.category)} Ã‚Â· ${escapeHtml(sourceLabel)}</small>
        </div>
        <div class="hr-cardbox-tags">
          <span class="hr-cardbox-tag ${item.visible ? 'active' : 'muted'}">${escapeHtml(statusLabel)}</span>
          <span class="hr-cardbox-tag">${escapeHtml(requiredLabel)}${ruleLabel ? ` Ã‚Â· ${escapeHtml(ruleLabel)}` : ''}</span>
          <span class="hr-cardbox-tag ${item.visible ? '' : 'muted'}">${escapeHtml(sheetLabel)}</span>
        </div>
        <div class="hr-cardbox-controls">
          <label class="hr-cardbox-control"><input type="checkbox"${visibleChecked} onchange="setHrCardboxVisible('${escapeHtml(item.id)}', this.checked)"> <span>${escapeHtml(t('hr.cardboxShow'))}</span></label>
          <label class="hr-cardbox-control"><input type="checkbox"${requiredChecked}${requiredDisabled ? ' disabled' : ''} onchange="setHrCardboxRequired('${escapeHtml(item.id)}', this.checked)"> <span>${escapeHtml(t('form.required'))}</span></label>
          ${itemActions}
        </div>
      </div>`;
  }).join('');
}

function setHrCoverLetterState(patch) {
  if (!state.hrRequirement) return;
  Object.assign(state.hrRequirement, patch);
  if (!state.hrRequirement.coverLetterEnabled) state.hrRequirement.coverLetterRequired = false;
  state.hrTemplateKey = 'custom';
  renderHrCoverLetterControl();
  refreshHrRequirementViews();
  updateFloatingDock();
}

function setHrCardboxVisible(id, visible) {
  if (id === 'recruit_cover_letter') {
    setHrCoverLetterState({ coverLetterEnabled: Boolean(visible) });
    return;
  }
  if (!visible) {
    const manifest = getHrCardboxManifest();
    if (manifest.filter((item) => item.visible).length <= 1) {
      renderHrCardboxOverview();
      showToast(t('hr.cardboxAtLeastOne'));
      return;
    }
  }
  if (!state.hrCardboxSettings[id]) state.hrCardboxSettings[id] = {};
  state.hrCardboxSettings[id].visible = Boolean(visible);
  refreshHrRequirementViews();
  updateFloatingDock();
}

function setHrCardboxRequired(id, required) {
  if (id === 'recruit_cover_letter') {
    setHrCoverLetterState({ coverLetterRequired: Boolean(required) });
    return;
  }
  const item = getHrCardboxManifest().find((entry) => entry.id === id);
  if (!item || item.customIndex < 0) {
    if (!state.hrCardboxSettings[id]) state.hrCardboxSettings[id] = {};
    state.hrCardboxSettings[id].required = Boolean(required);
  } else if (state.hrRequirement && Array.isArray(state.hrRequirement.customFields)) {
    const field = state.hrRequirement.customFields[item.customIndex];
    if (field) field.required = Boolean(required);
    renderHrCustomFieldEditor();
  }
  refreshHrRequirementViews();
}

function resetHrCardboxSettings() {
  state.hrCardboxSettings = {};
  if (state.hrRequirement) {
    state.hrRequirement.coverLetterEnabled = false;
    state.hrRequirement.coverLetterRequired = false;
  }
  renderHrCustomFieldEditor();
  renderHrCoverLetterControl();
  refreshHrRequirementViews();
  updateFloatingDock();
  showToast(t('hr.cardboxResetDone'));
}

function renderBenefitDisplays() {
  const benefit = getHrBenefitText();
  document.querySelectorAll('[data-hr-benefit-value]').forEach((node) => {
    node.textContent = benefit || t('hr.noBenefit');
  });
  document.querySelectorAll('[data-hr-benefit-wrap]').forEach((node) => {
    const visible = Boolean(benefit);
    node.classList.toggle('hidden', !visible);
    if (visible) node.removeAttribute('hidden');
    else node.setAttribute('hidden', '');
  });
}

function getHrCompanyInitials(name = state.hrCompanyName) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  const initials = words.slice(0, 2).map((word) => word[0]).join('').toUpperCase();
  return initials || 'iF';
}

function setCompanyLogoMarkup(element, logo, name) {
  if (!element) return;
  if (logo) {
    element.innerHTML = `<img src="${escapeHtml(logo)}" alt="${escapeHtml(name || 'Company logo')}">`;
    return;
  }
  element.textContent = getHrCompanyInitials(name);
}

function updateHrCompanyName(value) {
  state.hrCompanyName = String(value || '').trim();
  syncHrPackageFromSettings();
  renderHrLogoPreview();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') {
    renderActivePresetHeader();
    renderCurrentQuestion();
  }
}

const HR_UPLOAD_ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
const HR_UPLOAD_MAX_MB = { logo: 5, banner: 8 };

function setHrCompanyLogo(value) {
  state.hrCompanyLogo = String(value || '');
  renderHrLogoPreview();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') renderActivePresetHeader();
}

function showHrUploadError(kind, message) {
  const error = document.getElementById(kind === 'logo' ? 'hr-logo-error' : 'hr-banner-error');
  if (!error) return;
  error.textContent = message;
  error.classList.remove('hidden');
}

function clearHrUploadError(kind) {
  const error = document.getElementById(kind === 'logo' ? 'hr-logo-error' : 'hr-banner-error');
  if (!error) return;
  error.textContent = '';
  error.classList.add('hidden');
}

function handleHrImageUpload(file, kind) {
  if (!file) return;
  clearHrUploadError(kind);
  if (!HR_UPLOAD_ACCEPTED_TYPES.includes(file.type)) {
    showHrUploadError(kind, t('hr.uploadInvalidType'));
    return;
  }
  const maxMb = HR_UPLOAD_MAX_MB[kind] || 5;
  if (file.size > maxMb * 1024 * 1024) {
    showHrUploadError(kind, t('hr.uploadTooLarge', { size: maxMb }));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (kind === 'logo') setHrCompanyLogo(reader.result);
    else setHrCompanyBanner(reader.result);
    clearHrUploadError(kind);
  };
  reader.onerror = () => showHrUploadError(kind, t('hr.uploadReadError'));
  reader.readAsDataURL(file);
}

function setupHrUploadDropzones() {
  document.querySelectorAll('.hr-upload-dropzone').forEach((zone) => {
    const kind = zone.getAttribute('data-upload-target');
    const input = document.getElementById(kind === 'logo' ? 'hr-logo-input' : 'hr-banner-input');
    if (!input) return;
    ['dragenter', 'dragover'].forEach((name) => {
      zone.addEventListener(name, (event) => {
        event.preventDefault();
        event.stopPropagation();
        zone.classList.add('is-dragover');
      });
    });
    zone.addEventListener('dragleave', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!zone.contains(event.relatedTarget)) zone.classList.remove('is-dragover');
    });
    zone.addEventListener('drop', (event) => {
      event.preventDefault();
      event.stopPropagation();
      zone.classList.remove('is-dragover');
      const file = event.dataTransfer && event.dataTransfer.files ? event.dataTransfer.files[0] : null;
      handleHrImageUpload(file, kind);
      input.value = '';
    });
    zone.addEventListener('click', (event) => {
      if (event.target.closest('button, label, input')) return;
      input.click();
    });
    zone.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      input.click();
    });
  });
}

function handleHrLogoInput(file) {
  handleHrImageUpload(file, 'logo');
}

function clearHrLogo() {
  setHrCompanyLogo('');
  clearHrUploadError('logo');
  const input = document.getElementById('hr-logo-input');
  if (input) input.value = '';
}

function renderHrLogoPreview() {
  setCompanyLogoMarkup(document.getElementById('hr-logo-preview'), state.hrCompanyLogo, state.hrCompanyName);
  const clearButton = document.getElementById('hr-logo-clear');
  if (clearButton) clearButton.classList.toggle('hidden', !state.hrCompanyLogo);
}

function updateHrCompanyField(field, value) {
  if (!['industry', 'description', 'website'].includes(field)) return;
  state.hrCompanyProfile[field] = String(value || '');
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') renderActivePresetHeader();
}

function getHrCompanyIdentityItemsRaw() {
  if (!Array.isArray(state.hrCompanyIdentityItems)) state.hrCompanyIdentityItems = [];
  return state.hrCompanyIdentityItems;
}

function getFilledHrCustomDetailItems() {
  return getHrCompanyIdentityItemsRaw()
    .map((item) => ({ label: String(item.label || '').trim(), value: String(item.value || '').trim() }))
    .filter((item) => item.label && item.value);
}

function getFilledHrCompanyIdentityItems() {
  const profile = state.hrCompanyProfile || {};
  const builtIn = [
    { label: t('hr.industry'), value: profile.industry },
    { label: t('hr.description'), value: profile.description },
    { label: t('hr.website'), value: profile.website }
  ];
  return [...builtIn, ...getFilledHrCustomDetailItems()]
    .map((item) => ({ label: String(item.label || '').trim(), value: String(item.value || '').trim() }))
    .filter((item) => item.label && item.value);
}

function hasFilledHrCompanyIdentity() {
  return Boolean(String(state.hrCompanyName || '').trim()) || getFilledHrCompanyIdentityItems().length > 0;
}

function renderHrCompanyIdentityEditor() {
  const list = document.getElementById('hr-company-identity-list');
  if (!list) return;
  const items = getHrCompanyIdentityItemsRaw();
  if (!items.length) {
    list.innerHTML = `<p class="hr-identity-items-empty">${escapeHtml(t('hr.identityItemsEmpty'))}</p>`;
    return;
  }
  list.innerHTML = items.map((item, index) => `
    <div class="hr-identity-item-row">
      <label class="hr-form-field">
        <span data-i18n="hr.identityItemLabel">Label item</span>
        <input type="text" value="${escapeHtml(item.label)}" oninput="updateHrCompanyIdentityItem(${index}, 'label', this.value)">
      </label>
      <label class="hr-form-field">
        <span data-i18n="hr.identityItemValue">Nilai item</span>
        <input type="text" value="${escapeHtml(item.value)}" oninput="updateHrCompanyIdentityItem(${index}, 'value', this.value)">
      </label>
      <button type="button" class="hr-identity-remove" onclick="removeHrCompanyIdentityItem(${index})" aria-label="${escapeHtml(t('hr.identityItemRemove'))}"><span aria-hidden="true">&times;</span> <span data-i18n="hr.identityItemRemove">Hapus item</span></button>
    </div>`).join('');
  applyTranslations();
}

function addHrCompanyIdentityItem() {
  const items = getHrCompanyIdentityItemsRaw();
  items.push({ label: `${t('hr.identityItemNew')} ${items.length + 1}`, value: '' });
  state.hrTemplateKey = 'custom';
  renderHrCompanyIdentityEditor();
  renderCompanyIdentity();
}

function updateHrCompanyIdentityItem(index, field, value) {
  const items = getHrCompanyIdentityItemsRaw();
  if (!items[index] || !['label', 'value'].includes(field)) return;
  items[index][field] = String(value || '');
  state.hrTemplateKey = 'custom';
  renderCompanyIdentity();
}

function removeHrCompanyIdentityItem(index) {
  const items = getHrCompanyIdentityItemsRaw();
  if (!items[index]) return;
  items.splice(index, 1);
  state.hrTemplateKey = 'custom';
  renderHrCompanyIdentityEditor();
  renderCompanyIdentity();
}

function setHrCompanyBanner(value) {
  state.hrCompanyBanner = String(value || '');
  renderHrBannerPreview();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') renderActivePresetHeader();
}

function handleHrBannerInput(file) {
  handleHrImageUpload(file, 'banner');
}

function clearHrBanner() {
  setHrCompanyBanner('');
  clearHrUploadError('banner');
  const input = document.getElementById('hr-banner-input');
  if (input) input.value = '';
}

function renderHrBannerPreview() {
  const preview = document.getElementById('hr-banner-preview');
  if (preview) preview.style.backgroundImage = state.hrCompanyBanner ? `url("${state.hrCompanyBanner}")` : '';
  const clearButton = document.getElementById('hr-banner-clear');
  if (clearButton) clearButton.classList.toggle('hidden', !state.hrCompanyBanner);
}

function applyCompanyPreset(presetKey) {
  const preset = HR_COMPANY_PRESETS[presetKey] || HR_COMPANY_PRESETS.nusantara;
  state.hrCompanyName = preset.name;
  state.hrCompanyProfile = {
    industry: preset.industry[state.currentLanguage] || preset.industry.id,
    description: preset.description[state.currentLanguage] || preset.description.id,
    website: preset.website
  };
  state.hrCompanyLogo = '';
  state.hrCompanyBanner = '';
  state.hrCompanyIdentityItems = [];
  renderHrBuilder();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') renderActivePresetHeader();
}

function getHrUiTemplate() {
  return HR_UI_TEMPLATES.find((item) => item.key === state.hrUiTemplate) || HR_UI_TEMPLATES[0];
}

function getHrFontPair() {
  const template = getHrUiTemplate();
  if (template.tier === 'free') return template.fontPair;
  const override = state.hrFontPairOverrides[template.key];
  return HR_FONT_PAIRS[override] ? override : template.fontPair;
}

function applyHrUiTemplate(isRecruitForm = false) {
  const formView = document.getElementById('form-view');
  const shell = document.getElementById('career-portal-shell');
  const sticky = document.getElementById('candidate-company-sticky');
  const template = getHrUiTemplate();
  const theme = template.theme;
  const ornament = template.ornament;
  const fontPair = getHrFontPair();
  const nodes = [formView, shell, sticky].filter(Boolean);
  nodes.forEach((node) => {
    if (isRecruitForm) {
      node.dataset.hrUiTemplate = theme;
      node.dataset.hrUiTier = template.tier;
      node.dataset.ornament = ornament;
      node.dataset.fontPair = fontPair;
    } else {
      node.removeAttribute('data-hr-ui-template');
      node.removeAttribute('data-hr-ui-tier');
      node.removeAttribute('data-ornament');
      node.removeAttribute('data-font-pair');
    }
  });
  updateCandidatePortalOffsets();
}

function updateCandidatePortalOffsets() {
  const form = document.getElementById('form-view');
  const sticky = document.getElementById('candidate-company-sticky');
  if (!form || !sticky || form.classList.contains('hidden')) return;
  form.style.removeProperty('--sticky-portal-top');
  const fallback = cssLengthToPixels(getComputedStyle(form).getPropertyValue('--sticky-portal-top'));
  const stickyTop = cssLengthToPixels(getComputedStyle(sticky).top);
  const stickyHeight = sticky.getBoundingClientRect().height || 0;
  const stickyGap = cssLengthToPixels(getComputedStyle(sticky).marginBottom) || 24;
  const layout = document.getElementById('recruit-portal-layout');
  const layoutGap = layout ? cssLengthToPixels(getComputedStyle(layout).paddingTop) : 0;
  const safeTop = Math.ceil(Math.max(fallback, stickyTop + stickyHeight + stickyGap + layoutGap + 16));
  form.style.setProperty('--sticky-portal-top', `${safeTop}px`);
}

function cssLengthToPixels(value) {
  const raw = String(value || '').trim();
  const amount = parseFloat(raw);
  if (!Number.isFinite(amount)) return 0;
  if (raw.endsWith('rem')) return amount * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
  if (raw.endsWith('em')) return amount * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
  return amount;
}

let candidatePortalOffsetObserver = null;
let candidatePortalOffsetResizeBound = false;

function observeCandidatePortalOffsets() {
  const sticky = document.getElementById('candidate-company-sticky');
  if (!sticky) return;
  if (!candidatePortalOffsetResizeBound) {
    window.addEventListener('resize', updateCandidatePortalOffsets);
    candidatePortalOffsetResizeBound = true;
  }
  if (typeof ResizeObserver === 'undefined' || candidatePortalOffsetObserver) return;
  candidatePortalOffsetObserver = new ResizeObserver(() => updateCandidatePortalOffsets());
  candidatePortalOffsetObserver.observe(sticky);
}

function scrollElementToSafeTop(element) {
  if (!element || !element.getClientRects().length) return;
  updateCandidatePortalOffsets();
  const form = document.getElementById('form-view');
  const styles = form ? getComputedStyle(form) : null;
  const safeTop = cssLengthToPixels(styles?.getPropertyValue('--sticky-portal-top'));
  const gap = cssLengthToPixels(styles?.getPropertyValue('--portal-scroll-gap')) || 16;
  const target = window.scrollY + element.getBoundingClientRect().top - safeTop - gap;
  window.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
}

function scrollCandidateCardIntoView() {
  scrollElementToSafeTop(document.getElementById('active-question-card'));
}

function renderHrFontPairControl() {
  const select = document.getElementById('hr-font-pair-select');
  if (!select) return;
  const template = getHrUiTemplate();
  const locked = template.tier === 'free';
  const value = locked ? 'template' : (state.hrFontPairOverrides[template.key] || 'template');
  select.disabled = locked;
  select.value = value;
  const hint = document.getElementById('hr-font-pair-hint');
  if (hint) {
    const pairLabel = value === 'template' ? t('hr.fontPairTemplate') : t(`hr.fontPair${value.charAt(0).toUpperCase()}${value.slice(1)}`);
    hint.textContent = `${getHrTemplateLabel(template)} Ã‚Â· ${locked ? t('hr.fontPairLocked') : pairLabel}`;
  }
}

function setHrFontPair(value) {
  const template = getHrUiTemplate();
  if (template.tier === 'free') return;
  if (value !== 'template' && !HR_FONT_PAIR_KEYS.includes(value)) return;
  if (value === 'template') delete state.hrFontPairOverrides[template.key];
  else state.hrFontPairOverrides[template.key] = value;
  renderHrFontPairControl();
  applyHrUiTemplate(state.view === 'form' && state.activePresetKey === 'recruit');
  renderHrUiPreview();
  const select = document.getElementById('hr-font-pair-select');
  const selectedLabel = select && select.selectedOptions[0] ? select.selectedOptions[0].textContent : value;
  showToast(`${t('hr.fontPairLabel')}: ${selectedLabel}`);
}

function getHrTemplateLabel(template) {
  return template.label || (template.labelKey ? t(template.labelKey) : template.key);
}

function getHrFontPairLabel() {
  const pair = getHrFontPair();
  if (pair === 'clean') return t('hr.fontPairTemplate');
  return t(`hr.fontPair${pair.charAt(0).toUpperCase()}${pair.slice(1)}`);
}

function getHrFinishingData() {
  const active = state.hrPackage.active === true;
  const requiredPlan = getHrRequiredTemplatePlan();
  const plan = requiredPlan
    ? normalizeHrPackagePlan(requiredPlan)
    : normalizeHrPackagePlan(active ? state.hrPackage.plan : 'free');
  const meta = getHrPackageMeta(plan);
  const manifest = getHrCardboxManifest();
  const visibleFields = manifest.filter((item) => item.visible);
  const customFields = getHrCustomFieldsRaw().filter((field) => isHrCardboxVisible(field.id));
  const currency = state.hrPackage.currency || state.paymentMethod;
  const paymentPending = plan !== 'free' && Boolean(requiredPlan || state.hrPackage.paymentPending === true || !state.hrPackage.confirmedAt);
  const paymentStatus = plan === 'free'
    ? t('hr.finishingPaymentFree')
    : paymentPending
      ? t('hr.finishingPaymentPending')
      : `${t('hr.finishingPaymentConfirmed')} Ã‚Â· ${t(`payment.${currency}`)}`;
  return {
    active,
    plan,
    meta,
    tierLabel: getHrTierDisplayLabel(plan),
    paymentPending,
    paymentStatus,
    company: state.hrPackage.companyName || state.hrCompanyName || getPreset('recruit').companyName,
    position: currentHrRequirement().position || '-',
    visibleCount: visibleFields.length,
    totalCount: manifest.length,
    requiredCount: visibleFields.filter((item) => item.required).length,
    customCount: customFields.length,
    templateLabel: getHrTemplateLabel(getHrUiTemplate()),
    fontLabel: getHrFontPairLabel(),
    email: state.hrPackage.email || state.googleEmail || '-',
    sheetReady: Boolean(state.webhookUrl),
    driveReady: Boolean(state.hrDriveFolderUrl),
    portalUrl: getHrApplicantLink()
  };
}

function selectHrUiTemplate(templateKey) {
  const template = HR_UI_TEMPLATES.find((item) => item.key === templateKey);
  if (!template) return;
  if (!isHrTemplateAllowed(templateKey)) {
    showToast(t('hr.templateLocked', { tier: getHrTierDisplayLabel(template.tier) }));
    openHrPackageModal(template.tier);
    enforceHrLanguagePlan();
    return;
  }
  state.hrUiTemplate = template.key;
  state.hrUiTier = template.tier;
  renderHrUiTemplateGallery();
  renderHrFontPairControl();
  renderHrUiPreview();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') renderActivePresetHeader();
  renderCandidatePortal();
  renderHrFinishingSummary();
  renderHrPackageStatus();
  enforceHrLanguagePlan();
  showToast(`${t('toast.hrTemplate')}: ${getHrTemplateLabel(template)}`);
}

function activateHrFreeMode() {
  const meta = getHrPackageMeta('free');
  state.hrTemplatePaymentGate = false;
  state.hrPackageModalPlan = 'free';
  state.qrisPaymentPlan = '';
  state.hrPackage = {
    plan: 'free',
    active: true,
    paymentPending: false,
    companyName: state.hrPackage.companyName || state.hrCompanyName,
    email: state.hrPackage.email || state.googleEmail,
    notes: state.hrPackage.notes || '',
    currency: state.paymentMethod,
    price: meta.price,
    confirmedAt: new Date().toISOString()
  };
  state.cvParse = null;
  setHrActiveSide('a', true);
  enforceHrLanguagePlan();
  refreshLanguageUi();
  delete state.hrFontPairOverrides.clean01;
  selectHrUiTemplate('clean01');
  const target = document.getElementById('hr-ui-template-select') || document.getElementById('hr-ui-preview');
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  showToast(t('toast.hrFreeMode'));
}

function renderHrUiTemplateGallery() {
  const select = document.getElementById('hr-ui-template-select');
  if (!select) return;
  select.innerHTML = ['free', 'pro', 'business'].map((tier) => {
    const options = HR_UI_TEMPLATES.filter((template) => template.tier === tier).map((template) => {
      const allowed = isHrTemplateAllowed(template.key);
      const suffix = allowed ? '' : ` Ã‚Â· ${t('hr.templateLockedOption', { tier: getHrTierDisplayLabel(template.tier) })}`;
      return `<option value="${template.key}" data-template="${template.theme}"${allowed ? '' : ' disabled'}>${escapeHtml(getHrTemplateLabel(template) + suffix)}</option>`;
    }).join('');
    return `<optgroup label="${escapeHtml(t(`pricing.${tier}`))}">${options}</optgroup>`;
  }).join('');
  select.value = state.hrUiTemplate;
}

function renderHrUiPreview() {
  const template = getHrUiTemplate();
  const preview = document.getElementById('hr-ui-preview');
  if (preview) {
    preview.dataset.template = template.theme;
    preview.dataset.ornament = template.ornament;
    preview.dataset.fontPair = getHrFontPair();
  }
  setTextById('hr-ui-preview-name', getHrTemplateLabel(template));
  setTextById('hr-ui-preview-tier', t(`pricing.${template.tier}`));
  setTextById('hr-template-access', t('hr.templateAccess', { tier: getHrTierDisplayLabel(getHrCapabilityPlan()) }));
  renderHrTemplatePreviewStage();
}

function renderHrTemplatePreviewStage() {
  const stage = document.getElementById('hr-template-preview-stage');
  if (!stage) return;
  const template = getHrUiTemplate();
  const r = currentHrRequirement();
  const companyName = state.hrCompanyName || getPreset('recruit').companyName;
  stage.dataset.template = template.theme;
  stage.dataset.ornament = template.ornament;
  stage.dataset.fontPair = getHrFontPair();
  stage.innerHTML = `
    <div class="hr-template-stage-hero">
      <span class="hr-template-stage-logo">iF</span>
      <span class="hr-template-stage-hero-copy"><b>${escapeHtml(companyName)}</b><i>${escapeHtml(r.position)}</i></span>
      <span class="hr-template-stage-badge">${escapeHtml(t('portal.applyNow'))}</span>
    </div>
    <div class="hr-template-stage-grid">
      <article>
        <span>${escapeHtml(t('portal.jobOverview'))}</span>
        <b>${escapeHtml(r.position)}</b>
        <i>${escapeHtml(r.jobType)} Ã‚Â· ${escapeHtml(r.location)}</i>
      </article>
      <article>
        <span>${escapeHtml(t('portal.requirements'))}</span>
        <b>${escapeHtml(r.skills)}</b>
        <i>${escapeHtml(t('hr.minYears'))}: ${escapeHtml(r.minYears)}</i>
      </article>
    </div>
    <div class="hr-template-stage-form">
      <span>${escapeHtml(t('portal.applicationPanel'))}</span>
      <b>${escapeHtml(t('portal.title'))}</b>
    </div>
  `;
  setTextById('hr-template-preview-title', getHrTemplateLabel(template));
  setTextById('hr-template-preview-tier', t(`pricing.${template.tier}`));
}

function openHrTemplatePreviewModal() {
  renderHrTemplatePreviewStage();
  const modal = document.getElementById('hr-template-preview-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeHrTemplatePreviewModal() {
  const modal = document.getElementById('hr-template-preview-modal');
  if (modal) modal.classList.add('hidden');
}

function applyUiTemplateToCandidate() {
  closeHrTemplatePreviewModal();
  setHrActiveSide('b', true);
  renderCandidatePortal();
  const portal = document.getElementById('candidate-portal');
  scrollElementToSafeTop(portal);
  showToast(`${t('toast.hrTemplate')}: ${getHrTemplateLabel(getHrUiTemplate())}`);
}

function setTextById(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderCompanyIdentity() {
  const r = currentHrRequirement();
  const profile = state.hrCompanyProfile || {};
  const name = String(state.hrCompanyName || '').trim();
  const identityItems = getFilledHrCompanyIdentityItems();
  const setText = (id, value) => setTextById(id, value);
  const setTextOrHide = (id, value, parentSelector) => {
    const element = document.getElementById(id);
    if (!element) return;
    const text = String(value || '').trim();
    element.textContent = text;
    element.classList.toggle('hidden', !text);
    if (parentSelector) {
      const parent = element.closest(parentSelector);
      if (parent) parent.classList.toggle('hidden', !text);
    }
  };

  const identityCard = document.querySelector('.brand-identity-card');
  if (identityCard) identityCard.classList.toggle('hidden', !hasFilledHrCompanyIdentity());
  const nameElement = document.getElementById('company-name-text');
  if (nameElement) nameElement.classList.toggle('hidden', !name);
  const metaDivider = document.querySelector('.brand-identity-card .meta-divider');
  if (metaDivider) metaDivider.classList.toggle('hidden', !identityItems.length);
  const identityItemsElement = document.getElementById('company-identity-items');
  if (identityItemsElement) {
    identityItemsElement.innerHTML = identityItems.map((item) => `
      <span class="company-identity-item"><b>${escapeHtml(item.label)}</b><i>${escapeHtml(item.value)}</i></span>
    `).join('');
  }
  const customDetailItems = getFilledHrCustomDetailItems();
  const detailItemsCard = document.getElementById('career-detail-items-card');
  if (detailItemsCard) detailItemsCard.classList.toggle('hidden', !customDetailItems.length);
  const detailItemsElement = document.getElementById('career-extra-detail-items');
  if (detailItemsElement) {
    detailItemsElement.innerHTML = customDetailItems.map((item) => `
      <span class="company-identity-item"><b>${escapeHtml(item.label)}</b><i>${escapeHtml(item.value)}</i></span>
    `).join('');
  }

  setCompanyLogoMarkup(document.getElementById('candidate-company-logo'), state.hrCompanyLogo, name);
  setCompanyLogoMarkup(document.getElementById('company-logo-box'), state.hrCompanyLogo, name);
  setCompanyLogoMarkup(document.getElementById('career-company-logo'), state.hrCompanyLogo, name);
  setText('candidate-company-name', name || t('portal.companyLabel'));
  setTextOrHide('candidate-company-position', r.position);
  setTextOrHide('candidate-company-location', r.location);
  setText('company-name-text', name);
  setTextOrHide('hr-ribbon-status', [name, r.position, r.location].filter(Boolean).join(' \u2022 '));
  const showcaseName = document.getElementById('showcase-company-name');
  if (showcaseName) {
    if (!name) showcaseName.textContent = '';
    else if (getHrUiTemplate().theme === 'veilo') {
      showcaseName.innerHTML = `<span class="veilo-headline-strong">${escapeHtml(name)}</span><span class="veilo-headline-soft">${escapeHtml(t('hr.veiloLineTwo'))}</span><span class="veilo-headline-accent">${escapeHtml(t('hr.veiloLineThree'))}</span>`;
    } else {
      showcaseName.textContent = name;
    }
  }
  setTextOrHide('showcase-industry', profile.industry);
  setTextOrHide('showcase-description', profile.description, '.career-profile-note');
  setTextOrHide('showcase-website', profile.website);
  setText('showcase-role-summary', r.roleSummary);
  setText('showcase-responsibilities', r.responsibilities);
  setText('showcase-job-type', r.jobType);
  setText('showcase-must-have', r.mustHave);
  setText('showcase-qualification', r.qualification);
  setText('showcase-certification', r.certification);
  setText('showcase-plus-points', r.plusPoints);
  const banner = document.getElementById('career-company-banner');
  if (banner) banner.style.backgroundImage = state.hrCompanyBanner ? `url("${state.hrCompanyBanner}")` : '';
  updateCandidatePortalOffsets();
}

function renderHrSideSwitcher() {
  const isSideA = state.hrActiveSide !== 'b';
  [
    ['hr-side-a-btn', 'form-side-a-btn', true],
    ['hr-side-b-btn', 'form-side-b-btn', false]
  ].forEach(([panelId, formId, isA]) => {
    const active = isA ? isSideA : !isSideA;
    [panelId, formId].forEach((id) => {
      const button = document.getElementById(id);
      if (!button) return;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
  });
}

function openRecruitWorkspace() {
  clearAdvanceTimer();
  state.activePresetKey = 'recruit';
  state.currentStepIndex = 0;
  state.userResponses = {};
  state.isSimulation = false;
  state.cvParse = null;
  setHrActiveSide('a');
}

function setHrActiveSide(side, silent = false) {
  state.hrActiveSide = side === 'b' ? 'b' : 'a';
  state.activePresetKey = 'recruit';
  clearAdvanceTimer();
  if (state.hrActiveSide === 'a') {
    state.view = 'dashboard';
    state.activePanel = 'hrBuilder';
    toggleViews();
    renderHrBuilder();
  } else {
    state.view = 'form';
    state.activePanel = '';
    toggleViews();
    renderActivePresetHeader();
    renderCurrentQuestion();
  }
  renderHrSideSwitcher();
  if (!silent) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyHrTemplate(templateKey, silent = false) {
  const template = HR_TEMPLATES[templateKey] || HR_TEMPLATES.tech;
  state.hrTemplateKey = template === HR_TEMPLATES.tech ? 'tech' : template === HR_TEMPLATES.people ? 'people' : template === HR_TEMPLATES.growth ? 'growth' : 'custom';
  state.hrRequirement = cloneHrRequirement(template[state.currentLanguage] || template.id);
  renderHrBuilder();
  if (state.view === 'form' && state.activePresetKey === 'recruit') {
    renderActivePresetHeader();
    renderCurrentQuestion();
  }
  if (!silent) {
    const labels = { tech: 'hr.templateTech', people: 'hr.templatePeople', growth: 'hr.templateGrowth', custom: 'hr.templateCustom' };
    showToast(`${t('toast.hrTemplate')}: ${t(labels[state.hrTemplateKey])}`);
  }
}

function updateHrRequirement(field, value) {
  if (!state.hrRequirement) return;
  state.hrRequirement[field] = value;
  state.hrTemplateKey = 'custom';
  renderHrTemplateButtons();
  renderHrPreview();
  renderBenefitDisplays();
  renderHrCoverLetterControl();
  renderHrCardboxOverview();
  renderHrPricing();
  renderHrRecap();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') {
    renderActivePresetHeader();
    renderCurrentQuestion();
  }
}

function refreshHrRequirementViews() {
  renderHrTemplateButtons();
  renderHrPreview();
  renderBenefitDisplays();
  renderHrCoverLetterControl();
  renderHrCardboxOverview();
  renderHrRecap();
  renderCompanyIdentity();
  if (state.view === 'form' && state.activePresetKey === 'recruit') {
    renderActivePresetHeader();
    renderCurrentQuestion();
  }
}

function renderHrCustomFieldEditor() {
  const list = document.getElementById('hr-custom-fields-list');
  if (!list) return;
  const fields = getHrCustomFieldsRaw();
  if (!fields.length) {
    list.innerHTML = `<p class="hr-custom-fields-empty">${escapeHtml(t('hr.customFieldsEmpty'))}</p>`;
    return;
  }
  list.innerHTML = fields.map((field, index) => {
    const selectedText = field.type === 'text' ? ' selected' : '';
    const selectedNote = field.type === 'textarea' ? ' selected' : '';
    const checked = field.required ? ' checked' : '';
    return `
      <div class="hr-custom-field-row">
        <label class="hr-form-field">
          <span data-i18n="hr.customFieldLabel">Nama label kolom</span>
          <input type="text" value="${escapeHtml(field.label)}" oninput="updateHrCustomField(${index}, 'label', this.value)">
        </label>
        <label class="hr-form-field">
          <span data-i18n="hr.customFieldType">Jenis input</span>
          <select onchange="updateHrCustomField(${index}, 'type', this.value)">
            <option value="text"${selectedText} data-i18n="hr.customFieldTypeText">Input teks</option>
            <option value="textarea"${selectedNote} data-i18n="hr.customFieldTypeNote">Catatan panjang</option>
          </select>
        </label>
        <label class="hr-form-field hr-check-field">
          <span data-i18n="hr.customFieldRequired">Wajib diisi</span>
          <input type="checkbox"${checked} onchange="updateHrCustomField(${index}, 'required', this.checked)">
        </label>
        <button type="button" class="hr-custom-field-remove" onclick="removeHrCustomField(${index})" aria-label="Remove field"><span aria-hidden="true">&times;</span> <span data-i18n="hr.customFieldRemove">Hapus</span></button>
      </div>`;
  }).join('');
  applyTranslations();
}

function renderHrCoverLetterControl() {
  const requirement = currentHrRequirement();
  const enabledInput = document.getElementById('hr-cover-letter-enabled-input');
  if (enabledInput) enabledInput.checked = requirement.coverLetterEnabled === true;
  const requiredInput = document.getElementById('hr-cover-letter-required-input');
  if (requiredInput) {
    requiredInput.checked = requirement.coverLetterRequired === true;
    requiredInput.disabled = requirement.coverLetterEnabled !== true;
  }
}

function focusHrCustomItem(index) {
  renderHrCustomFieldEditor();
  const rows = document.querySelectorAll('#hr-custom-fields-list .hr-custom-field-row');
  const row = rows[index];
  if (!row) return;
  row.classList.add('is-focused');
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const labelInput = row.querySelector('input[type="text"]');
  if (labelInput) labelInput.focus({ preventScroll: true });
  setTimeout(() => row.classList.remove('is-focused'), 1600);
}

function addHrCustomField() {
  if (!state.hrRequirement) return;
  if (!Array.isArray(state.hrRequirement.customFields)) state.hrRequirement.customFields = [];
  const index = state.hrRequirement.customFields.length + 1;
  const id = `hr_custom_${Date.now().toString(36)}_${index}`;
  state.hrRequirement.customFields.push({
    id,
    label: `${t('hr.customFieldNew')} ${index}`,
    type: 'text',
    required: false
  });
  state.hrTemplateKey = 'custom';
  state.userResponses[id] = '';
  renderHrCustomFieldEditor();
  refreshHrRequirementViews();
}

function updateHrCustomField(index, field, value) {
  if (!state.hrRequirement || !Array.isArray(state.hrRequirement.customFields)) return;
  const target = state.hrRequirement.customFields[index];
  if (!target || !(field in target)) return;
  target[field] = value;
  state.hrTemplateKey = 'custom';
  refreshHrRequirementViews();
}

function removeHrCustomField(index) {
  if (!state.hrRequirement || !Array.isArray(state.hrRequirement.customFields)) return;
  const [removed] = state.hrRequirement.customFields.splice(index, 1);
  if (removed && removed.id) delete state.userResponses[removed.id];
  state.hrTemplateKey = 'custom';
  renderHrCustomFieldEditor();
  refreshHrRequirementViews();
}

function renderHrTemplateButtons() {
  const labels = { tech: 'hr.templateTech', people: 'hr.templatePeople', growth: 'hr.templateGrowth', custom: 'hr.templateCustom' };
  Object.keys(labels).forEach((key) => {
    const button = document.getElementById(`hr-template-${key}`);
    if (!button) return;
    button.textContent = t(labels[key]);
    button.classList.toggle('active', key === state.hrTemplateKey);
  });
}

function renderHrPreview() {
  const r = currentHrRequirement();
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  setText('hr-preview-position', r.position);
  setText('hr-preview-location', r.location);
  setText('hr-preview-years', r.minYears);
  setText('hr-preview-skills', r.skills);
  setText('hr-preview-education', r.education);
  setText('hr-preview-salary', r.salary);
  setText('hr-preview-notice', r.noticePeriod);
  setText('hr-preview-screening', r.screening);
  setText('hr-preview-benefit', getHrBenefitText() || t('hr.noBenefit'));
  renderBenefitDisplays();
}

function normalizeHrPackagePlan(planKey) {
  if (planKey === 'starter') return 'pro';
  return ['free', 'pro', 'business'].indexOf(planKey) >= 0 ? planKey : 'free';
}

function getHrSelectedPackagePlan() {
  return normalizeHrPackagePlan(state.hrPackageModalPlan || state.hrPackage.plan || 'free');
}

function getHrTierCtaLabel(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  if (plan === 'free') return t('hr.tierFreeCta');
  if (plan === 'pro') return t('hr.tierProCta');
  return t('hr.tierBusinessCta');
}

function getHrTierPaymentCtaLabel(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  if (plan === 'pro') return t('hr.tierProPaymentCta');
  if (plan === 'business') return t('hr.tierBusinessPaymentCta');
  return t('hr.tierFreeCta');
}

function getHrTierDisplayLabel(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  if (plan === 'free') return t('hr.tierFreeLabel');
  return `${getHrPackageMeta(plan).tier} Tier`;
}

function getHrTierPaymentPrompt(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  if (plan === 'pro') return t('hr.tierProNote');
  if (plan === 'business') return t('hr.tierBusinessNote');
  return '';
}

function getHrTierRank(planKey) {
  return { free: 0, pro: 1, business: 2 }[normalizeHrPackagePlan(planKey)] || 0;
}

function getHrCapabilityPlan() {
  const activePlan = state.hrPackage && state.hrPackage.active ? normalizeHrPackagePlan(state.hrPackage.plan) : 'free';
  const selectedPlan = normalizeHrPackagePlan(state.hrPackageModalPlan || activePlan);
  const templatePlan = normalizeHrPackagePlan(getHrUiTemplate().tier || state.hrUiTier || 'free');
  return [activePlan, selectedPlan, templatePlan].reduce((best, plan) => (
    getHrTierRank(plan) > getHrTierRank(best) ? plan : best
  ), 'free');
}

function hasHrCapability(planKey) {
  return getHrTierRank(getHrCapabilityPlan()) >= getHrTierRank(planKey);
}

function getHrCapabilityCopyForPlan(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  if (plan === 'business') return t('hr.capabilityBusiness');
  if (plan === 'pro') return t('hr.capabilityPro');
  return t('hr.capabilityFree');
}

function getHrCapabilityCopy() {
  return getHrCapabilityCopyForPlan(getHrCapabilityPlan());
}

function canUseHrLanguage(lang) {
  return !!I18N[lang];
}

function normalizeHrSheetOutputLanguage(lang, plan = getHrCapabilityPlan()) {
  const allowed = ['id', 'en', 'zh'];
  const candidate = allowed.includes(lang) ? lang : 'id';
  return getHrTierRank(plan) >= getHrTierRank('pro') ? candidate : 'id';
}

function getHrSheetOutputLanguage() {
  return normalizeHrSheetOutputLanguage(state.hrSheetOutputLanguage, getHrCapabilityPlan());
}

function getHrSheetLanguageLabel(lang = getHrSheetOutputLanguage()) {
  return ({ id: 'Indonesia (ID)', en: 'English (EN)', zh: 'Ã¤Â¸Â­Ã¦â€“â€¡ (ZH)' })[lang] || 'Indonesia (ID)';
}

function updateHrSheetOutputLanguage(lang) {
  const plan = getHrCapabilityPlan();
  if (getHrTierRank(plan) < getHrTierRank('pro')) {
    state.hrSheetOutputLanguage = 'id';
    renderSyncStatus();
    showToast(t('hr.sheetOutputLanguageLocked'));
    return;
  }
  state.hrSheetOutputLanguage = normalizeHrSheetOutputLanguage(lang, plan);
  renderSyncStatus();
  renderHrSheetTabsPreview();
  renderHrFinishingSummary();
}

function getHrQuestionCopyForPlan() {
  const builder = HR_QUESTION_COPY[state.currentLanguage] || HR_QUESTION_COPY.id;
  const rank = getHrTierRank(getHrCapabilityPlan());
  return builder(currentHrRequirement()).filter((question) => (
    !question.tier || getHrTierRank(question.tier) <= rank
  )).map((question) => {
    if (question.id === 'recruit_cv' && rank === 0) return { ...question, subtitle: t('hr.cvBasicHint') };
    return question;
  });
}

function isHrTemplateAllowed(templateKey) {
  const template = HR_UI_TEMPLATES.find((item) => item.key === templateKey);
  return !!template && hasHrCapability(template.tier);
}

function getHrPackageStatusCopy(active, plan) {
  if (active) {
    const meta = getHrPackageMeta(plan);
    if (plan !== 'free' && state.hrPackage.paymentPending === true) {
      return {
        label: t('hr.packageSelectedTier', { tier: meta.tier }),
        detail: t('hr.packageSelectedPending')
      };
    }
    return {
      label: t('hr.packageActiveTier', { tier: meta.tier }),
      detail: `${t('hr.packageReady')} Ã‚Â· ${meta.name} Ã‚Â· ${meta.price}`
    };
  }
  return { label: t('hr.packageFreeLabel'), detail: t('hr.packageFreeSummary') };
}

function getHrRequiredTemplatePlan() {
  const templateTier = normalizeHrPackagePlan(getHrUiTemplate().tier || state.hrUiTier || 'free');
  const activePlan = state.hrPackage.active ? normalizeHrPackagePlan(state.hrPackage.plan) : 'free';
  return getHrTierRank(templateTier) > getHrTierRank(activePlan) ? templateTier : '';
}

function runHrPaidTemplateGuard(action, requestedPlan) {
  const requiredPlan = getHrRequiredTemplatePlan();
  if (!requiredPlan) return action();
  const targetPlan = requestedPlan && getHrTierRank(requestedPlan) > getHrTierRank(requiredPlan)
    ? normalizeHrPackagePlan(requestedPlan)
    : requiredPlan;
  state.hrTemplatePaymentGate = true;
  state.hrPackageModalPlan = targetPlan;
  closeHrFinishingModal();
  openHrPackageModal(targetPlan);
  renderHrPackageStatus();
  return false;
}

function getHrPackageMeta(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  const data = HR_PRICING[state.paymentMethod] || HR_PRICING.idr;
  const tierKeys = { free: 'pricing.free', pro: 'pricing.pro', business: 'pricing.business' };
  const config = {
    free: {
      name: t('pricing.free'),
      price: state.paymentMethod === 'usd' ? '$0' : 'Rp0',
      periodKey: 'pricing.freeScope',
      benefitKeys: PRICING_PLANS.free.benefitKeys
    },
    pro: {
      name: t('hr.starterName'),
      price: data.price,
      periodKey: 'pricing.perForm',
      benefitKeys: ['hr.benefitPortal', 'hr.benefitCv', 'hr.benefitSheet']
    },
    business: {
      name: t('pricing.business'),
      price: data.businessPrice,
      periodKey: 'pricing.perProject',
      benefitKeys: ['hr.benefitMultiRole', 'hr.benefitBusinessTemplate', 'hr.benefitFilter']
    }
  };
  return { key: plan, tier: t(tierKeys[plan]), ...config[plan] };
}

function renderHrPackageSummary() {
  const summary = document.getElementById('hr-package-summary');
  if (!summary) return;
  const meta = getHrPackageMeta(state.hrPackageModalPlan);
  const benefits = meta.benefitKeys.map((key) => `<li>${escapeHtml(t(key))}</li>`).join('');
  summary.innerHTML = `
    <div class="hr-package-summary-head">
      <span class="hr-package-summary-badge">${escapeHtml(meta.tier)}</span>
      <strong>${escapeHtml(meta.name)}</strong>
      <span class="hr-package-summary-price">${escapeHtml(meta.price)} <small>${escapeHtml(t(meta.periodKey))}</small></span>
    </div>
    <ul>${benefits}<li class="hr-package-capability">${escapeHtml(getHrCapabilityCopyForPlan(state.hrPackageModalPlan))}</li></ul>`;
  renderHrPackageModalTier();
}

function renderHrPackageTriggerLabels() {
  document.querySelectorAll('[data-hr-package-trigger="checkout"]').forEach((button) => {
    button.textContent = t('hr.packageContinueCheckout');
  });
}

function renderHrPackageModalTier() {
  const plan = getHrSelectedPackagePlan();
  const meta = getHrPackageMeta(plan);
  const gated = state.hrTemplatePaymentGate === true;
  const pending = !gated && plan !== 'free' && state.hrPackage.paymentPending === true && normalizeHrPackagePlan(state.hrPackage.plan) === plan;
  const paymentLabel = getHrTierPaymentCtaLabel(plan);
  const prompt = document.getElementById('hr-package-tier-prompt');
  if (prompt) {
    const message = gated
      ? t('hr.templatePaymentRequired', { template: getHrTemplateLabel(getHrUiTemplate()), tier: meta.tier })
      : pending
        ? getHrTierPaymentPrompt(plan)
        : '';
    prompt.textContent = message;
    prompt.classList.toggle('hidden', !message);
  }
  const confirmButton = document.getElementById('hr-package-confirm-btn');
  if (confirmButton) confirmButton.textContent = gated || pending ? paymentLabel : getHrTierCtaLabel(plan);
  const title = document.querySelector('#hr-package-modal .modal-title');
  if (title) title.textContent = gated || pending ? paymentLabel : t('hr.packageModalTitle', { tier: meta.tier });
}

function renderHrPackageStorageStatus() {
  const box = document.getElementById('hr-package-storage-status');
  if (!box) return;
  const items = [
    state.webhookUrl ? t('hr.packageSheetReady') : t('hr.packageSheetPending'),
    state.hrDriveFolderUrl ? t('hr.packageDriveReady') : t('hr.packageDrivePending')
  ];
  box.innerHTML = `<b>${escapeHtml(t('hr.packageStorageStatus'))}</b><span>${items.map((item) => escapeHtml(item)).join(' Ã‚Â· ')}</span>`;
}

function renderHrPackageReceipt() {
  const receipt = document.getElementById('hr-package-receipt');
  if (!receipt) return;
  if (!state.hrPackage.active) {
    receipt.innerHTML = '';
    return;
  }
  const meta = getHrPackageMeta(state.hrPackage.plan);
  const rows = [
    [t('hr.packageReceiptPlan'), `${meta.name} Ã‚Â· ${state.hrPackage.price || meta.price}`],
    [t('hr.packageReceiptName'), state.hrPackage.companyName || state.hrCompanyName],
    [t('hr.packageReceiptEmail'), state.hrPackage.email || state.googleEmail],
    [t('hr.packageReceiptStorage'), t('hr.packageReceiptStorageValue')]
  ];
  if (state.hrPackage.notes) rows.push([t('hr.packageReceiptNotes'), state.hrPackage.notes]);
  receipt.innerHTML = rows.map(([label, value]) => `
    <div><span>${escapeHtml(label)}</span><b>${escapeHtml(value)}</b></div>`).join('');
}

function renderHrPackageStatus() {
  const active = state.hrPackage.active === true;
  const plan = active ? normalizeHrPackagePlan(state.hrPackage.plan) : 'free';
  const packageModal = document.getElementById('hr-package-modal');
  const packageModalOpen = !!packageModal && !packageModal.classList.contains('hidden');
  if (active && !packageModalOpen && !getHrRequiredTemplatePlan()) state.hrPackageModalPlan = plan;
  const meta = getHrPackageMeta(plan);
  const copy = getHrPackageStatusCopy(active, plan);
  const status = document.getElementById('hr-package-status');
  if (status) {
    status.dataset.plan = plan;
    const label = document.getElementById('hr-package-status-label');
    const detail = document.getElementById('hr-package-status-detail');
    const badge = document.getElementById('hr-package-status-badge');
    if (label) label.textContent = copy.label;
    if (detail) detail.textContent = copy.detail;
    if (badge) badge.textContent = active
      ? t('hr.packageBadgeActive', { plan: meta.tier })
      : t('hr.packageFreeLabel');
  }
  const changeButton = document.getElementById('hr-package-change-btn');
  if (changeButton) changeButton.classList.toggle('hidden', !active || plan === 'free');
  document.querySelectorAll('[data-hr-package-plan]').forEach((card) => {
    card.classList.toggle('is-active', active && card.getAttribute('data-hr-package-plan') === plan);
  });
  document.querySelectorAll('[data-hr-select-plan]').forEach((button) => {
    const selected = active && button.getAttribute('data-hr-select-plan') === plan;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const freeChip = document.getElementById('hr-free-try-btn');
  if (freeChip) {
    const isFree = active && plan === 'free';
    freeChip.classList.toggle('is-active', isFree);
    freeChip.textContent = isFree ? t('hr.packageFreeChip') : t('hr.packageFreeSwitch');
    freeChip.setAttribute('aria-pressed', String(isFree));
  }
  const dashboardBadge = document.getElementById('hr-package-dashboard-badge');
  if (dashboardBadge) dashboardBadge.textContent = active
    ? t('hr.packageBadgeActive', { plan: meta.tier })
    : t('hr.packageFreeLabel');
  renderHrPackageTriggerLabels();
  renderHrPackageStorageStatus();
  renderHrPackageReceipt();
  renderHrFinishingSummary();
  const modal = document.getElementById('hr-package-modal');
  if (modal && !modal.classList.contains('hidden')) renderHrPackageSummary();
}

function syncHrPackageFromSettings() {
  if (!state.hrPackage.active) return;
  if (state.hrCompanyName) state.hrPackage.companyName = state.hrCompanyName;
  if (state.googleEmail) state.hrPackage.email = state.googleEmail;
  renderHrPackageReceipt();
}

function openActiveHrPackageModal() {
  const plan = state.hrPackage.active ? state.hrPackage.plan : 'free';
  runHrPaidTemplateGuard(() => openHrPackageModal(plan), plan);
}

function openHrPackageModal(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  state.hrPackageModalPlan = plan;
  refreshLanguageUi();
  const modal = document.getElementById('hr-package-modal');
  if (!modal) return;
  const form = document.getElementById('hr-package-form');
  const success = document.getElementById('hr-package-success');
  const error = document.getElementById('hr-package-error');
  if (form) form.classList.remove('hidden');
  if (success) success.classList.add('hidden');
  if (error) error.classList.add('hidden');
  const reuse = state.hrPackage.active && state.hrPackage.plan === plan;
  const companyInput = document.getElementById('hr-package-company-input');
  const emailInput = document.getElementById('hr-package-email-input');
  const notesInput = document.getElementById('hr-package-notes-input');
  const sheetCheck = document.getElementById('hr-package-sheet-check');
  const driveCheck = document.getElementById('hr-package-drive-check');
  if (companyInput) companyInput.value = reuse ? (state.hrPackage.companyName || state.hrCompanyName) : state.hrCompanyName;
  if (emailInput) emailInput.value = reuse ? (state.hrPackage.email || state.googleEmail) : state.googleEmail;
  if (notesInput) notesInput.value = reuse ? state.hrPackage.notes : '';
  if (sheetCheck) sheetCheck.checked = reuse;
  if (driveCheck) driveCheck.checked = reuse;
  renderHrPackageSummary();
  renderHrPackageStorageStatus();
  renderHrFinishingSummary();
  modal.classList.remove('hidden');
}

function closeHrPackageModal() {
  const modal = document.getElementById('hr-package-modal');
  if (modal) modal.classList.add('hidden');
  state.hrTemplatePaymentGate = false;
}

function renderHrFinishingReadiness() {
  const data = getHrFinishingData();
  const chip = document.getElementById('hr-setup-readiness');
  if (chip) {
    chip.dataset.state = data.active ? 'ready' : 'draft';
    chip.innerHTML = `
      <span class="hr-setup-readiness-dot" aria-hidden="true"></span>
        <b>${escapeHtml(data.active ? t('hr.finishingReady') : t('hr.finishingDraft'))}</b>
      <small>${escapeHtml(data.active ? `${t('hr.packageActive')} Ã‚Â· ${data.tierLabel}` : t('hr.finishingNoteDraft'))}</small>`;
  }
  const finishButton = document.getElementById('hr-finish-btn');
  if (finishButton) {
    finishButton.classList.toggle('is-ready', data.active);
    finishButton.setAttribute('aria-label', `${t('hr.finishCta')} Ã‚Â· ${data.active ? t('hr.finishingReady') : t('hr.finishingDraft')}`);
  }
}

function renderHrFinishingSummary() {
  const box = document.getElementById('hr-finishing-summary');
  if (!box) return;
  const data = getHrFinishingData();
  const status = document.getElementById('hr-finishing-status');
  if (status) {
    const isFree = data.plan === 'free';
    status.dataset.state = data.active || isFree ? 'ready' : 'draft';
    status.innerHTML = `
      <span class="hr-finishing-status-badge">${escapeHtml(isFree ? data.tierLabel : (data.active ? t('hr.finishingReady') : t('hr.finishingDraft')))}</span>
      <span class="hr-finishing-status-copy">
        <b>${escapeHtml(isFree ? t('hr.finishingFreeTierDesc') : (data.active ? t('hr.packageActive') : t('hr.packageDraft')))}</b>
        <small>${escapeHtml(data.paymentStatus)}</small>
      </span>`;
  }
  const rows = [
    [t('hr.finishingPackage'), `${data.tierLabel} Ã¢â‚¬Â¢ ${data.meta.name} Ã¢â‚¬Â¢ ${data.meta.price}`, data.paymentStatus],
    [t('hr.finishingRole'), data.company, `${t('hr.position')}: ${data.position}`],
    [
      t('hr.finishingFields'),
      t('hr.finishingFieldsCount', { visible: data.visibleCount, total: data.totalCount, custom: data.customCount, required: data.requiredCount }),
      `${t('hr.cardboxSheetIncluded')}`
    ],
    [t('hr.finishingAppearance'), data.templateLabel, `${t('hr.fontPairLabel')}: ${data.fontLabel}`],
    [t('hr.sheetOutputLanguageLabel'), getHrSheetLanguageLabel(), getHrTierRank(data.plan) < getHrTierRank('pro') ? t('hr.sheetOutputLanguageLocked') : t('hr.sheetStatusReady', { message: getHrSheetLanguageLabel() })]
  ];
  box.innerHTML = rows.map(([label, value, note]) => `
    <div class="hr-finishing-row">
      <span>${escapeHtml(label)}</span>
      <div><b>${escapeHtml(value)}</b><small>${escapeHtml(note)}</small></div>
    </div>`).join('');

  const storage = document.getElementById('hr-finishing-storage');
  if (storage) {
    storage.innerHTML = `
      <div class="hr-finishing-storage-head">
        <b>${escapeHtml(t('hr.finishingStorage'))}</b>
        <small>${escapeHtml(data.email)}</small>
      </div>
      <div class="hr-finishing-storage-row">
        <span class="hr-finishing-storage-icon">S</span>
        <div>
          <b>${escapeHtml(t('hr.finishingSheetDetail'))}</b>
          <small>${escapeHtml(data.sheetReady ? t('hr.packageSheetReady') : t('hr.packageSheetPending'))}</small>
        </div>
      </div>
      <div class="hr-finishing-storage-row">
        <span class="hr-finishing-storage-icon">D</span>
        <div>
          <b>${escapeHtml(t('hr.finishingDriveDetail'))}</b>
          <small>${escapeHtml(data.driveReady ? t('hr.packageDriveReady') : t('hr.packageDrivePending'))}</small>
        </div>
        </div>`;
  }
  const linkInput = document.getElementById('hr-finishing-link-input');
  if (linkInput) linkInput.value = data.portalUrl;
  const linkStatus = document.getElementById('hr-finishing-link-status');
  if (linkStatus) linkStatus.textContent = t('hr.finishingLinkReady');
  const selectedPlan = data.plan;
  const needsPayment = data.paymentPending && selectedPlan !== 'free';
  const note = document.getElementById('hr-finishing-note');
  if (note) {
    note.textContent = needsPayment ? (getHrTierPaymentPrompt(selectedPlan) || t('hr.finishingNoteDraft')) : '';
    note.classList.toggle('hidden', !needsPayment);
  }
  const activate = document.getElementById('hr-finishing-activate-btn');
  if (activate) {
    activate.textContent = needsPayment ? getHrTierPaymentCtaLabel(selectedPlan) : getHrTierCtaLabel(selectedPlan);
    activate.classList.toggle('hidden', selectedPlan !== 'free' && !needsPayment);
  }
  renderHrFinishingReadiness();
}

function buildHrFinishingText() {
  const data = getHrFinishingData();
  return [
    t('hr.finishingSummaryTitle'),
    `${t('hr.finishingPaymentStatus')}: ${data.paymentStatus}`,
    `${t('hr.finishingPackage')}: ${data.tierLabel} Ã‚Â· ${data.meta.name} Ã‚Â· ${data.meta.price}`,
    `${t('hr.packageReceiptName')}: ${data.company}`,
    `${t('hr.position')}: ${data.position}`,
    `${t('hr.finishingFields')}: ${t('hr.finishingFieldsCount', { visible: data.visibleCount, total: data.totalCount, custom: data.customCount, required: data.requiredCount })}`,
    `${t('hr.finishingAppearance')}: ${data.templateLabel} Ã¢â‚¬Â¢ ${data.fontLabel}`,
    `${t('hr.sheetOutputLanguageLabel')}: ${getHrSheetLanguageLabel()}`,
    `${t('hr.finishingStorage')}: ${data.email}`,
    `${t('hr.finishingPaymentStatus')}: ${data.paymentStatus}`,
    `${t('hr.finishingPortalLink')}: ${data.portalUrl}`
  ].join('\n');
}

function openHrFinishingModal() {
  closeHrPackageModal();
  renderHrFinishingSummary();
  const modal = document.getElementById('hr-finishing-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeHrFinishingModal() {
  const modal = document.getElementById('hr-finishing-modal');
  if (modal) modal.classList.add('hidden');
}

function previewHrFinishingPortal() {
  closeHrFinishingModal();
  setHrActiveSide('b');
}

function backHrFinishingToSettings() {
  closeHrFinishingModal();
  setHrActiveSide('a', true);
  const target = document.getElementById('hr-finish-btn') || document.getElementById('panel-hr-builder');
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function copyHrFinishingSummary() {
  const data = getHrFinishingData();
  const text = buildHrFinishingText();
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    showToast(t('hr.finishingCopyFailed', { url: data.portalUrl }));
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showToast(t('hr.finishingCopied'));
  }).catch(() => {
    showToast(t('hr.finishingCopyFailed', { url: data.portalUrl }));
  });
}

function copyHrApplicantLink() {
  const url = getHrApplicantLink();
  const status = document.getElementById('hr-finishing-link-status');
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    if (status) status.textContent = t('hr.finishingLinkCopyFailed');
    const input = document.getElementById('hr-finishing-link-input');
    if (input) {
      input.value = url;
      input.focus();
      input.select();
    }
    return;
  }
  navigator.clipboard.writeText(url).then(() => {
    if (status) status.textContent = t('hr.finishingLinkCopied');
    showToast(t('hr.finishingLinkCopied'));
  }).catch(() => {
    if (status) status.textContent = t('hr.finishingLinkCopyFailed');
    showToast(t('hr.finishingLinkCopyFailed'));
  });
}

function openHrApplicantLink() {
  window.open(getHrApplicantLink(), '_blank', 'noopener');
}

function activateHrPackageFromFinishing() {
  const data = getHrFinishingData();
  closeHrFinishingModal();
  if (data.plan === 'free') {
    confirmHrFreeFinishing();
    return;
  }
  runHrPaidTemplateGuard(() => openHrPackageModal(data.plan), data.plan);
}

function confirmHrFreeFinishing() {
  const meta = getHrPackageMeta('free');
  state.hrTemplatePaymentGate = false;
  state.hrPackageModalPlan = 'free';
  state.qrisPaymentPlan = '';
  state.hrPackage = {
    plan: 'free',
    active: true,
    paymentPending: false,
    companyName: state.hrPackage.companyName || state.hrCompanyName,
    email: state.hrPackage.email || state.googleEmail,
    notes: state.hrPackage.notes || '',
    currency: state.paymentMethod,
    price: meta.price,
    confirmedAt: new Date().toISOString()
  };
  state.cvParse = null;
  setHrActiveSide('a', true);
  enforceHrLanguagePlan();
  refreshLanguageUi();
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  showToast(t('toast.hrFreeFinishingConfirmed'));
}

function setupHrFinishingTriggers() {
  document.querySelectorAll('[data-hr-open-finishing]').forEach((button) => {
    button.addEventListener('click', openHrFinishingModal);
  });
  document.querySelectorAll('[data-hr-finishing-close]').forEach((button) => {
    button.addEventListener('click', closeHrFinishingModal);
  });
  const modal = document.getElementById('hr-finishing-modal');
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeHrFinishingModal();
    });
  }
  [
    ['hr-finishing-preview-btn', () => runHrPaidTemplateGuard(previewHrFinishingPortal)],
    ['hr-finishing-copy-btn', copyHrFinishingSummary],
    ['hr-finishing-link-copy-btn', copyHrApplicantLink],
    ['hr-finishing-link-open-btn', openHrApplicantLink],
    ['hr-finishing-back-btn', backHrFinishingToSettings],
    ['hr-finishing-activate-btn', activateHrPackageFromFinishing]
  ].forEach(([id, handler]) => {
    const button = document.getElementById(id);
    if (button) button.addEventListener('click', handler);
  });
}

function triggerHrPackage(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  runHrPaidTemplateGuard(() => openHrPackageModal(plan), plan);
}

function activateHrPackageDirect(planKey) {
  const plan = normalizeHrPackagePlan(planKey);
  const meta = getHrPackageMeta(plan);
  if (plan === 'free') {
    activateHrFreeMode();
    return;
  }
  if (state.hrPackage.active === true && normalizeHrPackagePlan(state.hrPackage.plan) === plan) {
    activateHrFreeMode();
    showToast(t('toast.hrPackageCancelled', { plan: meta.tier }));
    return;
  }
  const requiredPlan = getHrRequiredTemplatePlan();
  if (requiredPlan && getHrTierRank(plan) < getHrTierRank(requiredPlan)) {
    showToast(t('hr.templatePaymentRequired', {
      template: getHrTemplateLabel(getHrUiTemplate()),
      tier: t(`pricing.${requiredPlan}`)
    }));
    return;
  }
  closeHrPackageModal();
  state.hrTemplatePaymentGate = false;
  state.hrPackageModalPlan = plan;
  state.qrisPaymentPlan = plan;
  state.hrPackage = {
    plan,
    active: true,
    paymentPending: true,
    companyName: state.hrPackage.companyName || state.hrCompanyName,
    email: state.hrPackage.email || state.googleEmail,
    notes: state.hrPackage.notes || '',
    currency: state.paymentMethod,
    price: meta.price,
    confirmedAt: ''
  };
  refreshLanguageUi();
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderHrPackageStatus();
  showToast(t('toast.hrPackageSelected', { plan: meta.tier }));
}

function setupHrPackageTriggers() {
  document.querySelectorAll('[data-hr-package-trigger]').forEach((button) => {
    button.addEventListener('click', () => {
      const plan = button.getAttribute('data-hr-package-trigger');
      if (plan === 'checkout') {
        runHrPaidTemplateGuard(
          continueHrPackageFromCheckout,
          state.qrisPaymentPlan || state.hrPackageModalPlan || 'pro'
        );
        return;
      }
      triggerHrPackage(plan);
    });
  });
  document.querySelectorAll('[data-hr-select-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      activateHrPackageDirect(button.getAttribute('data-hr-select-plan'));
    });
  });
  const changeButton = document.getElementById('hr-package-change-btn');
  if (changeButton) changeButton.addEventListener('click', () => openActiveHrPackageModal());
  const checkoutConfirm = document.getElementById('checkout-confirm-btn');
  if (checkoutConfirm) checkoutConfirm.addEventListener('click', confirmQrisPayment);
  const confirmButton = document.getElementById('hr-package-confirm-btn');
  if (confirmButton) confirmButton.addEventListener('click', confirmHrPackage);
  document.querySelectorAll('[data-hr-package-close]').forEach((button) => {
    button.addEventListener('click', closeHrPackageModal);
  });
  const modal = document.getElementById('hr-package-modal');
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeHrPackageModal();
    });
  }
  renderHrPackageTriggerLabels();
}

function continueHrPackageFromCheckout() {
  closeQrisPaymentModal();
  openHrPackageModal(state.qrisPaymentPlan || state.hrPackageModalPlan || 'pro');
}

function confirmHrPackage() {
  const companyInput = document.getElementById('hr-package-company-input');
  const emailInput = document.getElementById('hr-package-email-input');
  const notesInput = document.getElementById('hr-package-notes-input');
  const sheetCheck = document.getElementById('hr-package-sheet-check');
  const driveCheck = document.getElementById('hr-package-drive-check');
  const error = document.getElementById('hr-package-error');
  const company = companyInput ? companyInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const notes = notesInput ? notesInput.value.trim() : '';
  let message = '';
  if (!company) message = t('hr.packageErrorCompany');
  else if (!isValidEmail(email)) message = t('hr.packageErrorEmail');
  else if (!sheetCheck || !sheetCheck.checked || !driveCheck || !driveCheck.checked) message = t('hr.packageErrorStorage');
  if (message) {
    if (error) {
      error.textContent = message;
      error.classList.remove('hidden');
    }
    return;
  }
  if (error) error.classList.add('hidden');
  state.hrTemplatePaymentGate = false;
  const plan = normalizeHrPackagePlan(state.hrPackageModalPlan);
  const meta = getHrPackageMeta(plan);
  state.hrPackage = {
    plan,
    active: true,
    paymentPending: false,
    companyName: company,
    email,
    notes,
    currency: state.paymentMethod,
    price: meta.price,
    confirmedAt: new Date().toISOString()
  };
  state.googleEmail = email;
  updateHrCompanyName(company);
  refreshLanguageUi();
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderHrPackageStatus();
  const form = document.getElementById('hr-package-form');
  const success = document.getElementById('hr-package-success');
  if (form) form.classList.add('hidden');
  if (success) success.classList.remove('hidden');
  triggerConfetti();
  showToast(t('toast.hrPackageConfirmed', { plan: meta.tier }));
}

function renderHrPricing() {
  const data = HR_PRICING[state.paymentMethod] || HR_PRICING.idr;
  const prices = [
    ['hr-price-old', data.old],
    ['hr-price-new', data.price],
    ['hr-business-price-old', data.businessOld],
    ['hr-business-price-new', data.businessPrice]
  ];
  prices.forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
  renderHrPackageStatus();
}

function renderHrBuilder() {
  const r = currentHrRequirement();
  const fields = [
    ['hr-position-input', 'position'],
    ['hr-location-input', 'location'],
    ['hr-min-years-input', 'minYears'],
    ['hr-salary-input', 'salary'],
    ['hr-notice-input', 'noticePeriod'],
    ['hr-skills-input', 'skills'],
    ['hr-education-input', 'education'],
    ['hr-screening-input', 'screening'],
    ['hr-role-summary-input', 'roleSummary'],
    ['hr-responsibilities-input', 'responsibilities'],
    ['hr-must-have-input', 'mustHave'],
    ['hr-qualification-input', 'qualification'],
    ['hr-certification-input', 'certification'],
    ['hr-plus-points-input', 'plusPoints'],
    ['hr-benefit-input', 'benefit']
  ];
  fields.forEach(([id, key]) => {
    const element = document.getElementById(id);
    if (element) element.value = r[key] || '';
  });
  const companyInput = document.getElementById('hr-company-input');
  if (companyInput) companyInput.value = state.hrCompanyName;
  [
    ['hr-industry-input', 'industry'],
    ['hr-description-input', 'description'],
    ['hr-website-input', 'website']
  ].forEach(([id, key]) => {
    const element = document.getElementById(id);
    if (element) element.value = state.hrCompanyProfile[key] || '';
  });
  const jobType = document.getElementById('hr-job-type-input');
  if (jobType) jobType.value = r.jobType || 'Full-time';
  const matchThreshold = document.getElementById('hr-match-threshold-input');
  if (matchThreshold) matchThreshold.value = r.matchThreshold || 'medium';
  renderHrCoverLetterControl();
  renderHrLogoPreview();
  renderHrBannerPreview();
  renderHrCompanyIdentityEditor();
  renderHrTemplateButtons();
  renderHrUiTemplateGallery();
  renderHrFontPairControl();
  renderHrUiPreview();
  renderHrPreview();
  renderHrCustomFieldEditor();
  renderHrCardboxOverview();
  renderHrPricing();
  renderHrStatusList();
  renderHrRecapGuide();
  renderHrRecap();
}

function renderHrStatusList() {
  const list = document.getElementById('hr-status-list');
  if (!list) return;
  list.innerHTML = HR_STATUS_KEYS.map((key) => `
    <button type="button" onclick="setHrSelectionStatus('${key}')" class="hr-status-pill ${key === state.hrSelectionStatus ? 'active' : ''}" aria-pressed="${key === state.hrSelectionStatus}" title="${escapeHtml(t('hr.statusHint'))}">${escapeHtml(hrStatusLabel(key))}</button>
  `).join('');
}

function renderHrRecapGuide() {
  const list = document.getElementById('hr-recap-guide-list');
  if (!list) return;
  const rows = [['hr.colCandidate', 'hr.colCandidateHint']];
  if (hasHrCapability('pro')) rows.push(['hr.matchStatus', 'hr.matchStatusHint']);
  rows.push(
    ['hr.colSelection', 'hr.colSelectionHint'],
    ['hr.colBenefit', 'hr.colBenefitHint'],
    ['hr.colCustom', 'hr.colCustomHint']
  );
  if (hasHrCapability('business')) rows.push(['hr.colScreeningDetail', 'hr.colScreeningDetailHint']);
  rows.push(['hr.colDocuments', 'hr.colDocumentsHint']);
  list.innerHTML = rows.map(([labelKey, hintKey]) => `
    <div><b>${escapeHtml(t(labelKey))}</b><span>${escapeHtml(t(hintKey))}</span></div>
  `).join('');
}

function setHrSelectionStatus(status) {
  if (!HR_STATUS_KEYS.includes(status)) return;
  state.hrSelectionStatus = status;
  if (state.hrLastCandidate) state.hrLastCandidate.status = status;
  renderHrStatusList();
  renderHrRecap(true);
  showToast(`${t('toast.hrStatus')}: ${hrStatusLabel(status)}`);
}

function getHrAnswerValue(id) {
  if (!isHrCardboxVisible(id)) return '';
  const question = getPreset('recruit').questions.find((item) => item.id === id);
  const raw = state.userResponses[id];
  if (raw && typeof raw === 'object') return raw.url || raw.name || '';
  return raw !== undefined ? raw : (question && question.defaultValue) || '';
}

function normalizeHrDocument(value) {
  if (typeof value === 'string') {
    const text = value.trim();
    const url = /^https?:\/\//i.test(text) ? text : '';
    return { kind: url ? 'link' : 'upload', name: url ? '' : text, size: 0, type: '', url, display: text };
  }
  const raw = value && typeof value === 'object' ? value : {};
  const name = String(raw.name || '').trim();
  const url = String(raw.url || '').trim();
  return {
    kind: raw.kind || (url ? 'link' : 'upload'),
    name,
    size: Number(raw.size) || 0,
    type: String(raw.type || ''),
    url,
    display: url || name || ''
  };
}

function getHrDocument(id) {
  if (!isHrCardboxVisible(id)) return null;
  const raw = state.userResponses[id] !== undefined ? state.userResponses[id] : getHrAnswerValue(id);
  if (!raw) return null;
  return normalizeHrDocument(raw);
}

function renderHrDocumentCell(label, documentValue) {
  if (!documentValue || !documentValue.display) return `<b>${escapeHtml(label)}:</b> -`;
  const text = escapeHtml(documentValue.display);
  const value = documentValue.url
    ? `<a href="${escapeHtml(documentValue.url)}" target="_blank" rel="noopener">${text}</a>`
    : text;
  return `<b>${escapeHtml(label)}:</b> ${value}`;
}

function renderHrRecap(animate = false) {
  const body = document.getElementById('hr-recap-body');
  if (!body) return;
  const matchEnabled = hasHrCapability('pro');
  const businessEnabled = hasHrCapability('business');
  const colSpan = 5 + Number(matchEnabled) + Number(businessEnabled);
  const matchCol = document.getElementById('hr-recap-match-col');
  if (matchCol) matchCol.classList.toggle('hidden', !matchEnabled);
  const screeningCol = document.getElementById('hr-recap-screening-col');
  if (screeningCol) screeningCol.classList.toggle('hidden', !businessEnabled);
  const candidate = state.hrLastCandidate;
  if (!candidate) {
    body.innerHTML = `<tr><td colspan="${colSpan}"><b>${escapeHtml(t('hr.noCandidate'))}</b><small>${escapeHtml(t('hr.noCandidateHint'))}</small></td></tr>`;
    return;
  }
  const activeStatus = HR_STATUS_KEYS.includes(state.hrSelectionStatus) ? state.hrSelectionStatus : 'new';
  if (!HR_STATUS_KEYS.includes(candidate.status)) candidate.status = 'new';
  if (candidate.status !== activeStatus) {
    body.innerHTML = `<tr><td colspan="${colSpan}"><b>${escapeHtml(t('hr.noCandidateForStatus', { status: hrStatusLabel(activeStatus) }))}</b><small>${escapeHtml(t('hr.statusHint'))}</small></td></tr>`;
    return;
  }
  const score = candidate.score ? ` (${candidate.score})` : '';
  const benefit = String(candidate.benefit || '').trim() || t('hr.noBenefit');
  const answers = Array.isArray(candidate.customAnswers) ? candidate.customAnswers : [];
  const customAnswers = answers.length
    ? answers.map((answer) => {
      const display = answer.display === undefined || answer.display === null || answer.display === '' ? '-' : answer.display;
      return `<b>${escapeHtml(answer.label || '-')}:</b> ${escapeHtml(display)}`;
    }).join('<br>')
    : '-';
  const documents = [
    renderHrDocumentCell(t('hr.docCv'), candidate.cv),
    renderHrDocumentCell(t('hr.docCover'), candidate.coverLetter)
  ].join('<br>');
  const screeningDetail = [candidate.screeningDetail, candidate.selectionNote]
    .map((value) => String(value || '').trim())
    .filter(Boolean)
    .join(' Ã‚Â· ') || '-';
  const cells = [`
      <td><b>${escapeHtml(candidate.name || '-')}</b><br><span>${escapeHtml(candidate.email || '-')} Ã‚Â· ${escapeHtml(candidate.wa || '-')}</span></td>`];
  if (matchEnabled) {
    cells.push(`<td>${escapeHtml(candidate.match || t('cv.levelLow'))}${escapeHtml(score)}</td>`);
  }
  cells.push(
    `<td>${escapeHtml(hrStatusLabel(candidate.status))}</td>`,
    `<td>${escapeHtml(benefit)}</td>`,
    `<td>${customAnswers}</td>`
  );
  if (businessEnabled) cells.push(`<td>${escapeHtml(screeningDetail)}</td>`);
  cells.push(`<td>${documents}</td>`);
  body.innerHTML = `<tr${animate ? ' class="is-updated"' : ''}>${cells.join('')}</tr>`;
}

function renderCandidatePortal() {
  const portal = document.getElementById('candidate-portal');
  if (!portal) return;
  const isRecruitForm = state.view === 'form' && state.activePresetKey === 'recruit';
  portal.classList.toggle('hidden', !isRecruitForm);
  applyHrUiTemplate(isRecruitForm);
  if (!isRecruitForm) return;

  const r = currentHrRequirement();
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  const questions = getPreset('recruit').questions;
  const total = Math.max(questions.length, 1);
  const index = Math.max(0, Math.min(state.currentStepIndex, total - 1));

  setText('candidate-position', r.position);
  setText('candidate-location', r.location);
  setText('candidate-years', r.minYears);
  setText('candidate-skills', r.skills);
  setText('candidate-education', r.education);
  setText('candidate-salary', r.salary);
  setText('candidate-notice', r.noticePeriod);
  setText('candidate-screening', r.screening);
  setText('candidate-progress-text', `${index + 1} / ${total}`);

  const progressBar = document.getElementById('candidate-progress-bar');
  if (progressBar) progressBar.style.width = `${Math.round(((index + 1) / total) * 100)}%`;

  const steps = document.getElementById('candidate-step-list');
  if (steps) {
    steps.innerHTML = questions.map((_, stepIndex) => `
      <span class="candidate-step-dot ${stepIndex < index ? 'done' : stepIndex === index ? 'active' : ''}"></span>
    `).join('');
  }

  const autofillEnabled = hasHrCapability('pro');
  const cvDropHint = document.getElementById('candidate-cv-drop-hint');
  if (cvDropHint) cvDropHint.textContent = autofillEnabled ? t('portal.cvDropHint') : t('portal.cvDropHintFree');
  const cvState = document.getElementById('candidate-cv-state');
  const cvMatch = document.getElementById('candidate-cv-match');
  const cvAutofillBadge = document.getElementById('candidate-cv-autofill-badge');
  const filledCount = state.cvParse && Array.isArray(state.cvParse.filled) ? state.cvParse.filled.length : 0;
  if (cvAutofillBadge) {
    cvAutofillBadge.textContent = `${t('cv.autofilledBadge')}: ${filledCount}`;
    cvAutofillBadge.classList.toggle('hidden', !autofillEnabled || !filledCount);
  }
  if (cvMatch) cvMatch.classList.toggle('hidden', !autofillEnabled);
  if (state.cvParse && autofillEnabled) {
    if (cvState) cvState.textContent = `${t('portal.cvReady')} Ã‚Â· ${state.cvParse.level} Ã‚Â· ${state.cvParse.score}`;
    if (cvMatch) {
      cvMatch.textContent = `${t('portal.matchLabel')}: ${state.cvParse.level}`;
      cvMatch.classList.add('matched');
    }
  } else {
    if (cvState) cvState.textContent = t('portal.cvEmpty');
    if (cvMatch) {
      cvMatch.textContent = t('portal.matchLabel');
      cvMatch.classList.remove('matched');
    }
  }
}

function jumpToCandidateStep(index) {
  if (state.view !== 'form' || state.activePresetKey !== 'recruit') return;
  const total = Math.max(getPreset('recruit').questions.length, 1);
  clearAdvanceTimer();
  state.currentStepIndex = Math.max(0, Math.min(index, total - 1));
  renderCurrentQuestion();
  scrollCandidateCardIntoView();
}

function getRecruitQuestionIndex(id) {
  const questions = getPreset('recruit').questions;
  const index = questions.findIndex((question) => question.id === id);
  return index >= 0 ? index : questions.length - 1;
}

function jumpToQuestionById(id) {
  if (state.view !== 'form' || state.activePresetKey !== 'recruit') return;
  jumpToCandidateStep(getRecruitQuestionIndex(id));
}

function renderPricing() {
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const setBenefits = (id, benefits) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = '';
    benefits.forEach((benefit) => {
      const item = document.createElement('li');
      item.textContent = benefit;
      element.appendChild(item);
    });
  };

  setText('pricing-payment-note', t('pricing.compactNote'));
  setText('free-amount', state.paymentMethod === 'usd' ? '$0' : 'Rp0');
  setText('free-scope', t('pricing.freeScope'));
  setBenefits('free-benefits', PRICING_PLANS.free.benefitKeys.map((key) => t(key)));

  ['pro', 'business'].forEach((planKey) => {
    const plan = PRICING_PLANS[planKey];
    const data = plan.methods[state.paymentMethod];
    setText(`${planKey}-old-price`, data.oldPrice);
    setText(`${planKey}-price`, data.price);
    setText(`${planKey}-period`, t(data.periodKey));
    setText(`${planKey}-scope`, t('pricing.singlePass'));
    setText(`${planKey}-cta`, t(data.ctaKey));
    setBenefits(`${planKey}-benefits`, plan.benefitKeys.map((key) => t(key)));

    const cta = document.getElementById(`${planKey}-cta`);
    if (!cta) return;
    cta.onclick = () => {
      openCheckoutModal(planKey);
      return false;
    };
  });
}

function renderCheckoutPayment() {
  const planKey = state.qrisPaymentPlan || 'pro';
  const plan = PRICING_PLANS[planKey];
  if (!plan) return;
  const data = plan.methods[state.paymentMethod];
  const isUsd = state.paymentMethod === 'usd';
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText('qris-payment-plan', t(`pricing.${planKey}`));
  setText('qris-payment-price', `${data.price} ${t(data.periodKey)}`);
  setText('qris-payment-merchant', state.qrisMerchant || t('qris.merchantFallback'));

  const qrisPanel = document.getElementById('checkout-qris-panel');
  const webPanel = document.getElementById('checkout-web-panel');
  const merchantLabel = document.getElementById('checkout-merchant-label');
  const merchantValue = document.getElementById('qris-payment-merchant');
  const confirmButton = document.getElementById('checkout-confirm-btn');
  const webLink = document.getElementById('checkout-web-link');

  if (qrisPanel) qrisPanel.classList.toggle('hidden', isUsd);
  if (webPanel) webPanel.classList.toggle('hidden', !isUsd);
  if (merchantLabel) merchantLabel.classList.toggle('hidden', isUsd);
  if (merchantValue) merchantValue.classList.toggle('hidden', isUsd);
  if (confirmButton) confirmButton.classList.toggle('hidden', isUsd);
  if (webLink) webLink.setAttribute('href', data.checkoutUrl);
  renderPaymentMethod();
}

function openCheckoutModal(planKey) {
  const plan = PRICING_PLANS[planKey];
  if (!plan) return;
  clearAdvanceTimer();
  state.qrisPaymentPlan = planKey;
  renderCheckoutPayment();
  updateQrisPreview('payment-qris-preview');
  const modal = document.getElementById('payment-qris-modal');
  if (modal) modal.classList.remove('hidden');
}

function openQrisPayment(planKey) {
  openCheckoutModal(planKey);
}

function closeQrisPaymentModal() {
  const modal = document.getElementById('payment-qris-modal');
  if (modal) modal.classList.add('hidden');
}

function confirmQrisPayment() {
  const planKey = state.qrisPaymentPlan || 'pro';
  const input = document.getElementById('payment-proof-input');
  const file = input && input.files ? input.files[0] : null;
  if (file) showToast(t('toast.qrisProofSaved', { name: file.name }));
  showToast(t('toast.qrisPaymentConfirmed', { plan: t(`pricing.${normalizeHrPackagePlan(planKey)}`) }));
  continueHrPackageFromCheckout();
}

function saveQrisMerchant(value) {
  state.qrisMerchant = String(value === undefined || value === null ? '' : value).trim();
  updateQrisPreview();
  updateQrisPreview('payment-qris-preview');
  showToast(t('toast.qrisMerchantSaved'));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidWebhook(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

function encodeHrSharePayload(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeHrSharePayload(encoded) {
  const normalized = String(encoded || '').replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function safeHrShareString(value, maxLength = 1200) {
  return String(value === undefined || value === null ? '' : value).slice(0, maxLength);
}

function createHrSharePayload() {
  const requirement = currentHrRequirement();
  const template = getHrUiTemplate();
  const sheet = {
    email: state.googleEmail || '',
    webhook: state.webhookUrl || '',
    gform: state.gformUrl || '',
    drive: state.hrDriveFolderUrl || '',
    tested: state.hrSheetTested === true,
    outputLanguage: getHrSheetOutputLanguage()
  };
  return {
    v: 1,
    slug: getPreset('recruit').slug,
    lang: I18N[state.currentLanguage] ? state.currentLanguage : 'id',
    plan: normalizeHrPackagePlan(getHrCapabilityPlan()),
    templateKey: state.hrUiTemplate,
    hrTemplateKey: state.hrTemplateKey,
    templateTier: template.tier,
    fontPair: getHrFontPair(),
    company: safeHrShareString(state.hrCompanyName, 180),
    profile: {
      industry: safeHrShareString(state.hrCompanyProfile.industry, 300),
      description: safeHrShareString(state.hrCompanyProfile.description, 1200),
      website: safeHrShareString(state.hrCompanyProfile.website, 500)
    },
    identityItems: getFilledHrCustomDetailItems().map((item) => ({
      label: safeHrShareString(item.label, 180),
      value: safeHrShareString(item.value, 600)
    })),
    requirement: {
      position: safeHrShareString(requirement.position, 300),
      location: safeHrShareString(requirement.location, 300),
      minYears: safeHrShareString(requirement.minYears, 80),
      skills: safeHrShareString(requirement.skills, 800),
      education: safeHrShareString(requirement.education, 800),
      salary: safeHrShareString(requirement.salary, 300),
      noticePeriod: safeHrShareString(requirement.noticePeriod, 300),
      screening: safeHrShareString(requirement.screening, 1600),
      jobType: safeHrShareString(requirement.jobType, 300),
      roleSummary: safeHrShareString(requirement.roleSummary, 1600),
      responsibilities: safeHrShareString(requirement.responsibilities, 2400),
      mustHave: safeHrShareString(requirement.mustHave, 1600),
      qualification: safeHrShareString(requirement.qualification, 1600),
      certification: safeHrShareString(requirement.certification, 1200),
      plusPoints: safeHrShareString(requirement.plusPoints, 1600),
      benefit: safeHrShareString(requirement.benefit, 1600),
      matchThreshold: safeHrShareString(requirement.matchThreshold, 80),
      coverLetterEnabled: requirement.coverLetterEnabled === true,
      coverLetterRequired: requirement.coverLetterRequired === true,
      customFields: getHrCustomFieldsRaw().map((field) => ({
        id: safeHrShareString(field.id, 120),
        label: safeHrShareString(field.label, 300),
        type: field.type === 'textarea' ? 'textarea' : 'text',
        required: field.required === true
      }))
    },
    cardbox: Object.entries(state.hrCardboxSettings || {}).reduce((result, [id, setting]) => {
      if (!id || id.length > 120) return result;
      result[id] = { visible: setting && setting.visible !== false, required: Boolean(setting && setting.required) };
      return result;
    }, {}),
    sheet
  };
}

function getHrApplicantLink() {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#hr=${encodeHrSharePayload(createHrSharePayload())}`;
}

function validateHrSharePayload(raw) {
  if (!raw || raw.v !== 1 || typeof raw !== 'object') return null;
  const plan = normalizeHrPackagePlan(raw.plan);
  const lang = canUseHrLanguage(raw.lang) ? raw.lang : 'id';
  const template = HR_UI_TEMPLATES.find((item) => (
    item.key === raw.templateKey && getHrTierRank(item.tier) <= getHrTierRank(plan)
  )) || HR_UI_TEMPLATES[0];
  const baseTemplate = HR_TEMPLATES[raw.hrTemplateKey] || HR_TEMPLATES.tech;
  const requirement = cloneHrRequirement(baseTemplate[lang] || baseTemplate.id);
  const rawRequirement = raw.requirement && typeof raw.requirement === 'object' ? raw.requirement : {};
  const textKeys = [
    'position', 'location', 'minYears', 'skills', 'education', 'salary', 'noticePeriod',
    'screening', 'jobType', 'roleSummary', 'responsibilities', 'mustHave', 'qualification',
    'certification', 'plusPoints', 'benefit', 'matchThreshold'
  ];
  textKeys.forEach((key) => {
    if (typeof rawRequirement[key] === 'string') requirement[key] = safeHrShareString(rawRequirement[key]);
  });
  requirement.coverLetterEnabled = rawRequirement.coverLetterEnabled === true;
  requirement.coverLetterRequired = requirement.coverLetterEnabled && rawRequirement.coverLetterRequired === true;
  requirement.customFields = Array.isArray(rawRequirement.customFields)
    ? rawRequirement.customFields.slice(0, 30).filter((field) => field && field.id && typeof field.label === 'string' && field.label.trim()).map((field) => ({
      id: safeHrShareString(field.id, 120),
      label: safeHrShareString(field.label, 300),
      type: field.type === 'textarea' ? 'textarea' : 'text',
      required: field.required === true
    }))
    : [];

  const cardbox = {};
  Object.entries(raw.cardbox || {}).forEach(([id, setting]) => {
    if (!id || typeof id !== 'string' || id.length > 120 || !setting || typeof setting !== 'object') return;
    cardbox[id] = { visible: setting.visible !== false, required: setting.required === true };
  });
  const rawSheet = raw.sheet && typeof raw.sheet === 'object' ? raw.sheet : {};
  const rawProfile = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
  return {
    lang,
    plan,
    templateKey: template.key,
    hrTemplateKey: HR_TEMPLATES[raw.hrTemplateKey] ? raw.hrTemplateKey : 'tech',
    fontPair: HR_FONT_PAIR_KEYS.includes(raw.fontPair) ? raw.fontPair : template.fontPair,
    company: safeHrShareString(raw.company, 180),
    profile: {
      industry: safeHrShareString(rawProfile.industry, 300),
      description: safeHrShareString(rawProfile.description, 1200),
      website: safeHrShareString(rawProfile.website, 500)
    },
    identityItems: Array.isArray(raw.identityItems) ? raw.identityItems.slice(0, 30).map((item) => ({
      label: safeHrShareString(item && item.label, 180),
      value: safeHrShareString(item && item.value, 600)
    })).filter((item) => item.label && item.value) : [],
    requirement,
    cardbox,
    sheet: {
      email: isValidEmail(rawSheet.email) ? rawSheet.email : '',
      webhook: isValidWebhook(rawSheet.webhook) ? safeHrShareString(rawSheet.webhook, 2000) : '',
      gform: isValidWebhook(rawSheet.gform) ? safeHrShareString(rawSheet.gform, 2000) : '',
      drive: isValidWebhook(rawSheet.drive) ? safeHrShareString(rawSheet.drive, 2000) : '',
      tested: rawSheet.tested === true,
      outputLanguage: normalizeHrSheetOutputLanguage(rawSheet.outputLanguage, plan)
    }
  };
}

function getHrSharedConfigFromUrl() {
  const match = (window.location.hash || '').match(/(?:^#|&)hr=([^&]+)/);
  if (!match) return null;
  try {
    return validateHrSharePayload(decodeHrSharePayload(decodeURIComponent(match[1])));
  } catch (err) {
    return null;
  }
}

function applyHrSharedConfigFromUrl() {
  const config = getHrSharedConfigFromUrl();
  if (!config) return false;
  state.hrSharedConfigApplied = true;
  state.hrPackage = {
    ...state.hrPackage,
    plan: config.plan,
    active: true,
    paymentPending: false,
    companyName: config.company || state.hrPackage.companyName,
    email: config.sheet.email || state.hrPackage.email,
    confirmedAt: new Date().toISOString()
  };
  state.hrPackageModalPlan = config.plan;
  state.hrTemplatePaymentGate = false;
  state.hrTemplateKey = config.hrTemplateKey;
  state.hrUiTemplate = config.templateKey;
  state.hrUiTier = normalizeHrPackagePlan(getHrUiTemplate().tier || config.plan);
  state.hrFontPairOverrides = {};
  if (config.fontPair !== getHrFontPair() && HR_FONT_PAIR_KEYS.includes(config.fontPair)) {
    state.hrFontPairOverrides[config.templateKey] = config.fontPair;
  }
  state.hrCompanyName = config.company || state.hrCompanyName;
  state.hrCompanyProfile = { ...config.profile };
  state.hrCompanyIdentityItems = config.identityItems;
  state.hrCardboxSettings = config.cardbox;
  state.hrRequirement = config.requirement;
  state.googleEmail = config.sheet.email;
  state.webhookUrl = config.sheet.webhook;
  state.gformUrl = config.sheet.gform;
  state.hrDriveFolderUrl = config.sheet.drive;
  state.hrSheetTested = config.sheet.tested;
  state.hrSheetOutputLanguage = normalizeHrSheetOutputLanguage(config.sheet.outputLanguage, config.plan);
  state.hrSheetTestNote = state.hrSheetTested ? t('sync.sendOk') : '';
  syncHrPackageFromSettings();
  applyHrUiTemplate(true);
  if (state.currentLanguage !== config.lang) setLanguage(config.lang, { preserveTemplate: true, silent: true });
  else applyTranslations();
  refreshLanguageUi();
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  setHrActiveSide('b', true);
  return true;
}

function setStatusDot(element, active) {
  if (!element) return;
  element.classList.toggle('active', active);
}

function renderSyncStatus() {
  const emailReady = isValidEmail(state.googleEmail);
  const sheetReady = Boolean(state.webhookUrl);

  const googleText = document.getElementById('google-status-text');
  const sheetText = document.getElementById('sheet-status-text');
  const googleDot = document.getElementById('google-status-dot');
  const sheetDot = document.getElementById('sheet-status-dot');
  const headerText = document.getElementById('header-connection-text');
  const headerDot = document.getElementById('connection-dot');
  const formHint = document.getElementById('sync-form-hint');
  const pasteHint = document.getElementById('paste-sync-status');
  const sheetStatus = document.getElementById('hr-sheet-status');

  if (googleText) googleText.textContent = emailReady ? state.googleEmail : t('sync.googleEmpty');
  if (sheetText) sheetText.textContent = sheetReady ? t('sync.sheetFilled') : t('sync.sheetEmpty');
  if (formHint) formHint.textContent = sheetReady ? t('sync.hintReady') : t('sync.hintSimulated');
  if (pasteHint) pasteHint.textContent = sheetReady ? t('sync.pasteActive') : t('sync.pasteSimulated');

  setStatusDot(googleDot, emailReady);
  setStatusDot(sheetDot, sheetReady);
  setStatusDot(headerDot, emailReady || sheetReady);

  if (headerText) {
    if (emailReady && sheetReady) headerText.textContent = t('sync.headerConnected');
    else if (sheetReady) headerText.textContent = t('sync.headerSheetOnly');
    else if (emailReady) headerText.textContent = t('sync.headerEmailOnly');
    else headerText.textContent = t('sync.notConnected');
  }

  if (sheetStatus) {
    sheetStatus.dataset.state = state.hrSheetTested ? 'ready' : state.hrSheetTestNote ? 'failed' : 'idle';
    if (state.hrSheetTested) sheetStatus.textContent = t('hr.sheetStatusReady', { message: state.hrSheetTestNote || t('sync.sendOk') });
    else if (state.hrSheetTestNote) sheetStatus.textContent = t('hr.sheetStatusFailed', { message: state.hrSheetTestNote });
    else sheetStatus.textContent = t('hr.sheetStatusIdle');
  }

  renderHrSheetTabsPreview();

  const emailInput = document.getElementById('sync-email-input');
  const webhookInput = document.getElementById('sync-webhook-input');
  const gformInput = document.getElementById('sync-gform-input');
  const driveInput = document.getElementById('modal-drive-input') || document.getElementById('sync-drive-input');
  const sheetEmailInput = document.getElementById('hr-sheet-email-input');
  const sheetWebhookInput = document.getElementById('hr-sheet-webhook-input');
  const sheetDriveInput = document.getElementById('hr-sheet-drive-input');
  const sheetOutputLanguage = document.getElementById('hr-sheet-output-language');
  const sheetOutputHint = document.getElementById('hr-sheet-output-language-hint');
  const sheetOutputLocked = getHrTierRank(getHrCapabilityPlan()) < getHrTierRank('pro');
  state.hrSheetOutputLanguage = getHrSheetOutputLanguage();
  if (emailInput && document.activeElement !== emailInput) emailInput.value = state.googleEmail;
  if (webhookInput && document.activeElement !== webhookInput) webhookInput.value = state.webhookUrl;
  if (gformInput && document.activeElement !== gformInput) gformInput.value = state.gformUrl;
  if (driveInput && document.activeElement !== driveInput) driveInput.value = state.hrDriveFolderUrl;
  if (sheetEmailInput && document.activeElement !== sheetEmailInput) sheetEmailInput.value = state.googleEmail;
  if (sheetWebhookInput && document.activeElement !== sheetWebhookInput) sheetWebhookInput.value = state.webhookUrl;
  if (sheetDriveInput && document.activeElement !== sheetDriveInput) sheetDriveInput.value = state.hrDriveFolderUrl;
  if (sheetOutputLanguage) {
    sheetOutputLanguage.value = state.hrSheetOutputLanguage;
    sheetOutputLanguage.disabled = sheetOutputLocked;
    sheetOutputLanguage.title = sheetOutputLocked ? t('hr.sheetOutputLanguageLocked') : '';
  }
  if (sheetOutputHint) sheetOutputHint.textContent = sheetOutputLocked ? `${t('hr.sheetOutputLanguageHint')} (${t('hr.sheetOutputLanguageLocked')})` : t('hr.sheetOutputLanguageHint');
}

function saveSyncSettings() {
  const emailInput = document.getElementById('sync-email-input');
  const webhookInput = document.getElementById('sync-webhook-input');
  const gformInput = document.getElementById('sync-gform-input');
  const driveInput = document.getElementById('modal-drive-input') || document.getElementById('sync-drive-input');

  const email = emailInput ? emailInput.value.trim() : '';
  const webhook = webhookInput ? webhookInput.value.trim() : '';
  const gform = gformInput ? gformInput.value.trim() : '';
  const drive = driveInput ? driveInput.value.trim() : '';

  if (email && !isValidEmail(email)) {
    showToast(t('toast.invalidEmail'));
    return;
  }
  if (!isValidWebhook(webhook) || !isValidWebhook(gform) || !isValidWebhook(drive)) {
    showToast(t('toast.invalidUrl'));
    return;
  }

  state.googleEmail = email;
  state.webhookUrl = webhook;
  state.gformUrl = gform;
  state.hrDriveFolderUrl = drive;
  state.hrSheetTested = false;
  state.hrSheetTestNote = '';
  persistSheetSettingsToStorage();
  syncHrPackageFromSettings();
  renderSyncStatus();
  triggerConfetti();
  showToast(webhook ? t('toast.settingsSavedWebhook') : t('toast.settingsSavedSim'));
}

function readHrSheetIntegrationInputs() {
  const emailInput = document.getElementById('hr-sheet-email-input');
  const webhookInput = document.getElementById('hr-sheet-webhook-input');
  const driveInput = document.getElementById('hr-sheet-drive-input');
  const email = emailInput ? emailInput.value.trim() : state.googleEmail;
  const webhook = webhookInput ? webhookInput.value.trim() : state.webhookUrl;
  const drive = driveInput ? driveInput.value.trim() : state.hrDriveFolderUrl;

  if (email && !isValidEmail(email)) {
    showToast(t('toast.hrSheetInvalid'));
    return null;
  }
  if (!isValidWebhook(webhook) || !isValidWebhook(drive)) {
    showToast(t('toast.hrSheetInvalid'));
    return null;
  }
  return { email, webhook, drive };
}

function saveHrSheetIntegration() {
  const values = readHrSheetIntegrationInputs();
  if (!values) return;
  state.googleEmail = values.email;
  state.webhookUrl = values.webhook;
  state.hrDriveFolderUrl = values.drive;
  state.hrSheetTested = false;
  state.hrSheetTestNote = '';
  state.hrSheetOutputLanguage = getHrSheetOutputLanguage();
  persistSheetSettingsToStorage();
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  triggerConfetti();
  showToast(t('toast.hrSheetSaved'));
}

async function testHrSheetConnection() {
  const values = readHrSheetIntegrationInputs();
  if (!values) return;
  if (!values.webhook) {
    state.hrSheetTested = false;
    state.hrSheetTestNote = t('sync.sheetEmpty');
    renderSyncStatus();
    showToast(t('toast.hrSheetInvalid'));
    return;
  }
  state.hrSheetTested = false;
  state.hrSheetTestNote = t('success.sending');
  renderSyncStatus();
  const result = await sendToGoogleSheet({
    action: 'ping',
    source: 'iziform',
    submittedAt: new Date().toISOString(),
    googleEmail: values.email,
    driveFolderUrl: values.drive,
    sheetOutputLanguage: getHrSheetOutputLanguage(),
    sheetOutputLanguageLabel: getHrSheetLanguageLabel(),
    sheetTabs: []
  }, values.webhook);
  state.hrSheetTested = result.ok;
  state.hrSheetTestNote = result.message;
  renderSyncStatus();
  showToast(result.ok ? t('toast.hrSheetTestOk') : t('toast.hrSheetTestFailed'));
}

function renderHrSheetTabsPreview() {
  const list = document.getElementById('hr-sheet-tabs-list');
  if (!list) return;
  const tabs = buildHrSheetTabsPayload([]);
  list.innerHTML = tabs.map((tab, index) => `
    <span class="hr-sheet-tab-chip" title="${escapeHtml(tab.columns.join(' Ã‚Â· '))}">
      <b>${index + 1}. ${escapeHtml(tab.name)}</b>
      <small>${tab.columns.length}</small>
    </span>`).join('');
}

function chooseCategory(presetKey, simulation = false) {
  if (!state.presets[presetKey]) return;
  if (presetKey === 'recruit' && !simulation) {
    openRecruitWorkspace();
    return;
  }
  clearAdvanceTimer();
  state.activePresetKey = presetKey;
  if (presetKey === 'recruit') state.hrActiveSide = 'b';
  state.currentStepIndex = 0;
  state.userResponses = {};
  state.isSimulation = Boolean(simulation);
  state.cvParse = null;
  state.view = 'form';
  if (state.isSimulation) seedSimulationAnswers(presetKey);

  toggleViews();
  renderActivePresetHeader();
  renderCurrentQuestion();
  showToast(simulation ? t('toast.simulationStarted') : t('toast.switchCategory', { name: getPreset(presetKey).categoryLabel }));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToDashboard() {
  clearAdvanceTimer();
  state.hrActiveSide = 'a';
  state.activePanel = '';
  renderDashboard();
  showToast(t('toast.backDashboard'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchActivePreset(presetKey) {
  chooseCategory(presetKey, false);
}

// Render Header Banner & Company Profile
function renderActivePresetHeader() {
  const p = getPreset(state.activePresetKey);
  if (!p) return;

  const coverImg = document.getElementById('banner-cover-image');
  const catBadge = document.getElementById('banner-category-badge');
  const logoBox = document.getElementById('company-logo-box');
  const companyName = document.getElementById('company-name-text');
  const headerPill = document.getElementById('header-link-pill');
  const ribbonTitle = document.getElementById('hr-ribbon-title');
  const ribbonStatus = document.getElementById('hr-ribbon-status');

  document.body.dataset.preset = state.activePresetKey;
  if (coverImg) coverImg.src = p.coverImg;
  if (catBadge) catBadge.textContent = p.categoryTag;
  if (logoBox) logoBox.textContent = p.logo;
  if (companyName) companyName.textContent = p.companyName;
  if (headerPill) headerPill.textContent = `iziform.app/f/${p.slug}`;
  if (ribbonTitle) ribbonTitle.textContent = t('form.ribbonTitle');
  if (ribbonStatus) ribbonStatus.textContent = p.subText;
  renderCompanyIdentity();
  renderCandidatePortal();
}

// Render Current Question Card (Breathable & Luxurious)
function getCvAutofillChip(question) {
  const supported = ['text', 'tel', 'textarea', 'date'].includes(question.type);
  if (!supported || !hasHrCapability('pro') || !state.cvParse) return '';
  if (!Array.isArray(state.cvParse.filled) || !state.cvParse.filled.includes(question.id)) return '';
  return `<span class="autofill-chip">${escapeHtml(t('cv.autofilledBadge'))}</span>`;
}

function renderCurrentQuestion() {
  if (state.view !== 'form') return;

  const p = getPreset(state.activePresetKey);
  const qList = p.questions;
  const idx = state.currentStepIndex;
  const q = qList[idx];
  if (!q) return;

  const formCategory = document.getElementById('form-category-label');
  if (formCategory) formCategory.textContent = p.categoryLabel;

  const catTag = document.getElementById('q-category-tag');
  const counterTag = document.getElementById('q-counter-tag');
  const headline = document.getElementById('q-headline-text');
  const subtitle = document.getElementById('q-subtitle-text');

  if (catTag) catTag.textContent = q.category;
  if (counterTag) counterTag.textContent = t('form.questionCounter', { current: idx + 1, total: qList.length });
  if (headline) headline.textContent = q.required ? `${q.title} *` : q.title;
  if (subtitle) subtitle.textContent = q.subtitle;

  const bodyElem = document.getElementById('q-interactive-body');
  if (!bodyElem) return;

  let bodyHtml = '';
  const requiredAttr = q.required ? ' required aria-required="true"' : '';
  const autofillChip = getCvAutofillChip(q);

  if (q.type === 'text' || q.type === 'tel') {
    const val = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultValue;
    bodyHtml = `
      <div>
        <input type="${q.type}"
               id="large-input-field"
               value="${escapeHtml(val)}"
               placeholder="${escapeHtml(q.placeholder)}"
               oninput="state.userResponses['${q.id}'] = this.value"
                class="large-open-input"${requiredAttr}>
         ${autofillChip}
       </div>
     `;
  } else if (q.type === 'textarea') {
    const val = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultValue;
    bodyHtml = `
      <div>
        <textarea id="large-textarea-field" rows="4"
                  placeholder="${escapeHtml(q.placeholder)}"
                  oninput="state.userResponses['${q.id}'] = this.value"
                   class="large-open-input large-textarea"${requiredAttr}>${escapeHtml(val)}</textarea>
         ${autofillChip}
       </div>
     `;
  } else if (q.type === 'date') {
    const val = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultValue;
    bodyHtml = `
      <div>
        <input type="date" id="large-date-field" value="${escapeHtml(val)}"
               onchange="state.userResponses['${q.id}'] = this.value"
                class="large-open-input date-input"${requiredAttr}>
         ${autofillChip}
       </div>
     `;
  } else if (q.type === 'rating') {
    const selected = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultValue;
    bodyHtml = `
      <div class="rating-stars">
        ${[1, 2, 3, 4, 5].map(n => `
          <button type="button" onclick="selectRating('${q.id}', ${n})" class="rating-star ${selected >= n ? 'active' : ''}">Ã¢Ëœâ€¦</button>
        `).join('')}
        <span class="rating-caption">${selected ? `${escapeHtml(selected)} / 5` : escapeHtml(t('form.ratingSelect'))}</span>
      </div>
    `;
  } else if (q.type === 'file') {
    const val = state.userResponses[q.id];
    const currentLabel = val ? (val.url || val.name) : t('form.noDocument');
    const linkValue = val && val.kind === 'link' ? val.url : '';
    bodyHtml = `
      <div class="file-input-row ${q.id === 'recruit_cover_letter' ? 'cover-letter-upload' : ''}">
        <input type="file" id="large-file-input" onchange="handleFileInput('${q.id}', this.files[0])" class="file-input-native">
        <input type="url" placeholder="${escapeHtml(q.placeholder)}" value="${escapeHtml(linkValue)}"
               oninput="handleDocLinkInput('${q.id}', this.value)" class="large-open-input doc-link-input">
        <p id="file-link-label" class="file-name-label">${escapeHtml(currentLabel)}</p>
        ${q.id === 'recruit_cover_letter' ? `<p class="file-drop-hint" data-i18n="hr.coverLetterUploadHint">${escapeHtml(t('hr.coverLetterUploadHint'))}</p>` : ''}
      </div>
    `;
  } else if (q.type === 'choice') {
    const selectedIdx = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultIndex;
    const isMultiCol = q.options.length > 2;

    bodyHtml = `
      <div class="choice-tile-grid ${isMultiCol ? 'multi-col' : ''}">
        ${q.options.map((opt, oIdx) => `
          <div onclick="selectOptionTile('${q.id}', ${oIdx})"
               class="choice-tile ${selectedIdx === oIdx ? 'selected' : ''}">
            <div class="flex items-center gap-3">
              <span class="hotkey-badge">${escapeHtml(opt.hotkey)}</span>
              <div>
                <span class="text-sm font-extrabold text-slate-900 block" style="color: var(--text-headline)">
                  ${escapeHtml(opt.icon)} ${escapeHtml(opt.title)}
                </span>
                <span class="text-xs text-slate-500 block" style="color: var(--text-muted)">
                  ${escapeHtml(opt.desc)}
                </span>
              </div>
            </div>
            <span class="text-sm font-black text-brand-600" style="color: var(--accent-color)">
              ${selectedIdx === oIdx ? 'Ã¢Å“â€œ' : ''}
            </span>
          </div>
        `).join('')}
      </div>
    `;
  }

  bodyElem.innerHTML = bodyHtml;
  renderCvMatchPanel();
  renderCandidatePortal();

  const questionKey = `${state.activePresetKey}:${idx}`;
  const card = document.getElementById('active-question-card');
  if (card && lastRenderedQuestionKey !== questionKey) {
    card.classList.remove('animate-question-in');
    void card.offsetWidth;
    card.classList.add('animate-question-in');
  }
  lastRenderedQuestionKey = questionKey;

  updateFloatingDock();

  setTimeout(() => {
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.hr-builder-grid')) return;
    const inp = document.getElementById('large-input-field') || document.getElementById('large-textarea-field') || document.getElementById('large-date-field');
    if (inp) inp.focus({ preventScroll: true });
  }, 80);
}

function clearAdvanceTimer() {
  if (advanceTimer !== null) {
    clearTimeout(advanceTimer);
    advanceTimer = null;
  }
}

// Select Option Tile Handler
function selectOptionTile(qId, optIdx) {
  clearAdvanceTimer();
  state.userResponses[qId] = optIdx;
  renderCurrentQuestion();

  // Smoothly auto advance to next question on card selection!
  advanceTimer = setTimeout(() => {
    advanceTimer = null;
    nextStepQuestion();
  }, 260);
}

function selectRating(qId, value) {
  clearAdvanceTimer();
  state.userResponses[qId] = value;
  renderCurrentQuestion();
  advanceTimer = setTimeout(() => {
    advanceTimer = null;
    nextStepQuestion();
  }, 320);
}

function openCandidateCvPicker() {
  if (state.view !== 'form' || state.activePresetKey !== 'recruit') return;
  const input = document.getElementById('candidate-cv-picker');
  if (!input) return;
  input.value = '';
  input.click();
}

function handleCvPickerChange(event) {
  const input = event && event.target;
  const file = input && input.files ? input.files[0] : null;
  if (!file) return;
  jumpToQuestionById('recruit_cv');
  handleFileInput('recruit_cv', file);
}

function handleCvDragOver(event) {
  if (!event) return;
  if (event.preventDefault) event.preventDefault();
  const zone = document.getElementById('candidate-cv-dropzone');
  if (zone) {
    zone.classList.add('is-dragging');
    setTextById('candidate-cv-drop-title', t('portal.cvDragActive'));
  }
}

function handleCvDragLeave(event) {
  if (!event) return;
  if (event.preventDefault) event.preventDefault();
  const zone = document.getElementById('candidate-cv-dropzone');
  if (zone) {
    zone.classList.remove('is-dragging');
    setTextById('candidate-cv-drop-title', t('portal.cvDropTitle'));
  }
}

function handleCvDrop(event) {
  if (!event) return;
  if (event.preventDefault) event.preventDefault();
  handleCvDragLeave(event);
  const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
  if (!file) return;
  jumpToQuestionById('recruit_cv');
  handleFileInput('recruit_cv', file);
}

async function handleFileInput(qId, file) {
  if (!file) return;
  clearAdvanceTimer();
  state.userResponses[qId] = { kind: 'upload', name: file.name, size: file.size, type: file.type, url: '' };
  state.cvParse = null;
  renderCurrentQuestion();

  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  if (qId !== 'recruit_cv' || !isPdf) return;
  if (!hasHrCapability('pro')) {
    showToast(t('toast.cvAutofillLocked'));
    return;
  }

  showToast(t('toast.pdfReading'));
  try {
    const text = await extractPdfText(file);
    if (text.length > 20) {
      applyCvAutofill(text);
      showToast(t('toast.pdfAutofilled'));
    } else {
      state.cvParse = { text: '', filled: [], matched: [], score: 0, level: t('cv.levelLow'), role: '' };
      renderCvMatchPanel();
      showToast(t('toast.pdfUnreadable'));
    }
  } catch (err) {
    state.cvParse = { text: '', filled: [], matched: [], score: 0, level: t('cv.levelLow'), role: '' };
    renderCvMatchPanel();
    showToast(t('toast.pdfError'));
  }
}

function handleDocLinkInput(qId, value) {
  state.userResponses[qId] = { kind: 'link', name: '', size: 0, type: 'url', url: value };
  if (qId === 'recruit_cv') state.cvParse = null;
  const label = document.getElementById('file-link-label');
  if (label) label.textContent = value ? t('form.linkPrefix', { value }) : t('form.noDocument');
  renderCvMatchPanel();
}

function isHrAnswerEmpty(question) {
  const raw = state.userResponses[question.id];
  if (raw === undefined || raw === null) return true;
  if (typeof raw === 'number') return Number.isNaN(raw);
  if (typeof raw === 'boolean') return !raw;
  if (typeof raw === 'object') return !raw.url && !raw.name && !raw.value;
  return String(raw).trim() === '';
}

function isQuestionAnswerValid(question) {
  if (!question) return true;
  if (question.id === 'recruit_cv' && state.activePresetKey === 'recruit' && currentHrRequirement().cvRequired !== false) {
    return !isHrAnswerEmpty(question);
  }
  if (question.required && isHrAnswerEmpty(question)) return false;
  return true;
}

function nextStepQuestion() {
  if (state.view !== 'form') return;
  clearAdvanceTimer();
  const p = getPreset(state.activePresetKey);
  const question = p.questions[state.currentStepIndex];
  if (state.activePresetKey === 'recruit' && !state.isSimulation && !isQuestionAnswerValid(question)) {
    showToast(question && question.id === 'recruit_cv' ? t('toast.cvRequired') : t('toast.required'));
    return;
  }
  if (state.currentStepIndex < p.questions.length - 1) {
    state.currentStepIndex++;
    renderCurrentQuestion();
    return;
  }
  finishApplicantApplication();
}

function finishApplicantApplication() {
  if (state.view !== 'form') return;
  clearAdvanceTimer();
  triggerFormSubmissionSuccess();
}

function prevStepQuestion() {
  if (state.view !== 'form') return;
  clearAdvanceTimer();
  if (state.currentStepIndex > 0) {
    state.currentStepIndex--;
    renderCurrentQuestion();
  }
}

function updateFloatingDock() {
  const p = getPreset(state.activePresetKey);
  const total = Math.max(p.questions.length, 1);
  const idx = Math.max(0, state.currentStepIndex);
  const percent = Math.round(((idx + 1) / total) * 100);

  const prevBtn = document.getElementById('question-btn-prev');
  const nextBtn = document.getElementById('question-btn-next');
  const nextLabel = document.getElementById('question-next-label');
  const finishBtn = document.getElementById('question-btn-finish');
  const progressBar = document.getElementById('question-progress-bar');
  const percentText = document.getElementById('question-percent-text');

  if (prevBtn) {
    prevBtn.disabled = idx === 0;
    prevBtn.className = idx === 0
      ? 'dock-btn dock-btn-secondary cursor-not-allowed'
      : 'dock-btn dock-btn-secondary cursor-pointer';
  }

  if (nextBtn) nextBtn.classList.toggle('hidden', idx === total - 1);
  if (finishBtn) finishBtn.classList.toggle('hidden', idx !== total - 1);

  if (nextLabel) {
    nextLabel.textContent = t('form.continue');
  }

  if (progressBar) progressBar.style.width = `${percent}%`;
  if (percentText) percentText.textContent = `${percent}%`;
}

function getHrSheetI18n(lang = getHrSheetOutputLanguage()) {
  const dict = {
    id: {
      tabRecap: 'Rekap Kandidat', tabScreening: 'Screening', tabDetail: 'Detail Pelamar',
      ts: 'Timestamp', name: 'Nama Lengkap', email: 'Email', wa: 'WhatsApp', domicile: 'Domisili', position: 'Posisi', company: 'Perusahaan',
      selection: 'Status Seleksi', cvMatch: 'Kecocokan CV', cvScore: 'Skor CV', cvLink: 'Link CV', coverLink: 'Link Surat Lamaran', hrEmail: 'Email HR',
      screeningAnswer: 'Jawaban Screening', advScreening: 'Screening Lanjutan', selectionNote: 'Catatan Seleksi', matchLevel: 'Tingkat Kecocokan', matchNote: 'Catatan Kecocokan',
      education: 'Pendidikan', experience: 'Pengalaman', skills: 'Keahlian', salary: 'Harapan Gaji', notice: 'Notice Period', benefit: 'Benefit'
    },
    en: {
      tabRecap: 'Candidate Recap', tabScreening: 'Screening', tabDetail: 'Applicant Details',
      ts: 'Timestamp', name: 'Full Name', email: 'Email', wa: 'WhatsApp', domicile: 'Location', position: 'Position', company: 'Company',
      selection: 'Selection Status', cvMatch: 'CV Match', cvScore: 'CV Score', cvLink: 'CV Link', coverLink: 'Cover Letter Link', hrEmail: 'HR Email',
      screeningAnswer: 'Screening Answer', advScreening: 'Advanced Screening', selectionNote: 'Selection Note', matchLevel: 'Match Level', matchNote: 'Match Notes',
      education: 'Education', experience: 'Experience', skills: 'Skills', salary: 'Salary Expectation', notice: 'Notice Period', benefit: 'Benefits'
    },
    zh: {
      tabRecap: 'Ã¥â‚¬â„¢Ã©â‚¬â€°Ã¤ÂºÂºÃ¦Â±â€¡Ã¦â‚¬Â»', tabScreening: 'Ã§Â­â€ºÃ©â‚¬â€°', tabDetail: 'Ã§â€Â³Ã¨Â¯Â·Ã¤ÂºÂºÃ¨Â¯Â¦Ã¦Æ’â€¦',
      ts: 'Ã¦â€”Â¶Ã©â€”Â´Ã¦Ë†Â³', name: 'Ã¥Â§â€œÃ¥ÂÂ', email: 'Ã©â€šÂ®Ã§Â®Â±', wa: 'WhatsApp', domicile: 'Ã¦â€°â‚¬Ã¥Å“Â¨Ã¥Å“Â°', position: 'Ã¨ÂÅ’Ã¤Â½Â', company: 'Ã¥â€¦Â¬Ã¥ÂÂ¸',
      selection: 'Ã§Â­â€ºÃ©â‚¬â€°Ã§Å Â¶Ã¦â‚¬Â', cvMatch: 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Å’Â¹Ã©â€¦Â', cvScore: 'Ã§Â®â‚¬Ã¥Å½â€ Ã¥Ë†â€ Ã¦â€¢Â°', cvLink: 'Ã§Â®â‚¬Ã¥Å½â€ Ã©â€œÂ¾Ã¦Å½Â¥', coverLink: 'Ã¦Â±â€šÃ¨ÂÅ’Ã¤Â¿Â¡Ã©â€œÂ¾Ã¦Å½Â¥', hrEmail: 'HR Ã©â€šÂ®Ã§Â®Â±',
      screeningAnswer: 'Ã§Â­â€ºÃ©â‚¬â€°Ã¥â€ºÅ¾Ã§Â­â€', advScreening: 'Ã¨Â¿â€ºÃ©ËœÂ¶Ã§Â­â€ºÃ©â‚¬â€°', selectionNote: 'Ã§Â­â€ºÃ©â‚¬â€°Ã¥Â¤â€¡Ã¦Â³Â¨', matchLevel: 'Ã¥Å’Â¹Ã©â€¦ÂÃ§Â­â€°Ã§ÂºÂ§', matchNote: 'Ã¥Å’Â¹Ã©â€¦ÂÃ¥Â¤â€¡Ã¦Â³Â¨',
      education: 'Ã¦â€¢â„¢Ã¨â€šÂ²Ã¨Æ’Å’Ã¦â„¢Â¯', experience: 'Ã¥Â·Â¥Ã¤Â½Å“Ã§Â»ÂÃ©ÂªÅ’', skills: 'Ã¦Å â‚¬Ã¨Æ’Â½', salary: 'Ã¦Å“Å¸Ã¦Å“â€ºÃ¨â€“ÂªÃ¨Âµâ€ž', notice: 'Ã¥Ë†Â°Ã¥Â²â€”Ã¦â€”Â¶Ã©â€”Â´', benefit: 'Ã§Â¦ÂÃ¥Ë†Â©'
    }
  };
  return dict[lang] || dict.id;
}

function buildHrSheetTabsPayload(customAnswers = [], options = {}) {
  if (state.activePresetKey !== 'recruit') return [];
  const outputLanguage = normalizeHrSheetOutputLanguage(options.outputLanguage || getHrSheetOutputLanguage(), getHrCapabilityPlan());
  const L = getHrSheetI18n(outputLanguage);
  const timestamp = new Date().toISOString();
  const answer = (id) => getHrAnswerValue(id);
  const docValue = (doc) => (doc ? (doc.url || doc.name || '') : '');
  const cv = getHrDocument('recruit_cv');
  const coverLetter = getHrDocument('recruit_cover_letter');
  const cvLevel = state.cvParse ? state.cvParse.level : '';
  const cvScore = state.cvParse ? state.cvParse.score : 0;
  const cvMatched = state.cvParse && Array.isArray(state.cvParse.matched) ? state.cvParse.matched.join(' | ') : '';
  const customColumns = customAnswers.map((item) => item.label);
  const customRow = customAnswers.map((item) => item.display);
  const name = answer('recruit_name');
  const email = answer('recruit_email');
  const selectionStatus = state.hrSelectionStatus || '';
  const benefit = String(currentHrRequirement().benefit || '').trim();
  const businessEnabled = hasHrCapability('business');

  return [
    {
      key: 'candidate_recap',
      name: L.tabRecap,
      outputLanguage,
      columns: [L.ts, L.name, L.email, L.wa, L.domicile, L.position, L.company, L.selection, L.cvMatch, L.cvScore, L.cvLink, L.coverLink, L.hrEmail],
      rows: [[
        timestamp, name, email, answer('recruit_wa'), answer('recruit_domisili'),
        currentHrRequirement().position || '', state.hrCompanyName, selectionStatus,
        cvLevel, cvScore, docValue(cv), docValue(coverLetter), state.googleEmail
      ]]
    },
    {
      key: 'screening',
      name: L.tabScreening,
      outputLanguage,
      columns: [
        L.ts, L.name, L.email, L.screeningAnswer,
        ...(businessEnabled ? [L.advScreening, L.selectionNote] : []),
        L.matchLevel, L.matchNote, L.selection, ...customColumns
      ],
      rows: [[
        timestamp, name, email, answer('recruit_screening'),
        ...(businessEnabled ? [answer('recruit_screening_detail'), answer('recruit_selection_note')] : []),
        cvLevel, cvMatched, selectionStatus, ...customRow
      ]]
    },
    {
      key: 'applicant_detail',
      name: L.tabDetail,
      outputLanguage,
      columns: [L.ts, L.name, L.email, L.education, L.experience, L.skills, L.salary, L.notice, L.benefit, L.cvLink, L.coverLink, ...customColumns],
      rows: [[
        timestamp, name, email, answer('recruit_education'), answer('recruit_experience'),
        answer('recruit_skills'), answer('recruit_salary'), answer('recruit_notice'), benefit,
        docValue(cv), docValue(coverLetter), ...customRow
      ]]
    }
  ];
}

function buildSubmissionPayload() {
  const p = getPreset(state.activePresetKey);
  const isRecruit = state.activePresetKey === 'recruit';
  const customFields = isRecruit ? getHrCustomFields() : [];
  const customAnswers = customFields.map((field) => {
    const raw = state.userResponses[field.id] !== undefined ? state.userResponses[field.id] : '';
    let display = raw;
    if (raw && typeof raw === 'object') display = raw.url || raw.name || '';
    return { id: field.id, label: field.label, type: field.type, required: field.required, value: raw, display };
  });
  return {
    action: 'submit',
    submittedAt: new Date().toISOString(),
    preset: state.activePresetKey,
    category: p.categoryLabel,
    googleEmail: state.googleEmail,
    formTitle: p.companyName,
    formSlug: p.slug,
    companyName: state.hrCompanyName,
    companyLogoMode: state.hrCompanyLogo ? 'uploaded' : 'initials',
    companyProfile: isRecruit ? { ...state.hrCompanyProfile } : null,
    companyIdentityItems: isRecruit ? getFilledHrCompanyIdentityItems() : [],
    customDetailItems: isRecruit ? getFilledHrCustomDetailItems() : [],
    hrUiTemplate: isRecruit ? state.hrUiTemplate : null,
    hrUiTier: isRecruit ? state.hrUiTier : null,
    benefit: isRecruit ? getHrBenefitText() : '',
    customFieldDefinitions: customFields.map((field) => ({ ...field })),
    customAnswers,
    cardbox: isRecruit ? getHrCardboxManifest().map((item) => ({
      id: item.id,
      category: item.category,
      source: item.source,
      visible: item.visible,
      required: item.required,
      includedInSheet: item.visible
    })) : [],
    documents: isRecruit ? {
      driveFolderUrl: state.hrDriveFolderUrl || '',
      cv: getHrDocument('recruit_cv'),
      coverLetter: getHrDocument('recruit_cover_letter'),
      coverLetterEnabled: currentHrRequirement().coverLetterEnabled === true
    } : null,
    sheetOutputLanguage: isRecruit ? getHrSheetOutputLanguage() : 'id',
    sheetOutputLanguageLabel: isRecruit ? getHrSheetLanguageLabel() : 'Indonesia (ID)',
    sheetTabs: isRecruit ? buildHrSheetTabsPayload(customAnswers, { outputLanguage: getHrSheetOutputLanguage() }) : [],
    sourceUrl: state.gformUrl,
    simulation: state.isSimulation,
    hrRequirement: isRecruit ? cloneHrRequirement(currentHrRequirement()) : null,
    selectionStatus: state.activePresetKey === 'recruit' ? state.hrSelectionStatus : null,
    cvMatch: hasHrCapability('pro') && state.cvParse ? {
      score: state.cvParse.score,
      level: state.cvParse.level,
      matched: state.cvParse.matched,
      autofilled: state.cvParse.filled
    } : null,
    answers: p.questions.map(q => {
      const raw = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : null;
      let display = raw;
      if (q.type === 'choice' && Number.isInteger(raw)) display = q.options[raw] ? q.options[raw].title : raw;
      if (q.type === 'rating' && Number.isInteger(raw)) display = `${raw}/5`;
      if (raw && typeof raw === 'object') display = raw.url || raw.name || raw;
      return { id: q.id, type: q.type, question: q.title, value: raw, display: display };
    })
  };
}

async function sendToGoogleSheet(payload, webhookUrl) {
  if (!webhookUrl || !webhookUrl.trim()) {
    return { ok: false, simulated: true, message: t('sync.sendSimulated') };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      return { ok: false, simulated: false, message: t('sync.sendHttpError', { status: res.status }) };
    }
    return { ok: true, simulated: false, message: t('sync.sendOk') };
  } catch (err) {
    return { ok: false, simulated: false, message: t('sync.sendUnreachable') };
  }
}

// Form Submission Success
async function triggerFormSubmissionSuccess() {
  if (state.view !== 'form') return;
  clearAdvanceTimer();
  const p = getPreset(state.activePresetKey);
  if (state.activePresetKey === 'recruit' && !state.isSimulation) {
    const invalidIndex = p.questions.findIndex((item) => !isQuestionAnswerValid(item));
    if (invalidIndex >= 0) {
      state.currentStepIndex = invalidIndex;
      renderCurrentQuestion();
      showToast(invalidIndex === 0 ? t('toast.requiredFieldsMissing') : t('toast.required'));
      return;
    }
  }
  triggerConfetti();
  const modal = document.getElementById('success-submit-modal');
  if (state.activePresetKey === 'recruit') {
    state.hrLastCandidate = {
      name: getHrAnswerValue('recruit_name'),
      email: getHrAnswerValue('recruit_email'),
      wa: getHrAnswerValue('recruit_wa'),
      location: getHrAnswerValue('recruit_domisili'),
      experience: getHrAnswerValue('recruit_experience'),
      education: getHrAnswerValue('recruit_education'),
      skills: getHrAnswerValue('recruit_skills'),
      salary: getHrAnswerValue('recruit_salary'),
      notice: getHrAnswerValue('recruit_notice'),
      screening: getHrAnswerValue('recruit_screening'),
      screeningDetail: getHrAnswerValue('recruit_screening_detail'),
      selectionNote: getHrAnswerValue('recruit_selection_note'),
      benefit: getHrBenefitText(),
      cv: getHrDocument('recruit_cv'),
      coverLetter: getHrDocument('recruit_cover_letter'),
      customAnswers: getHrCustomFields().map((field) => {
        const raw = state.userResponses[field.id] !== undefined ? state.userResponses[field.id] : '';
        let display = raw;
        if (raw && typeof raw === 'object') display = raw.url || raw.name || '';
        return { id: field.id, label: field.label, type: field.type, required: field.required, value: raw, display };
      }),
      match: hasHrCapability('pro') && state.cvParse ? state.cvParse.level : t('cv.levelLow'),
      score: hasHrCapability('pro') && state.cvParse ? state.cvParse.score : 0,
      status: state.hrSelectionStatus
    };
    renderHrRecap();
  }
  const summaryText = document.getElementById('summary-payload-text');
  const statusText = document.getElementById('sync-status-text');
  const sheetStatusText = document.getElementById('success-sheet-status');
  const applicantLinkText = document.getElementById('success-applicant-link');
  const firstQuestion = p.questions[0];
  const rawName = state.userResponses[firstQuestion.id];
  const nameVal = rawName && typeof rawName === 'object'
    ? (rawName.url || rawName.name || '')
    : (rawName !== undefined ? rawName : (firstQuestion.defaultValue || ''));

  if (summaryText) {
    summaryText.textContent = t('success.respondent', { name: nameVal, form: p.companyName });
    if (state.activePresetKey === 'recruit') {
      if (hasHrCapability('pro')) {
        summaryText.textContent += ` Ã¢â‚¬Â¢ ${t('portal.matchLabel')}: ${state.cvParse ? state.cvParse.level : t('cv.levelLow')}`;
      }
      summaryText.textContent += ` Ã¢â‚¬Â¢ ${t('hr.statusLabel')}: ${hrStatusLabel(state.hrSelectionStatus)}`;
    }
  }
  if (statusText) statusText.textContent = t('success.sending');
  if (applicantLinkText && state.activePresetKey === 'recruit') applicantLinkText.textContent = t('success.applicantLink', { url: getHrApplicantLink() });
  if (modal) modal.classList.remove('hidden');
  showToast(t('success.title'));

  const result = await sendToGoogleSheet(buildSubmissionPayload(), state.webhookUrl);
  const statusLabel = result.ok ? t('success.sent') : result.simulated ? t('success.simulated') : t('success.failed');
  if (statusText) statusText.textContent = `${t('success.statusPrefix')}${result.message}`;
  if (sheetStatusText) sheetStatusText.textContent = `${t('hr.packageStorageStatus')}: ${statusLabel} Ã‚Â· ${result.message}`;
  if (summaryText) summaryText.textContent += ` Ã¢â‚¬Â¢ ${statusLabel}`;
  showToast(result.message);
}

function closeSuccessModal() {
  clearAdvanceTimer();
  const modal = document.getElementById('success-submit-modal');
  if (modal) modal.classList.add('hidden');
  renderDashboard();
}

// UI Theme Switcher (Silicon, Midnight, Cyber, Terracotta)
function setUITheme(themeKey) {
  state.currentTheme = themeKey;
  document.body.className = `theme-${themeKey} font-${state.currentFont === 'Plus Jakarta Sans' ? 'jakarta' : state.currentFont.toLowerCase().replace(/\s+/g, '-')}`;

  // Update chip active states
  ['silicon', 'midnight', 'cyber', 'terracotta'].forEach(t => {
    const btn = document.getElementById(`theme-btn-${t}`);
    if (btn) {
      if (t === themeKey) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });

  updateDisplayTrigger();
  applyFontStack();
  showToast(t('toast.theme', { name: t(`theme.${themeKey}`) }));
}

function changeFontFamily(fontName) {
  state.currentFont = fontName;
  document.body.className = `theme-${state.currentTheme} font-${fontName === 'Plus Jakarta Sans' ? 'jakarta' : fontName.toLowerCase().replace(/\s+/g, '-')}`;
  applyFontStack();
  const key = FONT_I18N_KEYS[fontName];
  showToast(t('toast.font', { name: key ? t(key) : fontName }));
}

// Setup Keyboard Hotkeys (A, B, C, D, 1-5 & Enter Ã¢â€ Âµ)
function setupKeyboardNavigation() {
  window.addEventListener('keydown', (e) => {
    const activeModal = document.querySelector('#paste-link-modal:not(.hidden), #success-submit-modal:not(.hidden), #qris-modal:not(.hidden), #payment-qris-modal:not(.hidden)');
    if (activeModal) return;
    if (state.view !== 'form') return;

    const p = getPreset(state.activePresetKey);
    const q = p.questions[state.currentStepIndex];

    if (e.key === 'Enter') {
      nextStepQuestion();
    } else if (e.key === 'ArrowUp') {
      prevStepQuestion();
    } else if (q.type === 'choice') {
      const keyUpper = e.key.toUpperCase();
      const matchedIdx = q.options.findIndex(opt => opt.hotkey === keyUpper);
      if (matchedIdx !== -1) selectOptionTile(q.id, matchedIdx);
    } else if (q.type === 'rating') {
      const ratingValue = Number(e.key);
      if (ratingValue >= 1 && ratingValue <= 5) selectRating(q.id, ratingValue);
    }
  });
}

// Paste GForm Modal Handlers
function openPasteModal() {
  clearAdvanceTimer();
  const m = document.getElementById('paste-link-modal');
  if (m) m.classList.remove('hidden');

  const emailInput = document.getElementById('modal-email-input');
  const gformInput = document.getElementById('modal-gform-input');
  const webhookInput = document.getElementById('modal-webhook-input');
  const driveInput = document.getElementById('modal-drive-input');
  if (emailInput) emailInput.value = state.googleEmail;
  if (gformInput) gformInput.value = state.gformUrl;
  if (webhookInput) webhookInput.value = state.webhookUrl;
  if (driveInput) driveInput.value = state.hrDriveFolderUrl;
  renderSyncStatus();
}

function closePasteModal() {
  const m = document.getElementById('paste-link-modal');
  if (m) m.classList.add('hidden');
}

function resetSheetSettings() {
  resetSheetSettingsStorage();
  syncHrPackageFromSettings();
  ['modal-email-input','modal-gform-input','modal-webhook-input','modal-drive-input','hr-sheet-email-input','hr-sheet-webhook-input','hr-sheet-drive-input','sync-email-input','sync-gform-input','sync-webhook-input','sync-drive-input']
    .forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  showToast(t('toast.sheetReset'));
}

function applyPastedGForm() {
  const emailInput = document.getElementById('modal-email-input');
  const gformInput = document.getElementById('modal-gform-input');
  const webhookInput = document.getElementById('modal-webhook-input');
  const driveInput = document.getElementById('modal-drive-input');

  const email = emailInput ? emailInput.value.trim() : '';
  const gform = gformInput ? gformInput.value.trim() : '';
  const webhook = webhookInput ? webhookInput.value.trim() : '';
  const drive = driveInput ? driveInput.value.trim() : '';

  if (email && !isValidEmail(email)) {
    showToast(t('toast.invalidEmail'));
    return;
  }
  if (!isValidWebhook(webhook) || !isValidWebhook(gform) || !isValidWebhook(drive)) {
    showToast(t('toast.invalidUrl'));
    return;
  }

  state.googleEmail = email;
  state.gformUrl = gform;
  state.webhookUrl = webhook;
  state.hrDriveFolderUrl = drive;
  state.hrSheetTested = false;
  state.hrSheetTestNote = '';
  persistSheetSettingsToStorage();
  syncHrPackageFromSettings();
  closePasteModal();
  renderSyncStatus();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  triggerConfetti();
  showToast(webhook ? t('toast.settingsSavedWebhook') : t('toast.settingsSavedSim'));
}

function copyFormLink() {
  const p = getPreset(state.activePresetKey);
  const url = state.activePresetKey === 'recruit' ? getHrApplicantLink() : `https://iziform.app/f/${p.slug}`;
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    showToast(t('toast.copyFailed'));
    showToast(t('toast.link', { url }));
    return;
  }
  navigator.clipboard.writeText(url).then(() => {
    showToast(t('toast.copied', { url }));
  }).catch(() => {
    showToast(t('toast.link', { url }));
  });
}

// Toast Notification
function showToast(message) {
  const box = document.getElementById('toast-box');
  if (!box) return;

  const toast = document.createElement('div');
  toast.className = 'toast-card';
  const dot = document.createElement('span');
  dot.className = 'toast-dot';
  const text = document.createElement('span');
  text.textContent = message;
  toast.append(dot, text);

  box.appendChild(toast);

  setTimeout(() => toast.classList.add('is-visible'), 10);
  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 320);
  }, 3500);
}

// Confetti Effect
function triggerConfetti() {
  const colors = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#3b82f6'];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('div');
    el.className = 'fixed pointer-events-none z-50';
    el.style.width = `${Math.random() * 8 + 6}px`;
    el.style.height = `${Math.random() * 8 + 6}px`;
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
    el.style.left = `${Math.random() * 100}vw`;
    el.style.top = '-10px';
    el.style.opacity = '1';
    el.style.transition = `all ${Math.random() * 2 + 1.5}s cubic-bezier(0.25, 1, 0.5, 1)`;

    document.body.appendChild(el);

    setTimeout(() => {
      el.style.top = `${window.innerHeight + 20}px`;
      el.style.left = `${parseFloat(el.style.left) + (Math.random() * 200 - 100)}px`;
      el.style.transform = `rotate(${Math.random() * 720}deg)`;
      el.style.opacity = '0';
    }, 20);

    setTimeout(() => el.remove(), 3500);
  }
}
