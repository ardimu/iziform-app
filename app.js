/**
 * iziForm 3.0 —" Luxury Open-Canvas Interactive Engine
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
    if (typeof parsed.googleClientId === 'string' && parsed.googleClientId.trim()) state.googleClientId = parsed.googleClientId.trim();
    if (typeof parsed.hrSheetId === 'string') state.hrSheetId = parsed.hrSheetId;
    if (typeof parsed.hrSheetUrl === 'string') state.hrSheetUrl = parsed.hrSheetUrl;
    if (typeof parsed.hrSheetProvisionedAt === 'string') state.hrSheetProvisionedAt = parsed.hrSheetProvisionedAt;
    if (parsed.googleAuth && typeof parsed.googleAuth === 'object') {
      state.googleAuth = {
        connected: Boolean(parsed.googleAuth.connected),
        email: String(parsed.googleAuth.email || ''),
        name: String(parsed.googleAuth.name || ''),
        picture: String(parsed.googleAuth.picture || ''),
        accessToken: '',
        expiresAt: 0
      };
      if (state.googleAuth.connected && state.googleAuth.email) state.googleEmail = state.googleAuth.email;
    }
  } catch (_) {}
}

function persistSheetSettingsToStorage() {
  try {
    const payload = {
      googleEmail: state.googleEmail || '',
      gformUrl: state.gformUrl || '',
      webhookUrl: state.webhookUrl || '',
      hrDriveFolderUrl: state.hrDriveFolderUrl || '',
      googleClientId: getConfiguredGoogleClientId(),
      hrSheetId: state.hrSheetId || '',
      hrSheetUrl: state.hrSheetUrl || '',
      hrSheetProvisionedAt: state.hrSheetProvisionedAt || '',
      googleAuth: {
        connected: Boolean(state.googleAuth && state.googleAuth.connected),
        email: String(state.googleAuth && state.googleAuth.email || ''),
        name: String(state.googleAuth && state.googleAuth.name || ''),
        picture: String(state.googleAuth && state.googleAuth.picture || '')
      }
    };
    const hasValue = payload.webhookUrl || payload.hrSheetId || payload.googleClientId || (payload.googleAuth && payload.googleAuth.connected) || payload.gformUrl || payload.hrDriveFolderUrl || payload.googleEmail;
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
  state.googleClientId = state.googleClientId || DEFAULT_GOOGLE_CLIENT_ID;
  state.googleAuth = { connected: Boolean(state.googleAuth && state.googleAuth.connected), email: state.googleAuth && state.googleAuth.email || '', name: state.googleAuth && state.googleAuth.name || '', picture: state.googleAuth && state.googleAuth.picture || '', accessToken: '', expiresAt: 0 };
  state.hrSheetId = '';
  state.hrSheetUrl = '';
  state.hrSheetProvisionedAt = '';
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
  googleClientId: '',
  googleAuth: { connected: false, email: '', name: '', picture: '', accessToken: '', expiresAt: 0 },
  hrSheetId: '',
  hrSheetUrl: '',
  hrSheetProvisionedAt: '',
  hrSharedConfigApplied: false,
  // App mode contract (reusable across categories):
  // - APP_MODE.HR_PREVIEW: builder/editor session; HR may preview applicant side and navigate back to Portal HR.
  // - APP_MODE.PUBLIC_APPLICANT: shared applicant link; applicant-only view, no back-to-Portal-HR/navigation controls.
  appMode: 'hr_preview',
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
      subText: 'Official Career Portal \u2022 Talenta Teknologi 2026 \u2022 Data tersambung aman ke Google Sheet',
      logo: '\uD83D\uDCBC',
      categoryTag: 'OFFICIAL CAREER PORTAL',
      categoryLabel: 'Rekrutmen & Lamaran Kerja',
      categoryDesc: 'Form lamaran kandidat, portofolio, dan jadwal interview.',
      categoryIcon: '\uD83D\uDCBC',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'rekrutmen-digital-2026',
      questions: [
        {
          id: 'recruit_name',
          category: '01 \u2022 IDENTITAS KANDIDAT',
          title: 'Siapa nama lengkap Anda?',
          subtitle: 'Masukkan nama resmi Anda sesuai yang tertera pada resume atau KTP.',
          type: 'text',
          placeholder: 'Ketik nama lengkap Anda di sini...',
          defaultValue: 'Nadia Utami'
        },
        {
          id: 'recruit_wa',
          category: '02 \u2022 KONTAK LANGSUNG',
          title: 'Berapa nomor WhatsApp aktif Anda?',
          subtitle: 'Tim People & Culture kami akan mengabari jadwal interview via WhatsApp.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-3456-7890'
        },
        {
          id: 'recruit_role',
          category: '03 \u2022 POSISI PILIHAN',
          title: 'Pilih spesialisasi posisi yang ingin Anda lamar:',
          subtitle: 'Pilih salah satu posisi yang paling relevan dengan pengalaman terbaik Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83D\uDCBC', title: 'Lead Fullstack Developer', desc: 'React, Node.js, Go & Arsitektur Microservices' },
            { hotkey: 'B', icon: '\uD83D\uDC69\u200D\uD83D\uDCBC', title: 'HR Talent Acquisition Lead', desc: 'End-to-end Tech Recruitment, KPI & Employer Branding' },
            { hotkey: 'C', icon: '\uD83D\uDE80', title: 'Growth Marketing Lead', desc: 'Performance Ads, ROAS Analytics & User Acquisition' }
          ],
          defaultIndex: 0
        },
        {
          id: 'recruit_start_date',
          category: '04 \u2022 KESIAPAN BERGABUNG',
          title: 'Kapan tanggal mulai Anda tersedia?',
          subtitle: 'Tanggal awal kerja atau tanggal Anda siap bergabung dengan tim.',
          type: 'date',
          defaultValue: '2026-12-01'
        },
        {
          id: 'recruit_cv',
          category: '05 \u2022 DOKUMEN PENDUKUNG',
          title: 'Unggah CV atau tempel link dokumen Anda:',
          subtitle: 'Pilih file dari perangkat atau berikan link Google Drive/portfolio.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    event: {
      companyName: 'Jakarta Sunset 10K Event 2026',
      subText: 'Official Event Registration Portal \u2022 Terhubung ke Google Sheet Panitia',
      logo: '\uD83C\uDFC3',
      categoryTag: 'EVENT REGISTRATION 2026',
      categoryLabel: 'Registrasi Event & Lomba',
      categoryDesc: 'Pendaftaran lari, seminar, komunitas, dan tiket digital.',
      categoryIcon: '\uD83C\uDFC3',
      coverImg: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80',
      slug: 'event-sunset-run-jakarta',
      questions: [
        {
          id: 'event_name',
          category: '01 \u2022 DATA PESERTA',
          title: 'Siapa nama lengkap Anda untuk sertifikat?',
          subtitle: 'Nama ini akan dicetak resmi pada Nomor Dada (BIB) dan E-Finisher Medal.',
          type: 'text',
          placeholder: 'Nama lengkap peserta...',
          defaultValue: 'Budi Pratama'
        },
        {
          id: 'event_wa',
          category: '02 \u2022 KONFIRMASI E-TIKET',
          title: 'Nomor WhatsApp untuk pengiriman tiket event:',
          subtitle: 'QR Code pengambilan Race Pack Finisher akan dikirimkan langsung ke nomor ini.',
          type: 'tel',
          placeholder: '0813-xxxx-xxxx',
          defaultValue: '0813-9988-7766'
        },
        {
          id: 'event_category',
          category: '03 \u2022 KATEGORI TANTANGAN',
          title: 'Pilih jarak tantangan event Anda:',
          subtitle: 'Semua peserta yang finish sebelum Cut-Off Time berhak atas Medali Resmi.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83D\uDC5F', title: '5K Fun Run', desc: 'Rute santai & ramah pemula (COT: 60 Menit)' },
            { hotkey: 'B', icon: '\uD83C\uDFC5', title: '10K Challenge Run', desc: 'Rute kompetitif resmi (COT: 120 Menit)' },
            { hotkey: 'C', icon: '\u26A1', title: '21K Half Marathon', desc: 'Tantangan endurance peserta terlatih (COT: 3 Jam)' }
          ],
          defaultIndex: 1
        },
        {
          id: 'event_birth_date',
          category: '04 \u2022 TANGGAL LAHIR',
          title: 'Kapan tanggal lahir Anda?',
          subtitle: 'Dipakai untuk validasi kategori usia dan penerbitan sertifikat.',
          type: 'date',
          defaultValue: '1994-08-15'
        },
        {
          id: 'event_experience',
          category: '05 \u2022 PENGALAMAN LARI',
          title: 'Seberapa sering Anda berlari? (1\u20135)',
          subtitle: '1 = pemula, 5 = rutin berlari lebih dari 3 kali seminggu.',
          type: 'rating',
          defaultValue: 3
        }
      ]
    },

    order: {
      companyName: 'Ruang Kreasi Pre-Order & Pesanan',
      subText: 'Portal Pesanan & Pre-Order \u2022 Langsung Tercatat di Google Sheet',
      logo: '\uD83D\uDED2',
      categoryTag: 'PRE-ORDER & ORDER',
      categoryLabel: 'Pesanan & Pre-Order (PO)',
      categoryDesc: 'Order produk, pre-order, booking, dan konfirmasi pembayaran.',
      categoryIcon: '\uD83D\uDED2',
      coverImg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
      slug: 'pesanan-pre-order',
      questions: [
        {
          id: 'order_name',
          category: '01 \u2022 IDENTITAS PEMESAN',
          title: 'Siapa nama pemesan atau bisnis Anda?',
          subtitle: 'Nama ini dipakai untuk identitas pesanan dan invoice.',
          type: 'text',
          placeholder: 'contoh: Nadia Creative Studio',
          defaultValue: 'Nadia Creative Studio'
        },
        {
          id: 'order_item',
          category: '02 \u2022 JENIS PESANAN',
          title: 'Pilih produk atau layanan yang ingin dipesan:',
          subtitle: 'Pilih satu pesanan utama yang paling sesuai dengan kebutuhan Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'Desain Brand & Logo', desc: 'Identity kit, panduan brand, dan aset dasar' },
            { hotkey: 'B', icon: '\uD83D\uDCE6', title: 'Kemasan Produk', desc: 'Desain box, label, dan mockup siap cetak' },
            { hotkey: 'C', icon: '\uD83D\uDCF1', title: 'Konten Digital & Kampanye', desc: 'Feed Instagram, banner, dan materi iklan' }
          ],
          defaultIndex: 0
        },
        {
          id: 'order_brief',
          category: '03 \u2022 DETAIL PESANAN',
          title: 'Ceritakan detail pesanan Anda:',
          subtitle: 'Jelaskan jumlah, ukuran, preferensi, dan catatan khusus untuk penjual.',
          type: 'textarea',
          placeholder: 'Contoh: 50 box kemasan kopi, finishing matte, ada stiker logo di bagian depan...',
          defaultValue: 'Ingin kemasan ramah lingkungan untuk produk kopi specialty dengan kesan modern dan hangat.'
        },
        {
          id: 'order_deadline',
          category: '04 \u2022 TARGET PENGIRIMAN',
          title: 'Kapan tanggal target pengiriman pesanan?',
          subtitle: 'Kami akan menyesuaikan jadwal produksi berdasarkan tanggal ini.',
          type: 'date',
          defaultValue: '2026-12-15'
        },
        {
          id: 'order_reference',
          category: '05 \u2022 REFERENSI PESANAN',
          title: 'Unggah referensi atau tempel link dokumen:',
          subtitle: 'Boleh file gambar/PDF atau link Drive/Figma yang sudah Anda siapkan.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    class: {
      companyName: 'Akademi Kreatif Nusantara',
      subText: 'Pendaftaran Kelas & Pelatihan \u2022 Tersambung ke Google Sheet',
      logo: '\uD83C\uDF93',
      categoryTag: 'CLASS REGISTRATION 2026',
      categoryLabel: 'Pendaftaran Kelas / Kursus',
      categoryDesc: 'Pendaftaran kelas, pelatihan, workshop, dan program belajar.',
      categoryIcon: '\uD83C\uDF93',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'pendaftaran-kelas-2026',
      questions: [
        {
          id: 'class_name',
          category: '01 \u2022 DATA PESERTA',
          title: 'Siapa nama lengkap calon peserta?',
          subtitle: 'Nama ini akan tercantum pada sertifikat dan daftar kelas.',
          type: 'text',
          placeholder: 'Nama lengkap peserta...',
          defaultValue: 'Raka Pratama'
        },
        {
          id: 'class_wa',
          category: '02 \u2022 KONTAK PESERTA',
          title: 'Nomor WhatsApp untuk info jadwal kelas:',
          subtitle: 'Pengumuman kelas dan materi akan dikirimkan ke nomor ini.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-2222-3333'
        },
        {
          id: 'class_program',
          category: '03 \u2022 PROGRAM PILIHAN',
          title: 'Pilih program belajar yang ingin diikuti:',
          subtitle: 'Setiap program memiliki mentor, modul, dan studi kasus berbeda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'UI/UX Design Fundamentals', desc: 'Riset, wireframe, prototype, dan desain visual' },
            { hotkey: 'B', icon: '\uD83D\uDCBC', title: 'Fullstack Development', desc: 'Frontend, backend, database, dan deployment' },
            { hotkey: 'C', icon: '\uD83D\uDCC8', title: 'Digital Marketing', desc: 'SEO, iklan berbayar, analytics, dan konten' }
          ],
          defaultIndex: 0
        },
        {
          id: 'class_start_date',
          category: '04 \u2022 MULAI BELAJAR',
          title: 'Kapan Anda ingin mulai belajar?',
          subtitle: 'Kami akan menempatkan Anda pada angkatan terdekat.',
          type: 'date',
          defaultValue: '2026-12-05'
        },
        {
          id: 'class_motivation',
          category: '05 \u2022 MOTIVASI BELAJAR',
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
      subText: 'Survei Singkat & Masukan Pelanggan \u2022 Data masuk Google Sheet',
      logo: '\uD83D\uDCCA',
      categoryTag: 'CUSTOMER INSIGHT SURVEY',
      categoryLabel: 'Survei & Masukan Pelanggan',
      categoryDesc: 'Feedback, ulasan, survei singkat, dan pengukuran kepuasan.',
      categoryIcon: '\uD83D\uDCCA',
      coverImg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
      slug: 'survei-masukan-pelanggan',
      questions: [
        {
          id: 'survey_name',
          category: '01 \u2022 IDENTITAS RESPONDEN',
          title: 'Nama responden (boleh anonim):',
          subtitle: 'Isi dengan nama panggilan atau biarkan kosong jika ingin anonim.',
          type: 'text',
          placeholder: 'Contoh: Pelanggan Setia',
          defaultValue: 'Pelanggan Setia'
        },
        {
          id: 'survey_channel',
          category: '02 \u2022 SUMBER INFORMASI',
          title: 'Dari mana Anda pertama kali mengenal kami?',
          subtitle: 'Pilih satu sumber yang paling mengingat Anda.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83D\uDCF1', title: 'Media Sosial', desc: 'Instagram, TikTok, atau platform serupa' },
            { hotkey: 'B', icon: '\uD83E\uDD1D', title: 'Rekomendasi Teman', desc: 'Cerita dari teman, keluarga, atau rekan kerja' },
            { hotkey: 'C', icon: '\uD83D\uDCE7', title: 'Iklan / Email', desc: 'Iklan digital, newsletter, atau promosi email' },
            { hotkey: 'D', icon: '\u2728', title: 'Lainnya', desc: 'Sumber lain yang tidak tercantum di sini' }
          ],
          defaultIndex: 0
        },
        {
          id: 'survey_rating',
          category: '03 \u2022 PENILAIAN',
          title: 'Seberapa puas Anda dengan layanan kami? (1\u20135)',
          subtitle: '1 = kurang memuaskan, 5 = sangat memuaskan.',
          type: 'rating',
          defaultValue: 4
        },
        {
          id: 'survey_visit_date',
          category: '04 \u2022 TANGGAL KUNJUNGAN',
          title: 'Kapan terakhir kali Anda menggunakan layanan kami?',
          subtitle: 'Membantu kami mengaitkan masukan dengan periode tertentu.',
          type: 'date',
          defaultValue: '2026-11-20'
        },
        {
          id: 'survey_comment',
          category: '05 \u2022 MASUKAN TERBUKA',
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
      subText: 'Portal Brief Proyek & Permintaan Jasa \u2022 Tersambung ke Google Sheet',
      logo: '\uD83C\uDFA8',
      categoryTag: 'CLIENT BRIEF PORTAL',
      categoryLabel: 'Client Brief & Permintaan Jasa',
      categoryDesc: 'Brief proyek, permintaan layanan jasa, dan target pesanan klien.',
      categoryIcon: '\uD83C\uDFA8',
      coverImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      slug: 'client-brief-jasa',
      questions: [
        {
          id: 'brief_name',
          category: '01 \u2022 KONTAK KLIEN',
          title: 'Siapa nama Anda?',
          subtitle: 'Nama ini dipakai untuk komunikasi tindak lanjut proyek.',
          type: 'text',
          placeholder: 'Nama lengkap atau panggilan...',
          defaultValue: 'Dimas Kreatif'
        },
        {
          id: 'brief_company',
          category: '02 \u2022 NAMA BISNIS',
          title: 'Apa nama bisnis atau brand Anda?',
          subtitle: 'Isi dengan nama brand, usaha, atau organisasi Anda.',
          type: 'text',
          placeholder: 'Contoh: Kopi Senja Roastery',
          defaultValue: 'Studio Dimas'
        },
        {
          id: 'brief_service',
          category: '03 \u2022 JENIS LAYANAN',
          title: 'Pilih layanan jasa yang dibutuhkan:',
          subtitle: 'Pilih satu layanan utama sebagai fokus pengerjaan.',
          type: 'choice',
          options: [
            { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'Brand & Logo', desc: 'Identitas visual, panduan brand, dan aset dasar' },
            { hotkey: 'B', icon: '\uD83C\uDF10', title: 'Website & Landing Page', desc: 'Desain dan pengembangan web responsif' },
            { hotkey: 'C', icon: '\uD83D\uDCE3', title: 'Konten & Kampanye', desc: 'Materi promosi, feed, dan iklan digital' }
          ],
          defaultIndex: 0
        },
        {
          id: 'brief_deadline',
          category: '04 \u2022 TARGET SELESAI',
          title: 'Kapan target pengiriman proyek?',
          subtitle: 'Kami akan menyesuaikan estimasi dan jadwal produksi.',
          type: 'date',
          defaultValue: '2026-12-20'
        },
        {
          id: 'brief_description',
          category: '05 \u2022 DETAIL BRIEF',
          title: 'Ceritakan kebutuhan proyek Anda:',
          subtitle: 'Jelaskan tujuan, audiens, gaya, dan hal yang harus dihindari.',
          type: 'textarea',
          placeholder: 'Contoh: ingin identitas brand minimalis untuk produk kopi lokal...',
          defaultValue: 'Membutuhkan identitas brand minimalis untuk produk kopi lokal dengan kesan hangat dan modern.'
        },
        {
          id: 'brief_attachment',
          category: '06 \u2022 LAMPIRAN BRIEF',
          title: 'Unggah lampiran atau tempel link referensi:',
          subtitle: 'Boleh file PDF/gambar atau link Drive/Figma berisi referensi.',
          type: 'file',
          placeholder: 'https://drive.google.com/...'
        }
      ]
    },

    custom: {
      companyName: 'Form Pilihan Sendiri',
      subText: 'Buat judul, tujuan, dan detail form Anda sendiri \u2022 Data langsung ke Google Sheet',
      logo: 'iF',
      categoryTag: 'CUSTOM FORM BUILDER',
      categoryLabel: 'Pilihan Sendiri',
      categoryDesc: 'Tentukan judul, tujuan, dan pertanyaan kustom Anda sendiri.',
      categoryIcon: '\u2728',
      coverImg: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
      slug: 'pilihan-sendiri',
      questions: [
        {
          id: 'custom_title',
          category: '01 \u2022 JUDUL FORM',
          title: 'Apa judul form kustom Anda?',
          subtitle: 'Judul ini akan tampil sebagai identitas utama form Anda.',
          type: 'text',
          placeholder: 'Contoh: Form Pendaftaran Komunitas',
          defaultValue: 'Form Kustom Saya'
        },
        {
          id: 'custom_purpose',
          category: '02 \u2022 TUJUAN FORM',
          title: 'Apa tujuan utama form ini?',
          subtitle: 'Jelaskan singkat mengapa form ini dibuat dan siapa yang mengisi.',
          type: 'textarea',
          placeholder: 'Contoh: Mengumpulkan peserta dan masukan komunitas...',
          defaultValue: 'Mengumpulkan peserta dan masukan dari audiens saya.'
        },
        {
          id: 'custom_contact',
          category: '03 \u2022 KONTAK KOORDINATOR',
          title: 'Nomor kontak yang bisa dihubungi:',
          subtitle: 'Digunakan hanya sebagai informasi pendukung di ringkasan data.',
          type: 'tel',
          placeholder: '0812-xxxx-xxxx',
          defaultValue: '0812-0000-0000'
        },
        {
          id: 'custom_needed_date',
          category: '04 \u2022 WAKTU PENGGUNAAN',
          title: 'Kapan form ini dibutuhkan?',
          subtitle: 'Tentukan tanggal mulai atau tenggat penggunaan form.',
          type: 'date',
          defaultValue: '2026-12-15'
        },
        {
          id: 'custom_details',
          category: '05 \u2022 DETAIL TAMBAHAN',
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
        oldPrice: 'Rp49.000',
        price: 'Rp29.000',
        periodKey: 'pricing.singleUse',
        ctaKey: 'pricing.choosePro',
        checkoutUrl: ''
      },
      usd: {
        oldPrice: '$3.99',
        price: '$1.99',
        periodKey: 'pricing.singleUse',
        ctaKey: 'pricing.choosePro',
        checkoutUrl: 'https://checkout.example.com/iziform-pro-usd'
      }
    }
  },
  business: {
    benefitKeys: ['pricing.businessBenefit1', 'pricing.businessBenefit2', 'pricing.businessBenefit3', 'pricing.businessBenefit4'],
    methods: {
      idr: {
        oldPrice: 'Rp99.000',
        price: 'Rp69.000',
        periodKey: 'pricing.singleUse',
        ctaKey: 'pricing.chooseBusiness',
        checkoutUrl: ''
      },
      usd: {
        oldPrice: '$6.99',
        price: '$3.90',
        periodKey: 'pricing.singleUse',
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
  zh: { industry: '\u79D1\u6280\u4E0E\u6570\u5B57\u5316', description: '\u4E00\u5BB6\u4E3A\u5370\u5C3C\u56E2\u961F\u6253\u9020\u73B0\u4EE3\u5DE5\u4F5C\u4EA7\u54C1\u7684\u6570\u5B57\u5316\u516C\u53F8\u3002', website: 'https://iziform.app', roleSummary: '\u4E3B\u5BFC\u5173\u952E\u9879\u76EE\uFF0C\u4E3A\u56E2\u961F\u5E26\u6765\u53EF\u8861\u91CF\u7684\u6210\u679C\u3002', responsibilities: '\u8BBE\u8BA1\u89E3\u51B3\u65B9\u6848\uFF0C\u8DE8\u804C\u80FD\u534F\u4F5C\uFF0C\u5E76\u786E\u4FDD\u6700\u7EC8\u4EA4\u4ED8\u8D28\u91CF\u3002', jobType: 'Full-time', mustHave: '\u5177\u5907\u76F8\u5173\u7ECF\u9A8C\u3001\u638C\u63E1\u5C97\u4F4D\u6240\u9700\u5DE5\u5177\uFF0C\u5E76\u7B26\u5408\u5730\u70B9\u8981\u6C42\u3002', qualification: '\u62E5\u6709\u76F8\u5173\u7684\u4E13\u4E1A\u80CC\u666F\u3001\u4F5C\u54C1\u96C6\u6216\u5DE5\u4F5C\u7ECF\u5386\u3002', certification: '\u6301\u6709\u76F8\u5173\u8BC1\u4E66\u8005\u4F18\u5148\u3002', plusPoints: '\u5177\u5907\u56E2\u961F\u5408\u4F5C\u7ECF\u9A8C\u3001\u826F\u597D\u6C9F\u901A\u80FD\u529B\u548C\u5FEB\u901F\u5B66\u4E60\u80FD\u529B\u3002', benefit: '\u63D0\u4F9B\u533B\u4FDD\u4E0E\u793E\u4FDD\u3001\u7075\u6D3B\u6DF7\u5408\u529E\u516C\u3001\u6BCF\u5E74 200 \u4E07\u5370\u5C3C\u76FE\u5B66\u4E60\u8865\u8D34\u53CA\u8EAB\u5FC3\u5065\u5EB7\u5047\u3002', customFields: [], cvRequired: true, coverLetterEnabled: false, coverLetterRequired: false, matchThreshold: 'medium' }
};

const HR_COMPANY_PRESETS = {
  nusantara: {
    name: 'PT Digital Nusantara Indonesia',
    industry: { id: 'Teknologi & Digital', en: 'Technology & Digital', zh: '\u79D1\u6280\u4E0E\u6570\u5B57\u5316' },
    description: { id: 'Perusahaan digital yang membangun produk kerja modern untuk tim Indonesia.', en: 'A digital company building modern work products for Indonesian teams.', zh: '\u4E00\u5BB6\u4E3A\u5370\u5C3C\u56E2\u961F\u6253\u9020\u73B0\u4EE3\u5DE5\u4F5C\u4EA7\u54C1\u7684\u6570\u5B57\u5316\u516C\u53F8\u3002' },
    website: 'https://iziform.app'
  },
  aurora: {
    name: 'Aurora Retail Group',
    industry: { id: 'Retail & E-Commerce', en: 'Retail & E-Commerce', zh: '\u96F6\u552E\u4E0E\u7535\u5B50\u5546\u52A1' },
    description: { id: 'Grup retail omnichannel yang menghubungkan pengalaman digital dan toko fisik.', en: 'An omnichannel retail group connecting digital and physical store experiences.', zh: '\u4E00\u5BB6\u8FDE\u63A5\u6570\u5B57\u4F53\u9A8C\u4E0E\u7EBF\u4E0B\u95E8\u5E97\u7684\u5168\u6E20\u9053\u96F6\u552E\u96C6\u56E2\u3002' },
    website: 'https://aurora.example.com'
  },
  monarch: {
    name: 'Monarch Education',
    industry: { id: 'Pendidikan & Pelatihan', en: 'Education & Training', zh: '\u6559\u80B2\u4E0E\u57F9\u8BAD' },
    description: { id: 'Lembaga pendidikan modern yang mengembangkan talenta siap kerja.', en: 'A modern education institution developing job-ready talent.', zh: '\u4E00\u5BB6\u57F9\u517B\u5C31\u4E1A\u5C31\u7EEA\u4EBA\u624D\u7684\u73B0\u4EE3\u6559\u80B2\u673A\u6784\u3002' },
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
    id: { position: 'Lead Fullstack Developer', location: 'Jakarta / Hybrid', minYears: '5', skills: 'React, Node.js, Go, Microservices', education: 'S1 Informatika / Bootcamp + Portofolio GitHub', salary: 'Rp25\u201335 juta', noticePeriod: '30 hari', screening: 'Ceritakan pengalaman Anda membangun sistem produksi dan peran Anda di dalam tim.' },
    en: { position: 'Lead Fullstack Developer', location: 'Jakarta / Hybrid', minYears: '5', skills: 'React, Node.js, Go, Microservices', education: 'Bachelor in Informatics / Bootcamp + GitHub portfolio', salary: 'IDR 25\u201335 million', noticePeriod: '30 days', screening: 'Describe a production system you built and your role in the team.' },
    zh: { position: '\u9AD8\u7EA7\u5168\u6808\u5F00\u53D1\u5DE5\u7A0B\u5E08', location: '\u96C5\u52A0\u8FBE / \u6DF7\u5408\u529E\u516C', minYears: '5', skills: 'React\u3001Node.js\u3001Go\u3001\u5FAE\u670D\u52A1', education: '\u8BA1\u7B97\u673A\u76F8\u5173\u672C\u79D1 / \u7F16\u7A0B\u8BAD\u7EC3\u8425 + GitHub \u4F5C\u54C1\u96C6', salary: '2500\u4E07\u20133500\u4E07\u5370\u5C3C\u76FE', noticePeriod: '30 \u5929', screening: '\u8BF7\u63CF\u8FF0\u60A8\u642D\u5EFA\u8FC7\u7684\u751F\u4EA7\u7CFB\u7EDF\u4EE5\u53CA\u60A8\u5728\u56E2\u961F\u4E2D\u7684\u89D2\u8272\u3002' }
  },
  people: {
    id: { position: 'HR Talent Acquisition Lead', location: 'Jakarta / On-site', minYears: '4', skills: 'Sourcing, Interviewing, Employer Branding, HRIS', education: 'S1 Psikologi / Manajemen SDM + Sertifikasi HR', salary: 'Rp18\u201326 juta', noticePeriod: '30 hari', screening: 'Jelaskan strategi sourcing dan ukuran keberhasilan hiring yang pernah Anda jalankan.' },
    en: { position: 'HR Talent Acquisition Lead', location: 'Jakarta / On-site', minYears: '4', skills: 'Sourcing, Interviewing, Employer Branding, HRIS', education: 'Bachelor in Psychology / HR Management + HR certification', salary: 'IDR 18\u201326 million', noticePeriod: '30 days', screening: 'Explain your sourcing strategy and the hiring success metrics you owned.' },
    zh: { position: 'HR \u4EBA\u624D\u62DB\u8058\u4E3B\u7BA1', location: '\u96C5\u52A0\u8FBE / \u5230\u5C97\u529E\u516C', minYears: '4', skills: '\u5BFB\u6E90\u3001\u9762\u8BD5\u3001\u96C7\u4E3B\u54C1\u724C\u3001HRIS', education: '\u5FC3\u7406\u5B66 / \u4EBA\u529B\u8D44\u6E90\u7BA1\u7406\u672C\u79D1 + HR \u8BA4\u8BC1', salary: '1800\u4E07\u20132600\u4E07\u5370\u5C3C\u76FE', noticePeriod: '30 \u5929', screening: '\u8BF7\u8BF4\u660E\u60A8\u7684\u5BFB\u6E90\u7B56\u7565\u4EE5\u53CA\u60A8\u8D1F\u8D23\u7684\u62DB\u8058\u6210\u529F\u6307\u6807\u3002' }
  },
  growth: {
    id: { position: 'Growth Marketing Lead', location: 'Remote / Indonesia', minYears: '3', skills: 'Meta Ads, Google Ads, Analytics, Experimentation', education: 'S1 Marketing / Bisnis + Portofolio Campaign', salary: 'Rp20\u201330 juta', noticePeriod: '45 hari', screening: 'Ceritakan eksperimen growth yang paling berdampak dan bagaimana Anda mengukurnya.' },
    en: { position: 'Growth Marketing Lead', location: 'Remote / Indonesia', minYears: '3', skills: 'Meta Ads, Google Ads, Analytics, Experimentation', education: 'Bachelor in Marketing / Business + campaign portfolio', salary: 'IDR 20\u201330 million', noticePeriod: '45 days', screening: 'Share your most impactful growth experiment and how you measured it.' },
    zh: { position: '\u589E\u957F\u8425\u9500\u4E3B\u7BA1', location: '\u8FDC\u7A0B / \u5370\u5EA6\u5C3C\u897F\u4E9A', minYears: '3', skills: 'Meta \u5E7F\u544A\u3001Google \u5E7F\u544A\u3001\u6570\u636E\u5206\u6790\u3001\u589E\u957F\u5B9E\u9A8C', education: '\u5E02\u573A\u8425\u9500 / \u5546\u79D1\u672C\u79D1 + Campaign \u4F5C\u54C1\u96C6', salary: '2000\u4E07\u20133000\u4E07\u5370\u5C3C\u76FE', noticePeriod: '45 \u5929', screening: '\u8BF7\u5206\u4EAB\u4E00\u6B21\u6700\u6709\u5F71\u54CD\u529B\u7684\u589E\u957F\u5B9E\u9A8C\uFF0C\u4EE5\u53CA\u60A8\u5982\u4F55\u8861\u91CF\u7ED3\u679C\u3002' }
  },
  custom: {
    id: { position: 'Posisi Custom HR', location: 'Sesuai kebutuhan HR', minYears: '1', skills: 'Diisi HR', education: 'Diisi HR', salary: 'Diisi HR', noticePeriod: 'Diisi HR', screening: 'Tambahkan pertanyaan penyaring utama Anda.' },
    en: { position: 'Custom HR Position', location: 'Set by HR', minYears: '1', skills: 'Set by HR', education: 'Set by HR', salary: 'Set by HR', noticePeriod: 'Set by HR', screening: 'Add your main screening question.' },
    zh: { position: '\u81EA\u5B9A\u4E49 HR \u804C\u4F4D', location: '\u7531 HR \u6307\u5B9A', minYears: '1', skills: '\u7531 HR \u586B\u5199', education: '\u7531 HR \u586B\u5199', salary: '\u7531 HR \u586B\u5199', noticePeriod: '\u7531 HR \u586B\u5199', screening: '\u8BF7\u6DFB\u52A0\u60A8\u7684\u4E3B\u8981\u7B5B\u9009\u95EE\u9898\u3002' }
  }
};

Object.values(HR_TEMPLATES).forEach((entry) => {
  Object.keys(entry).forEach((lang) => {
    entry[lang] = { ...(HR_BASE_COPY[lang] || HR_BASE_COPY.id), ...entry[lang] };
  });
});

const HR_PRICING = {
  idr: { old: 'Rp69.000', price: 'Rp49.000', businessOld: 'Rp150.000', businessPrice: 'Rp99.000' },
  usd: { old: '$6', price: '$3.99', businessOld: '$15', businessPrice: '$6.99' }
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
    { id: 'recruit_name', category: '01 \u2022 IDENTITAS KANDIDAT', title: 'Nama lengkap sesuai CV Anda', subtitle: 'Isi nama resmi Anda sesuai dokumen dan CV.', type: 'text', placeholder: 'Nama lengkap', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 \u2022 KONTAK', title: 'Email aktif Anda', subtitle: 'Digunakan untuk undangan interview dan status seleksi.', type: 'text', placeholder: 'nama@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 \u2022 KONTAK', title: 'Nomor WhatsApp aktif Anda', subtitle: 'Tim HR akan mengabari jadwal interview via WhatsApp.', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 \u2022 LOKASI', title: 'Domisili / lokasi kerja Anda', subtitle: `Sesuai requirement HR: ${r.location}.`, type: 'text', placeholder: 'Kota, provinsi', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 \u2022 PENGALAMAN', title: `Pengalaman kerja Anda (minimal ${r.minYears} tahun)`, subtitle: 'Ringkas pengalaman relevan Anda.', type: 'textarea', placeholder: 'Contoh: 6 tahun sebagai Fullstack Engineer', defaultValue: `${r.minYears}+ tahun pengalaman relevan` },
    { id: 'recruit_education', category: '05 \u2022 PENDIDIKAN', title: 'Pendidikan / sertifikasi / portofolio Anda', subtitle: `Sesuai requirement HR: ${r.education}.`, type: 'text', placeholder: 'S1, sertifikasi, atau link portofolio', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 \u2022 SKILL & TOOLS', title: 'Skill / tools utama Anda', subtitle: `Sesuai requirement HR: ${r.skills}.`, type: 'textarea', placeholder: 'Pisahkan dengan koma', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 \u2022 KOMPENSASI', title: 'Ekspektasi gaji Anda', subtitle: `Rentang HR: ${r.salary}.`, type: 'text', placeholder: 'Contoh: Rp25 juta', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 \u2022 KESIAPAN', title: 'Notice period / kesiapan bergabung', subtitle: `Sesuai requirement HR: ${r.noticePeriod}.`, type: 'text', placeholder: 'Contoh: 30 hari', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 \u2022 PERTANYAAN PENYARING', title: 'Pertanyaan penyaring HR', subtitle: r.screening, type: 'textarea', placeholder: 'Tulis jawaban ringkas', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 \u2022 PERTANYAAN PENYARING', title: 'Screening lanjutan (Business)', subtitle: 'Jelaskan pendekatan kerja, prioritas, dan contoh hasil yang relevan.', type: 'textarea', placeholder: 'Tulis jawaban terstruktur', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 \u2022 PERTANYAAN PENYARING', title: 'Catatan seleksi lanjutan', subtitle: 'Tambahkan catatan untuk tim HR mengenai kelanjutan proses seleksi.', type: 'textarea', placeholder: 'Contoh: prioritas, ketersediaan, catatan HR', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 \u2022 DOKUMEN', title: 'Unggah CV PDF Anda', subtitle: 'PDF akan dibaca untuk auto-fill dan indikator kecocokan.', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 \u2022 SURAT LAMARAN', title: 'Unggah surat lamaran (cover letter)', subtitle: 'Unggah berkas atau tempel tautan Google Drive surat lamaran Anda.', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  },
  en: (r) => {
    const questions = [
    { id: 'recruit_name', category: '01 \u2022 CANDIDATE IDENTITY', title: 'Your full name as shown on your CV', subtitle: 'Enter your official name exactly as written in your documents.', type: 'text', placeholder: 'Full name', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 \u2022 CONTACT', title: 'Your active email address', subtitle: 'Used for interview invitations and selection status updates.', type: 'text', placeholder: 'name@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 \u2022 CONTACT', title: 'Your active WhatsApp number', subtitle: 'The HR team will contact you about interviews via WhatsApp.', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 \u2022 LOCATION', title: 'Your current location / work location', subtitle: `HR requirement: ${r.location}.`, type: 'text', placeholder: 'City, province', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 \u2022 EXPERIENCE', title: `Your work experience (minimum ${r.minYears} years)`, subtitle: 'Summarize your most relevant experience.', type: 'textarea', placeholder: 'Example: 6 years as a Fullstack Engineer', defaultValue: `${r.minYears}+ years of relevant experience` },
    { id: 'recruit_education', category: '05 \u2022 EDUCATION', title: 'Education / certification / portfolio', subtitle: `HR requirement: ${r.education}.`, type: 'text', placeholder: 'Degree, certification, or portfolio link', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 \u2022 SKILLS & TOOLS', title: 'Your main skills / tools', subtitle: `HR requirement: ${r.skills}.`, type: 'textarea', placeholder: 'Separate with commas', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 \u2022 COMPENSATION', title: 'Your salary expectation', subtitle: `HR range: ${r.salary}.`, type: 'text', placeholder: 'Example: IDR 25 million', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 \u2022 AVAILABILITY', title: 'Notice period / joining availability', subtitle: `HR requirement: ${r.noticePeriod}.`, type: 'text', placeholder: 'Example: 30 days', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 \u2022 SCREENING QUESTION', title: 'HR screening question', subtitle: r.screening, type: 'textarea', placeholder: 'Write a concise answer', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 \u2022 SCREENING QUESTION', title: 'Advanced screening (Business)', subtitle: 'Explain your working approach, priorities, and relevant results.', type: 'textarea', placeholder: 'Write a structured answer', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 \u2022 SCREENING QUESTION', title: 'Advanced selection note', subtitle: 'Add notes for the HR team about the next selection step.', type: 'textarea', placeholder: 'Example: priority, availability, HR notes', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 \u2022 DOCUMENT', title: 'Upload your PDF CV', subtitle: 'The PDF is read for autofill and a concise match indicator.', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 \u2022 COVER LETTER', title: 'Upload your cover letter', subtitle: 'Upload the file or paste the Google Drive link to your cover letter.', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  },

  zh: (r) => {
    const questions = [
    { id: 'recruit_name', category: '01 \u2022 \u5019\u9009\u4EBA\u8EAB\u4EFD', title: '\u60A8\u7B80\u5386\u4E0A\u7684\u5168\u540D', subtitle: '\u8BF7\u586B\u5199\u4E0E\u8BC1\u4EF6\u548C\u7B80\u5386\u4E00\u81F4\u7684\u6B63\u5F0F\u59D3\u540D\u3002', type: 'text', placeholder: '\u5168\u540D', defaultValue: 'Nadia Utami' },
    { id: 'recruit_email', category: '02 \u2022 \u8054\u7CFB\u65B9\u5F0F', title: '\u60A8\u7684\u6709\u6548\u90AE\u7BB1', subtitle: '\u7528\u4E8E\u53D1\u9001\u9762\u8BD5\u9080\u8BF7\u548C\u9009\u62D4\u72B6\u6001\u901A\u77E5\u3002', type: 'text', placeholder: 'name@email.com', defaultValue: 'nadia@email.com' },
    { id: 'recruit_wa', category: '02 \u2022 \u8054\u7CFB\u65B9\u5F0F', title: '\u60A8\u7684\u6709\u6548 WhatsApp \u53F7\u7801', subtitle: 'HR \u56E2\u961F\u5C06\u901A\u8FC7 WhatsApp \u901A\u77E5\u9762\u8BD5\u5B89\u6392\u3002', type: 'tel', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
    { id: 'recruit_domisili', category: '03 \u2022 \u5730\u70B9', title: '\u60A8\u7684\u73B0\u5C45\u5730 / \u5DE5\u4F5C\u5730\u70B9', subtitle: `HR \u8981\u6C42：${r.location}。`, type: 'text', placeholder: '\u57CE\u5E02\u3001\u7701\u4EFD', defaultValue: r.location },
    { id: 'recruit_experience', category: '04 \u2022 \u5DE5\u4F5C\u7ECF\u9A8C', title: `\u60A8\u7684\u5DE5\u4F5C\u7ECF\u9A8C\uFF08\u81F3\u5C11 ${r.minYears} \u5E74\uFF09`, subtitle: '\u7B80\u8981\u8BF4\u660E\u60A8\u6700\u76F8\u5173\u7684\u5DE5\u4F5C\u7ECF\u9A8C\u3002', type: 'textarea', placeholder: '\u4F8B\u5982\uFF1A6 \u5E74\u5168\u6808\u5DE5\u7A0B\u5E08\u7ECF\u9A8C', defaultValue: `${r.minYears}+ \u5E74\u76F8\u5173\u7ECF\u9A8C` },
    { id: 'recruit_education', category: '05 \u2022 \u6559\u80B2\u80CC\u666F', title: '\u6559\u80B2 / \u8BC1\u4E66 / \u4F5C\u54C1\u96C6', subtitle: `HR \u8981\u6C42：${r.education}。`, type: 'text', placeholder: '\u5B66\u5386\u3001\u8BC1\u4E66\u6216\u4F5C\u54C1\u96C6\u94FE\u63A5', defaultValue: r.education },
    { id: 'recruit_skills', category: '06 \u2022 \u6280\u80FD\u4E0E\u5DE5\u5177', title: '\u60A8\u7684\u4E3B\u8981\u6280\u80FD / \u5DE5\u5177', subtitle: `HR \u8981\u6C42：${r.skills}。`, type: 'textarea', placeholder: '\u8BF7\u7528\u9017\u53F7\u5206\u9694', defaultValue: r.skills },
    { id: 'recruit_salary', category: '07 \u2022 \u85AA\u916C', title: '\u60A8\u7684\u671F\u671B\u85AA\u8D44', subtitle: `HR \u8303\u56F4：${r.salary}。`, type: 'text', placeholder: '\u4F8B\u5982\uFF1A2500\u4E07\u5370\u5C3C\u76FE', defaultValue: r.salary, tier: 'pro' },
    { id: 'recruit_notice', category: '08 \u2022 \u5230\u5C97\u65F6\u95F4', title: '\u79BB\u804C\u901A\u77E5\u671F / \u53EF\u5165\u804C\u65F6\u95F4', subtitle: `HR \u8981\u6C42：${r.noticePeriod}。`, type: 'text', placeholder: '\u4F8B\u5982\uFF1A30 \u5929', defaultValue: r.noticePeriod, tier: 'pro' },
    { id: 'recruit_screening', category: '09 \u2022 \u7B5B\u9009\u95EE\u9898', title: 'HR \u7B5B\u9009\u95EE\u9898', subtitle: r.screening, type: 'textarea', placeholder: '\u8BF7\u7B80\u8981\u4F5C\u7B54', defaultValue: '' },
    { id: 'recruit_screening_detail', category: '09 \u2022 \u7B5B\u9009\u95EE\u9898', title: '\u8FDB\u9636\u7B5B\u9009\uFF08Business\uFF09', subtitle: '\u8BF7\u8BF4\u660E\u60A8\u7684\u5DE5\u4F5C\u65B9\u6CD5\u3001\u4F18\u5148\u7EA7\u53CA\u76F8\u5173\u6210\u679C\u3002', type: 'textarea', placeholder: '\u8BF7\u7ED3\u6784\u5316\u4F5C\u7B54', defaultValue: '', tier: 'business' },
    { id: 'recruit_selection_note', category: '09 \u2022 \u7B5B\u9009\u95EE\u9898', title: '\u8FDB\u9636\u9009\u62D4\u5907\u6CE8', subtitle: '\u4E3A HR \u56E2\u961F\u8865\u5145\u5173\u4E8E\u540E\u7EED\u9009\u62D4\u6D41\u7A0B\u7684\u5907\u6CE8\u3002', type: 'textarea', placeholder: '\u4F8B\u5982\uFF1A\u4F18\u5148\u7EA7\u3001\u53EF\u7528\u65F6\u95F4\u3001HR \u5907\u6CE8', defaultValue: '', tier: 'business' },
    { id: 'recruit_cv', category: '10 \u2022 \u6587\u4EF6', title: '\u4E0A\u4F20 PDF \u7B80\u5386', subtitle: '\u7CFB\u7EDF\u5C06\u8BFB\u53D6 PDF \u7528\u4E8E\u81EA\u52A8\u586B\u5145\u548C\u5339\u914D\u5EA6\u63D0\u793A\u3002', type: 'file', placeholder: 'https://drive.google.com/...' }
    ];
    if (r.coverLetterEnabled) {
      questions.push({ id: 'recruit_cover_letter', category: '11 \u2022 \u6C42\u804C\u4FE1', title: '\u4E0A\u4F20\u6C42\u804C\u4FE1\uFF08Cover Letter\uFF09', subtitle: '\u4E0A\u4F20\u6587\u4EF6\u6216\u7C98\u8D34\u6C42\u804C\u4FE1\u7684 Google Drive \u94FE\u63A5\u3002', type: 'file', placeholder: 'https://drive.google.com/...' });
    }
    return questions;
  }
};

const PRESET_LOCALE = {
  en: {
    recruit: {
      companyName: 'PT Digital Nusantara Indonesia',
      subText: 'Official Career Portal \u2022 Technology Talent 2026 \u2022 Securely connected to Google Sheet',
      categoryTag: 'OFFICIAL CAREER PORTAL',
      categoryLabel: 'Recruitment & Job Application',
      categoryDesc: 'Candidate application, portfolio, and interview schedule.',
      slug: 'digital-recruitment-2026',
      questions: [
        { category: '01 \u2022 CANDIDATE IDENTITY', title: 'What is your full name?', subtitle: 'Enter your official name as shown on your resume or ID.', placeholder: 'Type your full name here...', defaultValue: 'Nadia Utami' },
        { category: '02 \u2022 DIRECT CONTACT', title: 'What is your active WhatsApp number?', subtitle: 'Our People & Culture team will contact you about the interview schedule via WhatsApp.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
        { category: '03 \u2022 ROLE PREFERENCE', title: 'Choose the specialization you want to apply for:', subtitle: 'Pick the role most relevant to your strongest experience.', options: [
          { hotkey: 'A', icon: '\uD83D\uDCBC', title: 'Lead Fullstack Developer', desc: 'React, Node.js, Go & microservices architecture' },
          { hotkey: 'B', icon: '\uD83D\uDC69\u200D\uD83D\uDCBC', title: 'HR Talent Acquisition Lead', desc: 'End-to-end tech recruitment, KPIs & employer branding' },
          { hotkey: 'C', icon: '\uD83D\uDE80', title: 'Growth Marketing Lead', desc: 'Performance ads, ROAS analytics & user acquisition' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 JOINING AVAILABILITY', title: 'When can you start?', subtitle: 'Enter your first working day or the date you can join the team.', defaultValue: '2026-12-01' },
        { category: '05 \u2022 SUPPORTING DOCUMENT', title: 'Upload your CV or paste a document link:', subtitle: 'Choose a file from your device or provide a Google Drive/portfolio link.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    event: {
      companyName: 'Jakarta Sunset 10K Event 2026',
      subText: 'Official Event Registration Portal \u2022 Connected to the committee Google Sheet',
      categoryTag: 'EVENT REGISTRATION 2026',
      categoryLabel: 'Event & Race Registration',
      categoryDesc: 'Runs, seminars, community events, and digital tickets.',
      slug: 'jakarta-sunset-run-2026',
      questions: [
        { category: '01 \u2022 PARTICIPANT DETAILS', title: 'What name should appear on your certificate?', subtitle: 'This name will be printed on your bib and finisher medal.', placeholder: 'Participant full name...', defaultValue: 'Budi Pratama' },
        { category: '02 \u2022 E-TICKET CONFIRMATION', title: 'WhatsApp number for event ticket delivery:', subtitle: 'The QR code for race pack collection will be sent to this number.', placeholder: '0813-xxxx-xxxx', defaultValue: '0813-9988-7766' },
        { category: '03 \u2022 CHALLENGE CATEGORY', title: 'Choose your event distance:', subtitle: 'All participants finishing before cut-off time receive an official medal.', options: [
          { hotkey: 'A', icon: '\uD83D\uDC5F', title: '5K Fun Run', desc: 'Relaxed, beginner-friendly route (cut-off: 60 minutes)' },
          { hotkey: 'B', icon: '\uD83C\uDFC5', title: '10K Challenge Run', desc: 'Official competitive route (cut-off: 120 minutes)' },
          { hotkey: 'C', icon: '\u26A1', title: '21K Half Marathon', desc: 'Endurance challenge for trained participants (cut-off: 3 hours)' }
        ], defaultIndex: 1 },
        { category: '04 \u2022 DATE OF BIRTH', title: 'What is your date of birth?', subtitle: 'Used for age-category validation and certificate issuance.', defaultValue: '1994-08-15' },
        { category: '05 \u2022 RUNNING EXPERIENCE', title: 'How often do you run? (1\u20135)', subtitle: '1 = beginner, 5 = running more than three times a week.', defaultValue: 3 }
      ]
    },
    order: {
      companyName: 'Creative Studio Pre-Order & Orders',
      subText: 'Order & Pre-Order Portal \u2022 Recorded directly in Google Sheet',
      categoryTag: 'PRE-ORDER & ORDER',
      categoryLabel: 'Orders & Pre-Orders',
      categoryDesc: 'Product orders, pre-orders, bookings, and payment confirmation.',
      slug: 'orders-and-preorders',
      questions: [
        { category: '01 \u2022 CUSTOMER IDENTITY', title: 'What is your name or business name?', subtitle: 'This name is used for order identity and the invoice.', placeholder: 'Example: Nadia Creative Studio', defaultValue: 'Nadia Creative Studio' },
        { category: '02 \u2022 ORDER TYPE', title: 'Choose the product or service you want to order:', subtitle: 'Select one main order that best matches your need.', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'Brand & Logo Design', desc: 'Identity kit, brand guide, and basic assets' },
          { hotkey: 'B', icon: '\uD83D\uDCE6', title: 'Product Packaging', desc: 'Box design, labels, and print-ready mockups' },
          { hotkey: 'C', icon: '\uD83D\uDCF1', title: 'Digital Content & Campaign', desc: 'Instagram feed, banners, and ad materials' }
        ], defaultIndex: 0 },
        { category: '03 \u2022 ORDER DETAILS', title: 'Tell us your order details:', subtitle: 'Explain the quantity, size, preferences, and special notes for the seller.', placeholder: 'Example: 50 coffee packaging boxes, matte finish, logo sticker on the front...', defaultValue: 'I want eco-friendly packaging for a specialty coffee product with a modern, warm feel.' },
        { category: '04 \u2022 DELIVERY TARGET', title: 'What is your target delivery date?', subtitle: 'We will adjust the production schedule based on this date.', defaultValue: '2026-12-15' },
        { category: '05 \u2022 ORDER REFERENCE', title: 'Upload a reference or paste a document link:', subtitle: 'You may use an image/PDF file or a Drive/Figma link you have prepared.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    class: {
      companyName: 'Nusantara Creative Academy',
      subText: 'Class & Training Registration \u2022 Connected to Google Sheet',
      categoryTag: 'CLASS REGISTRATION 2026',
      categoryLabel: 'Class / Course Registration',
      categoryDesc: 'Class, training, workshop, and learning program registration.',
      slug: 'creative-class-registration-2026',
      questions: [
        { category: '01 \u2022 PARTICIPANT DETAILS', title: 'What is the participant\u2019s full name?', subtitle: 'This name will appear on the certificate and class roster.', placeholder: 'Participant full name...', defaultValue: 'Raka Pratama' },
        { category: '02 \u2022 PARTICIPANT CONTACT', title: 'WhatsApp number for class schedule updates:', subtitle: 'Class announcements and materials will be sent to this number.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-2222-3333' },
        { category: '03 \u2022 PROGRAM PREFERENCE', title: 'Choose the learning program you want to join:', subtitle: 'Each program has a different mentor, modules, and case studies.', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'UI/UX Design Fundamentals', desc: 'Research, wireframes, prototypes, and visual design' },
          { hotkey: 'B', icon: '\uD83D\uDCBC', title: 'Fullstack Development', desc: 'Frontend, backend, database, and deployment' },
          { hotkey: 'C', icon: '\uD83D\uDCC8', title: 'Digital Marketing', desc: 'SEO, paid ads, analytics, and content' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 START LEARNING', title: 'When do you want to start learning?', subtitle: 'We will place you in the nearest cohort.', defaultValue: '2026-12-05' },
        { category: '05 \u2022 LEARNING GOAL', title: 'Briefly describe your learning goal:', subtitle: 'Tell us what you want to achieve after joining this program.', placeholder: 'Example: build a UI/UX portfolio and be ready to apply for jobs...', defaultValue: 'I want to master digital product design and build a professional portfolio.' }
      ]
    },
    survey: {
      companyName: 'Customer Research & Experience Team',
      subText: 'Short Survey & Customer Feedback \u2022 Data goes to Google Sheet',
      categoryTag: 'CUSTOMER INSIGHT SURVEY',
      categoryLabel: 'Survey & Customer Feedback',
      categoryDesc: 'Feedback, reviews, short surveys, and satisfaction measurement.',
      slug: 'customer-feedback-survey',
      questions: [
        { category: '01 \u2022 RESPONDENT IDENTITY', title: 'Respondent name (may be anonymous):', subtitle: 'Use a nickname or leave it blank if you prefer to stay anonymous.', placeholder: 'Example: Loyal Customer', defaultValue: 'Loyal Customer' },
        { category: '02 \u2022 INFORMATION SOURCE', title: 'Where did you first hear about us?', subtitle: 'Pick the one source you remember most.', options: [
          { hotkey: 'A', icon: '\uD83D\uDCF1', title: 'Social Media', desc: 'Instagram, TikTok, or similar platforms' },
          { hotkey: 'B', icon: '\uD83E\uDD1D', title: 'Friend Recommendation', desc: 'Stories from friends, family, or colleagues' },
          { hotkey: 'C', icon: '\uD83D\uDCE7', title: 'Ad / Email', desc: 'Digital ads, newsletters, or email promotions' },
          { hotkey: 'D', icon: '\u2728', title: 'Other', desc: 'Any other source not listed here' }
        ], defaultIndex: 0 },
        { category: '03 \u2022 RATING', title: 'How satisfied are you with our service? (1\u20135)', subtitle: '1 = unsatisfied, 5 = very satisfied.', defaultValue: 4 },
        { category: '04 \u2022 VISIT DATE', title: 'When did you last use our service?', subtitle: 'This helps us link feedback to a specific period.', defaultValue: '2026-11-20' },
        { category: '05 \u2022 OPEN FEEDBACK', title: 'What could we improve?', subtitle: 'Describe your experience in your own words.', placeholder: 'Write your feedback, suggestions, or appreciation here...', defaultValue: 'Friendly service and a fast process. More menu variations would be even better.' }
      ]
    },
    brief: {
      companyName: 'Creative Brief & Services Studio',
      subText: 'Project Brief & Service Request Portal \u2022 Connected to Google Sheet',
      categoryTag: 'CLIENT BRIEF PORTAL',
      categoryLabel: 'Client Brief & Service Request',
      categoryDesc: 'Project briefs, service requests, and client order targets.',
      slug: 'client-brief-services',
      questions: [
        { category: '01 \u2022 CLIENT CONTACT', title: 'What is your name?', subtitle: 'This name is used for project follow-up communication.', placeholder: 'Full name or preferred name...', defaultValue: 'Dimas Creative' },
        { category: '02 \u2022 BUSINESS NAME', title: 'What is your business or brand name?', subtitle: 'Enter your brand, business, or organization name.', placeholder: 'Example: Kopi Senja Roastery', defaultValue: 'Studio Dimas' },
        { category: '03 \u2022 SERVICE TYPE', title: 'Choose the service you need:', subtitle: 'Select one main service as the focus of the work.', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'Brand & Logo', desc: 'Visual identity, brand guide, and basic assets' },
          { hotkey: 'B', icon: '\uD83C\uDF10', title: 'Website & Landing Page', desc: 'Responsive web design and development' },
          { hotkey: 'C', icon: '\uD83D\uDCE3', title: 'Content & Campaign', desc: 'Promotional materials, feeds, and digital ads' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 DELIVERY TARGET', title: 'What is your project delivery target?', subtitle: 'We will adjust estimates and the production schedule.', defaultValue: '2026-12-20' },
        { category: '05 \u2022 BRIEF DETAILS', title: 'Describe your project needs:', subtitle: 'Explain the goal, audience, style, and things to avoid.', placeholder: 'Example: a minimalist brand identity for a local coffee product...', defaultValue: 'I need a minimalist brand identity for a local coffee product with a warm, modern feel.' },
        { category: '06 \u2022 BRIEF ATTACHMENT', title: 'Upload an attachment or paste a reference link:', subtitle: 'Use a PDF/image file or a Drive/Figma link containing references.', placeholder: 'https://drive.google.com/...' }
      ]
    },
    custom: {
      companyName: 'Custom Form',
      subText: 'Set your own title, purpose, and form details \u2022 Data goes straight to Google Sheet',
      categoryTag: 'CUSTOM FORM BUILDER',
      categoryLabel: 'Custom',
      categoryDesc: 'Define your own form title, purpose, and questions.',
      slug: 'custom-form',
      questions: [
        { category: '01 \u2022 FORM TITLE', title: 'What is your custom form title?', subtitle: 'This title becomes the main identity of your form.', placeholder: 'Example: Community Registration Form', defaultValue: 'My Custom Form' },
        { category: '02 \u2022 FORM PURPOSE', title: 'What is the main purpose of this form?', subtitle: 'Briefly explain why it exists and who should fill it in.', placeholder: 'Example: collecting participants and community feedback...', defaultValue: 'Collecting participants and feedback from my audience.' },
        { category: '03 \u2022 COORDINATOR CONTACT', title: 'Contact number that can be reached:', subtitle: 'Used only as supporting information in the data summary.', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-0000-0000' },
        { category: '04 \u2022 USAGE DATE', title: 'When is this form needed?', subtitle: 'Set the start date or usage deadline for the form.', defaultValue: '2026-12-15' },
        { category: '05 \u2022 ADDITIONAL DETAILS', title: 'Add any other important details:', subtitle: 'Include special instructions, criteria, or notes for respondents.', placeholder: 'Example: describe your experience in two paragraphs...', defaultValue: 'Fill this with instructions specific to your needs.' }
      ]
    }
  },
  zh: {
    recruit: {
      companyName: 'PT Digital Nusantara Indonesia',
      subText: '\u5B98\u65B9\u62DB\u8058\u95E8\u6237 \u2022 2026 \u79D1\u6280\u4EBA\u624D \u2022 \u5B89\u5168\u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '\u5B98\u65B9\u62DB\u8058\u95E8\u6237',
      categoryLabel: '\u62DB\u8058\u4E0E\u804C\u4F4D\u7533\u8BF7',
      categoryDesc: '\u5019\u9009\u4EBA\u7533\u8BF7\u3001\u4F5C\u54C1\u96C6\u548C\u9762\u8BD5\u5B89\u6392\u3002',
      slug: 'digital-recruitment-2026',
      questions: [
        { category: '01 \u2022 \u5019\u9009\u4EBA\u8EAB\u4EFD', title: '\u60A8\u7684\u5168\u540D\u662F\u4EC0\u4E48\uFF1F', subtitle: '\u8BF7\u586B\u5199\u4E0E\u7B80\u5386\u6216\u8EAB\u4EFD\u8BC1\u4E00\u81F4\u7684\u6B63\u5F0F\u59D3\u540D\u3002', placeholder: '\u5728\u6B64\u8F93\u5165\u60A8\u7684\u5168\u540D...', defaultValue: 'Nadia Utami' },
        { category: '02 \u2022 \u76F4\u63A5\u8054\u7CFB\u65B9\u5F0F', title: '\u60A8\u7684\u6709\u6548 WhatsApp \u53F7\u7801\u662F\u591A\u5C11\uFF1F', subtitle: '\u6211\u4EEC\u7684 People & Culture \u56E2\u961F\u5C06\u901A\u8FC7 WhatsApp \u8054\u7CFB\u60A8\u5B89\u6392\u9762\u8BD5\u3002', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-3456-7890' },
        { category: '03 \u2022 \u804C\u4F4D\u504F\u597D', title: '\u8BF7\u9009\u62E9\u60A8\u60F3\u7533\u8BF7\u7684\u4E13\u4E1A\u65B9\u5411\uFF1A', subtitle: '\u9009\u62E9\u4E0E\u60A8\u6700\u5F3A\u7ECF\u9A8C\u6700\u76F8\u5173\u7684\u804C\u4F4D\u3002', options: [
          { hotkey: 'A', icon: '\uD83D\uDCBC', title: '\u9AD8\u7EA7\u5168\u6808\u5F00\u53D1\u5DE5\u7A0B\u5E08', desc: 'React\u3001Node.js\u3001Go \u4E0E\u5FAE\u670D\u52A1\u67B6\u6784' },
          { hotkey: 'B', icon: '\uD83D\uDC69\u200D\uD83D\uDCBC', title: 'HR \u4EBA\u624D\u62DB\u8058\u4E3B\u7BA1', desc: '\u7AEF\u5230\u7AEF\u6280\u672F\u62DB\u8058\u3001KPI \u4E0E\u96C7\u4E3B\u54C1\u724C' },
          { hotkey: 'C', icon: '\uD83D\uDE80', title: '\u589E\u957F\u8425\u9500\u4E3B\u7BA1', desc: '\u6548\u679C\u5E7F\u544A\u3001ROAS \u5206\u6790\u4E0E\u7528\u6237\u83B7\u53D6' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 \u5230\u5C97\u65F6\u95F4', title: '\u60A8\u4F55\u65F6\u53EF\u4EE5\u5F00\u59CB\u5DE5\u4F5C\uFF1F', subtitle: '\u8BF7\u8F93\u5165\u60A8\u7684\u9996\u4E2A\u5DE5\u4F5C\u65E5\u6216\u53EF\u52A0\u5165\u56E2\u961F\u7684\u65E5\u671F\u3002', defaultValue: '2026-12-01' },
        { category: '05 \u2022 \u652F\u6301\u6587\u4EF6', title: '\u4E0A\u4F20\u60A8\u7684\u7B80\u5386\u6216\u7C98\u8D34\u6587\u6863\u94FE\u63A5\uFF1A', subtitle: '\u4ECE\u8BBE\u5907\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u63D0\u4F9B Google Drive/\u4F5C\u54C1\u96C6\u94FE\u63A5\u3002', placeholder: 'https://drive.google.com/...' }
      ]
    },
    event: {
      companyName: '2026 \u96C5\u52A0\u8FBE\u65E5\u843D 10K \u8DD1',
      subText: '\u5B98\u65B9\u62A5\u540D\u95E8\u6237 \u2022 \u5B89\u5168\u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '2026 \u65D7\u8230\u8D5B\u4E8B',
      categoryLabel: '\u6D3B\u52A8\u62A5\u540D\u4E0E RSVP',
      categoryDesc: '\u7814\u8BA8\u4F1A\u3001\u8DD1\u6B65\u6D3B\u52A8\u3001\u793E\u533A\u805A\u4F1A\u7684\u62A5\u540D\u3002',
      slug: 'jakarta-sunset-2026',
      questions: [
        { category: '01 \u2022 \u8DD1\u8005\u8EAB\u4EFD', title: '\u60A8\u7684\u5168\u540D\uFF08\u7528\u4E8E\u53C2\u8D5B\u53F7\u7801\u724C\uFF09\uFF1F', subtitle: '\u8BF7\u786E\u4FDD\u4E0E\u5B98\u65B9\u8EAB\u4EFD\u8BC1\u4EF6\u4E00\u81F4\u3002', placeholder: '\u8F93\u5165\u60A8\u7684\u5168\u540D...', defaultValue: 'Budi Pratama' },
        { category: '02 \u2022 \u7D27\u6025\u8054\u7CFB\u4EBA', title: '\u53EF\u8054\u7CFB\u7684 WhatsApp \u53F7\u7801\uFF1F', subtitle: '\u7528\u4E8E\u53D1\u9001\u53C2\u8D5B\u53F7\u7801\u548C\u6BD4\u8D5B\u65E5\u8DEF\u7EBF\u56FE\u3002', placeholder: '0813-xxxx-xxxx', defaultValue: '0813-9988-7766' },
        { category: '03 \u2022 \u7EC4\u522B', title: '\u9009\u62E9\u60A8\u7684\u6BD4\u8D5B\u7EC4\u522B\uFF1A', subtitle: '\u9009\u62E9\u6700\u9002\u5408\u60A8\u8EAB\u4F53\u72B6\u51B5\u7684\u7EC4\u522B\u3002', options: [
          { hotkey: 'A', icon: '\uD83D\uDC5F', title: '5K \u8DA3\u5473\u8DD1', desc: '\u8F7B\u677E\u8DEF\u7EBF\uFF0C\u9650\u65F6 60 \u5206\u949F\u3002' },
          { hotkey: 'B', icon: '\uD83C\uDFC5', title: '10K \u7ADE\u6280\u8DD1', desc: '\u5B98\u65B9\u8BA1\u65F6\u8DD1\u8005\uFF0C\u9650\u65F6 120 \u5206\u949F\u3002' },
          { hotkey: 'C', icon: '\u26A1', title: '21K \u534A\u7A0B\u9A6C\u62C9\u677E', desc: '\u4E13\u4E1A\u8DD1\u8005\uFF0C\u9700\u63D0\u4F9B 3 \u5C0F\u65F6\u5185\u5B8C\u8D5B\u8BC1\u660E\u3002' }
        ], defaultIndex: 1 },
        { category: '04 \u2022 \u8DD1\u8005\u8D44\u6599', title: '\u60A8\u7684\u51FA\u751F\u65E5\u671F\uFF1F', subtitle: '\u7528\u4E8E\u786E\u5B9A\u60A8\u7684\u6BD4\u8D5B\u5E74\u9F84\u7EC4\u522B\u3002', defaultValue: '1994-08-15' },
        { category: '05 \u2022 \u51C6\u5907\u7A0B\u5EA6', title: '\u60A8\u7684\u8EAB\u4F53\u51C6\u5907\u7A0B\u5EA6\uFF081\u20135\uFF09\uFF1F', subtitle: '1 = \u975E\u5E38\u4F4E\uFF0C5 = \u975E\u5E38\u5145\u5206\u3002', defaultValue: 3 }
      ]
    },
    order: {
      companyName: 'Nadia \u6570\u5B57\u521B\u610F\u5DE5\u4F5C\u5BA4',
      subText: '\u5B98\u65B9\u8BA2\u5355\u8868\u5355 \u2022 \u5B89\u5168\u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '\u670D\u52A1\u8BA2\u5355',
      categoryLabel: '\u8BA2\u5355 / \u7B80\u6613\u91C7\u8D2D\u5355',
      categoryDesc: '\u9884\u8BA2\u3001\u8BA2\u5355\u3001\u7B80\u6613\u91C7\u8D2D\u8BF7\u6C42\u3002',
      slug: 'nadia-creative-order',
      questions: [
        { category: '01 \u2022 \u5BA2\u6237\u8EAB\u4EFD', title: '\u60A8\u7684\u59D3\u540D / \u516C\u53F8\u540D\u79F0\uFF1F', subtitle: '\u7528\u4E8E\u53D1\u7968\u548C\u9879\u76EE\u6C9F\u901A\u3002', placeholder: '\u4F8B\u5982\uFF1ANadia Creative Studio', defaultValue: 'Nadia Creative Studio' },
        { category: '02 \u2022 \u670D\u52A1\u9009\u62E9', title: '\u60A8\u9700\u8981\u54EA\u9879\u670D\u52A1\uFF1F', subtitle: '\u9009\u62E9\u6700\u7B26\u5408\u60A8\u9700\u6C42\u7684\u5957\u9910\u3002', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: '\u54C1\u724C\u8BC6\u522B\u8BBE\u8BA1', desc: 'Logo\u3001\u914D\u8272\u3001\u54C1\u724C\u6307\u5357\u3002' },
          { hotkey: 'B', icon: '\uD83D\uDCE6', title: '\u5305\u88C5\u8BBE\u8BA1', desc: '\u4EA7\u54C1\u5305\u88C5\u548C\u6807\u7B7E\u3002' },
          { hotkey: 'C', icon: '\uD83D\uDCF1', title: '\u793E\u5A92 Campaign', desc: 'Instagram\u3001TikTok \u5185\u5BB9\u6A21\u677F\u3002' }
        ], defaultIndex: 0 },
        { category: '03 \u2022 \u9879\u76EE\u8BE6\u60C5', title: '\u8BF7\u63CF\u8FF0\u60A8\u7684\u9879\u76EE\u9700\u6C42\uFF1A', subtitle: '\u98CE\u683C\u504F\u597D\u3001\u53C2\u8003\u6848\u4F8B\u6216\u7279\u6B8A\u8BF4\u660E\u3002', placeholder: '\u4F8B\u5982\uFF1A50 \u4EFD\u5305\u88C5\u76D2\u7684\u6781\u7B80\u8BBE\u8BA1...', defaultValue: '\u9700\u8981\u7B80\u7EA6\u73B0\u4EE3\u98CE\u683C\u7684\u54C1\u724C\u8BC6\u522B\u8BBE\u8BA1\u3002' },
        { category: '04 \u2022 \u622A\u6B62\u65E5\u671F', title: '\u9879\u76EE\u9700\u8981\u4F55\u65F6\u5B8C\u6210\uFF1F', subtitle: '\u8BBE\u5B9A\u671F\u671B\u7684\u4EA4\u4ED8\u622A\u6B62\u65E5\u671F\u3002', defaultValue: '2026-12-15' },
        { category: '05 \u2022 \u53C2\u8003 / Brief', title: '\u4E0A\u4F20\u53C2\u8003\u6216 Brief\uFF1A', subtitle: 'Moodboard\u3001Brief PDF \u6216 Drive/Figma \u94FE\u63A5\u3002', placeholder: 'https://drive.google.com/...' }
      ]
    },
    class: {
      companyName: 'Lentera \u5B66\u4E60\u5B66\u9662',
      subText: '\u8BFE\u7A0B\u62A5\u540D\u95E8\u6237 \u2022 \u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '2026 \u6279\u6B21\u62DB\u751F',
      categoryLabel: '\u8BFE\u7A0B / \u57F9\u8BAD\u62A5\u540D',
      categoryDesc: '\u8BFE\u7A0B\u3001\u8BAD\u7EC3\u8425\u3001\u5DE5\u4F5C\u574A\u7684\u5B66\u5458\u6CE8\u518C\u3002',
      slug: 'lentera-academy-2026',
      questions: [
        { category: '01 \u2022 \u5B66\u5458\u8EAB\u4EFD', title: '\u5B66\u5458\u5168\u540D\uFF1F', subtitle: '\u7528\u4E8E\u8BC1\u4E66\u548C\u5B66\u4E60\u7FA4\u7EC4\u3002', placeholder: '\u8F93\u5165\u60A8\u7684\u5168\u540D...', defaultValue: 'Raka Pratama' },
        { category: '02 \u2022 \u8054\u7CFB\u65B9\u5F0F', title: '\u6709\u6548\u7684 WhatsApp \u53F7\u7801\uFF1F', subtitle: '\u7528\u4E8E\u53D1\u9001\u8BFE\u7A0B\u5B89\u6392\u548C\u6750\u6599\u3002', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-2222-3333' },
        { category: '03 \u2022 \u8BFE\u7A0B\u9009\u62E9', title: '\u60A8\u60F3\u53C2\u52A0\u54EA\u4E2A\u8BFE\u7A0B\uFF1F', subtitle: '\u9009\u62E9\u4E00\u4E2A\u6700\u7B26\u5408\u60A8\u76EE\u6807\u7684\u8BFE\u7A0B\u3002', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: 'UI/UX \u8BBE\u8BA1', desc: 'Figma\u3001\u7814\u7A76\u3001\u539F\u578B\u8BBE\u8BA1\u3002' },
          { hotkey: 'B', icon: '\uD83D\uDCBC', title: '\u4EA7\u54C1\u7BA1\u7406', desc: '\u8DEF\u7EBF\u56FE\u3001PRD\u3001\u5229\u76CA\u76F8\u5173\u65B9\u3002' },
          { hotkey: 'C', icon: '\uD83D\uDCC8', title: '\u6570\u5B57\u8425\u9500', desc: 'SEO\u3001\u5E7F\u544A\u3001\u5185\u5BB9\u7B56\u7565\u3002' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 \u5F00\u59CB\u65E5\u671F', title: '\u671F\u671B\u5F00\u59CB\u65E5\u671F\uFF1F', subtitle: '\u9009\u62E9\u60A8\u5E0C\u671B\u5F00\u59CB\u7684\u6279\u6B21\u3002', defaultValue: '2026-12-05' },
        { category: '05 \u2022 \u76EE\u6807', title: '\u60A8\u7684\u5B66\u4E60\u76EE\u6807\u662F\u4EC0\u4E48\uFF1F', subtitle: '\u5E2E\u52A9\u6211\u4EEC\u8C03\u6574\u5B66\u4E60\u4F53\u9A8C\u3002', placeholder: '\u4F8B\u5982\uFF1A\u4ECE\u5E73\u9762\u8BBE\u8BA1\u8F6C\u5411 UI/UX...', defaultValue: '\u5E0C\u671B\u638C\u63E1 UI/UX \u5E76\u5EFA\u7ACB\u4F5C\u54C1\u96C6\u3002' }
      ]
    },
    survey: {
      companyName: 'Svara \u5BA2\u6237\u6D1E\u5BDF',
      subText: '\u5BA2\u6237\u53CD\u9988\u4E0E\u8C03\u7814 \u2022 \u5B89\u5168\u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '\u5BA2\u6237\u8C03\u7814',
      categoryLabel: '\u8C03\u7814\u4E0E\u53CD\u9988',
      categoryDesc: '\u5BA2\u6237\u6EE1\u610F\u5EA6\u3001\u7814\u7A76\u95EE\u5377\u3001\u5185\u90E8\u53CD\u9988\u3002',
      slug: 'svara-customer-survey',
      questions: [
        { category: '01 \u2022 \u53D7\u8BBF\u8005', title: '\u60A8\u7684\u59D3\u540D\u6216\u6635\u79F0\uFF1F', subtitle: '\u53EF\u9009\uFF0C\u5982\u5E0C\u671B\u533F\u540D\u53EF\u7559\u7A7A\u3002', placeholder: '\u59D3\u540D / \u533F\u540D', defaultValue: '\u533F\u540D' },
        { category: '02 \u2022 \u63A5\u89E6\u6E20\u9053', title: '\u60A8\u901A\u8FC7\u4EC0\u4E48\u6E20\u9053\u4E86\u89E3\u6211\u4EEC\uFF1F', subtitle: '\u9009\u62E9\u6700\u4E3B\u8981\u7684\u6E20\u9053\u3002', options: [
          { hotkey: 'A', icon: '\uD83D\uDCF1', title: '\u793E\u4EA4\u5A92\u4F53', desc: 'Instagram\u3001TikTok\u3001LinkedIn\u3002' },
          { hotkey: 'B', icon: '\uD83E\uDD1D', title: '\u670B\u53CB\u63A8\u8350', desc: '\u6765\u81EA\u540C\u4E8B\u6216\u670B\u53CB\u7684\u63A8\u8350\u3002' },
          { hotkey: 'C', icon: '\uD83D\uDCE7', title: '\u90AE\u4EF6 / \u901A\u8BAF', desc: '\u6536\u5230\u6211\u4EEC\u7684\u90AE\u4EF6\u6216\u901A\u8BAF\u3002' },
          { hotkey: 'D', icon: '\u2728', title: '\u5176\u4ED6', desc: '\u4EE5\u4E0A\u90FD\u4E0D\u662F\u3002' }
        ], defaultIndex: 0 },
        { category: '03 \u2022 \u8BC4\u5206', title: '\u60A8\u5411\u670B\u53CB\u63A8\u8350\u6211\u4EEC\u7684\u53EF\u80FD\u6027\uFF081\u20135\uFF09\uFF1F', subtitle: '1 = \u975E\u5E38\u4E0D\u53EF\u80FD\uFF0C5 = \u975E\u5E38\u53EF\u80FD\u3002', defaultValue: 4 },
        { category: '04 \u2022 \u4F7F\u7528\u65F6\u95F4', title: '\u60A8\u4F55\u65F6\u5F00\u59CB\u4F7F\u7528\u6211\u4EEC\u7684\u4EA7\u54C1/\u670D\u52A1\uFF1F', subtitle: '\u5927\u81F4\u65E5\u671F\u5373\u53EF\u3002', defaultValue: '2026-11-20' },
        { category: '05 \u2022 \u53CD\u9988', title: '\u6211\u4EEC\u53EF\u4EE5\u6539\u8FDB\u4EC0\u4E48\uFF1F', subtitle: '\u6B22\u8FCE\u5766\u8BDA\u3001\u5177\u4F53\u7684\u53CD\u9988\u3002', placeholder: '\u5206\u4EAB\u60A8\u7684\u4F53\u9A8C...', defaultValue: '\u6574\u4F53\u4F53\u9A8C\u5F88\u597D\uFF0C\u5E0C\u671B\u80FD\u6709\u66F4\u5FEB\u7684\u54CD\u5E94\u65F6\u95F4\u3002' }
      ]
    },
    brief: {
      companyName: 'Atelier Brief Studio',
      subText: '\u5BA2\u6237 Brief \u6536\u96C6 \u2022 \u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '\u521B\u610F Brief',
      categoryLabel: '\u5BA2\u6237 Brief / \u9700\u6C42\u6536\u96C6',
      categoryDesc: '\u9879\u76EE Brief\u3001\u9700\u6C42\u3001\u521B\u610F\u7D20\u6750\u6536\u96C6\u3002',
      slug: 'atelier-brief',
      questions: [
        { category: '01 \u2022 \u8054\u7CFB\u4EBA', title: '\u60A8\u7684\u59D3\u540D\uFF1F', subtitle: '\u6211\u4EEC\u5E94\u8BE5\u5982\u4F55\u79F0\u547C\u60A8\uFF1F', placeholder: '\u60A8\u7684\u59D3\u540D...', defaultValue: 'Dimas Creative' },
        { category: '02 \u2022 \u516C\u53F8 / \u54C1\u724C', title: '\u516C\u53F8\u6216\u54C1\u724C\u540D\u79F0\uFF1F', subtitle: '\u5C06\u51FA\u73B0\u5728 Brief \u6587\u6863\u4E2D\u3002', placeholder: '\u4F8B\u5982\uFF1AKopi Senja Roastery', defaultValue: 'Studio Dimas' },
        { category: '03 \u2022 \u9879\u76EE\u7C7B\u578B', title: '\u60A8\u9700\u8981\u4EC0\u4E48\u7C7B\u578B\u7684\u9879\u76EE\uFF1F', subtitle: '\u9009\u62E9\u6700\u63A5\u8FD1\u7684\u7C7B\u522B\u3002', options: [
          { hotkey: 'A', icon: '\uD83C\uDFA8', title: '\u89C6\u89C9\u8BC6\u522B', desc: 'Logo\u3001\u54C1\u724C\u7CFB\u7EDF\u3001\u89C6\u89C9\u6307\u5357\u3002' },
          { hotkey: 'B', icon: '\uD83C\uDF10', title: '\u7F51\u7AD9 / \u6570\u5B57\u4EA7\u54C1', desc: '\u7F51\u7AD9\u3001\u843D\u5730\u9875\u3001UI \u8BBE\u8BA1\u3002' },
          { hotkey: 'C', icon: '\uD83D\uDCE3', title: '\u8425\u9500 Campaign', desc: '\u793E\u5A92\u3001\u5E7F\u544A\u3001\u53D1\u5E03\u7269\u6599\u3002' }
        ], defaultIndex: 0 },
        { category: '04 \u2022 \u65F6\u95F4\u7EBF', title: '\u671F\u671B\u7684\u4EA4\u4ED8\u65E5\u671F\uFF1F', subtitle: '\u5E2E\u52A9\u6211\u4EEC\u89C4\u5212\u65F6\u95F4\u7EBF\u3002', defaultValue: '2026-12-20' },
        { category: '05 \u2022 Brief \u8BE6\u60C5', title: '\u8BF7\u63CF\u8FF0\u9879\u76EE\u76EE\u6807\u548C\u9700\u6C42\uFF1A', subtitle: '\u76EE\u6807\u53D7\u4F17\u3001\u4FE1\u606F\u3001\u98CE\u683C\u53C2\u8003\u3001\u4EA4\u4ED8\u7269\u3002', placeholder: '\u63CF\u8FF0\u60A8\u7684\u9879\u76EE...', defaultValue: '\u4E3A\u65B0\u5496\u5561\u54C1\u724C\u6253\u9020\u6E29\u6696\u3001\u73B0\u4EE3\u7684\u89C6\u89C9\u8BC6\u522B\u3002' },
        { category: '06 \u2022 \u53C2\u8003\u6587\u4EF6', title: '\u53C2\u8003 / \u7D20\u6750\u94FE\u63A5\uFF1A', subtitle: 'Drive/Figma \u94FE\u63A5\u6216\u53C2\u8003\u6587\u6863\u3002', placeholder: 'https://drive.google.com/...' }
      ]
    },
    custom: {
      companyName: '\u81EA\u5B9A\u4E49\u8868\u5355',
      subText: '\u6309\u60A8\u7684\u9700\u6C42\u6784\u5EFA \u2022 \u8FDE\u63A5\u81F3 Google Sheet',
      categoryTag: '\u81EA\u5B9A\u4E49\u6A21\u677F',
      categoryLabel: '\u81EA\u5B9A\u4E49',
      categoryDesc: '\u4E3A\u4EFB\u4F55\u573A\u666F\u521B\u5EFA\u60A8\u81EA\u5DF1\u7684\u8868\u5355\u3002',
      slug: 'custom-form',
      questions: [
        { category: '01 \u2022 \u8868\u5355\u6807\u9898', title: '\u60A8\u7684\u81EA\u5B9A\u4E49\u8868\u5355\u6807\u9898\u662F\u4EC0\u4E48\uFF1F', subtitle: '\u6B64\u6807\u9898\u5C06\u6210\u4E3A\u8868\u5355\u7684\u4E3B\u8981\u6807\u8BC6\u3002', placeholder: '\u4F8B\u5982\uFF1A\u793E\u533A\u62A5\u540D\u8868', defaultValue: '\u6211\u7684\u81EA\u5B9A\u4E49\u8868\u5355' },
        { category: '02 \u2022 \u8868\u5355\u76EE\u7684', title: '\u6B64\u8868\u5355\u7684\u4E3B\u8981\u76EE\u7684\u662F\u4EC0\u4E48\uFF1F', subtitle: '\u7B80\u8981\u8BF4\u660E\u5B83\u7684\u7528\u9014\u548C\u586B\u5199\u5BF9\u8C61\u3002', placeholder: '\u4F8B\u5982\uFF1A\u6536\u96C6\u53C2\u4E0E\u8005\u548C\u793E\u533A\u53CD\u9988...', defaultValue: '\u6536\u96C6\u53D7\u4F17\u7684\u53C2\u4E0E\u548C\u53CD\u9988\u3002' },
        { category: '03 \u2022 \u8054\u7CFB\u4EBA', title: '\u53EF\u8054\u7CFB\u7684\u53F7\u7801\uFF1A', subtitle: '\u4EC5\u4F5C\u4E3A\u6570\u636E\u6458\u8981\u4E2D\u7684\u652F\u6301\u4FE1\u606F\u3002', placeholder: '0812-xxxx-xxxx', defaultValue: '0812-0000-0000' },
        { category: '04 \u2022 \u4F7F\u7528\u65E5\u671F', title: '\u6B64\u8868\u5355\u4F55\u65F6\u9700\u8981\u4F7F\u7528\uFF1F', subtitle: '\u8BBE\u7F6E\u8868\u5355\u7684\u5F00\u59CB\u65E5\u671F\u6216\u622A\u6B62\u65E5\u671F\u3002', defaultValue: '2026-12-15' },
        { category: '05 \u2022 \u8865\u5145\u8BE6\u60C5', title: '\u6DFB\u52A0\u5176\u4ED6\u91CD\u8981\u8BE6\u60C5\uFF1A', subtitle: '\u5305\u542B\u7279\u6B8A\u8BF4\u660E\u3001\u6807\u51C6\u6216\u7ED9\u586B\u5199\u8005\u7684\u5907\u6CE8\u3002', placeholder: '\u4F8B\u5982\uFF1A\u7528\u4E24\u6BB5\u8BDD\u63CF\u8FF0\u60A8\u7684\u7ECF\u9A8C...', defaultValue: '\u6839\u636E\u60A8\u7684\u9700\u6C42\u586B\u5199\u5177\u4F53\u8BF4\u660E\u3002' }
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
  hrBuilder: 'panel-hr-builder',
  support: 'panel-support'
};

const ROLE_KEYWORDS = {
  A: ['react', 'node', 'go', 'fullstack', 'frontend', 'backend', 'microservice'],
  B: ['recruitment', 'hr', 'talent', 'people', 'employer', 'kpi', 'culture'],
  C: ['growth', 'marketing', 'ads', 'roas', 'analytics', 'acquisition', 'campaign']
};

const I18N = {
  id: {
    'meta.title': 'iziForm \u2014 Form SaaS Multibahasa',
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
    'common.backToMain': 'Kembali ke utama',
    'common.cancel': 'Batal',
    'common.chooseFile': 'Choose File',
    'lang.label': 'Bahasa',
    'lang.aria': 'Pilih bahasa tampilan',
    'controls.display': 'Tampilan',
    'controls.displayAria': 'Buka pengaturan tampilan',
    'controls.theme': 'Tema',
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
    'hero.eyebrow': 'Form berkelas \u2022 Data otomatis \u2022 Sheet milik Anda',
    'hero.title': 'Mau bikin form untuk apa hari ini?',
    'hero.desc': 'Ganti form yang biasa-biasa aja menjadi form dengan Gaya dan Elegant.<br><span class="hero-desc-next">Data langsung masuk ke Google Sheet kamu sendiri.</span>',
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
    'categories.statusReady': 'Ready',
    'categories.statusInProgress': 'In Progress',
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
    'custom.loadLight': '1\u20133 hari kerja',
    'custom.complex': 'Kompleks',
    'custom.complexDesc': 'Logika/alur form & struktur data lebih mendalam.',
    'custom.complexBorder': 'Scope terkunci di awal & revisi terarah 2 putaran.',
    'custom.loadComplex': '3\u20135 hari kerja / sesuai slot',
    'custom.bordering': 'Batas ruang lingkup',
    'custom.borderNote': 'Perubahan di luar scope yang disepakati akan masuk penyesuaian terpisah.',
    'custom.startSelf': 'Buka Custom Sendiri',
    'custom.preview': 'Pratinjau Form',
    'hr.builderEyebrow': 'HR Builder',
    'hr.builderTitle': 'Membuat Pelamar merasa <span class="theme-accent-text">Nyaman, Profesional dan lebih Terpercaya</span>',
    'hr.builderDesc': 'Atur detail lowongan dan batas requirement. Portal Kandidat otomatis merefleksikan field, badge, dan pertanyaan penyaring.',
    'hr.builderOption': 'Buka HR Builder',
    'hr.companyName': 'Nama perusahaan',
    'hr.companyLogo': 'Logo / foto perusahaan',
    'hr.logoHint': 'Kosongkan untuk memakai inisial otomatis.',
    'hr.logoClear': 'Hapus Logo',
    'hr.sideA': 'Portal HR',
    'hr.sideB': 'Portal Kandidat',
    'hr.backToPortalHr': 'Kembali ke Portal HR',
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
    'hr.uiTier': 'Paket',
    'hr.uiTemplate.clean01': 'Free \u2014 Netral',
    'hr.uiTemplate.clean02': 'Free \u2014 Kertas Simpel',
    'hr.uiTemplate.softDusk': 'Free \u2014 Gelap Lembut',
    'hr.uiTemplateSelect': 'Pilih template UI',
    'hr.uiPreviewLarge': 'Preview besar',
    'hr.uiPreviewLargeTitle': 'Pratinjau template UI',
    'hr.uiApplyPortal': 'Terapkan ke Portal Kandidat',
    'hr.uiPreviewTagline': 'Tampilan portal kandidat mengikuti template yang dipilih.',
    'hr.capabilityFree': 'Free: form standar & dokumen dasar \u2022 tanpa auto-fill CV atau skor kecocokan \u2022 template dasar \u2022 Bahasa Indonesia',
    'hr.capabilityPro': 'Pro: auto-fill CV ringkas \u2022 kecocokan Tinggi/Sedang/Rendah \u2022 rekap terstruktur \u2022 template Pro \u2022 output bahasa Google Sheet pelamar (ID/EN/中文)',
    'hr.capabilityBusiness': 'Business: screening menyeluruh \u2022 seleksi lanjutan \u2022 semua template termasuk Veilo \u2022 output bahasa Google Sheet pelamar (ID/EN/中文)',
    'hr.templateAccess': 'Akses template: {plan}',
    'hr.templateLocked': 'Template ini memerlukan paket {plan}. Pilih paket tersebut untuk membukanya.',
    'hr.templateLockedOption': 'Terkunci \u2022 {plan}',
    'hr.uiTemplate.pro01': 'Pro \u2014 Warm Editorial Batik Accent',
    'hr.uiTemplate.pro02': 'Pro \u2014 Crisp Studio Frame',
    'hr.uiTemplate.pro03': 'Pro \u2014 Soft Executive Heritage',
    'hr.uiTemplate.business01': 'Business \u2014 Obsidian Executive',
    'hr.uiTemplate.business02': 'Business \u2014 Ivory & Champagne Atelier',
    'hr.uiTemplate.business03': 'Business \u2014 Nordic Slate & Cobalt',
    'hr.uiTemplate.business04': 'Business \u2014 Veilo',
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
    'portal.cvDropHint': 'atau klik untuk memilih berkas \u2022 auto-fill otomatis',
    'portal.cvDropHintFree': 'atau klik untuk memilih berkas \u2022 unggah dokumen dasar',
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
    'hr.packageFreeSummary': '1 form aktif \u00B7 50 respon/bulan \u00B7 Google Sheet milik HR \u00B7 watermark iziForm.',
    'hr.starterName': 'Pro',
    'hr.packageDraft': 'Paket belum diaktivasi',
    'hr.packageActive': 'Paket aktif',
    'hr.packageActiveTier': 'Paket aktif \u00B7 {plan}',
    'hr.packageSelectedTier': '{plan} \u00B7 Dipilih',
    'hr.packageSelectedPending': 'Menunggu pembayaran \u2014 ringkasan form tetap bisa dibuka.',
    'hr.packageReady': 'Form HR siap digunakan',
    'hr.packageChange': 'Ubah paket',
    'hr.packageContinue': 'Lanjutkan paket ini',
    'hr.packageContinueCheckout': 'Lanjutkan ke setup HR',
    'hr.packageFreeContinue': 'Lanjutkan dengan Free',
    'hr.packageModalEyebrow': 'Setup Paket HR',
    'hr.packageModalTitle': 'Setup {plan}',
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
    'hr.finishingGoogleTitle': 'Akun Google HR',
    'hr.finishingGoogleNotConnected': 'Belum terhubung. Kaitkan akun Google agar Sheet HR bisa dibuat & disinkronkan otomatis.',
    'hr.finishingGoogleRequired': 'Sambungkan akun Google HR terlebih dahulu untuk melanjutkan dengan Free.' ,
    'hr.finishingReady': 'Siap Pakai',
    'hr.finishingDraft': 'Belum Selesai',
    'hr.finishingPackage': 'Paket & pembayaran',
    'hr.finishingPaymentConfirmed': 'Aktif \u00B7 pembayaran terkonfirmasi',
    'hr.finishingPaymentFree': 'Aktif \u00B7 tanpa pembayaran',
    'hr.finishingPaymentPending': 'Menunggu pembayaran',
    'hr.finishingPaymentStatus': 'Status pembayaran',
    'hr.finishingRole': 'Posisi & perusahaan',
    'hr.finishingFields': 'Field pelamar',
    'hr.finishingFieldsCount': '{visible} dari {total} field tampil \u00B7 {custom} kolom tambahan \u00B7 {required} wajib',
    'hr.finishingAppearance': 'Template & font',
    'hr.finishingStorage': 'Tujuan penyimpanan HR',
    'hr.finishingSheetDetail': '1 Google Sheet milik HR \u00B7 Rekap Kandidat, Screening, Detail',
    'hr.finishingDriveDetail': 'Google Drive milik HR \u00B7 CV & surat lamaran',
    'hr.finishingPreview': 'Lihat Portal Pelamar',
    'hr.finishingCopy': 'Salin Link Form',
    'hr.finishingBack': 'Kembali ke Pengaturan HR',
    'hr.finishingNoteDraft': 'Lanjutkan konfirmasi paket agar status Siap Pakai dan link siap dibagikan.',
    'hr.finishingFreeTierDesc': 'Paket Free siap dipakai \u2014 form HR & portal kandidat dapat langsung digunakan.',
    'hr.finishingCopied': 'Ringkasan HR dan link portal disalin.',
    'hr.finishingCopyFailed': 'Clipboard tidak tersedia. Link portal: {url}',
    'hr.finishingSummaryTitle': 'Ringkasan Setup HR',
    'hr.finishingPortalLink': 'Link portal',
    'hr.cardboxAlignment': 'Cardbox mengikuti {plan} \u00B7 {capability}',
    'hr.sheetIntegrationTitle': 'Kesiapan Google Sheet HR',
    'hr.sheetIntegrationHint': 'Sambungkan akun Google HR Anda. Google Sheet rekap pelamar akan dibuatkan secara otomatis.',
    'hr.sheetAutoActiveTitle': 'Google Sheet Otomatis Aktif',
    'hr.googleDisconnect': 'Putuskan / Ganti Akun',
    'hr.googleConnect': 'Sambungkan Akun Google',
    'hr.googleReconnect': 'Sambungkan Ulang',
    'hr.googleDisconnect': 'Putuskan',
    'hr.googleConnected': 'Terhubung',
    'hr.googleDisconnected': 'Belum terhubung',
    'hr.googleSessionExpired': 'Sesi perlu diperbarui',
    'hr.googleClientIdLabel': 'OAuth Client ID (Google Cloud)',
    'hr.googleClientIdHint': 'Diperlukan sekali untuk Google OAuth. Simpan Client ID dari Google Cloud Console (Web application, origin aplikasi ini diizinkan).',
    'hr.googleClientIdMissing': 'Masukkan OAuth Client ID Google terlebih dahulu.',
    'hr.googleSdkMissing': 'Google Identity Services belum dimuat. Periksa koneksi lalu muat ulang.',
    'hr.googleConnectOk': 'Akun Google terhubung: {email}',
    'hr.googleConnectFailed': 'Gagal menyambungkan akun Google. Periksa Client ID, origin, dan izin OAuth.',
    'hr.googleConnectFirst': 'Sambungkan akun Google HR terlebih dahulu.',
    'hr.googleDisconnectedToast': 'Akun Google diputuskan dari sesi ini.',
    'hr.sheetProvision': 'Buat / Sinkronkan Sheet Otomatis',
    'hr.sheetProvisionOk': 'Google Sheet HR dibuat/disinkronkan otomatis.',
    'hr.sheetAppendOk': 'Data pelamar berhasil ditambahkan ke Google Sheet.',
    'hr.sheetAutoReady': 'Terhubung & Siap Menerima Data',
    'hr.sheetAutoReadyDetail': 'Sheet aktif: {title}',
    'hr.sheetAutoLinkLabel': 'Google Sheet HR',
    'hr.sheetOpenLink': 'Buka Google Sheet',
    'hr.sheetNotCreated': 'Belum dibuat otomatis.',
    'hr.sheetAdvanced': 'Opsi lanjutan (Apps Script/Webhook)',
    'hr.sheetEmailLabel': 'Email akun Google HR',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet endpoint',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'hr.sheetDriveLabel': 'Folder Google Drive HR (opsional)',
    'hr.sheetOutputLanguageLabel': 'Bahasa output Google Sheet pelamar',
    'hr.sheetOutputLanguageId': 'Indonesia (ID)',
    'hr.sheetOutputLanguageEn': 'English (EN)',
    'hr.sheetOutputLanguageZh': '\u4E2D\u6587 (ZH)',
    'hr.sheetOutputLanguageHint': 'Fitur bahasa output Sheet pelamar (ID/EN/中文) tersedia di paket Pro & Business. Bahasa sistem tetap tersedia untuk semua paket & kedua sisi.',
    'hr.sheetOutputLanguageLocked': 'Tersedia di Pro/Business',
    'hr.sheetTest': 'Tes Koneksi',
    'hr.sheetSave': 'Simpan Integrasi',
    'hr.sheetTabsTitle': 'Struktur tab Google Sheet',
    'hr.sheetTabsHint': 'Kolom otomatis menyesuaikan paket aktif dan cardbox yang tampil. Label output Sheet bisa memakai bahasa ID/EN/中文 pada paket Pro/Business.',
    'hr.sheetStatusIdle': 'Sambungkan akun Google untuk mengaktifkan Google Sheet otomatis.',
    'hr.sheetStatusReady': 'Tersambung \u00B7 {message}',
    'hr.sheetStatusFailed': 'Endpoint tersimpan, tetapi tes gagal: {message}',
    'hr.finishingLinkLabel': 'Link portal pelamar (siap dibagikan)',
    'hr.finishingLinkHint': 'Link ini membawa posisi, pertanyaan, bahasa sistem, template, dan integrasi Sheet HR. Bahasa output Sheet pelamar mengikuti paket & pengaturan HR.',
    'hr.finishingCopyLink': 'Salin Link Pelamar',
    'hr.finishingOpenLink': 'Buka Link',
    'hr.finishingLinkReady': 'Link siap dipakai di tab atau perangkat lain.',
    'hr.finishingLinkCopied': 'Link pelamar disalin.',
    'hr.finishingLinkCopyFailed': 'Gagal menyalin otomatis. Salin manual dari kolom link.',
    'hr.packageBadgeDraft': 'Paket: belum aktif',
    'hr.packageBadgeActive': '{plan} - Aktif',
    'hr.tierFreeLabel': 'Free',
    'hr.tierFreeCta': 'Free, Continue',
    'hr.tierProCta': 'Pro',
    'hr.tierBusinessCta': 'Business',
    'hr.tierProNote': 'Mohon untuk menyelesaikan pembayaran Pro agar paket aktif dan form HR siap dipakai.',
    'hr.tierBusinessNote': 'Mohon untuk menyelesaikan pembayaran Business agar paket aktif dan form HR siap dipakai.',
    'hr.tierProPaymentCta': 'Pro \u2014 Lanjut Pembayaran',
    'hr.tierBusinessPaymentCta': 'Business \u2014 Lanjut Pembayaran',
    'hr.templatePaymentRequired': 'Template {template} membutuhkan paket {plan}. Silakan selesaikan pembayaran untuk menggunakannya.',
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
    'hr.freeBenefit1': '1 Form Aktif',
    'hr.freeBenefit2': '50 Respon / Bulan',
    'hr.freeBenefit3': 'Tersambung ke Google Sheet',
    'hr.freeBenefit4': 'Watermark iziForm',
    'hr.proBenefit1': 'Respon Tanpa Batas',
    'hr.proBenefit2': 'Hapus Watermark iziForm',
    'hr.proBenefit3': 'Auto-Fill dari Upload CV (PDF/DOCX)',
    'hr.proBenefit4': 'Hasil Kecocokan Sederhana (Bagus / Cukup / Kurang) & Analisis Ringkas',
    'hr.businessBenefit1': 'Semua Fitur PRO',
    'hr.businessBenefit2': 'Skor Persentase Kecocokan (%) & Analisis Kandidat Lengkap',
    'hr.businessBenefit3': 'Multi-Form / Multi-Proyek',
    'hr.businessBenefit4': 'Akses Multi-Admin / Tim',
    'hr.businessBenefit5': 'Rekap & Analitik Otomatis',
    'hr.businessBenefit6': 'Prioritas Support',
    'hr.benefitPortal': 'Portal lamaran Portal Kandidat aktif',
    'hr.benefitCv': 'Auto-fill PDF CV + kecocokan Tinggi/Sedang/Rendah',
    'hr.benefitSheet': 'Rekap 1 Google Sheet HR + output bahasa pelamar (ID/EN/中文)',
    'hr.benefitMultiRole': 'Multi-posisi & tim HR',
    'hr.benefitBusinessTemplate': 'Template portal karier Business',
    'hr.benefitFilter': 'Rekap & penyaringan kandidat + output bahasa Sheet pelamar (ID/EN/中文)',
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
    'sync.emailPlaceholder': 'nama@email.com',
    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'sync.headerConnected': 'Sheet terhubung',
    'sync.headerSheetOnly': 'Sheet belum terhubung',
    'sync.sheetWebhook': 'Sheet Webhook',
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
    'sync.hintReady': 'Status: webhook aktif \u2014 submission dikirim ke Sheet Anda.',
    'sync.hintSimulated': 'Status: webhook belum diisi \u2014 submission berjalan dalam mode simulasi lokal.',
    'sync.pasteActive': 'Webhook: aktif',
    'sync.pasteSimulated': 'Webhook: belum diisi (mode simulasi)',
    'sync.headerConnected': 'Google & Sheet terhubung',
    'sync.headerEmailOnly': 'Email Google terhubung',
    'sync.headerSheetOnly': 'Sheet terhubung',
    'sync.sendSimulated': 'Webhook belum diisi \u2014 data tersimpan sebagai simulasi lokal.',
    'sync.sendOk': 'Data JSON berhasil dikirim ke webhook Google Sheet.',
    'sync.sendHttpError': 'Gagal mengirim ke webhook (HTTP {status}).',
    'sync.sendAuthHint': 'Periksa izin Apps Script/deploy atau sambungkan ulang akun Google jika sesi berakhir.',
    'sync.sendUnreachable': 'Webhook tidak dapat dijangkau \u2014 periksa URL, izin akses, atau CORS Apps Script.',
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
    'pricing.desc': 'Bahasa sistem ID/EN/中文 tersedia di semua paket & kedua sisi. Paket Pro/Business menambah output bahasa di Google Sheet pelamar. Data tetap masuk ke Google Sheet akun Anda sendiri.',
    'pricing.compactNote': 'Sekali pakai tanpa langganan \u00B7 Free tetap tersedia',
    'pricing.singlePass': 'Sekali Pakai',
    'pricing.promoBadge': 'PROMO NEW LAUNCHING',
    'pricing.singleUse': 'sekali pakai',
    'pricing.perMonth': '/bulan',
    'pricing.perForm': '/form',
    'pricing.perProject': '/proyek',
    'pricing.freeRibbon': 'GRATIS',
    'pricing.free': 'Free',
    'pricing.freeScope': 'Gratis / Selamanya',
    'pricing.forever': '/ selamanya',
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
    'payment.idr': 'QRIS \u00B7 IDR',
    'payment.usd': 'Global \u00B7 USD',
    'checkout.eyebrow': 'Checkout Paket',
    'checkout.title': 'Checkout pembayaran',
    'checkout.desc': 'Periksa ringkasan paket, pilih mata uang, lalu selesaikan pembayaran dengan metode yang sesuai.',
    'checkout.webDesc': 'Lanjutkan pembayaran Global / USD melalui halaman checkout aman.',
    'checkout.webCta': 'Lanjutkan ke Web ($)',
    'checkout.cardName': 'Nama pada kartu',
    'checkout.cardNamePlaceholder': 'Nama sesuai kartu',
    'checkout.cardEmail': 'Email tagihan',
    'checkout.cardEmailPlaceholder': 'billing@email.com',
    'toast.paymentMethod': 'Mata uang pembayaran: {name}',
    'toast.checkoutWebOpened': 'Halaman checkout {plan} ({currency}) dibuka.',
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
    'support.paymentLabel': 'Pilih cara dukung',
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
    'faq.a4': 'Bisa. Fitur bahasa output di Google Sheet pelamar (ID/EN/中文) tersedia pada paket Pro dan Business.',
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
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia \u2022 Talent Acquisition 2026',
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
    'footer.copy': '© 2026 made by iziForm for trusted form.',
    'modal.eyebrow': 'Pengaturan Akun & Sheet',
    'modal.title': 'Hubungkan Google Sheet Anda',
    'modal.desc': 'Isi identitas email Google, tautan form, dan webhook Apps Script. Data submission dikirim ke webhook ini.',
    'modal.save': 'Simpan Pengaturan',
    'modal.resetSheet': 'Putuskan / Reset Sheet',
    'success.title': 'Form berhasil dikirim!',
    'success.desc': 'Payload JSON jawaban responden dikirim ke webhook Google Sheet yang Anda simpan. Jika webhook kosong, statusnya adalah simulasi lokal.',
    'success.summary': 'Data Ringkasan:',
    'success.summaryPreparing': 'Nama: Nadia Utami \u2022 Status: Menyiapkan',
    'success.syncWaiting': 'Status sync: menunggu pengiriman...',
    'success.respondent': 'Responden: {name} \u2022 Form: {form}',
    'success.sending': 'Status sync: menyiapkan payload...',
    'success.statusPrefix': 'Status sync: ',
    'success.applicantLink': 'Link form: {url}',
    'success.sent': 'Terkirim',
    'success.simulated': 'Simulasi',
    'success.failed': 'Gagal',
    'qris.supportButton': 'Dukung Kami',
    'support.topEyebrow': 'Dukung iziForm',
    'support.topTitle': 'Kalau iziForm membantu kerja kamu, dukungan kecilmu berarti besar buat kami.',
    'support.topDesc': 'Kami ingin iziForm tetap ringan, rapi, dan terus berkembang. Dukunganmu membantu kami merawat produk ini dengan sepenuh hati.',
    'support.topCta': 'Dukung iziForm',
    'support.flowLabel': 'Alur dukungan',
    'support.flow1': 'Pilih cara dukung yang paling nyaman buat kamu.',
    'support.flow2': 'Selesaikan dukungan lewat tautan aman yang tersedia.',
    'support.flow3': 'Dukunganmu kami pakai untuk merawat, memperbaiki, dan mengembangkan iziForm.',
    'support.historyLabel': 'Riwayat pembuatan',
    'support.historyForms': 'Form dibuat',
    'support.historySheets': 'Sheet HR siap',
    'support.historyLast': 'Aktivitas terakhir',
    'support.historyEmpty': 'Belum ada aktivitas',
    'support.storyLabel': 'Cerita kecil dari kami',
    'support.storyBody': "<p>Jujur aja, iziForm ini awalnya lahir bukan dari ide yang gede-gede amat.</p><p>Lahirnya dari rasa sebel yang kecil tapi numpuk terus. Sebel liat form yang mainstream, sebel liat pertanyaan yang muter-muter nggak jelas, sebel karena data yang harusnya simpel malah jadi ribet ngurusinnya.</p><p>Dari situ kepikiran, masa sih nggak bisa bikin form yang lebih enak dilihat? Yang pas dibuka tuh rasanya rapi, tenang, dan nggak bikin orang males ngisi. Tapi di baliknya, yang punya form tetap pegang kendali penuh atas datanya sendiri. Nggak dititip-titipin ke mana-mana, nggak dibikin pusing sama setting yang ribet.</p><p>Buat kami, iziForm bukan cuma soal kotak-kotak isian. Ini soal ngehargain waktu orang yang ngisi, dan ngehargain kerja orang yang bikin formnya. Biar yang ngisi nggak merasa lagi diinterogasi, dan yang bikin nggak merasa lagi berantem sama tools-nya sendiri.</p><p>Dan justru dari situ, kami belajar satu hal penting soal cara kami bekerja.</p><p>Buat kami, profesional itu soal tanggung jawab. Kalau kami bilang bisa, ya kami usahain bisa. Kalau ada yang kurang, ya kami benerin. Dan soal kepercayaan, data yang kamu titipkan itu ada orangnya di balik itu, jadi kami jaga dengan serius dan bisa dipertanggungjawabkan.</p><p>Kalau ternyata produk kecil ini ikut ngebantu harimu, entah itu buat kerjaan, buat usaha, buat acara, atau sekadar buat ngumpulin jawaban dari temen-temenmu, itu udah lebih dari cukup buat kami.</p><p>Dan kalau kamu mau dukung kami, sekecil apa pun itu, entah dengan cerita ke temenmu, kasih masukan, atau sekadar terus pakai iziForm, itu beneran jadi bahan bakar buat kami. Biar kami bisa terus ngerawat ini, nambahin yang kurang, dan benerin yang masih belum enak.</p><p>Makasih udah mampir dan udah mau pakai iziForm. Seneng banget bisa nemenin harimu dari hal kecil kayak gini.</p>",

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
    'cv.levelMedium': 'Sedang',
    'cv.levelHigh': 'Tinggi',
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
    'toast.settingsSavedWebhook': 'Pengaturan tersimpan. Webhook aktif \u2014 data dikirim saat submit.',
    'toast.settingsSavedSim': 'Pengaturan tersimpan. Webhook kosong \u2014 submission berstatus simulasi.',
    'toast.backDashboard': 'Kembali ke dashboard kategori',
    'toast.sheetReset': 'Koneksi Google Sheet direset. Isi ulang saat siap terhubung.',
    'toast.switchCategory': 'Beralih ke kategori: {name}',
    'toast.simulationStarted': 'Mode simulasi aktif \u2014 data contoh sudah diisi.',
    'toast.simulationFinished': 'Simulasi selesai. Periksa ringkasan pengiriman.',
    'toast.pdfReading': 'Membaca teks PDF CV di browser...',
    'toast.pdfAutofilled': 'CV terbaca. Data pelamar diisi otomatis.',
    'toast.pdfUnreadable': 'Teks PDF tidak terbaca. Silakan isi data manual.',
    'toast.pdfError': 'PDF gagal dibaca. Silakan isi data manual.',
    'toast.cvRequired': 'CV PDF wajib diunggah sebelum melanjutkan.',
    'toast.required': 'Field ini wajib diisi',
    'toast.requiredFieldsMissing': 'Lengkapi kolom wajib sebelum mengirim',
    'toast.hrFreeMode': 'Mode dasar Free aktif \u2014 template Netral dipilih.',
    'toast.hrPackageSelected': 'Paket {plan} dipilih \u2014 lanjutkan pembayaran di ringkasan.',
    'toast.hrPackageCancelled': 'Paket {plan} dibatalkan \u2014 kembali ke Free.',
    'toast.hrFreeFinishingConfirmed': 'Free dikonfirmasi \u2014 form HR siap dipakai.',
    'toast.hrPackageConfirmed': 'Paket {plan} aktif. Form HR siap digunakan.',
    'toast.theme': 'Tema UI diubah: {name}',
    'toast.font': 'Font aktif: {name}',
    'toast.language': 'Bahasa diubah: {name}',
    'toast.languageLocked': 'Bahasa sistem ID/EN/中文 tersedia.',
    'toast.copied': 'Link tersalin: {url}',
    'toast.link': 'Link: {url}',
    'toast.copyFailed': 'Salin otomatis tidak tersedia. Gunakan link yang ditampilkan.'
  },
  en: {
    'meta.title': 'iziForm \u2014 Multilingual Form SaaS',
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
    'common.backToMain': 'Back to main',
    'common.cancel': 'Cancel',
    'common.chooseFile': 'Choose File',
    'lang.label': 'Language',
    'lang.aria': 'Choose display language',
    'controls.display': 'Appearance',
    'controls.displayAria': 'Open appearance settings',
    'controls.theme': 'Theme',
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
    'hero.eyebrow': 'Elegant forms \u2022 Automatic data \u2022 Your own Sheet',
    'hero.title': 'What form do you want to create today?',
    'hero.desc': 'Turn ordinary forms into stylish, elegant forms.<br><span class="hero-desc-next">Data goes straight into your own Google Sheet.</span>',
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
    'categories.statusReady': 'Ready',
    'categories.statusInProgress': 'In Progress',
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
    'custom.loadLight': '1\u20133 business days',
    'custom.complex': 'Complex',
    'custom.complexDesc': 'Deeper form logic/flow and data structure.',
    'custom.complexBorder': 'Scope locked up front & 2 focused revision rounds.',
    'custom.loadComplex': '3\u20135 business days / by slot',
    'custom.bordering': 'Scope boundary',
    'custom.borderNote': 'Changes outside the agreed scope are handled as a separate adjustment.',
    'custom.startSelf': 'Open DIY Custom',
    'custom.preview': 'Preview Form',
    'hr.builderEyebrow': 'HR Builder',
    'hr.builderTitle': 'Make applicants feel <span class="theme-accent-text">comfortable, professional, and more trusted</span>',
    'hr.builderDesc': 'Define job details and requirement limits. Side B automatically reflects fields, badges, and screening questions.',
    'hr.builderOption': 'Open HR Builder',
    'hr.companyName': 'Company name',
    'hr.companyLogo': 'Company logo / photo',
    'hr.logoHint': 'Leave empty to use automatic initials.',
    'hr.logoClear': 'Clear Logo',
    'hr.sideA': 'Portal HR',
    'hr.sideB': 'Candidate Portal',
    'hr.backToPortalHr': 'Back to HR Portal',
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
    'hr.uiTier': 'Plan',
    'hr.uiTemplate.clean01': 'Free \u2014 Neutral',
    'hr.uiTemplate.clean02': 'Free \u2014 Simple Paper',
    'hr.uiTemplate.softDusk': 'Free \u2014 Soft Dusk',
    'hr.uiTemplateSelect': 'Choose UI template',
    'hr.uiPreviewLarge': 'Large preview',
    'hr.uiPreviewLargeTitle': 'UI template preview',
    'hr.uiApplyPortal': 'Apply to candidate portal',
    'hr.uiPreviewTagline': 'The candidate portal follows the selected template.',
    'hr.capabilityFree': 'Free: standard form & basic documents \u2022 no CV autofill or match score \u2022 basic templates \u2022 Indonesian only',
    'hr.capabilityPro': 'Pro: concise CV autofill \u2022 High/Medium/Low match \u2022 structured recap \u2022 Pro templates \u2022 applicant Google Sheet language output (ID/EN/中文)',
    'hr.capabilityBusiness': 'Business: deeper screening \u2022 advanced selection \u2022 all templates including Veilo \u2022 applicant Google Sheet language output (ID/EN/中文)',
    'hr.templateAccess': 'Template access: {plan}',
    'hr.templateLocked': 'This template requires the {plan} plan. Choose that plan to unlock it.',
    'hr.templateLockedOption': 'Locked \u2022 {plan}',
    'hr.uiTemplate.pro01': 'Pro \u2014 Warm Editorial Batik Accent',
    'hr.uiTemplate.pro02': 'Pro \u2014 Crisp Studio Frame',
    'hr.uiTemplate.pro03': 'Pro \u2014 Soft Executive Heritage',
    'hr.uiTemplate.business01': 'Business \u2014 Obsidian Executive',
    'hr.uiTemplate.business02': 'Business \u2014 Ivory & Champagne Atelier',
    'hr.uiTemplate.business03': 'Business \u2014 Nordic Slate & Cobalt',
    'hr.uiTemplate.business04': 'Business \u2014 Veilo',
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
    'portal.cvDropHint': 'or click to choose a file \u2022 automatic auto-fill',
    'portal.cvDropHintFree': 'or click to choose a file \u2022 basic document upload',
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
    'hr.packageFreeSummary': '1 active form \u00B7 50 responses/month \u00B7 HR-owned Google Sheet \u00B7 iziForm watermark.',
    'hr.starterName': 'Pro',
    'hr.packageDraft': 'Package not activated',
    'hr.packageActive': 'Package active',
    'hr.packageActiveTier': 'Active package \u00B7 {plan}',
    'hr.packageSelectedTier': '{plan} \u00B7 Selected',
    'hr.packageSelectedPending': 'Payment pending \u2014 the form recap stays accessible.',
    'hr.packageReady': 'HR form is ready to use',
    'hr.packageChange': 'Change package',
    'hr.packageContinue': 'Continue this package',
    'hr.packageContinueCheckout': 'Continue to HR setup',
    'hr.packageFreeContinue': 'Continue with Free',
    'hr.packageModalEyebrow': 'HR Package Setup',
    'hr.packageModalTitle': '{plan} setup',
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
    'hr.finishingGoogleTitle': 'HR Google account',
    'hr.finishingGoogleNotConnected': 'Not connected. Connect your Google account so HR Sheets can be created and synced automatically.',
    'hr.finishingGoogleRequired': 'Connect your HR Google account first to continue with Free.',
    'hr.finishingReady': 'Ready to Use',
    'hr.finishingDraft': 'Not Finished',
    'hr.finishingPackage': 'Package & payment',
    'hr.finishingPaymentConfirmed': 'Active \u00B7 payment confirmed',
    'hr.finishingPaymentFree': 'Active \u00B7 no payment',
    'hr.finishingPaymentPending': 'Payment pending',
    'hr.finishingPaymentStatus': 'Payment status',
    'hr.finishingRole': 'Position & company',
    'hr.finishingFields': 'Applicant fields',
    'hr.finishingFieldsCount': '{visible} of {total} fields shown \u00B7 {custom} custom fields \u00B7 {required} required',
    'hr.finishingAppearance': 'Template & font',
    'hr.finishingStorage': 'HR storage destination',
    'hr.finishingSheetDetail': '1 HR-owned Google Sheet \u00B7 Candidate Recap, Screening, Details',
    'hr.finishingDriveDetail': 'HR-owned Google Drive \u00B7 CV & cover letter',
    'hr.finishingPreview': 'View Applicant Portal',
    'hr.finishingCopy': 'Copy Form Link',
    'hr.finishingBack': 'Back to HR Settings',
    'hr.finishingNoteDraft': 'Continue the package confirmation to mark it Ready to Use and share the portal link.',
    'hr.finishingFreeTierDesc': 'Free is ready \u2014 the HR form and candidate portal can be used right away.',
    'hr.finishingCopied': 'HR recap and portal link copied.',
    'hr.finishingCopyFailed': 'Clipboard unavailable. Portal link: {url}',
    'hr.finishingSummaryTitle': 'HR Setup Recap',
    'hr.finishingPortalLink': 'Portal link',
    'hr.cardboxAlignment': 'Cardboxes follow {plan} \u00B7 {capability}',
    'hr.sheetIntegrationTitle': 'HR Google Sheet readiness',
    'hr.sheetIntegrationHint': 'Connect your HR Google account. An applicant recap Google Sheet will be created automatically.',
    'hr.sheetAutoActiveTitle': 'Google Sheet Auto Active',
    'hr.googleDisconnect': 'Disconnect / Switch Account',
    'hr.googleConnect': 'Connect Google Account',
    'hr.googleReconnect': 'Reconnect',
    'hr.googleDisconnect': 'Disconnect',
    'hr.googleConnected': 'Connected',
    'hr.googleDisconnected': 'Not connected',
    'hr.googleSessionExpired': 'Session needs refresh',
    'hr.googleClientIdLabel': 'OAuth Client ID (Google Cloud)',
    'hr.googleClientIdHint': 'Needed once for Google OAuth. Save a Client ID from Google Cloud Console (Web application, allow this app origin).',
    'hr.googleClientIdMissing': 'Enter your Google OAuth Client ID first.',
    'hr.googleSdkMissing': 'Google Identity Services is not loaded. Check connection and reload.',
    'hr.googleConnectOk': 'Google account connected: {email}',
    'hr.googleConnectFailed': 'Failed to connect Google account. Check Client ID, origin, and OAuth permissions.',
    'hr.googleConnectFirst': 'Connect the HR Google account first.',
    'hr.googleDisconnectedToast': 'Google account disconnected from this session.',
    'hr.sheetProvision': 'Create / Sync Sheet Automatically',
    'hr.sheetProvisionOk': 'HR Google Sheet created/synced automatically.',
    'hr.sheetAppendOk': 'Applicant data appended to Google Sheet.',
    'hr.sheetAutoReady': 'Connected & Ready to Receive Data',
    'hr.sheetAutoReadyDetail': 'Active sheet: {title}',
    'hr.sheetAutoLinkLabel': 'HR Google Sheet',
    'hr.sheetOpenLink': 'Open Google Sheet',
    'hr.sheetNotCreated': 'Not auto-created yet.',
    'hr.sheetAdvanced': 'Advanced options (Apps Script/Webhook)',
    'hr.sheetEmailLabel': 'HR Google account email',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet endpoint',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'hr.sheetDriveLabel': 'HR Google Drive folder (optional)',
    'hr.sheetOutputLanguageLabel': 'Applicant Google Sheet output language',
    'hr.sheetOutputLanguageId': 'Indonesia (ID)',
    'hr.sheetOutputLanguageEn': 'English (EN)',
    'hr.sheetOutputLanguageZh': '\u4E2D\u6587 (ZH)',
    'hr.sheetOutputLanguageHint': 'Applicant Sheet output language (ID/EN/中文) is available on Pro & Business.',
    'hr.sheetOutputLanguageLocked': 'Available on Pro/Business',
    'hr.sheetTest': 'Test Connection',
    'hr.sheetSave': 'Save Integration',
    'hr.sheetTabsTitle': 'Google Sheet tab structure',
    'hr.sheetTabsHint': 'Columns follow the active package and visible cardboxes. Sheet output labels can use ID/EN/中文 on Pro/Business.',
    'hr.sheetStatusIdle': 'Connect a Google account to activate automatic Google Sheet.',
    'hr.sheetStatusReady': 'Connected \u00B7 {message}',
    'hr.sheetStatusFailed': 'Endpoint saved, but the test failed: {message}',
    'hr.finishingLinkLabel': 'Applicant portal link (ready to share)',
    'hr.finishingLinkHint': 'This link carries position, questions, system language, template, and HR Sheet integration. Applicant Sheet output language follows the package & HR setting.',
    'hr.finishingCopyLink': 'Copy Applicant Link',
    'hr.finishingOpenLink': 'Open Link',
    'hr.finishingLinkReady': 'The link is ready for another tab or device.',
    'hr.finishingLinkCopied': 'Applicant link copied.',
    'hr.finishingLinkCopyFailed': 'Automatic copy failed. Copy the link from the field manually.',
    'hr.packageBadgeDraft': 'Package: not active',
    'hr.packageBadgeActive': '{plan} - Active',
    'hr.tierFreeLabel': 'Free',
    'hr.tierFreeCta': 'Free, Continue',
    'hr.tierProCta': 'Pro',
    'hr.tierBusinessCta': 'Business',
    'hr.tierProNote': 'Please complete the Pro payment so the package is active and the HR form is ready.',
    'hr.tierBusinessNote': 'Please complete the Business payment so the package is active and the HR form is ready.',
    'hr.tierProPaymentCta': 'Pro \u2014 Continue to Payment',
    'hr.tierBusinessPaymentCta': 'Business \u2014 Continue to Payment',
    'hr.templatePaymentRequired': 'The {template} template requires the {plan} package. Please complete the payment to use it.',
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
    'hr.freeBenefit1': '1 Active Form',
    'hr.freeBenefit2': '50 Responses / Month',
    'hr.freeBenefit3': 'Connected to Google Sheet',
    'hr.freeBenefit4': 'iziForm Watermark',
    'hr.proBenefit1': 'Unlimited Responses',
    'hr.proBenefit2': 'Remove iziForm Watermark',
    'hr.proBenefit3': 'Auto-Fill from CV Upload (PDF/DOCX)',
    'hr.proBenefit4': 'Simple Match Result (Good / Fair / Low) & Brief Analysis',
    'hr.businessBenefit1': 'All PRO Features',
    'hr.businessBenefit2': 'Match Percentage Score (%) & Full Candidate Analysis',
    'hr.businessBenefit3': 'Multi-Form / Multi-Project',
    'hr.businessBenefit4': 'Multi-Admin / Team Access',
    'hr.businessBenefit5': 'Automatic Recap & Analytics',
    'hr.businessBenefit6': 'Priority Support',
    'hr.benefitPortal': 'Candidate Portal application enabled',
    'hr.benefitCv': 'PDF CV auto-fill + High/Medium/Low match',
    'hr.benefitSheet': 'Recap in 1 HR Google Sheet + applicant language output (ID/EN/中文)',
    'hr.benefitMultiRole': 'Multi-role & HR team',
    'hr.benefitBusinessTemplate': 'Business career portal template',
    'hr.benefitFilter': 'Flexible recap and filtering + applicant Sheet language output (ID/EN/中文)',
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
    'sync.desc': 'Connect your Google email and Google Sheet webhook. Each submission is sent as JSON directly to each user\u2019s own sheet.',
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
    'sync.hintReady': 'Status: webhook active \u2014 submissions are sent to your Sheet.',
    'sync.hintSimulated': 'Status: webhook empty \u2014 submissions run in local simulation mode.',
    'sync.pasteActive': 'Webhook: active',
    'sync.pasteSimulated': 'Webhook: not set (simulation mode)',
    'sync.headerConnected': 'Google & Sheet connected',
    'sync.headerEmailOnly': 'Google email connected',
    'sync.headerSheetOnly': 'Sheet connected',
    'sync.sendSimulated': 'Webhook is empty \u2014 data is kept as a local simulation.',
    'sync.sendOk': 'JSON data was sent to the Google Sheet webhook.',
    'sync.sendHttpError': 'Failed to send to webhook (HTTP {status}).',
    'sync.sendAuthHint': 'Check Apps Script deploy permissions or reconnect your Google account if the session expired.',
    'sync.sendUnreachable': 'Webhook is unreachable \u2014 check the URL, access permission, or Apps Script CORS.',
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
    'pricing.desc': 'System languages ID/EN/中文 are available on all plans & both sides. Pro/Business add applicant Google Sheet language output. Your data still flows into your own Google Sheet account.',
    'pricing.compactNote': 'Single pass, no subscription \u00B7 Free stays available',
    'pricing.singlePass': 'Single Pass',
    'pricing.promoBadge': 'PROMO NEW LAUNCHING',
    'pricing.singleUse': 'one-time',
    'pricing.perMonth': '/mo',
    'pricing.perForm': '/form',
    'pricing.perProject': '/project',
    'pricing.freeRibbon': 'FREE',
    'pricing.free': 'Free',
    'pricing.freeScope': 'Free / Forever',
    'pricing.forever': '/ forever',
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
    'payment.idr': 'QRIS \u00B7 IDR',
    'payment.usd': 'Global \u00B7 USD',
    'checkout.eyebrow': 'Package checkout',
    'checkout.title': 'Payment checkout',
    'checkout.desc': 'Review the package summary, choose your currency, then complete payment with the matching method.',
    'checkout.webDesc': 'Continue Global / USD payment through a secure checkout page.',
    'checkout.webCta': 'Continue to Web ($)',
    'checkout.cardName': 'Name on card',
    'checkout.cardNamePlaceholder': 'Name as on card',
    'checkout.cardEmail': 'Billing email',
    'checkout.cardEmailPlaceholder': 'billing@email.com',
    'toast.paymentMethod': 'Payment currency: {name}',
    'toast.checkoutWebOpened': '{plan} checkout ({currency}) opened.',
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
    'support.paymentLabel': 'Choose a support method',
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
    'faq.a4': 'Yes. Applicant Google Sheet output language (ID/EN/中文) is available on Pro and Business plans.',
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
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia \u2022 Talent Acquisition 2026',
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
    'footer.copy': '© 2026 made by iziForm for trusted form.',
    'modal.eyebrow': 'Account & Sheet settings',
    'modal.title': 'Connect your Google Sheet',
    'modal.desc': 'Fill in your Google email, form link, and Apps Script webhook. Submission data is sent to this webhook.',
    'modal.save': 'Save settings',
    'modal.resetSheet': 'Disconnect / Reset Sheet',
    'success.title': 'Form submitted!',
    'success.desc': 'The respondent\u2019s JSON payload is sent to the Google Sheet webhook you saved. If the webhook is empty, it stays a local simulation.',
    'success.summary': 'Summary data:',
    'success.respondent': 'Respondent: {name} \u2022 Form: {form}',
    'success.sending': 'Sync status: preparing payload...',
    'success.statusPrefix': 'Sync status: ',
    'success.applicantLink': 'Form link: {url}',
    'success.sent': 'Sent',
    'success.simulated': 'Simulation',
    'success.failed': 'Failed',
    'qris.supportButton': 'Support Us',
    'support.topEyebrow': 'Support iziForm',
    'support.topTitle': 'If iziForm helps your work, your small support means a lot to us.',
    'support.topDesc': 'We want iziForm to stay light, clean, and always growing. Your support helps us care for this product with heart.',
    'support.topCta': 'Support iziForm',
    'support.flowLabel': 'How support works',
    'support.flow1': 'Pick the support option that feels most comfortable for you.',
    'support.flow2': 'Complete your support through the secure link available.',
    'support.flow3': 'We use your support to maintain, improve, and grow iziForm.',
    'support.historyLabel': 'Creation history',
    'support.historyForms': 'Forms created',
    'support.historySheets': 'HR sheets ready',
    'support.historyLast': 'Latest activity',
    'support.historyEmpty': 'No activity yet',
    'support.storyLabel': 'A little story from us',
    'support.storyBody': "<p>Honestly, iziForm didn\u2019t start from some grand idea.</p><p>It started from a small annoyance that kept piling up: mainstream forms, questions that went in circles, and simple data that somehow became a hassle to manage.</p><p>We kept thinking\u2014why can\u2019t forms feel nicer to use? Something clean and calm when you open it, so people don\u2019t dread filling it out. And behind it, the form owner still has full control of their own data\u2014not handed off somewhere else, not buried in complicated settings.</p><p>To us, iziForm isn\u2019t just about boxes to fill in. It\u2019s about respecting the time of the person filling it out, and respecting the work of the person who built it. So respondents don\u2019t feel interrogated, and creators don\u2019t feel like they\u2019re fighting their own tools.</p><p>That\u2019s where we learned something important about how we work.</p><p>For us, professionalism is about responsibility. If we say we can do it, we do our best to make it happen. If something\u2019s missing, we fix it. And when it comes to trust, there are real people behind the data you entrust to us\u2014so we take it seriously and hold ourselves accountable.</p><p>If this little product helps your day\u2014for work, for your business, for an event, or just collecting answers from friends\u2014that\u2019s already more than enough for us.</p><p>And if you want to support us, no matter how small\u2014by sharing iziForm with a friend, giving feedback, or simply continuing to use it\u2014that truly fuels us to keep caring for it, adding what\u2019s missing, and fixing what still doesn\u2019t feel right.</p><p>Thanks for stopping by and for using iziForm. We\u2019re really happy to be part of your day in this small way.</p>",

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
    'toast.settingsSavedWebhook': 'Settings saved. Webhook active \u2014 data is sent on submit.',
    'toast.settingsSavedSim': 'Settings saved. Webhook empty \u2014 submissions stay in simulation mode.',
    'toast.backDashboard': 'Back to the category dashboard',
    'toast.sheetReset': 'Google Sheet connection reset. Fill it in again when ready to connect.',
    'toast.switchCategory': 'Switched to category: {name}',
    'toast.simulationStarted': 'Simulation mode is on \u2014 sample data is prefilled.',
    'toast.simulationFinished': 'Simulation finished. Check the delivery summary.',
    'toast.pdfReading': 'Reading CV PDF text in your browser...',
    'toast.pdfAutofilled': 'CV read. Applicant details were autofilled.',
    'toast.pdfUnreadable': 'PDF text could not be read. Please fill in the details manually.',
    'toast.pdfError': 'The PDF could not be processed. Please fill in the details manually.',
    'toast.cvRequired': 'A PDF CV is required before continuing.',
    'toast.required': 'This field is required',
    'toast.requiredFieldsMissing': 'Complete the required fields before submitting',
    'toast.hrFreeMode': 'Free basic mode enabled \u2014 Neutral template selected.',
    'toast.hrPackageSelected': '{plan} selected \u2014 continue payment from the recap.',
    'toast.hrPackageCancelled': '{plan} cancelled \u2014 switched back to Free.',
    'toast.hrFreeFinishingConfirmed': 'Free confirmed \u2014 the HR form is ready to use.',
    'toast.hrPackageConfirmed': '{plan} is active. The HR form is ready to use.',
    'toast.theme': 'UI theme changed: {name}',
    'toast.font': 'Active font: {name}',
    'toast.language': 'Language changed: {name}',
    'toast.languageLocked': 'System languages ID/EN/中文 are available.',
    'toast.copied': 'Link copied: {url}',
    'toast.link': 'Link: {url}',
    'toast.copyFailed': 'Auto-copy is unavailable. Use the displayed link instead.'
  },
  zh: {
    'meta.title': 'iziForm \u2014 \u591A\u8BED\u8A00 SaaS \u8868\u5355',
    'brand.tier': 'SaaS \u5DE5\u4F5C\u5BA4',
    'nav.aria': '\u4E3B\u5BFC\u822A',
    'nav.categories': '\u5206\u7C7B',
    'nav.security': '\u6570\u636E\u5B89\u5168',
    'nav.how': '\u4F7F\u7528\u65B9\u5F0F',
    'nav.demo': '\u6F14\u793A',
    'nav.pricing': '\u4EF7\u683C',
    'nav.faq': '\u5E38\u89C1\u95EE\u9898',
    'panel.back': '\u8FD4\u56DE\u5206\u7C7B',
    'panel.demoDesc': '\u9009\u62E9\u4E0B\u65B9\u4EA4\u4E92\u6D41\u7A0B\uFF0C\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u4F53\u9A8C\u8868\u5355\uFF0C\u4E0D\u4F1A\u66F4\u6539\u60A8\u7684 Sheet \u8BBE\u7F6E\u3002',
    'header.settings': 'Sheet \u8BBE\u7F6E',
    'common.copy': '\u590D\u5236',
    'common.copyLink': '\u590D\u5236\u94FE\u63A5',
    'common.close': '\u5173\u95ED',
    'common.backToMain': '\u8FD4\u56DE\u4E3B\u9875',
    'common.cancel': '\u53D6\u6D88',
    'common.chooseFile': '\u9009\u62E9\u6587\u4EF6',
    'lang.label': '\u8BED\u8A00',
    'lang.aria': '\u9009\u62E9\u663E\u793A\u8BED\u8A00',
    'lang.note': '',
    'controls.display': '\u5916\u89C2',
    'controls.displayAria': '\u6253\u5F00\u5916\u89C2\u8BBE\u7F6E',
    'controls.theme': '\u4E3B\u9898',
    'controls.font': '\u5B57\u4F53',
    'controls.fontAria': '\u9009\u62E9\u663E\u793A\u5B57\u4F53',
    'theme.silicon': 'Silicon Clean',
    'theme.midnight': 'Midnight Gold',
    'theme.cyber': 'Cyber Neo',
    'theme.terracotta': 'Terracotta',
    'font.jakarta': 'Jakarta Sans\uFF08\u73B0\u4EE3\uFF09',
    'font.outfit': 'Outfit\uFF08\u79D1\u6280\u611F\uFF09',
    'font.space': 'Space Grotesk\uFF08\u6F6E\u6D41\uFF09',
    'font.playfair': 'Playfair\uFF08\u4F18\u96C5\u886C\u7EBF\uFF09',
    'hero.eyebrow': '\u7CBE\u81F4\u8868\u5355 \u2022 \u81EA\u52A8\u6570\u636E \u2022 \u60A8\u81EA\u5DF1\u7684 Sheet',
    'hero.title': '\u4ECA\u5929\u60F3\u521B\u5EFA\u4EC0\u4E48\u8868\u5355\uFF1F',
    'hero.desc': '\u5C06\u666E\u901A\u7684\u8868\u5355\u53D8\u6210\u5177\u6709\u98CE\u683C\u4E14\u4F18\u96C5\u7684\u8868\u5355\u3002<br><span class="hero-desc-next">\u6570\u636E\u76F4\u63A5\u8FDB\u5165\u60A8\u81EA\u5DF1\u7684 Google Sheet\u3002</span>',
    'hero.choose': '\u9009\u62E9\u5206\u7C7B',
    'hero.connect': '\u8FDE\u63A5 Sheet',
    'hero.proofCategories': '<b>7</b> \u4E2A\u73B0\u6210\u5206\u7C7B',
    'hero.proofInputs': '<b>7</b> \u79CD\u4EA4\u4E92\u8F93\u5165\u7C7B\u578B',
    'hero.proofThemes': '<b>4</b> \u5957\u9AD8\u7EA7\u4E3B\u9898',
    'hero.livePreview': '\u5B9E\u65F6\u9884\u89C8',
    'hero.previewKicker': '\u62DB\u8058\u4E0E\u804C\u4F4D\u7533\u8BF7',
    'hero.previewQuestion': '\u60A8\u7684\u5168\u540D\u662F\u4EC0\u4E48\uFF1F',
    'hero.previewAnswer': 'Nadia Utami',
    'hero.previewOptionA': '<b>A</b> \u5168\u6808\u8D1F\u8D23\u4EBA',
    'hero.previewOptionB': '<b>B</b> HR \u4EBA\u624D\u8D1F\u8D23\u4EBA',
    'hero.previewOptionC': '<b>C</b> \u589E\u957F\u8D1F\u8D23\u4EBA',
    'hero.previewSaved': '\u5DF2\u81EA\u52A8\u4FDD\u5B58',
    'hero.chipInteractive': '\u4EA4\u4E92\u5F0F',
    'hero.chipSheet': 'Google Sheet',
    'categories.eyebrow': '\u9009\u62E9\u5206\u7C7B',
    'categories.statusReady': 'Ready',
    'categories.statusInProgress': '\u8FDB\u884C\u4E2D',
    'categories.title': '\u4E00\u4E2A\u5206\u7C7B\uFF0C\u4E00\u4E2A\u5B8C\u6574\u7684\u8868\u5355\u6D41\u7A0B\u3002',
    'categories.desc': '\u70B9\u51FB\u5361\u7247\u5373\u53EF\u6253\u5F00\u8868\u5355\u5E76\u8FDB\u5165\u5BF9\u5E94\u6D41\u7A0B\uFF0C\u5305\u542B\u201C\u81EA\u5B9A\u4E49\u201D\u5206\u7C7B\u3002',
    'categories.open': '\u6253\u5F00\u8868\u5355',
    'pricing.startFrom': '\u8D77\u4EF7',
    'custom.eyebrow': '\u81EA\u5B9A\u4E49\u8DEF\u5F84',
    'custom.title': '\u9009\u62E9\u9002\u5408\u60A8\u7684\u81EA\u5B9A\u4E49\u65B9\u5F0F\u3002',
    'custom.desc': 'DIY \u81EA\u5B9A\u4E49\u7531\u7528\u6237\u81EA\u884C\u5B8C\u6210\uFF1B\u5B9A\u5236\u9700\u6C42\u4ECE\u4E00\u5F00\u59CB\u5C31\u9501\u5B9A\u8303\u56F4\u548C\u5DE5\u4F5C\u91CF\u4F30\u7B97\u3002',
    'custom.options': '\u67E5\u770B\u81EA\u5B9A\u4E49\u9009\u9879',
    'custom.selfLabel': 'DIY \u81EA\u5B9A\u4E49',
    'custom.selfTitle': '\u7531\u7528\u6237\u81EA\u884C\u5B8C\u6210',
    'custom.selfDesc': '\u9009\u62E9\u57FA\u7840\u7EA7\u522B\u6216\u66F4\u4E30\u5BCC\u7684\u81EA\u52A9\u80FD\u529B\uFF0C\u65E0\u9700\u7B49\u5F85\u56E2\u961F\u3002',
    'custom.free': '\u514D\u8D39\uFF08\u57FA\u7840\uFF09',
    'custom.selfFreeDesc': '\u6807\u51C6\u5B57\u6BB5\u30011 \u4E2A\u6D3B\u8DC3\u8868\u5355\u3001\u6BCF\u6708 50 \u4EFD\u56DE\u590D\u3002',
    'custom.paid': '\u4ED8\u8D39',
    'custom.selfPaidDesc': '\u66F4\u591A\u5B57\u6BB5\u3001\u66F4\u5927\u5BB9\u91CF\u548C\u81EA\u52A9\u54C1\u724C\u9009\u9879\u3002',
    'custom.requestLabel': '\u5B9A\u5236\u9700\u6C42',
    'custom.requestTitle': '\u4EC5\u4ED8\u8D39\uFF0C\u4ECE\u4E00\u5F00\u59CB\u9501\u5B9A\u8303\u56F4',
    'custom.requestDesc': '\u9002\u5408\u9700\u8981\u7279\u5B9A\u6D41\u7A0B\u3001\u590D\u6742\u903B\u8F91\u6216\u56E2\u961F\u534F\u52A9\u7684\u573A\u666F\u3002',
    'custom.light': '\u8F7B\u91CF',
    'custom.lightDesc': '\u7B80\u5355\u5E03\u5C40\u3001\u6807\u51C6\u5B57\u6BB5\u3001\u8FDE\u63A5 Google Sheet\u3002',
    'custom.lightBorder': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355\u3001\u6807\u51C6\u5B57\u6BB5\u3001\u65E0\u590D\u6742\u903B\u8F91\u3002',
    'custom.load': '\u5DE5\u4F5C\u91CF',
    'custom.loadLight': '1\u20133 \u5C0F\u65F6',
    'custom.complex': '\u590D\u6742 / \u9AD8\u7EA7',
    'custom.complexDesc': '\u591A\u6B65\u9AA4\u903B\u8F91\u3001\u5206\u652F/\u6821\u9A8C\u3001\u81EA\u5B9A\u4E49\u8BBE\u8BA1\u3002',
    'custom.complexBorder': '\u590D\u6742\u903B\u8F91\u3001\u591A\u6B65\u9AA4\u3001\u8D85\u8FC7 2 \u4E2A\u6D3B\u8DC3\u8868\u5355\u3002',
    'custom.loadComplex': '3\u20135 \u4E2A\u5DE5\u4F5C\u65E5 / \u6309\u8303\u56F4',
    'custom.bordering': '\u8FB9\u754C\u8BF4\u660E',
    'custom.borderNote': '\u8D85\u51FA\u8303\u56F4\u7684\u9700\u6C42\u5C06\u91CD\u65B0\u8BC4\u4F30\u4E3A\u65B0\u7684\u5B9A\u5236\u62A5\u4EF7\u3002',
    'custom.startSelf': '\u5F00\u59CB DIY',
    'custom.preview': '\u9884\u89C8\u9700\u6C42\u8868\u5355',
    'hr.builderEyebrow': 'HR \u6784\u5EFA\u5668',
    'hr.builderTitle': '\u8BA9\u5E94\u8058\u8005\u611F\u5230<span class="theme-accent-text">\u8212\u9002\u3001\u4E13\u4E1A，\u66F4\u503C\u5F97\u4FE1\u8D56</span>',
    'hr.builderDesc': 'HR \u9009\u62E9\u5C97\u4F4D\u6A21\u677F\u3001\u7F16\u8F91\u5B57\u6BB5\uFF0C\u5E76\u5728\u7533\u8BF7\u4EBA\u770B\u5230\u8868\u5355\u524D\u9884\u89C8\u3002',
    'hr.builderOption': '\u6253\u5F00 HR \u6784\u5EFA\u5668',
    'hr.companyName': '\u516C\u53F8 / \u54C1\u724C\u540D\u79F0',
    'hr.companyLogo': '\u516C\u53F8 Logo / \u56FE\u7247',
    'hr.logoHint': '\u652F\u6301 logo \u6216\u56FE\u7247\u6587\u4EF6\u3002',
    'hr.logoClear': '\u79FB\u9664 Logo',
    'hr.sideA': 'Portal HR',
    'hr.sideB': '\u5019\u9009\u4EBA\u95E8\u6237',
    'hr.backToPortalHr': '\u8FD4\u56DE HR \u95E8\u6237',
    'hr.companyPresetLabel': '\u4F7F\u7528\u516C\u53F8\u9884\u8BBE',
    'hr.block.identity': '1. \u516C\u53F8\u8EAB\u4EFD',
    'hr.block.overview': '2. \u804C\u4F4D\u6982\u89C8',
    'hr.block.requirement': '3. \u5C97\u4F4D\u8981\u6C42',
    'hr.block.qualification': '4. \u8D44\u683C\u8981\u6C42',
    'hr.block.screening': '5. \u7B5B\u9009\u4E0E\u95EE\u9898',
    'hr.block.benefit': '6. \u798F\u5229 / \u589E\u503C\u9879',
    'hr.block.cardbox': '7. \u5019\u9009\u4EBA\u53EF\u89C1 Cardbox',
    'hr.industry': '\u884C\u4E1A / \u9886\u57DF',
    'hr.description': '\u516C\u53F8\u7B80\u4ECB',
    'hr.website': '\u516C\u53F8\u7F51\u7AD9',
    'hr.banner': 'Banner',
    'hr.bannerHint': '\u53EF\u9009\u6A2A\u5E45\u56FE\u7247\uFF0C\u7528\u4E8E Portal Kandidat \u9876\u90E8\u3002',
    'hr.bannerClear': '\u79FB\u9664 Banner',
    'hr.uploadDragLogo': '\u62D6\u62FD Logo \u5230\u6B64\u5904',
    'hr.uploadDragBanner': '\u62D6\u62FD Banner \u5230\u6B64\u5904',
    'hr.uploadOrBrowse': '\u6216\u70B9\u51FB\u9009\u62E9\u6587\u4EF6',
    'hr.uploadInvalidType': '\u8BF7\u4F7F\u7528 PNG\u3001JPG\u3001WEBP \u6216 SVG \u56FE\u7247\u3002',
    'hr.uploadTooLarge': '\u56FE\u7247\u8FC7\u5927\uFF0C\u6700\u5927 {size} MB\u3002',
    'hr.uploadReadError': '\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u91CD\u8BD5\u3002',
    'hr.identityItemsTitle': '\u81EA\u5B9A\u4E49\u516C\u53F8\u8EAB\u4EFD / \u804C\u4F4D\u8BE6\u60C5\u9879',
    'hr.identityItemsHint': '\u6DFB\u52A0\u989D\u5916\u4FE1\u606F\u4F9B HR \u4F7F\u7528\u3002\u82E5\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u5C06\u4E0D\u4F1A\u663E\u793A\u7ED9\u5019\u9009\u4EBA\u3002',
    'hr.identityItemLabel': '\u6807\u7B7E / \u95EE\u9898',
    'hr.identityItemValue': '\u5185\u5BB9 / \u7B54\u6848',
    'hr.identityItemNew': '\u65B0\u9879\u76EE',
    'hr.identityItemAdd': '\u6DFB\u52A0\u9879\u76EE',
    'hr.identityItemRemove': '\u79FB\u9664\u9879\u76EE',
    'hr.identityItemsEmpty': '\u6682\u65E0\u81EA\u5B9A\u4E49\u9879\u76EE\u3002',
    'hr.roleSummary': '\u804C\u4F4D\u6982\u89C8',
    'hr.responsibilities': '\u4E3B\u8981\u804C\u8D23',
    'hr.jobType': '\u5DE5\u4F5C\u7C7B\u578B',
    'hr.jobTypeFullTime': '\u5168\u804C',
    'hr.jobTypeContract': '\u5408\u540C\u5236',
    'hr.jobTypeInternship': '\u5B9E\u4E60',
    'hr.jobTypeHybrid': '\u6DF7\u5408\u529E\u516C',
    'hr.jobTypeOnsite': '\u5230\u5C97\u529E\u516C',
    'hr.jobTypePartTime': '\u517C\u804C',
    'hr.jobTypeFreelance': '\u81EA\u7531\u804C\u4E1A',
    'hr.jobTypeRemote': '\u8FDC\u7A0B',
    'hr.mustHave': '\u5FC5\u5907\u6761\u4EF6',
    'hr.qualification': '\u5B66\u5386\u8981\u6C42',
    'hr.certification': '\u8BC1\u4E66',
    'hr.plusPoints': '\u52A0\u5206\u9879',
    'hr.matchThreshold': '\u6700\u4F4E\u5339\u914D\u5206',
    'hr.uiTemplateLabel': 'HR \u53EF\u9009 UI \u6A21\u677F',
    'hr.uiPreviewLabel': '\u5B9E\u65F6\u9884\u89C8',
    'hr.uiTier': '\u5957\u9910',
    'hr.uiTemplate.clean01': 'Free \u2014 \u7B80\u6D01',
    'hr.uiTemplate.clean02': 'Free \u2014 \u7B80\u7EA6\u7EB8\u611F',
    'hr.uiTemplate.softDusk': 'Free \u2014 \u67D4\u548C\u66AE\u8272',
    'hr.uiTemplateSelect': '\u4E3A\u5019\u9009\u4EBA\u95E8\u6237\u9009\u62E9\u6B64\u6A21\u677F',
    'hr.uiPreviewLarge': '\u653E\u5927\u9884\u89C8',
    'hr.uiPreviewLargeTitle': '\u5019\u9009\u4EBA\u6A21\u677F\u9884\u89C8',
    'hr.uiApplyPortal': '\u5E94\u7528\u5230\u5019\u9009\u4EBA\u95E8\u6237',
    'hr.uiPreviewTagline': '\u4E3A\u5019\u9009\u4EBA\u6253\u9020\u4E13\u4E1A\u95E8\u6237\u9884\u89C8\u3002',
    'hr.capabilityFree': 'Free\uFF1A\u804C\u4F4D\u6458\u8981 \u2022 \u57FA\u7840\u5019\u9009\u4EBA\u5B57\u6BB5 \u2022 \u65E0\u81EA\u52A8\u5339\u914D \u2022 \u57FA\u7840\u4E3B\u9898',
    'hr.capabilityPro': 'Pro\uFF1A\u7B80\u5386\u81EA\u52A8\u586B\u5145 \u2022 \u9AD8/\u4E2D/\u4F4E\u5339\u914D \u2022 \u7ED3\u6784\u5316\u6C47\u603B \u2022 Pro \u6A21\u677F \u2022 \u5019\u9009\u4EBA Google Sheet \u8BED\u8A00\u8F93\u51FA (ID/EN/\u4E2D\u6587)',
    'hr.capabilityBusiness': 'Business\uFF1A\u6DF1\u5EA6\u7B5B\u9009 \u2022 \u8FDB\u9636\u9009\u62D4 \u2022 \u5168\u90E8\u6A21\u677F\u542B Veilo \u2022 \u5019\u9009\u4EBA Google Sheet \u8BED\u8A00\u8F93\u51FA (ID/EN/\u4E2D\u6587)',
    'hr.templateAccess': '\u5F53\u524D\u5957\u9910\u53EF\u7528\u6A21\u677F\uFF1A{plan}',
    'hr.templateLocked': '{plan} \u6A21\u677F\u3002\u8BF7\u9009\u62E9 {plan} \u6216\u4FDD\u6301\u5F53\u524D\u5957\u9910\uFF0C\u7136\u540E\u7EE7\u7EED\u7ED3\u8D26\u3002',
    'hr.templateLockedOption': '\u5DF2\u9501\u5B9A \u2022 {plan}',
    'hr.uiTemplate.pro01': 'Pro \u2014 \u6E29\u6696\u7F16\u8F91\u98CE',
    'hr.uiTemplate.pro02': 'Pro \u2014 \u5DE5\u4F5C\u5BA4\u8FB9\u6846',
    'hr.uiTemplate.pro03': 'Pro \u2014 \u67D4\u548C\u9AD8\u7BA1\u98CE',
    'hr.uiTemplate.business01': 'Business \u2014 \u9ED1\u66DC\u77F3\u9AD8\u7BA1',
    'hr.uiTemplate.business02': 'Business \u2014 \u8C61\u7259\u9999\u69DF',
    'hr.uiTemplate.business03': 'Business \u2014 \u5317\u6B27\u94B4\u84DD',
    'hr.uiTemplate.business04': 'Business \u2014 Veilo',
    'hr.veiloLineOne': 'Veilo',
    'hr.veiloLineTwo': '\u7B80\u6D01\u3001\u6709\u54C1\u4F4D\u7684\u4F18\u96C5\u3002',
    'hr.veiloLineThree': '\u5B89\u9759\u3001\u4ECE\u5BB9\u5730\u5448\u73B0\u3002',
    'hr.fontPairLabel': '\u8BE5\u6A21\u677F\u7684\u5B57\u4F53\u642D\u914D',
    'hr.fontPairHeritage': 'Heritage Serif',
    'hr.fontPairExecutive': 'Executive Clean',
    'hr.fontPairEditorial': 'Editorial Serif',
    'hr.fontPairStudio': 'Studio Grotesk',
    'hr.fontPairTemplate': '\u8DDF\u968F\u6A21\u677F\uFF08\u9ED8\u8BA4\uFF09',
    'hr.fontPair.editorial': 'Editorial Serif',
    'hr.fontPair.studio': 'Studio Sans',
    'hr.fontPair.executive': 'Executive Serif',
    'hr.fontPair.heritage': 'Heritage Serif',
    'hr.fontPairLocked': '\u8BF7\u5148\u89E3\u9501\u6B64\u6A21\u677F\u3002',
    'portal.applyNow': '\u7ACB\u5373\u7533\u8BF7\u8BE5\u804C\u4F4D',
    'portal.aboutCompany': '\u5173\u4E8E\u516C\u53F8',
    'portal.jobOverview': '\u804C\u4F4D\u6982\u89C8',
    'portal.jobInfoBlockTitle': '\u804C\u4F4D\u4FE1\u606F\u4E0E\u4EFB\u804C\u8D44\u683C',
    'portal.jobFactsTitle': '\u804C\u4F4D\u57FA\u672C\u4FE1\u606F',
    'portal.qualificationFactsTitle': '\u4EFB\u804C\u8D44\u683C',
    'portal.requirements': '\u5C97\u4F4D\u8981\u6C42',
    'portal.qualifications': '\u8D44\u683C\u8981\u6C42',
    'portal.industryLabel': '\u884C\u4E1A',
    'portal.websiteLabel': '\u7F51\u7AD9',
    'portal.responsibilitiesLabel': '\u804C\u8D23',
    'portal.jobTypeLabel': '\u5DE5\u4F5C\u7C7B\u578B',
    'portal.mustHaveLabel': '\u5FC5\u5907\u6761\u4EF6',
    'portal.educationLabel': '\u5B66\u5386',
    'portal.certificationLabel': '\u8BC1\u4E66',
    'portal.plusPointsLabel': '\u52A0\u5206\u9879',
    'portal.cvDropTitle': '\u5C06 PDF \u7B80\u5386\u62D6\u5230\u6B64\u5904\u6216\u6D4F\u89C8',
    'portal.cvDropHint': '\u652F\u6301\u6587\u4EF6 \u2022 \u53EF\u7C98\u8D34\u94FE\u63A5',
    'portal.cvDropHintFree': '\u652F\u6301\u6587\u4EF6 \u2022 \u57FA\u7840\u6A21\u5F0F',
    'portal.cvDragActive': '\u677E\u5F00\u5373\u53EF\u9644\u52A0 PDF',
    'portal.applicationPanel': '\u7533\u8BF7\u9762\u677F',
    'portal.companyLabel': '\u62DB\u8058\u516C\u53F8',
    'portal.companyProfile': '\u516C\u53F8\u7B80\u4ECB',
    'portal.positionApplied': '\u7533\u8BF7\u804C\u4F4D',
    'portal.workLocation': '\u5DE5\u4F5C\u5730\u70B9 / \u5B89\u6392',
    'hr.templateLabel': '\u4ECE\u6A21\u677F\u5F00\u59CB',
    'hr.templateTech': '\u6280\u672F',
    'hr.templatePeople': 'HR / \u4EBA\u624D',
    'hr.templateGrowth': '\u589E\u957F',
    'hr.templateCustom': '\u81EA\u5B9A\u4E49',
    'hr.position': '\u804C\u4F4D\u540D\u79F0',
    'hr.location': '\u5730\u70B9 / \u5DE5\u4F5C\u6A21\u5F0F',
    'hr.minYears': '\u6700\u4F4E\u5DE5\u4F5C\u5E74\u9650',
    'hr.skills': '\u5FC5\u5907\u6280\u80FD / \u5DE5\u5177',
    'hr.education': '\u5B66\u5386 / \u8BC1\u4E66 / \u4F5C\u54C1\u96C6',
    'hr.salary': '\u85AA\u8D44\u8303\u56F4',
    'hr.notice': '\u5230\u5C97\u65F6\u95F4',
    'hr.screening': '\u7B5B\u9009\u95EE\u9898',
    'hr.previewTitle': 'HR Google Sheet \u9884\u89C8',
    'hr.previewDesc': '\u663E\u793A HR \u5C06\u5728 Google Sheet \u4E2D\u770B\u5230\u7684\u6C47\u603B\u7ED3\u6784\u3002',
    'hr.sheetColumns': '\u5217',
    'hr.statusLabel': '\u5019\u9009\u4EBA\u72B6\u6001',
    'hr.statusNew': '\u65B0\u5019\u9009\u4EBA',
    'hr.statusShortlist': '\u5165\u56F4 / \u7EE7\u7EED\u7B5B\u9009',
    'hr.statusInterview': '\u9762\u8BD5\u9636\u6BB5',
    'hr.statusAccepted': '\u5DF2\u5F55\u7528',
    'hr.statusRejected': '\u672A\u901A\u8FC7',
    'hr.matchStatus': '\u5339\u914D\u72B6\u6001',
    'hr.statusHint': '\u7528\u4E8E\u8BC4\u4F30\u5019\u9009\u4EBA\u662F\u5426\u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\u7684\u7B80\u6D01\u53C2\u8003\u3002',
    'hr.recapGuideTitle': '\u6C47\u603B\u6307\u5357',
    'hr.recapGuideHint': '\u7406\u89E3\u6BCF\u5217\u542B\u4E49\u53CA\u6570\u636E\u6765\u6E90\u3002\u82E5\u5C1A\u65E0\u6570\u636E\u5219\u663E\u793A\u201C-\u201D\u3002',
    'hr.colCandidateHint': '\u5019\u9009\u4EBA\u5728 B \u7AEF\u586B\u5199\u7684\u8EAB\u4EFD\u548C\u8054\u7CFB\u4FE1\u606F\u3002',
    'hr.matchStatusHint': '\u57FA\u4E8E\u5C97\u4F4D\u8981\u6C42\u7684\u7B80\u5386\u5339\u914D\u5EA6\u53CA\u72B6\u6001\u6458\u8981\u3002',
    'hr.colSelectionHint': 'HR \u505A\u51FA\u51B3\u5B9A\u524D\u4F7F\u7528\u7684\u7B5B\u9009\u7B54\u6848\u548C\u5907\u6CE8\u3002',
    'hr.colBenefitHint': 'HR \u6DFB\u52A0\u7684\u798F\u5229\u3001\u4EAE\u70B9\u6216\u989D\u5916\u4FE1\u606F\u3002',
    'hr.colCustomHint': 'HR \u6DFB\u52A0\u7684\u81EA\u5B9A\u4E49\u5B57\u6BB5\uFF0C\u586B\u5199\u5728 B \u7AEF\u3002',
    'hr.colDocumentsHint': '\u5019\u9009\u4EBA\u9644\u52A0\u7684\u7B80\u5386\u3001\u4F5C\u54C1\u96C6\u6216 Google Drive \u94FE\u63A5\u3002',
    'hr.colScreeningDetail': '\u7B5B\u9009\u8BE6\u60C5',
    'hr.colScreeningDetailHint': 'Business \u5957\u9910\u7684\u989D\u5916\u7B5B\u9009\u548C\u8FDB\u9636\u9009\u62D4\u5907\u6CE8\u3002',
    'hr.noCandidateHint': 'B \u7AEF\u5019\u9009\u4EBA\u63D0\u4EA4\u540E\u5C06\u5728\u6B64\u663E\u793A\u3002',
    'hr.noCandidateForStatus': '\u6682\u65E0\u72B6\u6001\u4E3A\u201C{status}\u201D\u7684\u5019\u9009\u4EBA\u3002',
    'hr.priceDesc': '\u5355\u6B21\u804C\u4F4D\u542F\u7528 + \u7ED3\u6784\u5316\u8F93\u51FA',
    'hr.comingSoon': '\u5373\u5C06\u63A8\u51FA',
    'hr.accordionJobDetails': '\u804C\u4F4D\u8BE6\u60C5\u4E0E\u516C\u53F8\u7B80\u4ECB',
    'hr.accordionFormSettings': '\u8868\u5355\u4E0E\u5019\u9009\u4EBA\u6587\u6863\u8BBE\u7F6E',
    'hr.accordionUiTemplate': 'UI\u3001\u5B57\u4F53\u4E0E\u6A21\u677F\u5916\u89C2',
    'hr.packageFreeChip': '\u514D\u8D39\u5165\u95E8\uFF0C\u53EF\u968F\u65F6\u5347\u7EA7',
    'hr.packageFreeSwitch': '\u5207\u6362\u5230 Free',
    'hr.packageSelect': '\u9009\u62E9',
    'hr.packageSelected': '\u5DF2\u9009\u62E9',
    'hr.packageFreeSummary': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355 \u00B7 \u6BCF\u6708 50 \u4EFD\u56DE\u590D \u00B7 \u57FA\u7840 HR Google Sheet \u00B7 iziForm \u54C1\u724C',
    'hr.packageSelectedHint': '\u8BF7\u7EE7\u7EED\u5230\u652F\u4ED8\u6B65\u9AA4\u4EE5\u5B8C\u6210\u5957\u9910\u542F\u7528\u3002',
    'hr.packageDraft': '\u8349\u7A3F\u5957\u9910',
    'hr.packageActive': '\u5F53\u524D\u5957\u9910',
    'hr.packageActiveTier': '\u5F53\u524D\u5957\u9910 \u00B7 {plan}',
    'hr.packageSelectedTier': '{plan} \u5957\u9910 \u00B7 \u5DF2\u9009\u62E9',
    'hr.packageSelectedPending': '\u5DF2\u9009\u62E9 \u2014 \u8BF7\u5148\u5B8C\u6210\u652F\u4ED8\u4EE5\u4F7F\u7528',
    'hr.packageReady': 'HR \u8868\u5355\u51C6\u5907\u53D1\u5E03',
    'hr.packageChange': '\u66F4\u6539\u5957\u9910',
    'hr.packageContinue': '\u4FDD\u5B58\u5E76\u9884\u89C8\u8868\u5355',
    'hr.packageContinueCheckout': '\u524D\u5F80\u652F\u4ED8\u5E76\u6253\u5F00 Portal HR',
    'hr.packageFreeContinue': '\u7EE7\u7EED\u4F7F\u7528\u514D\u8D39\u7248',
    'hr.packageModalEyebrow': 'HR \u5957\u9910\u542F\u7528',
    'hr.packageModalTitle': '\u8BBE\u7F6E {plan}',
    'hr.packageModalDesc': '\u586B\u5199 HR \u6570\u636E\u5E76\u786E\u8BA4\u5B58\u50A8\uFF0C\u4EE5\u4FBF\u5019\u9009\u4EBA\u56DE\u590D\u8FDB\u5165\u60A8\u7684 Google Sheet\u3002',
    'hr.packageCompany': '\u516C\u53F8 / \u54C1\u724C\u540D\u79F0',
    'hr.packageCompanyPlaceholder': '\u4F7F\u7528 HR \u8BBE\u7F6E\u4E2D\u7684\u516C\u53F8\u540D\u79F0\u6216\u624B\u52A8\u586B\u5199',
    'hr.packageEmail': '\u90AE\u7BB1 / HR \u8D26\u53F7',
    'hr.packageEmailPlaceholder': 'hr@company.com',
    'hr.packageEmailHint': '\u4F7F\u7528\u8FDE\u63A5 HR Google Sheet \u6216 Drive \u7684 Google \u8D26\u53F7\u3002',
    'hr.packageSheetConfirm': '\u6211\u786E\u8BA4\u56DE\u590D\u8FDB\u5165\u6211\u7684 HR Google Sheet\u3002',
    'hr.packageDriveConfirm': '\u6211\u786E\u8BA4\u6587\u6863\u548C\u5927\u6587\u4EF6\u8FDB\u5165\u6211\u7684 HR Google Drive\u3002',
    'hr.packageNotes': '\u8865\u5145\u8BF4\u660E\uFF08\u53EF\u9009\uFF09',
    'hr.packageNotesPlaceholder': '\u5982\uFF1A\u62DB\u8058\u9700\u6C42\u3001\u622A\u6B62\u65E5\u671F\u3001\u5185\u90E8\u5907\u6CE8',
    'hr.packageConfirm': '\u786E\u8BA4\u5E76\u7EE7\u7EED\u5230 Portal HR',
    'hr.packageErrorCompany': '\u8BF7\u586B\u5199\u516C\u53F8\u6216\u54C1\u724C\u540D\u79F0\u3002',
    'hr.packageErrorEmail': '\u8BF7\u586B\u5199\u6709\u6548\u7684 HR \u90AE\u7BB1\u3002',
    'hr.packageErrorStorage': '\u8BF7\u786E\u8BA4 HR Google Sheet \u548C Drive \u5B58\u50A8\u3002',
    'hr.packageSuccessTitle': 'HR \u5957\u9910\u5DF2\u542F\u7528',
    'hr.packageSuccessDesc': '\u652F\u4ED8\u5DF2\u786E\u8BA4\u3002HR \u8868\u5355\u73B0\u5DF2\u51C6\u5907\u597D\u63A5\u6536\u5019\u9009\u4EBA\u3002',
    'hr.packageReceiptPlan': '\u5DF2\u542F\u7528\u5957\u9910',
    'hr.packageReceiptName': '\u516C\u53F8 / \u54C1\u724C\u540D\u79F0',
    'hr.packageReceiptEmail': 'HR \u90AE\u7BB1',
    'hr.packageReceiptStorage': '\u5B58\u50A8',
    'hr.packageReceiptStorageValue': 'HR Google Sheet + HR Google Drive',
    'hr.packageReceiptNotes': '\u5907\u6CE8',
    'hr.packageDone': '\u5B8C\u6210',
    'hr.finishCta': '\u4FDD\u5B58\u5E76\u9884\u89C8\u8868\u5355',
    'hr.packageViewFinishing': '\u67E5\u770B\u5B8C\u6210\u6458\u8981',
    'hr.finishingEyebrow': 'HR \u6700\u7EC8\u786E\u8BA4',
    'hr.pricingTitle': '\u9009\u62E9\u60A8\u7684\u5957\u9910',
    'hr.starterName': 'iziForm HR Starter',
    'hr.finishingTitle': 'HR \u8868\u5355\u5DF2\u51C6\u5907\u5206\u4EAB\u7ED9\u5019\u9009\u4EBA',
    'hr.finishingDesc': '\u68C0\u67E5\u5957\u9910\u72B6\u6001\u3001\u804C\u4F4D\u6458\u8981\u548C\u94FE\u63A5\uFF0C\u7136\u540E\u5206\u4EAB\u7ED9\u5019\u9009\u4EBA\u3002',
    'hr.finishingReady': '\u51C6\u5907\u5206\u4EAB',
    'hr.finishingDraft': '\u8349\u7A3F\u6A21\u5F0F',
    'hr.finishingPackage': '\u5DF2\u9009\u5957\u9910',
    'hr.finishingPaymentConfirmed': '\u5DF2\u786E\u8BA4 \u00B7 \u51C6\u5907\u53D1\u5E03',
    'hr.finishingPaymentFree': '\u5DF2\u786E\u8BA4 \u00B7 \u514D\u8D39\u6A21\u5F0F',
    'hr.finishingPaymentPending': '\u5F85\u652F\u4ED8',
    'hr.finishingPaymentStatus': '\u652F\u4ED8\u72B6\u6001',
    'hr.finishingRole': '\u804C\u4F4D\u4E0E\u5730\u70B9',
    'hr.finishingFields': '\u5019\u9009\u4EBA\u5B57\u6BB5',
    'hr.finishingFieldsCount': '{visible}/{total} \u4E2A\u542F\u7528\u5361\u7247 \u00B7 {custom} \u4E2A\u81EA\u5B9A\u4E49\u5B57\u6BB5 \u00B7 {required} \u4E2A\u5FC5\u586B',
    'hr.finishingAppearance': '\u6A21\u677F\u4E0E\u5916\u89C2',
    'hr.finishingStorage': 'HR \u5B58\u50A8',
    'hr.finishingSheetDetail': '1 \u4E2A HR \u4E13\u5C5E Google Sheet \u00B7 \u6309\u5957\u9910\u7EC4\u7EC7\u6C47\u603B',
    'hr.finishingDriveDetail': 'HR \u4E13\u5C5E Google Drive \u00B7 \u5927\u6587\u4EF6\u548C\u6587\u6863',
    'hr.finishingPreview': '\u9884\u89C8\u5019\u9009\u4EBA\u8868\u5355',
    'hr.finishingCopy': '\u590D\u5236\u5019\u9009\u4EBA\u94FE\u63A5',
    'hr.finishingBack': '\u8FD4\u56DE\u7F16\u8F91 Portal HR',
    'hr.finishingNoteDraft': '\u5982\u9700\u4F7F\u7528\u4ED8\u8D39\u6A21\u677F\u6216\u9AD8\u7EA7\u529F\u80FD\uFF0C\u8BF7\u5148\u5728 Portal HR \u5B8C\u6210\u5957\u9910\u652F\u4ED8\u3002',
    'hr.finishingFreeTierDesc': 'Free \u5DF2\u9009\u62E9 \u2014 HR \u8868\u5355\u53EF\u76F4\u63A5\u5206\u4EAB\u7ED9\u5019\u9009\u4EBA\u3002',
    'hr.finishingCopied': 'HR \u8868\u5355\u94FE\u63A5\u5DF2\u590D\u5236\u3002',
    'hr.finishingCopyFailed': '\u81EA\u52A8\u590D\u5236\u4E0D\u53EF\u7528\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\uFF1A{url}',
    'hr.finishingSummaryTitle': 'HR \u6458\u8981',
    'hr.finishingPortalLink': '\u5019\u9009\u4EBA\u94FE\u63A5',
    'hr.cardboxAlignment': '\u5361\u7247\u5DF2\u5BF9\u9F50 {plan} \u00B7 {capability}',
    'hr.sheetIntegrationTitle': '\u51C6\u5907\u597D HR Google Sheet \u96C6\u6210',
    'hr.sheetIntegrationHint': '\u8FDE\u63A5\u60A8\u7684 HR Google \u8D26\u53F7\u3002\u7CFB\u7EDF\u5C06\u81EA\u52A8\u521B\u5EFA\u5019\u9009\u4EBA\u6C47\u603B Google Sheet\u3002',
    'hr.sheetAutoActiveTitle': 'Google Sheet \u81EA\u52A8\u5DF2\u6FC0\u6D3B',
    'hr.googleDisconnect': '\u65AD\u5F00 / \u66F4\u6362\u8D26\u53F7',
    'hr.googleConnect': '\u8FDE\u63A5 Google \u8D26\u53F7',
    'hr.googleReconnect': '\u91CD\u65B0\u8FDE\u63A5',
    'hr.googleDisconnect': '\u65AD\u5F00\u8FDE\u63A5',
    'hr.googleConnected': '\u5DF2\u8FDE\u63A5',
    'hr.googleDisconnected': '\u672A\u8FDE\u63A5',
    'hr.googleSessionExpired': '\u4F1A\u8BDD\u9700\u8981\u5237\u65B0',
    'hr.googleClientIdLabel': 'OAuth Client ID (Google Cloud)',
    'hr.googleClientIdHint': '\u7528\u4E8E Google OAuth\u3002\u4ECE Google Cloud Console \u4FDD\u5B58 Client ID\uFF08Web \u5E94\u7528\uFF0C\u5141\u8BB8\u6B64\u5E94\u7528\u6765\u6E90\uFF09\u3002',
    'hr.googleClientIdMissing': '\u8BF7\u5148\u8F93\u5165 Google OAuth Client ID\u3002',
    'hr.googleSdkMissing': 'Google Identity Services \u672A\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u5237\u65B0\u3002',
    'hr.googleConnectOk': 'Google \u8D26\u53F7\u5DF2\u8FDE\u63A5\uFF1A{email}',
    'hr.googleConnectFailed': '\u8FDE\u63A5 Google \u8D26\u53F7\u5931\u8D25\u3002\u8BF7\u68C0\u67E5 Client ID\u3001\u6765\u6E90\u548C OAuth \u6743\u9650\u3002',
    'hr.googleConnectFirst': '\u8BF7\u5148\u8FDE\u63A5 HR Google \u8D26\u53F7\u3002',
    'hr.googleDisconnectedToast': 'Google \u8D26\u53F7\u5DF2\u4ECE\u6B64\u4F1A\u8BDD\u65AD\u5F00\u3002',
    'hr.sheetProvision': '\u81EA\u52A8\u521B\u5EFA/\u540C\u6B65 Sheet',
    'hr.sheetProvisionOk': 'HR Google Sheet \u5DF2\u81EA\u52A8\u521B\u5EFA/\u540C\u6B65\u3002',
    'hr.sheetAppendOk': '\u5019\u9009\u4EBA\u6570\u636E\u5DF2\u6DFB\u52A0\u5230 Google Sheet\u3002',
    'hr.sheetAutoReady': '\u5DF2\u8FDE\u63A5\uFF0C\u51C6\u5907\u63A5\u6536\u6570\u636E',
    'hr.sheetAutoReadyDetail': '\u6D3B\u52A8 Sheet\uFF1A{title}',
    'hr.sheetAutoLinkLabel': 'HR Google Sheet',
    'hr.sheetOpenLink': '\u6253\u5F00 Google Sheet',
    'hr.sheetNotCreated': '\u5C1A\u672A\u81EA\u52A8\u521B\u5EFA\u3002',
    'hr.sheetAdvanced': '\u9AD8\u7EA7\u9009\u9879\uFF08Apps Script/Webhook\uFF09',
    'hr.sheetEmailLabel': 'HR Google \u90AE\u7BB1\uFF08\u53EF\u9009\uFF09',
    'hr.sheetEndpointLabel': 'Web App URL / Sheet \u94FE\u63A5',
    'hr.sheetEndpointPlaceholder': 'https://script.google.com/.../exec',
    'hr.sheetDriveLabel': 'HR Google Drive \u6587\u4EF6\u5939\u94FE\u63A5\uFF08\u53EF\u9009\uFF09',
    'hr.sheetOutputLanguageLabel': '\u5019\u9009\u4EBA Google Sheet \u8F93\u51FA\u8BED\u8A00',
    'hr.sheetOutputLanguageId': '\u5370\u5C3C\u8BED (ID)',
    'hr.sheetOutputLanguageEn': '\u82F1\u8BED (EN)',
    'hr.sheetOutputLanguageZh': '\u4E2D\u6587 (ZH)',
    'hr.sheetOutputLanguageHint': '\u5019\u9009\u4EBA Sheet \u8F93\u51FA\u8BED\u8A00 (ID/EN/\u4E2D\u6587) \u9002\u7528\u4E8E Pro \u548C Business\u3002\u7CFB\u7EDF\u8BED\u8A00\u5BF9\u6240\u6709\u5957\u9910\u5F00\u653E\u3002',
    'hr.sheetOutputLanguageLocked': 'Pro/Business \u529F\u80FD',
    'hr.sheetTest': '\u6D4B\u8BD5\u8FDE\u63A5',
    'hr.sheetSave': '\u4FDD\u5B58 Sheet \u8BBE\u7F6E',
    'hr.sheetTabsTitle': 'Google Sheet \u6807\u7B7E\u9875',
    'hr.sheetTabsHint': '\u5217\u6839\u636E\u5F53\u524D\u5957\u9910\u548C\u53EF\u89C1\u5361\u7247\u81EA\u52A8\u8C03\u6574\u3002Pro/Business \u53EF\u4F7F\u7528 ID/EN/\u4E2D\u6587 \u8F93\u51FA\u6807\u7B7E\u3002',
    'hr.sheetStatusIdle': '\u8FDE\u63A5 Google \u8D26\u53F7\u4EE5\u6FC0\u6D3B\u81EA\u52A8 Google Sheet\u3002',
    'hr.sheetStatusEmpty': '\u672A\u586B\u5199',
    'hr.sheetStatusReady': '\u5DF2\u8FDE\u63A5\uFF1A{message}',
    'hr.sheetStatusSaved': 'Sheet \u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002\u5019\u9009\u4EBA\u94FE\u63A5\u5C06\u643A\u5E26\u6B64\u8BBE\u7F6E\u3002',
    'hr.sheetStatusFailed': '\u8FDE\u63A5\u5931\u8D25\uFF0C\u4F46\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\uFF1A{message}',
    'hr.finishingLinkLabel': '\u5019\u9009\u4EBA\u63D0\u4EA4\u94FE\u63A5',
    'hr.finishingLinkHint': '\u6B64\u94FE\u63A5\u5DF2\u9501\u5B9A\u5019\u9009\u4EBA\u7AEF UI\u3002\u4F7F\u7528\u6B63\u786E\u7684 Sheet/Drive \u8BBE\u7F6E\u65F6\uFF0C\u5019\u9009\u4EBA\u63D0\u4EA4\u5C06\u8FDB\u5165\u60A8\u7684 Sheet\u3002\u60A8\u53EF\u968F\u65F6\u8FD4\u56DE Portal HR \u7F16\u8F91\u3002',
    'hr.finishingCopyLink': '\u590D\u5236\u5019\u9009\u4EBA\u63D0\u4EA4\u94FE\u63A5',
    'hr.finishingOpenLink': '\u6253\u5F00\u94FE\u63A5',
    'hr.finishingLinkReady': '\u5019\u9009\u4EBA\u63D0\u4EA4\u94FE\u63A5\u5DF2\u51C6\u5907\u597D\u5206\u4EAB\u3002',
    'hr.finishingLinkCopied': '\u5019\u9009\u4EBA\u63D0\u4EA4\u94FE\u63A5\u5DF2\u590D\u5236\u3002',
    'hr.finishingLinkCopyFailed': '\u81EA\u52A8\u590D\u5236\u4E0D\u53EF\u7528\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u94FE\u63A5\u3002',
    'hr.packageBadgeDraft': '\u8349\u7A3F / \u53EF\u66F4\u6539',
    'hr.packageBadgeActive': '{plan} \u5DF2\u542F\u7528 - \u5DF2\u6FC0\u6D3B',
    'hr.packageFreeLabel': '\u514D\u8D39\u7248\u5957\u9910',
    'hr.tierFreeBenefit1': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355 \u00B7 \u6BCF\u6708 50 \u4EFD\u56DE\u590D',
    'hr.tierFreeBenefit2': '\u57FA\u7840 HR Google Sheet',
    'hr.tierFreeBenefit3': '\u65E0\u81EA\u52A8\u5339\u914D \u00B7 \u57FA\u7840\u4E3B\u9898',
    'hr.tierFreeBenefit4': '\u5E26 iziForm \u54C1\u724C',
    'hr.tierProNote': '\u9009\u62E9 Pro \u5373\u53EF\u9884\u89C8\uFF1B\u652F\u4ED8\u540E HR \u8868\u5355\u624D\u4F1A\u542F\u7528\u3002',
    'hr.tierBusinessNote': '\u9009\u62E9 Business \u5373\u53EF\u9884\u89C8\uFF1B\u652F\u4ED8\u540E HR \u8868\u5355\u624D\u4F1A\u542F\u7528\u3002',
    'hr.tierBusinessCta': '\u9009\u62E9 Business',
    'hr.tierProCta': '\u9009\u62E9 Pro',
    'hr.tierFreeCta': '\u5F00\u59CB\u514D\u8D39\u7248',
    'hr.tierFreeLabel': '\u514D\u8D39',
    'hr.tierProPaymentCta': 'Pro \u2014 \u524D\u5F80\u652F\u4ED8',
    'hr.tierBusinessPaymentCta': 'Business \u2014 \u524D\u5F80\u652F\u4ED8',
    'hr.templatePaymentRequired': '\u6A21\u677F {template} \u9700\u8981 {plan} \u5957\u9910\u3002\u5B8C\u6210\u652F\u4ED8\u540E\u8BE5\u6A21\u677F\u624D\u4F1A\u5E94\u7528\u3002',
    'hr.packageStorageStatus': 'HR \u5B58\u50A8\u72B6\u6001',
    'hr.packageSheetReady': 'HR Google Sheet\uFF1A\u5DF2\u51C6\u5907',
    'hr.packageSheetPending': 'HR Google Sheet\uFF1A\u5F85\u8FDE\u63A5',
    'hr.packageDriveReady': 'HR Google Drive\uFF1A\u5DF2\u51C6\u5907',
    'hr.packageDrivePending': 'HR Google Drive\uFF1A\u5F85\u8FDE\u63A5',
    'hr.benefit': '\u798F\u5229 / \u589E\u503C\u9879',
    'hr.benefitPlaceholder': '\u6BCF\u884C\u4E00\u6761\u798F\u5229\u3001\u8BBE\u65BD\u6216\u4EAE\u70B9\u3002',
    'hr.benefitHint': '\u8FD9\u4E9B\u4FE1\u606F\u4F1A\u663E\u793A\u7ED9 B \u7AEF\u5019\u9009\u4EBA\u3002\u7559\u7A7A\u5219\u81EA\u52A8\u9690\u85CF\u3002',
    'hr.noBenefit': '\u6682\u65E0\u798F\u5229\u4FE1\u606F\u3002',
    'hr.customFieldsTitle': '\u81EA\u5B9A\u4E49\u5B57\u6BB5',
    'hr.customFieldsDesc': '\u6DFB\u52A0\u6B64\u804C\u4F4D\u6240\u9700\u7684\u989D\u5916\u95EE\u9898\u3002\u8FD9\u4E9B\u5B57\u6BB5\u4F1A\u663E\u793A\u5728 B \u7AEF\u5E76\u8FDB\u5165 HR Sheet\u3002',
    'hr.customFieldNew': '\u65B0\u5B57\u6BB5',
    'hr.customFieldLabel': '\u5B57\u6BB5 / \u95EE\u9898\u6807\u7B7E',
    'hr.customFieldType': '\u7B54\u6848\u7C7B\u578B',
    'hr.customFieldTypeText': '\u7B80\u77ED\u6587\u672C',
    'hr.customFieldTypeNote': '\u957F\u6587\u672C',
    'hr.customFieldRequired': '\u5FC5\u586B',
    'hr.customFieldAdd': '\u6DFB\u52A0\u5B57\u6BB5',
    'hr.customFieldRemove': '\u79FB\u9664',
    'hr.customFieldsEmpty': '\u6682\u65E0\u81EA\u5B9A\u4E49\u5B57\u6BB5\u3002',
    'hr.cardboxReset': '\u6062\u590D\u9ED8\u8BA4',
    'hr.cardboxDesc': '\u63A7\u5236 B \u7AEF\u5019\u9009\u4EBA\u770B\u5230\u54EA\u4E9B\u5361\u7247\u3002\u9690\u85CF\u7684\u5361\u7247\u4F1A\u4ECE\u8868\u5355\u3001\u9A8C\u8BC1\u3001\u8FDB\u5EA6\u548C HR Google Sheet \u4E2D\u79FB\u9664\u3002',
    'hr.cardboxFootnote': '\u7B80\u5386\u6587\u4EF6\u4ECD\u53EF\u9009\uFF1B\u82E5\u542F\u7528\uFF0C\u6700\u591A\u8BFB\u53D6 5 \u9875\u3002',
    'hr.cardboxCount': 'B \u7AEF\u663E\u793A {visible}/{total} \u4E2A\u5361\u7247',
    'hr.cardboxVisible': 'B \u7AEF\u663E\u793A',
    'hr.cardboxHidden': '\u5BF9\u5019\u9009\u4EBA\u9690\u85CF',
    'hr.cardboxSourceStandard': 'HR \u6807\u51C6\u5B57\u6BB5',
    'hr.cardboxSourceCustom': 'HR \u81EA\u5B9A\u4E49\u5B57\u6BB5',
    'hr.cardboxSheetIncluded': '\u8BA1\u5165 Sheet',
    'hr.cardboxSheetExcluded': '\u4E0D\u8BA1\u5165 Sheet',
    'hr.cardboxCvRule': '\u6700\u591A\u8BFB\u53D6 5 \u9875',
    'hr.cardboxShow': '\u663E\u793A',
    'hr.cardboxAtLeastOne': 'B \u7AEF\u81F3\u5C11\u9700\u8981\u4FDD\u7559\u4E00\u4E2A\u6709\u6548\u5361\u7247\u3002',
    'hr.cardboxResetDone': '\u5361\u7247\u663E\u793A\u5DF2\u6062\u590D\u9ED8\u8BA4\u3002',
    'hr.cardboxItemsTitle': 'HR \u5361\u7247\u9879\u76EE',
    'hr.cardboxAddItem': '\u6DFB\u52A0\u9879\u76EE',
    'hr.cardboxEdit': '\u7F16\u8F91',
    'hr.cardboxDelete': '\u5220\u9664',
    'hr.cardboxCoverRule': '\u53EF\u9009\u6C42\u804C\u4FE1',
    'hr.coverLetterTitle': '\u6C42\u804C\u4FE1',
    'hr.coverLetterDesc': '\u5141\u8BB8 B \u7AEF\u5019\u9009\u4EBA\u9644\u52A0\u6C42\u804C\u4FE1\u3002\u6C42\u804C\u4FE1\u4E0A\u4F20\u5230 Google Drive\uFF0C\u4EC5\u94FE\u63A5\u53D1\u9001\u5230 HR Sheet/Drive\u3002',
    'hr.coverLetterEnabled': '\u542F\u7528\u6C42\u804C\u4FE1\u5361\u7247',
    'hr.coverLetterRequired': '\u5C06\u6C42\u804C\u4FE1\u8BBE\u4E3A\u5FC5\u586B',
    'hr.coverLetterHint': '\u6C42\u804C\u4FE1\u9ED8\u8BA4\u53EF\u9009\u3002\u542F\u7528\u540E\uFF0CB \u7AEF\u5019\u9009\u4EBA\u53EF\u4E0A\u4F20\u6216\u7C98\u8D34\u94FE\u63A5\u3002',
    'hr.coverLetterUploadHint': '\u4E0A\u4F20\u6587\u4EF6\u6216\u7C98\u8D34\u6C42\u804C\u4FE1\u7684 Google Drive \u94FE\u63A5\u3002',
    'hr.additionalQuestions': '\u9644\u52A0\u95EE\u9898',
    'hr.customFieldInputPlaceholder': '\u8BF7\u586B\u5199\u60A8\u7684\u56DE\u7B54',
    'hr.customFieldNotePlaceholder': '\u8BF7\u8BE6\u7EC6\u8BF4\u660E\u60A8\u7684\u56DE\u7B54',
    'hr.colBenefit': '\u798F\u5229',
    'hr.colCustom': '\u81EA\u5B9A\u4E49\u5B57\u6BB5',
    'hr.colDocuments': '\u6587\u6863',
    'hr.docCv': '\u7B80\u5386',
    'hr.docCover': '\u6C42\u804C\u4FE1',
    'hr.freeBenefit1': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355',
    'hr.freeBenefit2': '\u6BCF\u6708 50 \u4EFD\u56DE\u590D',
    'hr.freeBenefit3': '\u8FDE\u63A5\u5230 Google Sheet',
    'hr.freeBenefit4': 'iziForm \u6C34\u5370',
    'hr.proBenefit1': '\u65E0\u9650\u56DE\u590D',
    'hr.proBenefit2': '\u79FB\u9664 iziForm \u6C34\u5370',
    'hr.proBenefit3': '\u4ECE CV \u4E0A\u4F20\u81EA\u52A8\u586B\u5145 (PDF/DOCX)',
    'hr.proBenefit4': '\u7B80\u5355\u5339\u914D\u7ED3\u679C\uFF08\u826F\u597D / \u4E00\u822C / \u8F83\u4F4E\uFF09\u4E0E\u7B80\u8981\u5206\u6790',
    'hr.businessBenefit1': '\u5305\u542B\u6240\u6709 PRO \u529F\u80FD',
    'hr.businessBenefit2': '\u5339\u914D\u767E\u5206\u6BD4\u5206\u6570 (%) \u4E0E\u5B8C\u6574\u5019\u9009\u4EBA\u5206\u6790',
    'hr.businessBenefit3': '\u591A\u8868\u5355 / \u591A\u9879\u76EE',
    'hr.businessBenefit4': '\u591A\u7BA1\u7406\u5458 / \u56E2\u961F\u8BBF\u95EE',
    'hr.businessBenefit5': '\u81EA\u52A8\u6C47\u603B\u4E0E\u5206\u6790',
    'hr.businessBenefit6': '\u4F18\u5148\u652F\u6301',
    'hr.benefitPortal': '\u4E13\u4E1A\u5019\u9009\u4EBA\u95E8\u6237\uFF0C\u9002\u914D B \u7AEF\u4F53\u9A8C',
    'hr.benefitCv': 'PDF \u7B80\u5386\u81EA\u52A8\u8BFB\u53D6 + \u9AD8/\u4E2D/\u4F4E\u5339\u914D',
    'hr.benefitSheet': '\u6C47\u603B\u5230 1 \u4E2A HR Google Sheet + \u5019\u9009\u4EBA\u8BED\u8A00\u8F93\u51FA (ID/EN/\u4E2D\u6587)',
    'hr.benefitMultiRole': '\u591A\u804C\u4F4D\u548C\u591A\u9636\u6BB5 HR \u6C47\u603B',
    'hr.benefitBusinessTemplate': 'Business \u6A21\u677F\u542B\u66F4\u4E30\u5BCC\u5E03\u5C40',
    'hr.benefitFilter': '\u7075\u6D3B\u6C47\u603B\u548C\u7B5B\u9009 + \u5019\u9009\u4EBA Sheet \u8BED\u8A00\u8F93\u51FA (ID/EN/\u4E2D\u6587)',
    'hr.noCandidate': '\u5019\u9009\u4EBA\u63D0\u4EA4\u540E\u5C06\u5728\u6B64\u663E\u793A\u3002',
    'hr.colCandidate': '\u5019\u9009\u4EBA',
    'hr.colMatch': '\u5339\u914D\u5EA6',
    'hr.colSelection': '\u9009\u62D4',
    'portal.eyebrow': 'Portal Kandidat',
    'portal.title': '\u586B\u5199\u60A8\u7684\u7533\u8BF7\u8D44\u6599\u5E76\u9644\u4E0A\u76F8\u5173\u6587\u6863\u3002',
    'portal.progress': '\u56DE\u7B54\u8FDB\u5EA6',
    'portal.cvTitle': 'PDF \u7B80\u5386',
    'portal.cvDesc': '\u4E0A\u4F20\u7B80\u5386\u4EE5\u52A0\u5FEB\u586B\u5199\u5E76\u67E5\u770B\u7B80\u8981\u5339\u914D\u5EA6\u3002',
    'portal.cvReady': 'PDF \u5DF2\u5C31\u7EEA',
    'portal.cvEmpty': '\u5C1A\u65E0\u6587\u4EF6',
    'portal.jumpCv': '\u8DF3\u8F6C\u5230\u7B80\u5386',
    'portal.requirementLabel': '\u5C97\u4F4D\u8981\u6C42',
    'portal.matchLabel': '\u5339\u914D\u5EA6',
    'portal.previewLabel': '\u5019\u9009\u4EBA\u89C6\u56FE',
    'toast.hrTemplate': 'HR \u6A21\u677F\u5DF2\u5E94\u7528\u3002',
    'toast.hrStatus': '\u5019\u9009\u4EBA\u72B6\u6001\u5DF2\u66F4\u65B0\u3002',
    'showcase.hrBuilderTitle': 'HR \u8868\u5355\u6784\u5EFA\u5668',
    'showcase.hrBuilderDesc': 'HR \u8BBE\u7F6E\u8868\u5355\uFF0C\u5019\u9009\u4EBA\u83B7\u5F97\u4E13\u4E1A\u95E8\u6237\u3002',
    'sync.eyebrow': 'Google \u8D26\u53F7\u4E0E\u5B58\u50A8\u6A21\u5F0F',
    'sync.title': '\u8FDE\u63A5\u60A8\u7684 Google \u6570\u636E\u6D41',
    'sync.desc': '\u4F7F\u7528 Google \u8D26\u53F7\u548C Google Sheet Webhook \u63A5\u6536\u7ED3\u6784\u5316 JSON\u3002\u5982\u679C\u672A\u586B\u5199 Webhook\uFF0C\u63D0\u4EA4\u5C06\u4FDD\u6301\u6A21\u62DF\u72B6\u6001\u3002',
    'sync.googleEmail': 'Google \u90AE\u7BB1',
    'sync.googlePlaceholder': 'account@company.com',
    'sync.webhookUrl': 'Google Sheet Webhook\uFF08\u53EF\u9009\uFF09',
    'sync.sheetWebhook': 'Sheet Webhook',
    'sync.headerSheetOnly': 'Sheet \u672A\u8FDE\u63A5',
    'sync.headerConnected': 'Sheet \u5DF2\u8FDE\u63A5',
    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',
    'sync.emailPlaceholder': 'nama@email.com',
    'sync.gform': 'Google Form \u94FE\u63A5\uFF08\u53EF\u9009\uFF09',
    'sync.gformOptional': 'Google Form \u94FE\u63A5\uFF08\u53EF\u9009\uFF09',
    'sync.gformPlaceholder': 'https://docs.google.com/forms/...',
    'sync.appsScript': 'Apps Script \u6A21\u677F',
    'sync.test': '\u6D4B\u8BD5\u8FDE\u63A5',
    'sync.save': '\u4FDD\u5B58\u8BBE\u7F6E',
    'sync.ownership': 'iziForm \u4E0D\u5B58\u50A8\u60A8\u7684\u4E1A\u52A1\u6570\u636E\u3002\u6570\u636E\u6D41\u5411\u60A8\u7684 Google \u8D26\u53F7\u3002',
    'sync.driveFolder': 'HR Google Drive \u6587\u4EF6\u5939\u94FE\u63A5\uFF08\u53EF\u9009\uFF09',
    'sync.drivePlaceholder': 'https://drive.google.com/drive/folders/...',
    'sync.driveHint': '\u6587\u6863\u548C\u5927\u6587\u4EF6\u5E94\u4FDD\u7559\u5728 Drive \u4E2D\u3002Apps Script \u53EF\u5C06\u7B80\u5386\u6587\u4EF6\u5199\u5165\u8BE5\u6587\u4EF6\u5939\u3002',
    'sync.note': 'iziForm \u4E0D\u5B58\u50A8\u60A8\u7684 Google \u767B\u5F55\u51ED\u636E\u3002\u8FDE\u63A5\u4F7F\u7528\u60A8\u63A7\u5236\u7684 Apps Script Webhook\u3002',
    'sync.notConnected': '\u672A\u8FDE\u63A5',
    'sync.googleFilled': '\u5DF2\u586B\u5199',
    'sync.googleEmpty': '\u672A\u586B\u5199',
    'sync.sheetFilled': 'Webhook \u5DF2\u51C6\u5907',
    'sync.sheetEmpty': '\u672A\u586B\u5199',
    'sync.hintReady': '\u6570\u636E\u5C31\u7EEA\u3002Webhook \u5DF2\u586B\u5199 \u2014 \u63D0\u4EA4\u65F6\u5C06\u53D1\u9001\u771F\u5B9E JSON\u3002',
    'sync.hintSimulated': '\u5DF2\u4FDD\u5B58\u3002Webhook \u4E3A\u7A7A \u2014 \u63D0\u4EA4\u5C06\u5728\u672C\u5730\u6A21\u62DF\u3002',
    'sync.pasteActive': 'Webhook \u5DF2\u4FDD\u5B58\u3002\u63D0\u4EA4\u5C06\u53D1\u9001\u5230\u60A8\u7684\u7AEF\u70B9\u3002',
    'sync.pasteSimulated': 'Webhook \u5DF2\u6E05\u9664\u3002\u63D0\u4EA4\u5C06\u4FDD\u6301\u6A21\u62DF\u3002',
    'sync.headerEmail': 'Google\uFF1A{email}',
    'sync.headerEmailOnly': 'Google \u90AE\u7BB1\u5DF2\u586B\u5199',
    'sync.headerWebhook': 'Webhook \u5DF2\u5C31\u7EEA',
    'sync.sendSimulated': 'Webhook \u4E3A\u7A7A \u2014 \u5DF2\u5728\u672C\u5730\u8BB0\u5F55\u63D0\u4EA4\u3002',
    'sync.sendOk': 'JSON \u5DF2\u6210\u529F\u53D1\u9001\u5230\u60A8\u7684 Google Sheet Webhook\u3002',
    'sync.sendHttpError': '\u7AEF\u70B9\u62D2\u7EDD\u4E86 Webhook\uFF08HTTP {status}\uFF09\u3002',
    'sync.sendAuthHint': '\u8BF7\u68C0\u67E5 Apps Script \u90E8\u7F72\u6743\u9650\uFF0C\u6216\u5728\u4F1A\u8BDD\u8FC7\u671F\u65F6\u91CD\u65B0\u8FDE\u63A5 Google \u8D26\u53F7\u3002',
    'sync.sendUnreachable': '\u65E0\u6CD5\u8BBF\u95EE Webhook \u2014 \u8BF7\u68C0\u67E5 URL\u3001\u8BBF\u95EE\u6743\u9650\u6216 Apps Script CORS\u3002',
    'security.eyebrow': '\u6570\u636E\u5B89\u5168\u4E0E\u6240\u6709\u6743',
    'security.title': '\u60A8\u7684\u6570\u636E\u7531\u60A8\u638C\u63A7\u3002',
    'security.desc': 'iziForm \u4F5C\u4E3A\u8868\u5355\u754C\u9762\u3002\u63D0\u4EA4\u7684 JSON \u76F4\u63A5\u53D1\u9001\u5230\u60A8\u7684 Google Sheet Webhook\u3002',
    'security.directTitle': '\u76F4\u8FDE\u53D1\u9001',
    'security.directDesc': 'JSON \u4ECE\u6D4F\u89C8\u5668\u76F4\u63A5\u53D1\u9001\u5230\u60A8\u7684 Webhook \u7AEF\u70B9\u3002iziForm \u4E0D\u4F5C\u4E3A\u4E1A\u52A1\u6570\u636E\u7684\u4E2D\u95F4\u5B58\u50A8\u3002',
    'security.controlTitle': '\u968F\u65F6\u53EF\u64A4\u9500',
    'security.controlDesc': '\u66F4\u6539 Webhook\u3001\u5173\u95ED\u5171\u4EAB\u94FE\u63A5\u6216\u64A4\u9500 Apps Script \u6743\u9650\uFF0C\u5373\u53EF\u505C\u6B62\u6570\u636E\u6D41\u3002',
    'security.clearTitle': '\u900F\u660E\u6570\u636E\u6D41',
    'security.clearDesc': '\u63D0\u4EA4\u5185\u5BB9\u3001\u53D1\u9001\u76EE\u6807\u548C Webhook \u72B6\u6001\u90FD\u4F1A\u663E\u793A\u3002iziForm \u4E0D\u58F0\u660E\u62E5\u6709\u60A8\u7684\u6570\u636E\u3002',
    'security.strip': '\u6E05\u6670\u56DE\u7B54 \u2022 \u5FEB\u901F\u63D0\u4EA4 \u2022 \u7ED3\u6784\u5316\u6570\u636E\u76F4\u63A5\u8FDB\u5165\u60A8\u7684 Webhook\uFF0C\u6240\u6709\u6743\u59CB\u7EC8\u5C5E\u4E8E\u60A8\u3002',
    'how.eyebrow': '\u4F7F\u7528\u65B9\u5F0F',
    'how.title': '\u8FDE\u63A5\u3001\u9009\u62E9\u3001\u63A5\u6536\u6570\u636E\u3002',
    'how.desc': '\u4E09\u6B65\u5373\u53EF\u5C06\u7CBE\u7F8E\u8868\u5355\u8FDE\u63A5\u5230\u60A8\u81EA\u5DF1\u7684 Google Sheet\u3002',
    'how.step1Title': '\u9009\u62E9\u5206\u7C7B',
    'how.step1Desc': '\u9009\u62E9\u73B0\u6210\u5206\u7C7B\u6216\u521B\u5EFA\u81EA\u5DF1\u7684\u8868\u5355\u3002\u5B57\u6BB5\u3001\u8BED\u8A00\u548C\u89C6\u89C9\u98CE\u683C\u5DF2\u51C6\u5907\u597D\u8C03\u6574\u3002',
    'how.step2Title': '\u8FDE\u63A5 Google Sheet',
    'how.step2Desc': '\u7C98\u8D34 Google \u90AE\u7BB1\u548C Apps Script Webhook\uFF0C\u63D0\u4EA4\u6570\u636E\u5C06\u76F4\u63A5\u53D1\u9001\u5230\u60A8\u7684 Sheet\u3002',
    'how.step3Title': '\u5206\u4EAB\u5E76\u6536\u96C6\u6570\u636E',
    'how.step3Desc': '\u5206\u4EAB\u8868\u5355\uFF0C\u56DE\u7B54\u4EE5\u7ED3\u6784\u5316 JSON \u8FDB\u5165\u60A8\u7684 Google Sheet\uFF0C\u53EF\u968F\u65F6\u5BA1\u9605\u3002',
    'showcase.eyebrow': '\u7528\u4F8B\u5C55\u793A',
    'showcase.title': '\u4E00\u4E2A\u5F15\u64CE\uFF0C\u591A\u79CD\u573A\u666F\u3002',
    'showcase.desc': '\u67E5\u770B\u4E0D\u540C\u7C7B\u578B\u7684\u8868\u5355\u5982\u4F55\u5171\u4EAB\u540C\u4E00\u5957\u4F53\u9A8C\u548C Google Sheet \u76EE\u6807\u3002',
    'showcase.demoLabel': '\u4EA4\u4E92\u6F14\u793A',
    'showcase.recruitTitle': '\u591A\u6B65\u9AA4\u62DB\u8058',
    'showcase.recruitDesc': '\u5206\u6B65\u5019\u9009\u4EBA\u6D41\u7A0B\uFF0C\u652F\u6301 PDF \u7B80\u5386\u548C\u81EA\u52A8\u586B\u5145\u3002',
    'showcase.eventTitle': '\u6D3B\u52A8\u62A5\u540D',
    'showcase.eventDesc': '\u5FEB\u901F\u62A5\u540D\u3001\u7968\u79CD\u9009\u62E9\u548C\u786E\u8BA4\u4FE1\u606F\u3002',
    'showcase.surveyTitle': '\u5BA2\u6237\u53CD\u9988',
    'showcase.surveyDesc': '\u7B80\u77ED\u53CD\u9988\u6D41\u7A0B\uFF0C\u5E26\u8BC4\u5206\u548C\u5907\u6CE8\u3002',
    'showcase.orderTitle': '\u8BA2\u5355 / \u91C7\u8D2D\u5355',
    'pricing.eyebrow': '\u4EF7\u683C',
    'pricing.title': '\u6839\u636E\u9700\u6C42\u9009\u62E9\u5957\u9910\u3002',
    'pricing.desc': '\u7CFB\u7EDF\u8BED\u8A00 ID/EN/\u4E2D\u6587 \u5728\u6240\u6709\u5957\u9910\u548C\u4E24\u7AEF\u5F00\u653E\u3002Pro/Business \u589E\u52A0\u5019\u9009\u4EBA Google Sheet \u8BED\u8A00\u8F93\u51FA\u3002\u60A8\u7684\u6570\u636E\u4ECD\u6D41\u5165\u60A8\u81EA\u5DF1\u7684 Google Sheet\u3002',
    'pricing.compactNote': '\u7CBE\u7B80\u5361\u7247 \u00B7 \u6EDA\u52A8\u67E5\u770B\u66F4\u591A\u4F18\u52BF',
    'pricing.businessRibbon': 'Business',
    'pricing.business': 'Business',
    'pricing.proRibbon': 'Pro',
    'pricing.pro': 'Pro',
    'pricing.free': 'Free',
    'pricing.promoBadge': 'PROMO \u65B0\u4E0A\u7EBF',
    'pricing.singlePass': '\u5355\u6B21',
    'pricing.monthly': '/ \u6708',
    'pricing.perForm': '/ \u6D3B\u8DC3\u8868\u5355',
    'pricing.perProject': '/ \u9879\u76EE',
    'pricing.freeRibbon': '\u514D\u8D39',
    'pricing.freeName': '\u514D\u8D39',
    'pricing.freeScope': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355',
    'pricing.freeNote': '\u9002\u5408\u8BD5\u7528\u57FA\u672C\u6D41\u7A0B\u3002',
    'pricing.freeBenefit1': '1 \u4E2A\u6D3B\u8DC3\u8868\u5355\uFF0C\u6BCF\u6708 50 \u4EFD\u56DE\u590D',
    'pricing.freeBenefit2': '\u57FA\u7840 HR Google Sheet',
    'pricing.freeBenefit3': '\u65E0\u81EA\u52A8\u5339\u914D \u00B7 \u57FA\u7840\u4E3B\u9898',
    'pricing.freeBenefit4': '\u5E26 iziForm \u54C1\u724C',
    'pricing.freeCta': '\u514D\u8D39\u5F00\u59CB',
    'pricing.proTag': '\u589E\u957F',
    'pricing.proBenefit1': '\u65E0\u56DE\u590D\u6570\u91CF\u9650\u5236',
    'pricing.proBenefit2': '\u65E0 iziForm \u54C1\u724C',
    'pricing.proBenefit3': 'PDF \u7B80\u5386\u81EA\u52A8\u586B\u5145',
    'pricing.proBenefit4': '\u7B80\u6D01\u5339\u914D\u6307\u793A',
    'pricing.proBenefit5': '\u7ED3\u6784\u5316 HR \u6C47\u603B',
    'pricing.choosePro': '\u9009\u62E9 Pro',
    'pricing.businessTag': '\u89C4\u6A21\u5316',
    'pricing.businessBenefit1': '\u5305\u542B\u6240\u6709 PRO \u529F\u80FD + \u57FA\u4E8E\u63D0\u793A\u7684 AI \u4EA4\u4E92',
    'pricing.businessBenefit2': '\u591A\u89D2\u8272 / \u591A\u9879\u76EE\u6D41\u7A0B',
    'pricing.businessBenefit3': '1 \u4E2A\u7ED3\u6784\u5316\u5DE5\u4F5C\u7A7A\u95F4',
    'pricing.businessBenefit4': '\u8FDB\u9636\u9009\u62D4',
    'pricing.chooseBusiness': '\u9009\u62E9 Business',
    'payment.aria': '\u9009\u62E9\u652F\u4ED8\u65B9\u5F0F\u548C\u8D27\u5E01',
    'payment.title': '\u9009\u62E9\u652F\u4ED8\u65B9\u5F0F',
    'payment.currencyLabel': '\u8D27\u5E01',
    'payment.aria': '\u9009\u62E9\u652F\u4ED8\u65B9\u5F0F\u548C\u8D27\u5E01',
    'payment.idr': 'QRIS \u00B7 IDR',
    'payment.usd': 'Global \u00B7 USD',
    'checkout.eyebrow': '\u5957\u9910\u7ED3\u8D26',
    'checkout.title': '\u652F\u4ED8\u7ED3\u8D26',
    'checkout.desc': '\u67E5\u770B\u5957\u9910\u6458\u8981\uFF0C\u9009\u62E9\u8D27\u5E01\uFF0C\u7136\u540E\u4F7F\u7528\u5BF9\u5E94\u65B9\u5F0F\u5B8C\u6210\u652F\u4ED8\u3002',
    'checkout.webDesc': '\u901A\u8FC7\u5B89\u5168\u7684\u7ED3\u8D26\u9875\u9762\u7EE7\u7EED Global / USD \u652F\u4ED8\u3002',
    'checkout.webCta': '\u524D\u5F80 Web \u652F\u4ED8 ($)',
    'checkout.cardName': '\u6301\u5361\u4EBA\u59D3\u540D',
    'checkout.cardNamePlaceholder': '\u4E0E\u5361\u7247\u4E00\u81F4\u7684\u59D3\u540D',
    'checkout.cardEmail': '\u8D26\u5355\u90AE\u7BB1',
    'checkout.cardEmailPlaceholder': 'billing@email.com',
    'toast.paymentMethod': '\u652F\u4ED8\u8D27\u5E01\uFF1A{name}',
    'toast.checkoutWebOpened': '\u5DF2\u6253\u5F00 {plan} \u7ED3\u8D26\u9875\u9762\uFF08{currency}\uFF09\u3002',
    'qris.paymentEyebrow': 'QRIS \u652F\u4ED8',
    'qris.paymentTitle': '\u626B\u63CF QR \u5B8C\u6210 iziForm \u5957\u9910\u652F\u4ED8',
    'qris.paymentDesc': '\u4F7F\u7528\u60A8\u7684 QRIS \u5E94\u7528\u626B\u63CF\u4E0B\u65B9\u4E8C\u7EF4\u7801\uFF0C\u5B8C\u6210\u652F\u4ED8\u540E\u4E0A\u4F20\u8BC1\u660E\u4EE5\u786E\u8BA4\u5957\u9910\u6FC0\u6D3B\u3002',
    'qris.paymentSummary': '\u5957\u9910\u6458\u8981',
    'qris.paymentMerchant': '\u5546\u6237 / QMID',
    'qris.proofLabel': '\u4E0A\u4F20\u652F\u4ED8\u8BC1\u660E\uFF08\u53EF\u9009\uFF09',
    'qris.transferHint': '\u901A\u8FC7 QRIS \u5B8C\u6210\u652F\u4ED8\u540E\uFF0C\u70B9\u51FB\u201C\u786E\u8BA4\u5E76\u542F\u7528\u5957\u9910\u201D\u3002\u6211\u4EEC\u5C06\u4FDD\u5B58\u8BC1\u660E\u5E76\u6FC0\u6D3B\u8BE5\u5957\u9910\u3002',
    'qris.confirm': '\u786E\u8BA4\u5E76\u542F\u7528\u5957\u9910',
    'toast.qrisPaymentConfirmed': '{plan} \u652F\u4ED8\u5DF2\u786E\u8BA4\u3002\u60A8\u73B0\u5728\u53EF\u4EE5\u8FDE\u63A5 Google Sheet\u3002',
    'toast.qrisProofSaved': '\u652F\u4ED8\u8BC1\u660E\u5DF2\u4FDD\u5B58\uFF1A{name}',
    'toast.qrisMerchantSaved': 'QRIS \u5546\u6237\u5DF2\u4FDD\u5B58',
    'support.aria': '\u652F\u6301 / \u6253\u8D4F iziForm',
    'support.title': '\u652F\u6301 iziForm',
    'support.desc': '\u9009\u62E9\u652F\u6301\u65B9\u5F0F\uFF0C\u5E2E\u52A9\u6211\u4EEC\u6301\u7EED\u5F00\u53D1\u3002',
    'support.paymentLabel': '\u9009\u62E9\u652F\u6301\u65B9\u5F0F',
    'support.webDesc': '\u901A\u8FC7 Web / Global \u652F\u4ED8\u7EE7\u7EED\uFF0C\u83B7\u5F97\u4E0E\u7ED3\u8D26\u4E00\u81F4\u7684\u5F39\u7A97\u4F53\u9A8C\u3002',
    'support.web': 'Web / Global ($)',
    'support.qris': 'QRIS (IDR)',
    'support.webCta': '\u901A\u8FC7 Web \u7EE7\u7EED\u652F\u6301 ($)',
    'support.webHint': '\u652F\u4ED8\u5F39\u7A97\u5C06\u6253\u5F00\u652F\u4ED8\u65B9\u5F0F\u3001\u786E\u8BA4\u548C\u5B8C\u6210\u6B65\u9AA4\u3002',
    'toast.supportMethod': '\u5DF2\u9009\u62E9\u652F\u6301\u65B9\u5F0F\uFF1A{name}',
    'faq.eyebrow': '\u5E38\u89C1\u95EE\u9898',
    'faq.title': '\u53D1\u5E03\u524D\u7684\u5E38\u89C1\u7591\u95EE\u3002',
    'faq.q1': '\u63D0\u4EA4\u6570\u636E\u4E0D\u7ECF\u8FC7 iziForm \u670D\u52A1\u5668\u5417\uFF1F',
    'faq.a1': '\u53EF\u4EE5\u3002\u4F7F\u7528 Google \u8D26\u53F7\u548C Webhook\uFF0C\u8868\u5355 JSON \u76F4\u63A5\u4ECE\u6D4F\u89C8\u5668\u53D1\u9001\u5230\u60A8\u7684 Webhook\u3002',
    'faq.q2': '\u5982\u679C\u6211\u4E0D\u4FE1\u4EFB\u8FD9\u4E2A\u5E94\u7528\u600E\u4E48\u529E\uFF1F',
    'faq.a2': '\u60A8\u53EF\u4EE5\u68C0\u67E5 Webhook \u7AEF\u70B9\u3001\u5728\u6D4F\u89C8\u5668\u4E2D\u67E5\u770B\u8BF7\u6C42\u8F7D\u8377\uFF0C\u5E76\u968F\u65F6\u505C\u6B62\u5171\u4EAB\u3002',
    'faq.q3': '\u6CA1\u6709 Webhook \u4E5F\u80FD\u7528\u5417\uFF1F',
    'faq.a3': '\u53EF\u4EE5\u3002\u8868\u5355\u5728\u6D4F\u89C8\u5668\u4E2D\u4FDD\u6301\u53EF\u7528\uFF0C\u60A8\u53EF\u4EE5\u7A0D\u540E\u8FDE\u63A5 Google Sheet Webhook \u4EE5\u63A5\u6536\u771F\u5B9E\u63D0\u4EA4\u3002',
    'faq.q4': '\u7CFB\u7EDF\u8BED\u8A00\u548C\u8F93\u51FA\u8BED\u8A00\u600E\u4E48\u5DE5\u4F5C\uFF1F',
    'faq.a4': '\u5019\u9009\u4EBA Google Sheet \u8F93\u51FA\u8BED\u8A00 (ID/EN/\u4E2D\u6587) \u9002\u7528\u4E8E Pro \u548C Business \u5957\u9910\u3002',
    'faq.q5': 'Pro \u548C Business \u6709\u4EC0\u4E48\u533A\u522B\uFF1F',
    'faq.a5': 'Pro \u4FA7\u91CD\u7B80\u5386\u81EA\u52A8\u586B\u5145\u548C\u7B80\u6D01\u5339\u914D\u3002Business \u589E\u52A0\u66F4\u6DF1\u5C42\u7684\u7B5B\u9009\u3001\u8FDB\u9636\u9009\u62D4\u548C\u66F4\u4E30\u5BCC\u7684\u8FD0\u8425\u8F93\u51FA\u3002',
    'faq.q6': 'Free \u662F\u5426\u652F\u6301\u5347\u7EA7\uFF1F',
    'faq.a6': '\u652F\u6301\u3002Free \u9002\u5408\u9A8C\u8BC1\u6D41\u7A0B\uFF0C\u4E4B\u540E\u53EF\u5347\u7EA7\u5230 Pro \u6216 Business \u4EE5\u83B7\u5F97\u66F4\u9AD8\u5BB9\u91CF\u548C\u81EA\u52A8\u5316\u3002',
    'faq.q7': 'PDF \u7B80\u5386\u4F1A\u53D1\u9001\u5230\u5916\u90E8 AI \u5417\uFF1F',
    'faq.a7': '\u4E0D\u4F1A\u3002\u6587\u672C\u63D0\u53D6\u548C\u81EA\u52A8\u586B\u5145\u5728\u6D4F\u89C8\u5668\u4E2D\u8FD0\u884C\u3002iziForm \u4E0D\u5C06\u7B80\u5386\u5185\u5BB9\u53D1\u9001\u5230\u5916\u90E8 AI \u670D\u52A1\u3002',
    'sim.badge': '\u6A21\u62DF\u6A21\u5F0F',
    'sim.desc': '\u60A8\u6B63\u5728\u67E5\u770B\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u7684\u4EA4\u4E92\u5F0F\u6F14\u793A\u3002',
    'sim.finish': '\u5B8C\u6210\u6A21\u62DF',
    'form.back': '\u8FD4\u56DE\u4EEA\u8868\u76D8',
    'form.backShort': '\u8FD4\u56DE',
    'form.continue': '\u7EE7\u7EED',
    'form.active': '\u5F53\u524D\u6D3B\u8DC3\u8868\u5355',
    'form.change': '\u66F4\u6362\u5206\u7C7B',
    'form.bannerAlt': '\u8868\u5355\u6A2A\u5E45',
    'form.ribbonTitle': '\u60A8\u7684\u56DE\u7B54\u5DF2\u52A0\u5BC6',
    'form.ribbonStatus': 'PT Digital Nusantara Indonesia \u2022 2026 \u62DB\u8058\u6279\u6B21\u5DF2\u5F00\u653E',
    'form.open': '\u6253\u5F00\u5019\u9009\u4EBA\u95E8\u6237',
    'form.verified': '\u5DF2\u9A8C\u8BC1\u95E8\u6237',
    'form.previous': '\u4E0A\u4E00\u6B65',
    'form.required': '\u5FC5\u586B',
    'form.optional': '\u53EF\u9009',
    'form.next': '\u4E0B\u4E00\u6B65',
    'form.submit': '\u63D0\u4EA4\u5E76\u53D1\u9001\u5230 Google Sheet',
    'form.finishApplication': '\u5B8C\u6210\u6B64\u7533\u8BF7\u5E76\u53D1\u9001',
    'form.hint': '\u6309 Enter \u21B5 \u7EE7\u7EED',
    'form.questionCounter': '\u7B2C {current} \u9898\uFF0C\u5171 {total} \u9898',
    'form.ratingSelect': '\u9009\u62E9\u8BC4\u5206',
    'form.noDocument': '\u672A\u9644\u52A0\u6587\u6863',
    'form.linkPrefix': '\u94FE\u63A5\uFF1A{value}',
    'footer.desc': '\u4F18\u96C5\u7684\u8868\u5355\u4F53\u9A8C\uFF0C\u6570\u636E\u76F4\u8FBE\u60A8\u7684 Google Sheet\u3002',
    'footer.copy': '© 2026 made by iziForm for trusted form.',
    'footer.privacy': '\u9690\u79C1\u653F\u7B56',
    'modal.title': '\u8FDE\u63A5 Google Sheet',
    'modal.desc': '\u8F93\u5165 Google \u90AE\u7BB1\u5E76\u7C98\u8D34 Apps Script Webhook\uFF0C\u4F7F\u63D0\u4EA4\u6570\u636E\u76F4\u63A5\u53D1\u9001\u5230\u60A8\u7684 Sheet\u3002\u7559\u7A7A Webhook \u5C06\u4FDD\u6301\u6A21\u62DF\u6A21\u5F0F\u3002',
    'modal.save': '\u4FDD\u5B58\u8BBE\u7F6E',
    'modal.eyebrow': '\u8D26\u6237\u4E0E Sheet \u8BBE\u7F6E',
    'modal.resetSheet': '\u65AD\u5F00 / \u91CD\u7F6E Sheet',
    'success.title': '\u8868\u5355\u5DF2\u6210\u529F\u4FDD\u5B58\u5E76\u53D1\u9001\u3002',
    'success.desc': '\u60A8\u7684\u56DE\u7B54\u5DF2\u6253\u5305\u4E3A JSON\u3002\u82E5\u5DF2\u914D\u7F6E Google Sheet Webhook\uFF0C\u6570\u636E\u5C06\u53D1\u9001\u5230\u60A8\u7684\u7AEF\u70B9\uFF1B\u5426\u5219\u4FDD\u6301\u6A21\u62DF\u72B6\u6001\u3002',
    'success.summary': '\u53D1\u9001\u6458\u8981',
    'success.respondent': '\u5019\u9009\u4EBA\uFF1A{name} \u2022 \u6D3B\u8DC3\u8868\u5355\uFF1A{form}',
    'success.sending': '\u6B63\u5728\u51C6\u5907\u53D1\u9001\u5230 Google Sheet...',
    'success.statusPrefix': '\u4EA4\u4ED8\u72B6\u6001\uFF1A',
    'success.applicantLink': '\u5019\u9009\u4EBA\u94FE\u63A5\uFF1A{url}',
    'success.sent': '\u5DF2\u53D1\u9001',
    'success.failed': '\u5931\u8D25',
    'success.simulated': '\u6A21\u62DF',
    'success.close': '\u8FD4\u56DE\u9996\u9875',
    'qris.supportButton': '\u626B\u63CF QR \u652F\u6301',
    'support.topEyebrow': '\u652F\u6301 iziForm',
    'support.topTitle': '\u5982\u679C iziForm \u5BF9\u4F60\u7684\u5DE5\u4F5C\u6709\u5E2E\u52A9\uFF0C\u4F60\u7684\u4E00\u70B9\u652F\u6301\u5BF9\u6211\u4EEC\u610F\u4E49\u5F88\u5927\u3002',
    'support.topDesc': '\u6211\u4EEC\u5E0C\u671B iziForm \u4FDD\u6301\u8F7B\u76C8\u3001\u6574\u6D01\uFF0C\u5E76\u6301\u7EED\u6210\u957F\u3002\u4F60\u7684\u652F\u6301\u80FD\u5E2E\u52A9\u6211\u4EEC\u7528\u5FC3\u6253\u78E8\u8FD9\u4E2A\u4EA7\u54C1\u3002',
    'support.topCta': '\u652F\u6301 iziForm',
    'support.flowLabel': '\u652F\u6301\u6D41\u7A0B',
    'support.flow1': '\u9009\u62E9\u4F60\u6700\u8212\u670D\u7684\u652F\u6301\u65B9\u5F0F\u3002',
    'support.flow2': '\u901A\u8FC7\u53EF\u7528\u7684\u5B89\u5168\u94FE\u63A5\u5B8C\u6210\u652F\u6301\u3002',
    'support.flow3': '\u6211\u4EEC\u4F1A\u628A\u4F60\u7684\u652F\u6301\u7528\u4E8E\u7EF4\u62A4\u3001\u4F18\u5316\u548C\u53D1\u5C55 iziForm\u3002',
    'support.historyLabel': '\u521B\u5EFA\u8BB0\u5F55',
    'support.historyForms': '\u5DF2\u521B\u5EFA\u8868\u5355',
    'support.historySheets': '\u5DF2\u5C31\u7EEA\u7684 HR Sheet',
    'support.historyLast': '\u6700\u8FD1\u6D3B\u52A8',
    'support.historyEmpty': '\u6682\u65E0\u6D3B\u52A8',
    'support.storyLabel': '\u6765\u81EA\u6211\u4EEC\u7684\u5C0F\u6545\u4E8B',
    'support.storyBody': "<p>\u8001\u5b9e\u8bf4\uff0ciziForm \u4e00\u5f00\u59cb\u5e76\u4e0d\u662f\u4ece\u4ec0\u4e48\u5b8f\u5927\u7684\u70b9\u5b50\u8bde\u751f\u7684\u3002</p><p>\u5b83\u6765\u81ea\u4e00\u4e9b\u5c0f\u5c0f\u7684\u70e6\u8e81\uff0c\u6162\u6162\u5806\u79ef\u8d77\u6765\uff1a\u770b\u817b\u4e86\u5343\u7bc7\u4e00\u5f8b\u7684\u8868\u5355\uff0c\u95ee\u9898\u7ed5\u6765\u7ed5\u53bb\u4e0d\u6e05\u695a\uff0c\u672c\u8be5\u5f88\u7b80\u5355\u7684\u6570\u636e\u5374\u53d8\u5f97\u9ebb\u70e6\u3002</p><p>\u6211\u4eec\u5c31\u60f3\uff0c\u96be\u9053\u4e0d\u80fd\u505a\u4e00\u4e2a\u66f4\u597d\u7528\u3001\u66f4\u597d\u770b\u7684\u8868\u5355\u5417\uff1f\u6253\u5f00\u65f6\u611f\u89c9\u6574\u6d01\u3001\u5b89\u5fc3\uff0c\u4e0d\u4f1a\u8ba9\u4eba\u4e00\u770b\u5c31\u4e0d\u60f3\u586b\u3002\u800c\u5728\u80cc\u540e\uff0c\u521b\u5efa\u8868\u5355\u7684\u4eba\u4f9d\u7136\u80fd\u5b8c\u5168\u638c\u63e1\u81ea\u5df1\u7684\u6570\u636e\u2014\u2014\u4e0d\u7528\u6258\u7ba1\u5230\u522b\u5904\uff0c\u4e5f\u4e0d\u7528\u88ab\u590d\u6742\u7684\u8bbe\u7f6e\u6298\u817e\u3002</p><p>\u5bf9\u6211\u4eec\u6765\u8bf4\uff0ciziForm \u4e0d\u53ea\u662f\u586b\u5199\u6846\u3002\u5b83\u662f\u5bf9\u586b\u5199\u8005\u65f6\u95f4\u7684\u5c0a\u91cd\uff0c\u4e5f\u662f\u5bf9\u521b\u5efa\u8005\u4ed8\u51fa\u7684\u5c0a\u91cd\u3002\u8ba9\u586b\u5199\u7684\u4eba\u4e0d\u518d\u89c9\u5f97\u50cf\u88ab\u5ba1\u95ee\uff0c\u8ba9\u521b\u5efa\u7684\u4eba\u4e0d\u518d\u89c9\u5f97\u5728\u548c\u5de5\u5177\u8f83\u52b2\u3002</p><p>\u4e5f\u6b63\u662f\u4ece\u8fd9\u91cc\uff0c\u6211\u4eec\u5b66\u5230\u4e86\u5173\u4e8e\u5de5\u4f5c\u65b9\u5f0f\u7684\u91cd\u8981\u4e00\u8bfe\u3002</p><p>\u5bf9\u6211\u4eec\u6765\u8bf4\uff0c\u4e13\u4e1a\u662f\u5173\u4e8e\u8d23\u4efb\u3002\u5982\u679c\u6211\u4eec\u8bf4\u80fd\u505a\u5230\uff0c\u5c31\u4f1a\u5c3d\u529b\u505a\u5230\u3002\u5982\u679c\u6709\u4e0d\u8db3\uff0c\u6211\u4eec\u5c31\u4fee\u6b63\u3002\u800c\u5173\u4e8e\u4fe1\u4efb\uff0c\u4f60\u6258\u4ed8\u7684\u6570\u636e\u80cc\u540e\u662f\u771f\u5b9e\u7684\u4eba\u5728\u5b88\u62a4\uff0c\u6211\u4eec\u4f1a\u8ba4\u771f\u5bf9\u5f85\uff0c\u4e5f\u613f\u610f\u4e3a\u6b64\u8d1f\u8d23\u3002</p><p>\u5982\u679c\u8fd9\u4e2a\u5c0f\u5c0f\u7684\u4ea7\u54c1\u80fd\u5e2e\u5230\u4f60\u7684\u4e00\u5929\u2014\u2014\u65e0\u8bba\u662f\u5de5\u4f5c\u3001\u751f\u610f\u3001\u6d3b\u52a8\uff0c\u8fd8\u662f\u53ea\u662f\u5411\u670b\u53cb\u6536\u96c6\u56de\u7b54\u2014\u2014\u5bf9\u6211\u4eec\u6765\u8bf4\u5c31\u5df2\u7ecf\u8db3\u591f\u4e86\u3002</p><p>\u5982\u679c\u4f60\u613f\u610f\u652f\u6301\u6211\u4eec\uff0c\u65e0\u8bba\u591a\u5c0f\uff0c\u6bd4\u5982\u628a\u5b83\u5206\u4eab\u7ed9\u670b\u53cb\u3001\u7ed9\u6211\u4eec\u53cd\u9988\uff0c\u6216\u8005\u7ee7\u7eed\u4f7f\u7528 iziForm\uff0c\u90fd\u662f\u6211\u4eec\u7ee7\u7eed\u7528\u5fc3\u7ef4\u62a4\u3001\u8865\u9f50\u4e0d\u8db3\u3001\u6539\u8fdb\u4f53\u9a8c\u7684\u771f\u6b63\u52a8\u529b\u3002</p><p>\u8c22\u8c22\u4f60\u6765\u5230\u8fd9\u91cc\uff0c\u4e5f\u8c22\u8c22\u4f60\u4f7f\u7528 iziForm\u3002\u80fd\u5728\u8fd9\u6837\u7684\u5c0f\u4e8b\u4e0a\u966a\u4f34\u4f60\u7684\u4e00\u5929\uff0c\u6211\u4eec\u771f\u7684\u5f88\u5f00\u5fc3\u3002</p>",

    'qris.supportNote': '\u652F\u6301 iziForm \u7EE7\u7EED\u6210\u957F\u3002',
    'qris.eyebrow': '\u901A\u8FC7 QRIS \u652F\u6301',
    'qris.title': '\u652F\u6301 iziForm',
    'qris.desc': '\u626B\u63CF QRIS \u6216\u901A\u8FC7 Web / Global \u652F\u4ED8\u652F\u6301 iziForm \u7EE7\u7EED\u53D1\u5C55\u3002',
    'qris.empty': '\u5C1A\u672A\u4E0A\u4F20 QRIS\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u652F\u4ED8\u65B9\u5F0F\u3002',
    'qris.merchant': '\u5546\u6237\u540D\u79F0 / QMID',
    'qris.merchantFallback': 'IZIFORM-QRIS',
    'qris.merchantPlaceholder': '\u4F8B\u5982\uFF1AIZIFORM-QRIS',
    'qris.image': '\u4E0A\u4F20 QRIS \u56FE\u7247',
    'qris.hint': '\u4E0A\u4F20\u60A8\u81EA\u5DF1\u7684 QRIS \u56FE\u7247\u3002\u56FE\u7247\u4EC5\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u4E2D\u3002',
    'cv.badge': '\u7B80\u5386\u5206\u6790',
    'cv.title': '\u81EA\u52A8\u586B\u5145\u5C31\u7EEA',
    'cv.subtitle': '\u5728\u6D4F\u89C8\u5668\u4E2D\u8BFB\u53D6\u7B80\u5386\uFF0C\u7528\u4E8E\u81EA\u52A8\u586B\u5145\u548C\u7B80\u6D01\u5339\u914D\u6307\u793A\u3002',
    'cv.uploadPrompt': '\u4E0A\u4F20 PDF \u7B80\u5386\u4EE5\u542F\u7528\u81EA\u52A8\u586B\u5145\u548C\u5339\u914D\u6307\u793A\u3002',
    'cv.unreadable': '\u65E0\u6CD5\u8BFB\u53D6\u6B64 PDF \u7684\u6587\u672C\u3002\u8BF7\u624B\u52A8\u586B\u5199\u5FC5\u586B\u5B57\u6BB5\u3002',
    'cv.scoreLabel': '\u5339\u914D\u5EA6',
    'cv.levelExcellent': '\u975E\u5E38\u5339\u914D',
    'cv.levelGood': '\u5339\u914D',
    'cv.levelFair': '\u90E8\u5206\u5339\u914D',
    'cv.levelLow': '\u4F4E',
    'cv.levelMedium': '\u4E2D',
    'cv.levelHigh': '\u9AD8',
    'cv.matchedLabel': '\u68C0\u6D4B\u5230\u7684\u5173\u952E\u8BCD',
    'cv.noMatch': '\u672A\u68C0\u6D4B\u5230\u5173\u952E\u8BCD',
    'cv.fieldsFilled': '\u5DF2\u586B\u5145\u5B57\u6BB5',
    'cv.autofilledBadge': '\u7531\u7B80\u5386\u81EA\u52A8\u586B\u5145',
    'hr.cvBasicHint': '\u7B80\u5386\u5DF2\u9644\u52A0\u4EE5\u4F9B\u53C2\u8003\u3002',
    'toast.cvAutofillLocked': '\u7B80\u5386\u81EA\u52A8\u586B\u5145\u548C\u8BC4\u5206\u9002\u7528\u4E8E Pro \u548C Business \u5957\u9910\u3002',
    'cv.missingFields': '\u7F3A\u5931\u5B57\u6BB5',
    'cv.payloadLabel': 'Webhook \u8F7D\u8377\u9884\u89C8',
    'toast.invalidEmail': 'Google \u90AE\u7BB1\u65E0\u6548\u3002',
    'toast.invalidUrl': '\u8BF7\u8F93\u5165\u6709\u6548\u7684 http:// \u6216 https:// URL\u3002',
    'toast.hrSheetSaved': 'HR Sheet \u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002',
    'toast.hrSheetInvalid': '\u8BF7\u586B\u5199\u6709\u6548\u7684 Sheet/Drive \u7AEF\u70B9\u3002',
    'toast.hrSheetTestOk': 'HR Sheet \u8FDE\u63A5\u6D4B\u8BD5\u6210\u529F\u3002',
    'toast.hrSheetTestFailed': '\u8FDE\u63A5\u6D4B\u8BD5\u5931\u8D25\uFF0C\u7AEF\u70B9\u4ECD\u5DF2\u4FDD\u5B58\u3002',
    'toast.sharedConfigLoaded': '\u5DF2\u5E94\u7528\u6765\u81EA\u5019\u9009\u4EBA\u94FE\u63A5\u7684 HR \u914D\u7F6E\u3002',
    'toast.settingsSavedWebhook': '\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002Webhook \u5DF2\u6FC0\u6D3B \u2014 \u63D0\u4EA4\u65F6\u5C06\u53D1\u9001\u6570\u636E\u3002',
    'toast.settingsSavedSim': '\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002Webhook \u4E3A\u7A7A \u2014 \u63D0\u4EA4\u5C06\u4E3A\u6A21\u62DF\u72B6\u6001\u3002',
    'toast.backDashboard': '\u8FD4\u56DE\u5206\u7C7B\u4EEA\u8868\u76D8',
    'toast.sheetReset': 'Google Sheet \u8FDE\u63A5\u5DF2\u91CD\u7F6E\u3002\u51C6\u5907\u597D\u540E\u8BF7\u91CD\u65B0\u586B\u5199\u3002',
    'toast.switchCategory': '\u5DF2\u5207\u6362\u5230\u5206\u7C7B\uFF1A{name}',
    'toast.simulationStarted': '\u6A21\u62DF\u6A21\u5F0F\u5DF2\u542F\u52A8 \u2014 \u793A\u4F8B\u6570\u636E\u5DF2\u586B\u5145\u3002',
    'toast.simulationFinished': '\u6A21\u62DF\u5B8C\u6210\u3002\u8BF7\u67E5\u770B\u53D1\u9001\u6458\u8981\u3002',
    'toast.pdfReading': '\u6B63\u5728\u6D4F\u89C8\u5668\u4E2D\u8BFB\u53D6\u7B80\u5386 PDF \u6587\u672C...',
    'toast.pdfAutofilled': '\u7B80\u5386\u5DF2\u8BFB\u53D6\u3002\u5019\u9009\u4EBA\u6570\u636E\u5DF2\u81EA\u52A8\u586B\u5145\u3002',
    'toast.pdfUnreadable': '\u65E0\u6CD5\u8BFB\u53D6 PDF \u6587\u672C\uFF0C\u8BF7\u624B\u52A8\u586B\u5199\u6570\u636E\u3002',
    'toast.pdfError': 'PDF \u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u586B\u5199\u6570\u636E\u3002',
    'toast.cvRequired': '\u7EE7\u7EED\u524D\u5FC5\u987B\u4E0A\u4F20 PDF \u7B80\u5386\u3002',
    'toast.required': '\u6B64\u5B57\u6BB5\u4E3A\u5FC5\u586B\u9879',
    'toast.requiredFieldsMissing': '\u8BF7\u5148\u586B\u5199\u5FC5\u586B\u5B57\u6BB5\u518D\u63D0\u4EA4',
    'toast.hrFreeMode': 'Free \u57FA\u7840\u6A21\u5F0F\u5DF2\u542F\u7528 \u2014 \u5DF2\u9009\u62E9\u4E2D\u6027\u6A21\u677F\u3002',
    'toast.hrPackageSelected': '\u5DF2\u9009\u62E9 {plan} \u5957\u9910 \u2014 \u8BF7\u5728\u6458\u8981\u4E2D\u7EE7\u7EED\u652F\u4ED8\u3002',
    'toast.hrPackageCancelled': '\u5DF2\u53D6\u6D88 {plan} \u5957\u9910 \u2014 \u8FD4\u56DE Free\u3002',
    'toast.hrFreeFinishingConfirmed': 'Free \u5DF2\u786E\u8BA4 \u2014 HR \u8868\u5355\u53EF\u76F4\u63A5\u4F7F\u7528\u3002',
    'toast.hrPackageConfirmed': '{plan} \u5957\u9910\u5DF2\u6FC0\u6D3B\u3002HR \u8868\u5355\u51C6\u5907\u5C31\u7EEA\u3002',
    'toast.theme': 'UI \u4E3B\u9898\u5DF2\u66F4\u6539\uFF1A{name}',
    'toast.font': '\u5B57\u4F53\u5DF2\u66F4\u6539\uFF1A{name}',
    'toast.language': '\u8BED\u8A00\u5DF2\u66F4\u6539\uFF1A{name}',
    'toast.languageLocked': '\u7CFB\u7EDF\u8BED\u8A00 ID/EN/\u4E2D\u6587 \u5BF9\u6240\u6709\u5957\u9910\u5F00\u653E\u3002',
    'toast.copied': '\u94FE\u63A5\u5DF2\u590D\u5236\uFF1A{url}',
    'toast.link': '\u94FE\u63A5\uFF1A{url}',
    'toast.copyFailed': '\u81EA\u52A8\u590D\u5236\u4E0D\u53EF\u7528\uFF0C\u8BF7\u4F7F\u7528\u663E\u793A\u7684\u94FE\u63A5\u3002'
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
  zh: '中文'
};

function t(key, vars) {
  const active = I18N[state.currentLanguage] || I18N.id;
  let value = active[key] !== undefined ? active[key] : (I18N.id[key] !== undefined ? I18N.id[key] : key);
  if (vars) {
    const merged = { ...vars };
    if (merged.plan && !merged.tier) merged.tier = merged.plan;
    if (merged.tier && !merged.plan) merged.plan = merged.tier;
    Object.entries(merged).forEach(([name, replacement]) => {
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
      category: `${String(fixedQuestions.length + index + 1).padStart(2, '0')} \u2022 ${t('hr.additionalQuestions')}`,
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
      subText: `Official Career Portal \u2022 ${requirement.position} \u2022 ${requirement.location}`,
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

function positionDisplayMenu() {
  const menu = document.getElementById('display-menu');
  const wrap = document.getElementById('display-trigger-wrap');
  if (!menu || !wrap || menu.classList.contains('hidden')) return;
  menu.style.left = 'auto';
  menu.style.right = '0px';
  const rect = menu.getBoundingClientRect();
  const pad = 8;
  if (rect.right > window.innerWidth - pad) {
    menu.style.right = `${Math.max(0, rect.right - (window.innerWidth - pad))}px`;
  }
  const leftRect = menu.getBoundingClientRect();
  if (leftRect.left < pad) {
    menu.style.right = `${Math.max(0, parseFloat(menu.style.right || '0') - (pad - leftRect.left))}px`;
  }
}

function toggleDisplayMenu() {
  const menu = document.getElementById('display-menu');
  const button = document.getElementById('display-menu-btn');
  if (!menu || !button) return;
  const shouldOpen = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldOpen);
  button.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen) requestAnimationFrame(positionDisplayMenu);
}

function closeDisplayMenu() {
  const menu = document.getElementById('display-menu');
  const button = document.getElementById('display-menu-btn');
  if (menu) {
    menu.classList.add('hidden');
    menu.style.left = '';
    menu.style.right = '';
  }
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
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.getAttribute('data-i18n-html'));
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
    languageNote.textContent = '';
    languageNote.classList.add('hidden');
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
  renderHrFinishingSummary();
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
    renderHrBuilder();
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
  renderHrFinishingSummary();
  renderCheckoutPayment();
  if (typeof renderHrPackageModalTier === "function") renderHrPackageModalTier();
  if (!silent) showToast(t('toast.language', { name: LANGUAGE_LABELS[lang] || lang.toUpperCase() }));
}

function enforceHrLanguagePlan() {
  if (!I18N[state.currentLanguage]) state.currentLanguage = 'id';
  applyTranslations();
  const languageNote = document.getElementById('language-plan-note');
  if (languageNote) {
    languageNote.textContent = '';
    languageNote.classList.add('hidden');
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
  openInfoPanel('support');
  updateQrisPreview();
  renderSupportDashboard();
}

function openQrisModal() {
  openSupportModal();
  setSupportMethod('qris', true);
}

function closeQrisModal() {
  openMainSection('kategori');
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

const CvParser = {
  normalizeText(text) { return String(text || '').replace(/\u0000/g, ' ').replace(/\s+/g, ' ').trim(); },
  async extractText(file) {
    if (!file) return { text: '', readable: false, reason: 'empty' };
    const name = String(file.name || '').toLowerCase();
    const type = String(file.type || '').toLowerCase();
    const isPdf = type === 'application/pdf' || /\.pdf$/i.test(name);
    const isDocx = type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || /\.docx$/i.test(name);
    const isDoc = type === 'application/msword' || /\.doc$/i.test(name);
    if (isDoc) return { text: '', readable: false, reason: 'doc_unsupported' };
    if (isPdf) { const text = await this.extractPdfText(file); return { text, readable: text.length > 20, reason: text.length > 20 ? '' : 'unreadable' }; }
    if (isDocx) { const text = await this.extractDocxText(file); return { text, readable: text.length > 20, reason: text.length > 20 ? '' : 'unreadable' }; }
    return { text: '', readable: false, reason: 'unsupported' };
  },
  async extractPdfText(file) {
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
        const text = this.normalizeText(pages.join('\n'));
        if (text) return text;
      } catch (_) { return this.extractPdfTextLegacy(file); }
    }
    return this.extractPdfTextLegacy(file);
  },
  async extractPdfTextLegacy(file) {
    try {
      const buffer = await file.arrayBuffer();
      const raw = new TextDecoder('latin1').decode(buffer);
      const streamRegex = /stream\r?\n([\s\S]*?)endstream/g;
      const streams = []; let streamMatch;
      while ((streamMatch = streamRegex.exec(raw)) !== null) streams.push(streamMatch[1].replace(/^\r?\n/, '').replace(/\r?\n$/, ''));
      const decoded = [];
      for (const stream of streams) {
        let content = stream;
        if (typeof DecompressionStream !== 'undefined' && /[\x00-\x08\x0e-\x1f]/.test(content)) {
          try {
            const bytes = new Uint8Array(content.length);
            for (let i = 0; i < content.length; i += 1) bytes[i] = content.charCodeAt(i) & 0xff;
            const ds = new DecompressionStream('deflate');
            const writer = ds.writable.getWriter(); writer.write(bytes); writer.close();
            content = new TextDecoder('latin1').decode(await new Response(ds.readable).arrayBuffer());
          } catch (_) { content = ''; }
        }
        decoded.push(content);
      }
      const values = []; const stringRegex = /\((?:\\.|[^\\()])*\)/g; let m;
      while ((m = stringRegex.exec(decoded.join('\n'))) !== null) values.push(m[0].slice(1, -1).replace(/\\([()\\])/g, '$1').replace(/\\n/g, ' ').replace(/\\r/g, ' '));
      return this.normalizeText(values.join(' '));
    } catch (_) { return ''; }
  },
  async extractDocxText(file) {
    try {
      const buffer = await file.arrayBuffer();
      if (typeof JSZip !== 'undefined') {
        const zip = await JSZip.loadAsync(buffer);
        const doc = zip.file('word/document.xml');
        if (!doc) return '';
        const xml = await doc.async('string');
        return this.normalizeText(xml.replace(/<w:tab[^>]*\/>/g,' ').replace(/<w:br[^>]*\/>/g,'\n').replace(/<w:p[^>]*>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'"));
      }
      const raw = new TextDecoder('utf-8').decode(new Uint8Array(buffer));
      const xmlMatch = raw.match(/<w:document[\s\S]*<\/w:document>/);
      return xmlMatch ? this.normalizeText(xmlMatch[0].replace(/<w:tab[^>]*\/>/g,' ').replace(/<w:br[^>]*\/>/g,'\n').replace(/<w:p[^>]*>/g,'\n').replace(/<[^>]+>/g,' ')) : '';
    } catch (_) { return ''; }
  },
  parseProfile(text) {
    const clean = this.normalizeText(text);
    const nameMatch = clean.match(/(?:nama lengkap|full name|nama|name)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{3,60})/i);
    const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const phoneMatch = clean.match(/(?:\+?62|0)[\d\s().-]{8,18}/);
    const cityMatch = clean.match(/(?:domisili|lokasi|location|kota|city)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{2,40})/i);
    const educationMatch = clean.match(/(?:pendidikan|education|degree|jurusan|major|\u5b66\u5386)[\s:.-]*([A-Za-z\u00C0-\u024F0-9/,&(). -]{3,80})/i);
    const yearMatch = clean.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5e74)/i);
    const skillsMatch = clean.match(/(?:skill|skills|keahlian|kemampuan|tools?)[\s:.-]*([A-Za-z0-9,+#/(). -]{3,120})/i);
    return {
      name: nameMatch ? this.normalizeText(nameMatch[1]) : '',
      email: emailMatch ? emailMatch[0] : '',
      phone: phoneMatch ? this.normalizeText(phoneMatch[0]) : '',
      domicile: cityMatch ? this.normalizeText(cityMatch[1]) : '',
      education: educationMatch ? this.normalizeText(educationMatch[1]) : '',
      years: yearMatch ? Number(yearMatch[1]) : 0,
      skillsText: skillsMatch ? this.normalizeText(skillsMatch[1]) : ''
    };
  }
};

const HrMatcher = {
  splitKeywords(value) { return String(value || '').split(/[,;\n|/•]+/).map((v) => v.trim()).filter(Boolean); },
  getStatus(score) { return score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low'; },
  evaluate(text, requirement = currentHrRequirement()) {
    const lower = String(text || '').toLowerCase();
    const keywords = this.splitKeywords(requirement.skills);
    const matched = keywords.filter((k) => lower.includes(k.toLowerCase()));
    const missing = keywords.filter((k) => !lower.includes(k.toLowerCase()));
    const minYears = Math.max(0, Number(requirement.minYears) || 0);
    const yearMatch = String(text || '').match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5e74)/i);
    const foundYears = yearMatch ? Number(yearMatch[1]) : 0;
    const yearsOk = minYears === 0 ? true : foundYears >= minYears;
    const eduExpected = String(requirement.education || requirement.educationField || '').trim();
    const eduTokens = this.splitKeywords(eduExpected).filter((k) => k.length > 2);
    const eduOk = eduTokens.length ? eduTokens.some((k) => lower.includes(k.toLowerCase())) : /s1|s2|d3|d4|bachelor|master|diploma|sarjana|magister|bootcamp|sertifikasi|certification|\u672c\u79d1|\u7855\u58eb|\u8bc1\u4e66/i.test(lower);
    const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
    const hasPhone = /(?:\+?62|0)[\d\s().-]{8,18}/.test(text);
    let score = 20;
    score += keywords.length ? Math.round((matched.length / keywords.length) * 45) : 15;
    score += yearsOk ? 15 : (minYears ? Math.max(0, 15 - Math.min(15, (minYears - foundYears) * 5)) : 0);
    score += eduOk ? 10 : 0;
    score += hasEmail ? 5 : 0;
    score += hasPhone ? 5 : 0;
    score = Math.max(0, Math.min(100, Math.round(score)));
    const status = this.getStatus(score);
    const statusLabel = status === 'high' ? t('cv.statusHigh') : status === 'medium' ? t('cv.statusMedium') : t('cv.statusLow');
    return { score, status, statusLabel, matched, missing, keywords, foundYears, minYears, yearsOk, eduExpected, eduOk, hasEmail, hasPhone };
  }
};

const HrCandidateAnalyzer = {
  build(cvParse, requirement = currentHrRequirement()) {
    const match = cvParse && cvParse.match ? cvParse.match : HrMatcher.evaluate(cvParse && cvParse.text || '', requirement);
    const profile = cvParse && cvParse.profile ? cvParse.profile : {};
    const name = getHrAnswerValue('recruit_name') || profile.name || '-';
    const role = requirement.position || t('hr.customRole');
    const summary = t('cv.analysisSummaryText', { name, role, score: match.score, status: match.statusLabel });
    const strengths = [];
    if (match.matched.length) strengths.push(t('cv.analysisStrengthSkills', { skills: match.matched.slice(0, 5).join(', ') }));
    if (match.yearsOk) strengths.push(t('cv.analysisStrengthYears', { years: match.foundYears || requirement.minYears || 0 }));
    if (match.eduOk) strengths.push(t('cv.analysisStrengthEdu'));
    if (match.hasEmail && match.hasPhone) strengths.push(t('cv.analysisStrengthContact'));
    if (!strengths.length) strengths.push(t('cv.analysisStrengthFallback'));
    const notes = [];
    if (match.missing.length) notes.push(t('cv.analysisNoteMissing', { skills: match.missing.slice(0, 5).join(', ') }));
    if (!match.yearsOk) notes.push(t('cv.analysisNoteYears', { min: match.minYears, found: match.foundYears || 0 }));
    if (match.eduExpected && !match.eduOk) notes.push(t('cv.analysisNoteEdu', { edu: match.eduExpected }));
    if (!notes.length) notes.push(t('cv.analysisNoteReady'));
    return { summary, strengths, notes, match };
  }
};

function computeCandidateMatch(text, requirement = currentHrRequirement()) {
  const result = HrMatcher.evaluate(text, requirement);
  return { matched: result.matched, missing: result.missing, score: result.score, level: result.statusLabel, status: result.status, role: requirement.position, match: result };
}

function applyCvAutofill(text, options = {}) {
  if (!hasHrCapability('pro')) { showToast(t('toast.cvAutofillLocked')); return { applied: false, filled: [] }; }
  const profile = CvParser.parseProfile(text);
  const match = HrMatcher.evaluate(text, currentHrRequirement());
  const filled = [];
  const setValue = (id, value) => {
    const clean = CvParser.normalizeText(value);
    if (!clean) return;
    const existing = CvParser.normalizeText(state.userResponses[id]);
    if (existing && existing === clean) return;
    state.userResponses[id] = clean;
    filled.push(id);
  };
  setValue('recruit_name', profile.name);
  setValue('recruit_email', profile.email);
  setValue('recruit_wa', profile.phone);
  setValue('recruit_domisili', profile.domicile);
  setValue('recruit_education', profile.education);
  if (profile.years) setValue('recruit_experience', `${profile.years}+ ${t('cv.yearsUnit')}`);
  if (match.matched.length) setValue('recruit_skills', match.matched.join(', '));
  else if (profile.skillsText) setValue('recruit_skills', profile.skillsText);
  const previous = state.cvParse && typeof state.cvParse === 'object' ? state.cvParse : {};
  state.cvParse = {
    ...previous, text: CvParser.normalizeText(text), filled, matched: match.matched, missing: match.missing,
    score: match.score, level: match.statusLabel, status: match.status, role: currentHrRequirement().position || '',
    requirement: currentHrRequirement(), profile, match, fileName: options.fileName || previous.fileName || '', readable: true
  };
  state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
  renderCurrentQuestion();
  return { applied: true, filled, match };
}

function renderCvMatchPanel() {
  const panel = document.getElementById('cv-match-panel');
  if (!panel) return;
  const hasUpload = Boolean(state.userResponses['recruit_cv']);
  if (state.activePresetKey !== 'recruit' || !hasHrCapability('pro') || !hasUpload || !state.cvParse) {
    panel.classList.add('hidden'); panel.innerHTML = ''; return;
  }
  const cv = state.cvParse;
  const match = cv.match || HrMatcher.evaluate(cv.text || '', currentHrRequirement());
  const analysis = cv.analysis || HrCandidateAnalyzer.build({ ...cv, match }, currentHrRequirement());
  cv.match = match; cv.analysis = analysis; cv.level = match.statusLabel; cv.score = match.score; cv.status = match.status;
  const isBusiness = hasHrCapability('business');
  const strengths = (analysis.strengths || []).slice(0, isBusiness ? 5 : 2);
  const notes = (analysis.notes || []).slice(0, isBusiness ? 5 : 2);
  const missing = match.missing.length ? match.missing.slice(0, isBusiness ? 8 : 4).join(', ') : t('cv.noneMissing');
  panel.innerHTML = `
    <span class="cv-badge">${escapeHtml(t('cv.badge'))}</span>
    <strong class="cv-title">${escapeHtml(t('cv.title'))}</strong>
    <span class="cv-subtitle">${escapeHtml(t('cv.subtitle'))}</span>
    <div class="cv-score-row">
      ${isBusiness ? `<span class="cv-score">${escapeHtml(String(match.score))}%</span>` : `<span class="cv-score cv-score-status">${escapeHtml(match.statusLabel)}</span>`}
      <span class="cv-score-label">${isBusiness ? `${escapeHtml(t('cv.scoreLabel'))} \u00B7 ${escapeHtml(match.statusLabel)}` : escapeHtml(t('cv.scoreLabel'))}</span>
    </div>
    <div class="cv-match-track"><span style="width:${Math.max(0, Math.min(100, match.score))}%"></span></div>
    ${isBusiness ? `<p class="cv-meta"><b>${escapeHtml(t('cv.matchedLabel'))}:</b> ${escapeHtml(match.matched.length ? match.matched.join(' \u00B7 ') : t('cv.noMatch'))}</p>
    <p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>` : `<p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>`}
    <div class="cv-analysis-grid ${isBusiness ? '' : 'cv-analysis-grid-simple'}">
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisStrengths'))}</b><ul>${strengths.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisNotes'))}</b><ul>${notes.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      ${isBusiness ? `<div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisSummary'))}</b><p>${escapeHtml(analysis.summary || '-')}</p></div>` : ''}
    </div>
    <p class="cv-disclaimer">${escapeHtml(t('cv.disclaimer'))}</p>`;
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
  window.addEventListener('resize', () => { updateCandidatePortalOffsets(); positionDisplayMenu(); });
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
  const isRecruitForm = isForm && state.activePresetKey === 'recruit';
  const isApplicantSide = isRecruitForm && state.hrActiveSide === 'b';
  const isPublicApplicant = isPublicApplicantMode();
  // Both modes: applicant side uses full template (no double UI).
  // HR preview: show back-to-Portal HR switcher. Public applicant: hide all back-to-HR controls.
  const isApplicantFullTemplate = isApplicantSide;

  setAppMode(isPublicApplicant ? APP_MODE.PUBLIC_APPLICANT : APP_MODE.HR_PREVIEW);
  document.body.classList.toggle('applicant-full-template', isApplicantFullTemplate);

  const languageControl = document.getElementById('language-control');
  const hideApplicantLanguageToggle = isApplicantFullTemplate;

  if (dashboard) dashboard.classList.toggle('hidden', state.view !== 'dashboard');
  if (form) form.classList.toggle('hidden', !isForm);
  if (banner) banner.classList.toggle('hidden', !(isForm && state.isSimulation) || isApplicantFullTemplate);
  if (ribbon) ribbon.classList.toggle('hidden', !isRecruitForm || isApplicantFullTemplate);
  if (portal) portal.classList.toggle('hidden', !isRecruitForm);
  if (stickyHeader) stickyHeader.classList.toggle('hidden', !isRecruitForm);
  if (careerShell) careerShell.classList.toggle('hidden', !isRecruitForm);
  const formNavRow = document.getElementById('form-nav-row');
  const workspaceGuide = document.getElementById('workspace-guide');
  const appHeader = document.querySelector('.app-header');
  const appSubheader = document.querySelector('.app-subheader');
  // HR preview: keep side switcher visible as "Kembali ke Portal HR" path; Public applicant: never show.
  const showHrPreviewChrome = isRecruitForm && !isPublicApplicant;
  if (formSideSwitcher) formSideSwitcher.classList.toggle('hidden', !showHrPreviewChrome);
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
  if (isPublicApplicantMode()) return;
  if (panelKey === 'hrBuilder') {
    setAppMode(APP_MODE.HR_PREVIEW);
    openRecruitWorkspace();
    return;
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
  if (isPublicApplicantMode()) return;
  setAppMode(APP_MODE.HR_PREVIEW);
  state.activePanel = '';
  renderInfoPanels();
  scrollToSection(sectionId);
}

function renderDashboard() {
  if (isPublicApplicantMode()) {
    state.view = 'form';
    state.activePresetKey = state.activePresetKey || 'recruit';
    state.hrActiveSide = 'b';
    setAppMode(APP_MODE.PUBLIC_APPLICANT);
    toggleViews();
    renderActivePresetHeader();
    renderCurrentQuestion();
    return;
  }
  clearAdvanceTimer();
  setAppMode(APP_MODE.HR_PREVIEW);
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
      const showStatus = key !== 'custom';
      const isReady = key === 'recruit';
      const statusClass = isReady ? 'is-ready' : 'is-progress';
      const statusLabel = isReady ? t('categories.statusReady') : t('categories.statusInProgress');
      return `
        <article class="category-card-wrap">
          <button type="button" onclick="chooseCategory('${key}', false)"
                  class="category-card" aria-label="${escapeHtml(t('categories.open'))}: ${escapeHtml(p.categoryLabel)}">
            ${showStatus ? `<span class="category-status-badge ${statusClass}">${escapeHtml(statusLabel)}</span>` : ''}
            <span class="category-index">${String(index + 1).padStart(2, '0')}</span>
            <span class="category-icon" aria-hidden="true">${escapeHtml(p.categoryIcon)}</span>
            <span class="category-card-copy">
              <span class="category-card-label">${escapeHtml(p.categoryLabel)}</span>
              <span class="category-card-desc">${escapeHtml(p.categoryDesc)}</span>
            </span>
            <span class="category-arrow" aria-hidden="true">&rarr;</span>
          </button>
          ${key === 'custom' ? `<button type="button" onclick="openInfoPanel('custom')" class="custom-options-btn">${escapeHtml(t('custom.options'))}</button>` : ''}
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
    ['payment-idr-btn', 'checkout-idr-btn', 'custom-idr-btn', 'hr-payment-idr-btn', 'idr'],
    ['payment-usd-btn', 'checkout-usd-btn', 'custom-usd-btn', 'hr-payment-usd-btn', 'usd']
  ].forEach(([headerId, checkoutId, customId, hrId, method]) => {
    const active = method === state.paymentMethod;
    [headerId, checkoutId, customId, hrId].forEach((id) => {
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
    educationField: String(base.educationField ?? base.education ?? ''),
    minYears: String(base.minYears ?? '0'),
    skills: String(base.skills ?? ''),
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
      category: `11 \u2022 ${t('hr.coverLetterTitle')}`,
      title: t('hr.coverLetterTitle'),
      source: 'standard',
      required: Boolean(requirement.coverLetterRequired),
      customIndex: -1
    });
  }
  const custom = getHrCustomFieldsRaw().map((field, index) => ({
    id: field.id,
    category: `${String(fixed.length + index + 1).padStart(2, '0')} \u2022 ${t('hr.additionalQuestions')}`,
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
          <small>${escapeHtml(item.category)} \u00B7 ${escapeHtml(sourceLabel)}</small>
        </div>
        <div class="hr-cardbox-tags">
          <span class="hr-cardbox-tag ${item.visible ? 'active' : 'muted'}">${escapeHtml(statusLabel)}</span>
          <span class="hr-cardbox-tag">${escapeHtml(requiredLabel)}${ruleLabel ? ` \u00B7 ${escapeHtml(ruleLabel)}` : ''}</span>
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
    hint.textContent = `${getHrTemplateLabel(template)} \u00B7 ${locked ? t('hr.fontPairLocked') : pairLabel}`;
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
      : `${t('hr.finishingPaymentConfirmed')} \u00B7 ${t(`payment.${currency}`)}`;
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
    showToast(t('hr.templateLocked', { plan: getHrTierDisplayLabel(template.tier) }));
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
      const suffix = allowed ? '' : ` \u00B7 ${t('hr.templateLockedOption', { plan: getHrTierDisplayLabel(template.tier) })}`;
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
  setTextById('hr-template-access', t('hr.templateAccess', { plan: getHrTierDisplayLabel(getHrCapabilityPlan()) }));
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
        <i>${escapeHtml(r.jobType)} \u00B7 ${escapeHtml(r.location)}</i>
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
  [['hr-side-a-btn', true], ['hr-side-b-btn', false]].forEach(([id, isA]) => {
    const active = isA ? isSideA : !isSideA;
    const button = document.getElementById(id);
    if (!button) return;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  const backBtn = document.getElementById('form-side-a-btn');
  if (backBtn) {
    backBtn.classList.remove('active');
    backBtn.setAttribute('aria-selected', 'false');
  }
}

function openRecruitWorkspace() {
  if (isPublicApplicantMode()) return;
  setAppMode(APP_MODE.HR_PREVIEW);
  clearAdvanceTimer();
  state.activePresetKey = 'recruit';
  state.currentStepIndex = 0;
  state.userResponses = {};
  state.isSimulation = false;
  state.cvParse = null;
  setHrActiveSide('a');
}

function setHrActiveSide(side, silent = false) {
  const nextSide = side === 'b' ? 'b' : 'a';
  // Public applicant mode: never allow navigation back to HR/builder side.
  if (nextSide === 'a' && isPublicApplicantMode()) {
    state.hrActiveSide = 'b';
    renderHrSideSwitcher();
    toggleViews();
    return;
  }
  state.hrActiveSide = nextSide;
  state.activePresetKey = 'recruit';
  clearAdvanceTimer();
  if (state.hrActiveSide === 'a') {
    setAppMode(APP_MODE.HR_PREVIEW);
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

function refreshCvParseAnalysis() {
  if (!state.cvParse) return;
  const req = currentHrRequirement();
  const text = state.cvParse.text || '';
  const match = HrMatcher.evaluate(text, req);
  state.cvParse.match = match;
  state.cvParse.matched = match.matched;
  state.cvParse.missing = match.missing;
  state.cvParse.score = match.score;
  state.cvParse.status = match.status;
  state.cvParse.level = match.statusLabel;
  state.cvParse.role = req.position || '';
  state.cvParse.requirement = req;
  state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req);
}

function updateHrRequirement(field, value) {
  if (!state.hrRequirement) state.hrRequirement = cloneHrRequirement(HR_TEMPLATES.tech[state.currentLanguage] || HR_TEMPLATES.tech.id);
  if (!(field in state.hrRequirement) && !['educationField'].includes(field)) return;
  let nextValue = value;
  if (field === 'minYears') nextValue = String(value || '').replace(/[^0-9]/g, '').slice(0, 2);
  if (field === 'educationField') { state.hrRequirement.educationField = String(value || ''); state.hrRequirement.education = String(value || ''); }
  else { state.hrRequirement[field] = typeof nextValue === 'boolean' ? nextValue : String(nextValue ?? ''); }
  state.hrTemplateKey = 'custom';
  refreshCvParseAnalysis();
  renderHrTemplateButtons();
  renderHrPreview();
  renderBenefitDisplays();
  renderHrCoverLetterControl();
  renderHrCardboxOverview();
  renderHrPricing();
  renderHrRecap();
  renderCompanyIdentity();
  renderCandidatePortal();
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
  return getHrPackageMeta(plan).tier;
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
  return ({ id: 'Indonesia (ID)', en: 'English (EN)', zh: '中文 (ZH)' })[lang] || 'Indonesia (ID)';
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
        label: t('hr.packageSelectedTier', { plan: meta.tier }),
        detail: t('hr.packageSelectedPending')
      };
    }
    return {
      label: t('hr.packageActiveTier', { plan: meta.tier }),
      detail: `${t('hr.packageReady')} \u00B7 ${meta.name} \u00B7 ${meta.price}`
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
      benefitKeys: ['hr.freeBenefit1', 'hr.freeBenefit2', 'hr.freeBenefit3', 'hr.freeBenefit4']
    },
    pro: {
      name: t('pricing.pro'),
      price: data.price,
      periodKey: 'pricing.singleUse',
      benefitKeys: ['hr.proBenefit1', 'hr.proBenefit2', 'hr.proBenefit3', 'hr.proBenefit4']
    },
    business: {
      name: t('pricing.business'),
      price: data.businessPrice,
      periodKey: 'pricing.singleUse',
      benefitKeys: ['hr.businessBenefit1', 'hr.businessBenefit2', 'hr.businessBenefit3', 'hr.businessBenefit4', 'hr.businessBenefit5', 'hr.businessBenefit6']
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
  if (title) title.textContent = gated || pending ? paymentLabel : t('hr.packageModalTitle', { plan: meta.tier });
}

function renderHrPackageStorageStatus() {
  const box = document.getElementById('hr-package-storage-status');
  if (!box) return;
  const items = [
    state.webhookUrl ? t('hr.packageSheetReady') : t('hr.packageSheetPending'),
    state.hrDriveFolderUrl ? t('hr.packageDriveReady') : t('hr.packageDrivePending')
  ];
  box.innerHTML = `<b>${escapeHtml(t('hr.packageStorageStatus'))}</b><span>${items.map((item) => escapeHtml(item)).join(' \u00B7 ')}</span>`;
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
    [t('hr.packageReceiptPlan'), `${meta.name} \u00B7 ${state.hrPackage.price || meta.price}`],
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
  const activeLabel = `${meta.tier} aktif`;
  if (status) {
    status.dataset.plan = plan;
    const label = document.getElementById('hr-package-status-label');
    const detail = document.getElementById('hr-package-status-detail');
    if (label) label.textContent = activeLabel;
    if (detail) detail.textContent = copy.detail;
  }
  const badge = document.getElementById('hr-package-status-badge');
  if (badge) {
    badge.textContent = activeLabel;
    badge.dataset.plan = plan;
  }
  const changeButton = document.getElementById('hr-package-change-btn');
  if (changeButton) { changeButton.classList.add('hidden'); changeButton.style.display = 'none'; }
  document.querySelectorAll('[data-hr-package-plan]').forEach((card) => {
    card.classList.toggle('is-active', active && card.getAttribute('data-hr-package-plan') === plan);
  });
  document.querySelectorAll('[data-hr-select-plan]').forEach((button) => {
    const selected = active && button.getAttribute('data-hr-select-plan') === plan;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const freeChip = document.getElementById('hr-free-try-btn');
  if (freeChip) { freeChip.classList.add('hidden'); freeChip.style.display = 'none'; }
  const dashboardBadge = document.getElementById('hr-package-dashboard-badge');
  if (dashboardBadge) { dashboardBadge.textContent = ''; dashboardBadge.classList.add('hidden'); }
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
      <small>${escapeHtml(data.active ? `${t('hr.packageActive')} \u00B7 ${data.tierLabel}` : t('hr.finishingNoteDraft'))}</small>`;
  }
  const finishButton = document.getElementById('hr-finish-btn');
  if (finishButton) {
    finishButton.classList.toggle('is-ready', data.active);
    finishButton.setAttribute('aria-label', `${t('hr.finishCta')} \u00B7 ${data.active ? t('hr.finishingReady') : t('hr.finishingDraft')}`);
  }
}

function renderHrFinishingSummary() {
  renderHrFinishingGoogleUi();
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
    [t('hr.finishingPackage'), `${data.tierLabel} \u2022 ${data.meta.name} \u2022 ${data.meta.price}`, data.paymentStatus],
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
  const selectedPlan = data.plan;
  const needsPayment = data.paymentPending && selectedPlan !== 'free';
  const note = document.getElementById('hr-finishing-note');
  if (note) {
    note.textContent = needsPayment ? (getHrTierPaymentPrompt(selectedPlan) || t('hr.finishingNoteDraft')) : '';
    note.classList.toggle('hidden', !needsPayment);
  }
  const activate = document.getElementById('hr-finishing-activate-btn');
  if (activate) {
    const needsGoogle = selectedPlan === 'free' && !hasGoogleAccount();
    activate.textContent = needsPayment ? getHrTierPaymentCtaLabel(selectedPlan) : getHrTierCtaLabel(selectedPlan);
    activate.classList.toggle('hidden', selectedPlan !== 'free' && !needsPayment);
    activate.disabled = needsGoogle;
    activate.setAttribute('aria-disabled', String(needsGoogle));
    activate.title = needsGoogle ? t('hr.finishingGoogleRequired') : '';
  }
  renderHrFinishingReadiness();
}

function buildHrFinishingText() {
  const data = getHrFinishingData();
  return [
    t('hr.finishingSummaryTitle'),
    `${t('hr.finishingPaymentStatus')}: ${data.paymentStatus}`,
    `${t('hr.finishingPackage')}: ${data.tierLabel} \u00B7 ${data.meta.name} \u00B7 ${data.meta.price}`,
    `${t('hr.packageReceiptName')}: ${data.company}`,
    `${t('hr.position')}: ${data.position}`,
    `${t('hr.finishingFields')}: ${t('hr.finishingFieldsCount', { visible: data.visibleCount, total: data.totalCount, custom: data.customCount, required: data.requiredCount })}`,
    `${t('hr.finishingAppearance')}: ${data.templateLabel} \u2022 ${data.fontLabel}`,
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

function activateHrPackageFromFinishing() {
  const data = getHrFinishingData();
  if (data.plan === 'free' && !hasGoogleAccount()) {
    showToast(t('hr.finishingGoogleRequired'));
    const target = document.getElementById('hr-finishing-google-connect-btn') || document.getElementById('hr-google-connect-btn');
    if (target) { target.focus({ preventScroll: false }); target.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    return;
  }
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
      plan: t(`pricing.${requiredPlan}`)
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
  const isUsd = state.paymentMethod === 'usd';
  const prices = [
    ['hr-free-price-new', isUsd ? '$0' : 'Rp0'],
    ['hr-price-old', data.old],
    ['hr-price-new', data.price],
    ['hr-business-price-old', data.businessOld],
    ['hr-business-price-new', data.businessPrice]
  ];
  prices.forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
  const freePeriod = document.getElementById('hr-free-price-period');
  if (freePeriod) freePeriod.textContent = t('pricing.forever');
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
    .join(' \u00B7 ') || '-';
  const cells = [`
      <td><b>${escapeHtml(candidate.name || '-')}</b><br><span>${escapeHtml(candidate.email || '-')} \u00B7 ${escapeHtml(candidate.wa || '-')}</span></td>`];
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
    const match = state.cvParse.match || HrMatcher.evaluate(state.cvParse.text || '', currentHrRequirement());
    const statusLabel = match.statusLabel || state.cvParse.level || t('cv.statusLow');
    const score = Number(match.score || state.cvParse.score || 0);
    const isBusiness = hasHrCapability('business');
    if (cvState) cvState.textContent = isBusiness ? `${t('portal.cvReady')} · ${statusLabel} · ${score}%` : `${t('portal.cvReady')} · ${statusLabel}`;
    if (cvMatch) {
      cvMatch.textContent = `${t('portal.matchLabel')}: ${statusLabel}`;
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
    setText(`${planKey}-scope`, t(data.periodKey));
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
  const currencyPill = document.getElementById('checkout-currency-pill');
  const methodLabel = document.getElementById('checkout-method-label');

  if (qrisPanel) qrisPanel.classList.toggle('hidden', isUsd);
  if (webPanel) webPanel.classList.toggle('hidden', !isUsd);
  if (merchantLabel) merchantLabel.classList.toggle('hidden', isUsd);
  if (merchantValue) merchantValue.classList.toggle('hidden', isUsd);
  if (confirmButton) {
    confirmButton.classList.toggle('hidden', isUsd);
    confirmButton.textContent = t('qris.confirm');
  }
  if (webLink) {
    webLink.setAttribute('href', data.checkoutUrl);
    webLink.classList.toggle('is-disabled', !data.checkoutUrl);
    webLink.setAttribute('aria-disabled', String(!data.checkoutUrl));
  }
  if (currencyPill) currencyPill.textContent = isUsd ? 'USD' : 'IDR';
  if (methodLabel) methodLabel.textContent = isUsd ? t('payment.usd') : t('payment.idr');
  renderPaymentMethod();
}

function openCheckoutModal(planKey) {
  const plan = PRICING_PLANS[planKey];
  if (!plan) return;
  clearAdvanceTimer();
  state.qrisPaymentPlan = planKey;
  const cardName = document.getElementById('checkout-card-name');
  const cardEmail = document.getElementById('checkout-card-email');
  if (cardName && !cardName.value) cardName.value = state.hrPackage.companyName || state.hrCompanyName || '';
  if (cardEmail && !cardEmail.value) cardEmail.value = state.hrPackage.email || state.googleEmail || '';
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

const DEFAULT_GOOGLE_CLIENT_ID = '635877672411-anej1olfkl32ug8juogi9i8u0i12v2jn.apps.googleusercontent.com';
const GOOGLE_OAUTH_SCOPES = 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile openid';
const GOOGLE_SHEETS_API = 'https://sheets.googleapis.com/v4/spreadsheets';
const GOOGLE_DRIVE_API = 'https://www.googleapis.com/drive/v3/files';
let googleTokenClient = null;
let googleTokenClientId = '';

function getConfiguredGoogleClientId() {
  return String(state.googleClientId || DEFAULT_GOOGLE_CLIENT_ID || '').trim();
}

function getGoogleClientId() {
  const input = document.getElementById('hr-google-client-id-input');
  const fromInput = input ? input.value.trim() : '';
  return fromInput || getConfiguredGoogleClientId();
}

function hasGoogleSession() {
  return Boolean(state.googleAuth && state.googleAuth.connected && state.googleAuth.accessToken && Date.now() < Number(state.googleAuth.expiresAt || 0));
}

function hasGoogleAccount() {
  return Boolean(state.googleAuth && state.googleAuth.connected && state.googleAuth.email);
}

function clearGoogleAccessToken() {
  if (state.googleAuth) {
    state.googleAuth.accessToken = '';
    state.googleAuth.expiresAt = 0;
  }
}

function renderGoogleAuthUi() {
  const connected = hasGoogleAccount();
  const pairs = [
    {profile:'hr-google-auth-profile',avatar:'hr-google-avatar',name:'hr-google-name',email:'hr-google-email',connect:'hr-google-connect-btn',disconnect:'hr-google-disconnect-btn',badge:'hr-google-auth-badge'},
    {profile:'modal-google-auth-profile',avatar:'modal-google-avatar',name:'modal-google-name',email:'modal-google-email',connect:'modal-google-connect-btn',disconnect:'modal-google-disconnect-btn',badge:'modal-google-auth-badge'}
  ];
  pairs.forEach(ids => {
    const profile = document.getElementById(ids.profile);
    const avatar = document.getElementById(ids.avatar);
    const name = document.getElementById(ids.name);
    const email = document.getElementById(ids.email);
    const connectBtn = document.getElementById(ids.connect);
    const disconnectBtn = document.getElementById(ids.disconnect);
    const badge = document.getElementById(ids.badge);
    if (profile) profile.classList.toggle('hidden', !connected);
    if (avatar) {
      if (connected && state.googleAuth.picture) { avatar.src = state.googleAuth.picture; avatar.classList.remove('hidden'); }
      else { avatar.removeAttribute('src'); avatar.classList.add('hidden'); }
    }
    if (name) name.textContent = state.googleAuth.name || state.googleAuth.email || 'Google Account';
    if (email) email.textContent = state.googleAuth.email || '';
    if (connectBtn) connectBtn.textContent = connected ? t('hr.googleReconnect') : t('hr.googleConnect');
    if (disconnectBtn) disconnectBtn.classList.toggle('hidden', !connected);
    if (badge) badge.textContent = hasGoogleSession() ? t('hr.googleConnected') : (connected ? t('hr.googleSessionExpired') : t('hr.googleDisconnected'));
  });
  renderHrFinishingGoogleUi();
}


function renderHrFinishingGoogleUi() {
  const box = document.getElementById('hr-finishing-google');
  if (!box) return;
  const connected = hasGoogleAccount();
  const status = document.getElementById('hr-finishing-google-status');
  const email = document.getElementById('hr-finishing-google-email');
  const connectBtn = document.getElementById('hr-finishing-google-connect-btn');
  const disconnectBtn = document.getElementById('hr-finishing-google-disconnect-btn');
  box.dataset.state = connected ? (hasGoogleSession() ? 'connected' : 'session') : 'disconnected';
  if (status) status.textContent = connected ? (hasGoogleSession() ? t('hr.googleConnected') : t('hr.googleSessionExpired')) : t('hr.finishingGoogleNotConnected');
  if (email) {
    email.textContent = connected ? (state.googleAuth.email || '') : '';
    email.classList.toggle('hidden', !connected || !state.googleAuth.email);
  }
  if (connectBtn) connectBtn.textContent = connected ? t('hr.googleReconnect') : t('hr.googleConnect');
  if (disconnectBtn) disconnectBtn.classList.toggle('hidden', !connected);
}
function renderHrSheetLinkUi() {
  const ready = Boolean(state.hrSheetId && state.hrSheetUrl);
  [['hr-sheet-open-link','hr-sheet-link-status'],['modal-sheet-open-link','modal-sheet-status']].forEach(([linkId,statusId]) => {
    const link = document.getElementById(linkId);
    const status = document.getElementById(statusId);
    if (link) { link.href = ready ? state.hrSheetUrl : '#'; link.classList.toggle('hidden', !ready); }
    if (status) {
      if (statusId === 'modal-sheet-status') {
        status.textContent = ready ? t('hr.sheetAutoReadyDetail', { title: getHrProvisionedSheetTitle() }) : t('hr.sheetStatusIdle');
        status.dataset.state = ready ? 'ready' : 'idle';
      } else {
        status.textContent = ready ? t('hr.sheetAutoReadyDetail', { title: getHrProvisionedSheetTitle() }) : t('hr.sheetNotCreated');
      }
    }
  });
}

function getHrSheetPlanSuffix(planKey = getHrCapabilityPlan()) {
  const plan = normalizeHrPackagePlan(planKey);
  const label = plan === 'business' ? 'Business' : plan === 'pro' ? 'Pro' : 'Free';
  return `${label} made by iziForm`;
}

function stripHrSheetPlanSuffix(title) {
  return String(title || '')
    .replace(/\s*-\s*(Free|Pro|Business)\s+made by iziForm\s*$/i, '')
    .trim();
}

function getHrProvisionedSheetTitle(planKey = getHrCapabilityPlan()) {
  const r = currentHrRequirement ? currentHrRequirement() : {};
  const pos = String((r && r.position) || getPreset('recruit').categoryLabel || 'Form').trim();
  const base = stripHrSheetPlanSuffix(`Rekap Kandidat - ${pos}`);
  return `${base} - ${getHrSheetPlanSuffix(planKey)}`;
}

async function fetchGoogleUserInfo(accessToken) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) throw new Error(`userinfo_${res.status}`);
  return res.json();
}

function ensureGoogleTokenClient(clientId) {
  if (!window.google || !google.accounts || !google.accounts.oauth2) throw new Error('gis_unavailable');
  if (googleTokenClient && googleTokenClientId === clientId) return googleTokenClient;
  googleTokenClientId = clientId;
  googleTokenClient = google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: GOOGLE_OAUTH_SCOPES,
    callback: () => {}
  });
  return googleTokenClient;
}

function requestGoogleAccessToken(interactive = true) {
  const clientId = getGoogleClientId();
  if (!clientId) {
    showToast(t('hr.googleClientIdMissing'));
    return Promise.reject(new Error('missing_client_id'));
  }
  state.googleClientId = clientId || getConfiguredGoogleClientId();
  persistSheetSettingsToStorage();
  let client;
  try { client = ensureGoogleTokenClient(clientId); }
  catch (e) { showToast(t('hr.googleSdkMissing')); return Promise.reject(e); }
  return new Promise((resolve, reject) => {
    client.callback = async (resp) => {
      if (!resp || resp.error) {
        const msg = resp && resp.error_description ? resp.error_description : (resp && resp.error ? resp.error : 'oauth_error');
        reject(new Error(msg));
        return;
      }
      state.googleAuth.accessToken = resp.access_token;
      state.googleAuth.expiresAt = Date.now() + (Math.max(30, Number(resp.expires_in || 3600) - 60) * 1000);
      state.googleAuth.connected = true;
      try {
        const info = await fetchGoogleUserInfo(resp.access_token);
        state.googleAuth.email = info.email || state.googleAuth.email || '';
        state.googleAuth.name = info.name || info.given_name || state.googleAuth.email || '';
        state.googleAuth.picture = info.picture || '';
        if (state.googleAuth.email) state.googleEmail = state.googleAuth.email;
      } catch (_) {}
      persistSheetSettingsToStorage();
      renderSyncStatus();
      resolve(resp.access_token);
    };
    try {
      client.requestAccessToken({ prompt: interactive ? 'consent' : '' });
    } catch (e) { reject(e); }
  });
}

async function ensureGoogleAccessToken(interactive = false) {
  if (hasGoogleSession()) return state.googleAuth.accessToken;
  if (!hasGoogleAccount() && !interactive) throw new Error('google_not_connected');
  return requestGoogleAccessToken(interactive);
}

async function connectGoogleAccount() {
  try {
    await requestGoogleAccessToken(true);
    showToast(t('hr.googleConnectOk', { email: state.googleAuth.email || '' }));
    if (!state.hrSheetId) await provisionGoogleSheet({ silent: true });
  } catch (e) {
    showToast(t('hr.googleConnectFailed'));
  }
}

function disconnectGoogleAccount() {
  const token = state.googleAuth && state.googleAuth.accessToken;
  if (token && window.google && google.accounts && google.accounts.oauth2 && google.accounts.oauth2.revoke) {
    try { google.accounts.oauth2.revoke(token, () => {}); } catch (_) {}
  }
  state.googleAuth = { connected: false, email: '', name: '', picture: '', accessToken: '', expiresAt: 0 };
  state.hrSheetId = '';
  state.hrSheetUrl = '';
  state.hrSheetProvisionedAt = '';
  state.hrSheetTested = false;
  state.hrSheetTestNote = '';
  persistSheetSettingsToStorage();
  renderSyncStatus();
  showToast(t('hr.googleDisconnectedToast'));
}

async function googleApiFetch(url, options = {}, interactive = false) {
  let token = await ensureGoogleAccessToken(interactive);
  const doFetch = async (authToken) => fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${authToken}`
    }
  });
  let res = await doFetch(token);
  if (res.status === 401) {
    clearGoogleAccessToken();
    token = await ensureGoogleAccessToken(true);
    res = await doFetch(token);
  }
  if (!res.ok) {
    let detail = '';
    try { const body = await res.json(); detail = body.error && body.error.message ? body.error.message : JSON.stringify(body.error || body); } catch (_) {}
    const err = new Error(`google_api_${res.status}`);
    err.status = res.status;
    err.detail = detail;
    throw err;
  }
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}

function getHrSheetTabDefinitions() {
  const tabs = buildHrSheetTabsPayload([], { outputLanguage: getHrSheetOutputLanguage() });
  return tabs.map((tab, index) => {
    const fallback = index === 0 ? 'Rekap Pelamar' : index === 1 ? 'Screening' : 'Detail Pelamar';
    const name = String(tab.name || fallback).slice(0, 90);
    return { ...tab, name, columns: Array.isArray(tab.columns) ? tab.columns : [] };
  });
}

async function provisionGoogleSheet(options = {}) {
  const silent = options.silent === true;
  if (!hasGoogleAccount()) {
    if (!silent) showToast(t('hr.googleConnectFirst'));
    return null;
  }
  try {
    await ensureGoogleAccessToken(true);
    const title = getHrProvisionedSheetTitle();
    const tabs = getHrSheetTabDefinitions();
    let sheetId = state.hrSheetId || '';
    let sheetUrl = state.hrSheetUrl || '';
    if (sheetId) {
      try {
        const existing = await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}?fields=spreadsheetId,spreadsheetUrl,properties.title`, { method: 'GET' });
        sheetId = existing.spreadsheetId || sheetId;
        sheetUrl = existing.spreadsheetUrl || sheetUrl;
        const existingTitle = String((existing.properties && existing.properties.title) || '').trim();
        if (existingTitle !== title) {
          await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}:batchUpdate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({ requests: [{ updateSpreadsheetProperties: { properties: { title }, fields: 'title' } }] })
          });
        }
      } catch (e) {
        if (e.status === 404) { sheetId = ''; sheetUrl = ''; }
        else throw e;
      }
    }
    if (!sheetId) {
      const created = await googleApiFetch(GOOGLE_SHEETS_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          properties: { title },
          sheets: tabs.map((tab, index) => ({ properties: { sheetId: index, title: tab.name } }))
        })
      });
      sheetId = created.spreadsheetId;
      sheetUrl = created.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${sheetId}/edit`;
    }
    await ensureHrSheetTabsAndHeaders(sheetId, tabs);
    state.hrSheetId = sheetId;
    state.hrSheetUrl = sheetUrl;
    state.hrSheetProvisionedAt = new Date().toISOString();
    state.hrSheetTested = true;
    state.hrSheetTestNote = t('hr.sheetAutoReady');
    persistSheetSettingsToStorage();
    renderSyncStatus();
    renderHrFinishingSummary();
    if (!silent) showToast(t('hr.sheetProvisionOk'));
    return sheetId;
  } catch (e) {
    if (e && e.status === 401) clearGoogleAccessToken();
    state.hrSheetTested = false;
    state.hrSheetTestNote = e && e.detail ? e.detail : (e && e.message ? e.message : t('toast.hrSheetTestFailed'));
    renderSyncStatus();
    if (!silent) showToast(t('toast.hrSheetTestFailed'));
    return null;
  }
}

async function ensureHrSheetTabsAndHeaders(sheetId, tabs) {
  const meta = await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}?fields=sheets.properties(sheetId,title)`, { method: 'GET' });
  const existing = (meta.sheets || []).map(s => s.properties || {});
  const requests = [];
  tabs.forEach((tab) => {
    if (!existing.some(p => p.title === tab.name)) {
      requests.push({ addSheet: { properties: { title: tab.name } } });
    }
  });
  if (requests.length) {
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}:batchUpdate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ requests })
    });
  }
  for (const tab of tabs) {
    const range = encodeURIComponent(`'${String(tab.name).replace(/'/g, "''")}'!A1`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}/values/${range}?valueInputOption=RAW`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: [tab.columns] })
    });
  }
}

async function appendRecruitmentRowsToGoogleSheet(payload) {
  if (!state.hrSheetId) {
    const id = await provisionGoogleSheet({ silent: true });
    if (!id) throw new Error('sheet_not_ready');
  }
  const tabs = Array.isArray(payload.sheetTabs) && payload.sheetTabs.length ? payload.sheetTabs : getHrSheetTabDefinitions();
  await ensureHrSheetTabsAndHeaders(state.hrSheetId, tabs);
  for (const tab of tabs) {
    const rows = Array.isArray(tab.rows) && tab.rows.length ? tab.rows : [];
    if (!rows.length) continue;
    const range = encodeURIComponent(`'${String(tab.name).replace(/'/g, "''")}'!A:A`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(state.hrSheetId)}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: rows })
    });
  }
  return { ok: true, simulated: false, message: t('hr.sheetAppendOk') };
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

const APP_MODE = Object.freeze({
  HR_PREVIEW: 'hr_preview',
  PUBLIC_APPLICANT: 'public_applicant'
});

function normalizeAppMode(mode) {
  return mode === APP_MODE.PUBLIC_APPLICANT ? APP_MODE.PUBLIC_APPLICANT : APP_MODE.HR_PREVIEW;
}

function getAppMode() {
  return normalizeAppMode(state.appMode);
}

function isPublicApplicantMode() {
  return getAppMode() === APP_MODE.PUBLIC_APPLICANT;
}

function isHrPreviewMode() {
  return getAppMode() === APP_MODE.HR_PREVIEW;
}

function setAppMode(mode) {
  state.appMode = normalizeAppMode(mode);
  if (typeof document !== 'undefined' && document.body) {
    document.body.dataset.appMode = state.appMode;
    document.body.classList.toggle('public-applicant-mode', state.appMode === APP_MODE.PUBLIC_APPLICANT);
    document.body.classList.toggle('hr-preview-mode', state.appMode === APP_MODE.HR_PREVIEW);
  }
  return state.appMode;
}

function applyHrSharedConfigFromUrl() {
  const config = getHrSharedConfigFromUrl();
  if (!config) return false;
  setAppMode(APP_MODE.PUBLIC_APPLICANT);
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
  // Public applicant link always opens candidate side in public mode.
  setAppMode(APP_MODE.PUBLIC_APPLICANT);
  setHrActiveSide('b', true);
  return true;
}

function setStatusDot(element, active) {
  if (!element) return;
  element.classList.toggle('active', active);
}

function getSupportHistorySnapshot() {
  try {
    const raw = localStorage.getItem(SHEET_SETTINGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const hasSheet = Boolean((parsed && (parsed.hrSheetId || parsed.hrSheetUrl)) || state.hrSheetId || state.hrSheetUrl);
    const hasForm = Boolean((parsed && (parsed.googleAuth && parsed.googleAuth.connected)) || hasGoogleAccount() || state.hrSheetProvisionedAt);
    const last = state.hrSheetProvisionedAt || (parsed && parsed.hrSheetProvisionedAt) || '';
    return { forms: hasForm ? 1 : 0, sheets: hasSheet ? 1 : 0, last };
  } catch (_) {
    return { forms: hasGoogleAccount() ? 1 : 0, sheets: (state.hrSheetId ? 1 : 0), last: state.hrSheetProvisionedAt || '' };
  }
}

function renderSupportDashboard() {
  const snap = getSupportHistorySnapshot();
  const forms = document.getElementById('support-history-forms');
  const sheets = document.getElementById('support-history-sheets');
  const last = document.getElementById('support-history-last');
  if (forms) forms.textContent = String(snap.forms);
  if (sheets) sheets.textContent = String(snap.sheets);
  if (last) last.textContent = snap.last ? new Date(snap.last).toLocaleString(state.currentLanguage === 'en' ? 'en-US' : (state.currentLanguage === 'zh' ? 'zh-CN' : 'id-ID')) : t('support.historyEmpty');
  const topLink = document.getElementById('support-web-link-top');
  const supportLink = document.getElementById('support-web-link');
  if (topLink && supportLink && supportLink.href) topLink.href = supportLink.href;
}

function renderSyncStatus() {
  const emailReady = isValidEmail(state.googleEmail) || Boolean(state.googleAuth && state.googleAuth.connected && state.googleAuth.email);
  const sheetReady = Boolean(state.hrSheetId || state.webhookUrl);

  const googleText = document.getElementById('google-status-text');
  const sheetText = document.getElementById('sheet-status-text');
  const googleDot = document.getElementById('google-status-dot');
  const sheetDot = document.getElementById('sheet-status-dot');
  const headerText = document.getElementById('header-connection-text');
  const headerDot = document.getElementById('connection-dot');
  const formHint = document.getElementById('sync-form-hint');
  const pasteHint = document.getElementById('paste-sync-status');
  const sheetStatus = document.getElementById('hr-sheet-status');

  if (googleText) googleText.textContent = emailReady ? (state.googleAuth.email || state.googleEmail) : t('sync.googleEmpty');
  if (sheetText) sheetText.textContent = sheetReady ? (state.hrSheetId ? t('hr.sheetAutoReady') : t('sync.sheetFilled')) : t('sync.sheetEmpty');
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
  renderGoogleAuthUi();
  renderHrSheetLinkUi();
  renderHrFinishingGoogleUi();
  renderSupportDashboard();

  const emailInput = document.getElementById('sync-email-input');
  const webhookInput = document.getElementById('sync-webhook-input');
  const gformInput = document.getElementById('sync-gform-input');
  const driveInput = document.getElementById('modal-drive-input') || document.getElementById('sync-drive-input');
  const sheetOutputLanguage = document.getElementById('hr-sheet-output-language');
  const sheetOutputHint = document.getElementById('hr-sheet-output-language-hint');
  const sheetOutputLocked = getHrTierRank(getHrCapabilityPlan()) < getHrTierRank('pro');
  const clientIdInput = document.getElementById('hr-google-client-id-input');
  state.hrSheetOutputLanguage = getHrSheetOutputLanguage();
  if (emailInput && document.activeElement !== emailInput) emailInput.value = state.googleEmail;
  if (webhookInput && document.activeElement !== webhookInput) webhookInput.value = state.webhookUrl;
  if (gformInput && document.activeElement !== gformInput) gformInput.value = state.gformUrl;
  if (driveInput && document.activeElement !== driveInput) driveInput.value = state.hrDriveFolderUrl;
  if (clientIdInput && document.activeElement !== clientIdInput) clientIdInput.value = getConfiguredGoogleClientId();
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
  const clientIdInput = document.getElementById('hr-google-client-id-input');
  const clientId = clientIdInput ? clientIdInput.value.trim() : (state.googleClientId || '');
  return { email: state.googleEmail || '', webhook: state.webhookUrl || '', drive: state.hrDriveFolderUrl || '', clientId };
}

function saveHrSheetIntegration() {
  const values = readHrSheetIntegrationInputs();
  if (!values) return;
  state.googleClientId = values.clientId || getConfiguredGoogleClientId();
  state.googleEmail = (state.googleAuth && state.googleAuth.email) ? state.googleAuth.email : state.googleEmail;
  state.hrSheetTested = Boolean(state.hrSheetId && hasGoogleAccount());
  state.hrSheetTestNote = state.hrSheetTested ? t('hr.sheetAutoReady') : state.hrSheetTestNote;
  persistSheetSettingsToStorage();
  renderSyncStatus();
  renderHrFinishingSummary();
  updatePublicApplyLink();
  showToast(t('toast.hrSheetSaved'));
}

async function testHrSheetConnection() {
  const values = readHrSheetIntegrationInputs();
  if (state.hrSheetId && hasGoogleAccount()) {
    state.hrSheetTested = false;
    state.hrSheetTestNote = t('success.sending');
    renderSyncStatus();
    const result = await sendToGoogleSheet({ action: 'ping', source: 'iziform', preset: 'recruit' }, '');
    state.hrSheetTested = result.ok;
    state.hrSheetTestNote = result.message;
    renderSyncStatus();
    showToast(result.ok ? t('toast.hrSheetTestOk') : t('toast.hrSheetTestFailed'));
    return;
  }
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
    <span class="hr-sheet-tab-chip" title="${escapeHtml(tab.columns.join(' \u00B7 '))}">
      <b>${index + 1}. ${escapeHtml(tab.name)}</b>
      <small>${tab.columns.length}</small>
    </span>`).join('');
}

function chooseCategory(presetKey, simulation = false) {
  if (!state.presets[presetKey]) return;
  if (isPublicApplicantMode()) return;
  if (presetKey === 'recruit' && !simulation) {
    openRecruitWorkspace();
    return;
  }
  clearAdvanceTimer();
  setAppMode(APP_MODE.HR_PREVIEW);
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
  if (isPublicApplicantMode()) return;
  clearAdvanceTimer();
  setAppMode(APP_MODE.HR_PREVIEW);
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
          <button type="button" onclick="selectRating('${q.id}', ${n})" class="rating-star ${selected >= n ? 'active' : ''}">\u2605</button>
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
              ${selectedIdx === oIdx ? '\u2713' : ''}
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
  if (qId === 'recruit_cv') state.cvParse = null;
  renderCurrentQuestion();

  if (qId !== 'recruit_cv') return;
  if (!hasHrCapability('pro')) {
    showToast(t('toast.cvAutofillLocked'));
    return;
  }

  showToast(t('toast.pdfReading'));
  try {
    const result = await CvParser.extractText(file);
    if (result.readable && result.text) {
      applyCvAutofill(result.text, { fileName: file.name });
      showToast(t('toast.pdfAutofilled'));
    } else {
      state.cvParse = {
        text: '', filled: [], matched: [], missing: [], score: 0,
        level: t('cv.statusLow'), status: 'low', role: currentHrRequirement().position || '',
        requirement: currentHrRequirement(), profile: {}, fileName: file.name, readable: false,
        match: HrMatcher.evaluate('', currentHrRequirement())
      };
      state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
      renderCvMatchPanel();
      renderCandidatePortal();
      showToast(result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable'));
    }
  } catch (_) {
    state.cvParse = {
      text: '', filled: [], matched: [], missing: [], score: 0,
      level: t('cv.statusLow'), status: 'low', role: currentHrRequirement().position || '',
      requirement: currentHrRequirement(), profile: {}, fileName: file.name, readable: false,
      match: HrMatcher.evaluate('', currentHrRequirement())
    };
    state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
    renderCvMatchPanel();
    renderCandidatePortal();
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
      tabRecap: '\u5019\u9009\u4EBA\u6C47\u603B', tabScreening: '\u7B5B\u9009', tabDetail: '\u8BE6\u60C5\u4E0E\u8FDB\u9636',
      ts: '\u65F6\u95F4\u6233', name: '\u5019\u9009\u4EBA\u59D3\u540D', email: '\u90AE\u7BB1', wa: 'WhatsApp', domicile: '\u73B0\u5C45\u5730', position: '\u7533\u8BF7\u804C\u4F4D', company: '\u516C\u53F8',
      selection: '\u9009\u62D4\u72B6\u6001', cvMatch: '\u7B80\u5386\u5339\u914D', cvScore: '\u5339\u914D\u5206\u6570', cvLink: '\u7B80\u5386\u94FE\u63A5', coverLink: '\u6C42\u804C\u4FE1\u94FE\u63A5', hrEmail: 'HR \u90AE\u7BB1',
      screeningAnswer: '\u7B5B\u9009\u56DE\u7B54', advScreening: '\u8FDB\u9636\u7B5B\u9009', selectionNote: '\u9009\u62D4\u5907\u6CE8', matchLevel: '\u5339\u914D\u7B49\u7EA7', matchNote: '\u5339\u914D\u8BF4\u660E',
      education: '\u5B66\u5386', experience: '\u5DE5\u4F5C\u7ECF\u9A8C', skills: '\u6280\u80FD', salary: '\u671F\u671B\u85AA\u8D44', notice: '\u5230\u5C97\u65F6\u95F4', benefit: '\u798F\u5229'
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
  const cvMatch = state.cvParse && state.cvParse.match ? state.cvParse.match : (state.cvParse ? HrMatcher.evaluate(state.cvParse.text || '', currentHrRequirement()) : null);
  const cvAnalysis = state.cvParse && state.cvParse.analysis ? state.cvParse.analysis : (state.cvParse ? HrCandidateAnalyzer.build({ ...state.cvParse, match: cvMatch }, currentHrRequirement()) : null);
  const cvLevel = cvMatch ? cvMatch.statusLabel : (state.cvParse ? state.cvParse.level : '');
  const cvScore = cvMatch ? cvMatch.score : (state.cvParse ? state.cvParse.score : 0);
  const cvMatched = cvMatch && Array.isArray(cvMatch.matched) ? cvMatch.matched.join(' | ') : (state.cvParse && Array.isArray(state.cvParse.matched) ? state.cvParse.matched.join(' | ') : '');
  const cvAnalysisSummary = cvAnalysis ? String(cvAnalysis.summary || '') : '';
  const cvStrengths = cvAnalysis && Array.isArray(cvAnalysis.strengths) ? cvAnalysis.strengths.join(' | ') : '';
  const cvNotes = cvAnalysis && Array.isArray(cvAnalysis.notes) ? cvAnalysis.notes.join(' | ') : '';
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
        L.matchLevel, L.matchNote, L.selection, L.cvAnalysisSummary, L.cvStrengths, L.cvNotes, ...customColumns
      ],
      rows: [[
        timestamp, name, email, answer('recruit_screening'),
        ...(businessEnabled ? [answer('recruit_screening_detail'), answer('recruit_selection_note')] : []),
        cvLevel, cvMatched, selectionStatus, cvAnalysisSummary, cvStrengths, cvNotes, ...customRow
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
  const hasDirect = Boolean(state.hrSheetId && hasGoogleAccount());
  if (hasDirect && payload && payload.action === 'submit' && payload.preset === 'recruit') {
    try {
      await ensureGoogleAccessToken(true);
      return await appendRecruitmentRowsToGoogleSheet(payload);
    } catch (err) {
      const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
      const detail = err && err.detail ? ` ${err.detail}` : '';
      return { ok: false, simulated: false, status: err && err.status, message: (err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg + detail };
    }
  }
  if (hasDirect && payload && payload.action === 'ping') {
    try {
      await ensureGoogleAccessToken(false);
      await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(state.hrSheetId)}?fields=spreadsheetId`, { method: 'GET' });
      return { ok: true, simulated: false, message: t('hr.sheetAutoReady') };
    } catch (err) {
      const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
      return { ok: false, simulated: false, status: err && err.status, message: (err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg };
    }
  }
  if (!webhookUrl || !webhookUrl.trim()) {
    return { ok: false, simulated: true, message: t('sync.sendSimulated') };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const authMsg = (res.status === 401 || res.status === 403) ? ` ${t('sync.sendAuthHint')}` : '';
      return { ok: false, simulated: false, status: res.status, message: t('sync.sendHttpError', { status: res.status }) + authMsg };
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
        summaryText.textContent += ` \u2022 ${t('portal.matchLabel')}: ${state.cvParse ? state.cvParse.level : t('cv.levelLow')}`;
      }
      summaryText.textContent += ` \u2022 ${t('hr.statusLabel')}: ${hrStatusLabel(state.hrSelectionStatus)}`;
    }
  }
  if (statusText) statusText.textContent = t('success.sending');
  if (applicantLinkText && state.activePresetKey === 'recruit') applicantLinkText.textContent = t('success.applicantLink', { url: getHrApplicantLink() });
  if (modal) modal.classList.remove('hidden');
  showToast(t('success.title'));

  const result = await sendToGoogleSheet(buildSubmissionPayload(), state.webhookUrl);
  const statusLabel = result.ok ? t('success.sent') : result.simulated ? t('success.simulated') : t('success.failed');
  if (statusText) statusText.textContent = `${t('success.statusPrefix')}${result.message}`;
  if (sheetStatusText) sheetStatusText.textContent = `${t('hr.packageStorageStatus')}: ${statusLabel} \u00B7 ${result.message}`;
  if (summaryText) summaryText.textContent += ` \u2022 ${statusLabel}`;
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

// Setup Keyboard Hotkeys (A, B, C, D, 1-5 & Enter \u21B5)
function setupKeyboardNavigation() {
  window.addEventListener('keydown', (e) => {
    const activeModal = document.querySelector('#paste-link-modal:not(.hidden), #success-submit-modal:not(.hidden), #payment-qris-modal:not(.hidden)');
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
  renderSyncStatus();
  renderGoogleAuthUi();
}

function closePasteModal() {
  const m = document.getElementById('paste-link-modal');
  if (m) m.classList.add('hidden');
}

function resetSheetSettings() {
  resetSheetSettingsStorage();
  syncHrPackageFromSettings();
  renderSyncStatus();
  renderGoogleAuthUi();
  renderHrPackageStatus();
  renderHrFinishingSummary();
  showToast(t('toast.sheetReset'));
}

function applyPastedGForm() {
  closePasteModal();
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
window.connectGoogleAccount = connectGoogleAccount;
window.disconnectGoogleAccount = disconnectGoogleAccount;
window.provisionGoogleSheet = provisionGoogleSheet;
