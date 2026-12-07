/**
 * iziForm 3.0 —" Luxury Open-Canvas Interactive Engine
 * Bespoke corporate landing form experience with hotkeys & multi-themes.
 */

const SHEET_SETTINGS_STORAGE_KEY = 'iziform-hr-sheet-settings-v1';
const HR_BUILDER_STORAGE_KEY = 'iziform-hr-builder-settings-v1';
const HR_DETAIL_CARDBOX_ID = 'hr_detail_cardbox';
const HR_DETAIL_CARDBOX_PRESETS = ['custom', 'location', 'salary'];

function loadHrBuilderSettingsFromStorage() {
  try {
    const raw = localStorage.getItem(HR_BUILDER_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    if (Array.isArray(parsed.cardboxOrder)) {
      state.hrCardboxOrder = parsed.cardboxOrder.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 120).slice(0, 60);
    }
    if (parsed.cardboxSettings && typeof parsed.cardboxSettings === 'object') {
      state.hrCardboxSettings = {};
      Object.entries(parsed.cardboxSettings).forEach(([id, setting]) => {
        if (typeof id === 'string' && id.length > 0 && id.length <= 120 && setting && typeof setting === 'object') {
          state.hrCardboxSettings[id] = {
            visible: setting.visible !== false,
            required: Boolean(setting.required)
          };
        }
      });
    }
    if (parsed.detailCardbox && typeof parsed.detailCardbox === 'object') {
      const preset = HR_DETAIL_CARDBOX_PRESETS.includes(parsed.detailCardbox.preset) ? parsed.detailCardbox.preset : 'custom';
      state.hrDetailCardbox = {
        preset,
        title: typeof parsed.detailCardbox.title === 'string' ? parsed.detailCardbox.title.slice(0, 300) : '',
        content: typeof parsed.detailCardbox.content === 'string' ? parsed.detailCardbox.content.slice(0, 3000) : ''
      };
    }
    if (Array.isArray(parsed.customFields)) {
      state.hrPersistedCustomFields = parsed.customFields
        .slice(0, 30)
        .filter((field) => field && typeof field.id === 'string' && field.id && typeof field.label === 'string')
        .map((field) => ({
          id: field.id.slice(0, 120),
          label: field.label.slice(0, 300),
          type: field.type === 'textarea' ? 'textarea' : 'text',
          required: field.required === true
        }));
    }
    if (Array.isArray(parsed.companyShowcaseCards)) {
      state.hrCompanyShowcaseCards = parsed.companyShowcaseCards
        .slice(0, 20)
        .filter((card) => card && typeof card.id === 'string' && card.id)
        .map((card) => ({
          id: String(card.id).slice(0, 120),
          title: typeof card.title === 'string' ? card.title.slice(0, 200) : '',
          content: typeof card.content === 'string' ? card.content.slice(0, 3000) : '',
          visible: card.visible !== false
        }));
    }
  } catch (_) {}
}

function applyPersistedHrCustomFields() {
  const fields = Array.isArray(state.hrPersistedCustomFields) ? state.hrPersistedCustomFields : null;
  state.hrPersistedCustomFields = null;
  if (!fields || !fields.length || !state.hrRequirement) return;
  state.hrRequirement.customFields = fields.map((field) => ({ ...field }));
  state.hrTemplateKey = 'custom';
  renderHrTemplateButtons();
  renderHrCustomFieldEditor();
}

function persistHrBuilderSettingsToStorage() {
  try {
    const detailCardbox = state.hrDetailCardbox && typeof state.hrDetailCardbox === 'object' ? state.hrDetailCardbox : {};
    const payload = {
      cardboxOrder: Array.isArray(state.hrCardboxOrder) ? state.hrCardboxOrder.slice() : [],
      cardboxSettings: state.hrCardboxSettings || {},
      detailCardbox: {
        preset: HR_DETAIL_CARDBOX_PRESETS.includes(detailCardbox.preset) ? detailCardbox.preset : 'custom',
        title: typeof detailCardbox.title === 'string' ? detailCardbox.title : '',
        content: typeof detailCardbox.content === 'string' ? detailCardbox.content : ''
      },
      customFields: getHrCustomFieldsRaw(),
      companyShowcaseCards: getHrCompanyShowcaseCards().map((card) => ({
        id: card.id,
        title: card.title,
        content: card.content,
        visible: card.visible
      }))
    };
    const hasValue = payload.cardboxOrder.length > 0 || Object.keys(payload.cardboxSettings).length > 0 || payload.customFields.length > 0 || payload.detailCardbox.title || payload.detailCardbox.content || payload.detailCardbox.preset !== 'custom' || payload.companyShowcaseCards.length > 0;
    if (hasValue) localStorage.setItem(HR_BUILDER_STORAGE_KEY, JSON.stringify(payload));
    else localStorage.removeItem(HR_BUILDER_STORAGE_KEY);
  } catch (_) {}
}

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
  state.hrDriveFolderId = '';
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
  applicantModalSlideIndex: 0,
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
  hrCardboxOrder: [],
  hrDetailCardbox: { preset: 'custom', title: '', content: '' },
  hrPersistedCustomFields: null,
  hrActiveSide: 'a',
  hrCompanyName: 'PT Digital Nusantara Indonesia',
  hrCompanyProfile: { industry: 'Teknologi & Digital', description: 'Perusahaan digital yang membangun produk kerja modern untuk tim Indonesia.', website: 'https://iziform.app' },
  hrCompanyIdentityItems: [],
  hrCompanyShowcaseCards: [],
  hrCompanyLogo: '',
  hrCompanyBanner: '',
  hrUiTemplate: 'clean01',
  hrUiTier: 'free',
  hrFontPairOverrides: {},
  hrTemplateKey: 'tech',
  hrSelectionStatus: 'new',
  hrMatchFilter: 'all',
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
        oldPrice: 'Rp50.000',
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
        oldPrice: 'Rp100.000',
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
  idr: { old: 'Rp70.000', price: 'Rp49.000', businessOld: 'Rp150.000', businessPrice: 'Rp99.000' },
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
    { id: 'recruit_experience', category: '04 • PENGALAMAN', title: `Pengalaman kerja Anda`, subtitle: 'Ringkas pengalaman relevan Anda. (Periksa kembali untuk merapikan pengalaman kerja)', type: 'textarea', placeholder: 'Contoh: 6 tahun sebagai Fullstack Engineer', defaultValue: `Pengalaman relevan Anda` },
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
    { id: 'recruit_experience', category: '04 • EXPERIENCE', title: `Your work experience`, subtitle: 'Summarize your most relevant experience.', type: 'textarea', placeholder: 'Example: 6 years as a Fullstack Engineer', defaultValue: `Relevant experience` },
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
    { id: 'recruit_experience', category: '04 • 工作经验', title: `您的工作经验`, subtitle: '\\u7B80\\u8981\\u8BF4\\u660E\\u60A8\\u6700\\u76F8\\u5173\\u7684\\u5DE5\\u4F5C\\u7ECF\\u9A8C\\u3002', type: 'textarea', placeholder: '\\u4F8B\\u5982\\uFF1A6 \\u5E74\\u5168\\u6808\\u5DE5\\u7A0B\\u5E08\\u7ECF\\u9A8C', defaultValue: `\\u76F8\\u5173\\u5DE5\\u4F5C\\u7ECF\\u9A8C` },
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

/* I18N moved to i18n.js */
const I18N = window.IZI_I18N || {};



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
    const customQuestions = getHrCustomFieldsRaw().filter((field) => field.label.trim()).map((field, index) => ({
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
  renderHrWatermarkVisibility();
}

function setLanguage(lang, options = {}) {
  const preserveTemplate = options.preserveTemplate === true;
  const silent = options.silent === true;
  if (!(window.IZI_I18N || I18N)[lang]) return;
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
  const I18N_DICT = window.IZI_I18N || I18N;
  if (!I18N_DICT[state.currentLanguage]) state.currentLanguage = 'id';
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

  // Normalize CV text: fix stuck words, camelCase, missing spaces after punctuation
  // Conservative: protects phone numbers, emails, URLs, date ranges, abbreviations
  normalizeCVText(text) {
    let t = String(text || '');
    // Master CV vocabulary used for both merging split fragments and segmenting
    // glued words. Kept conservative so real words/phrases are not damaged.
    const CV_DICT = new Set((
      'internal external independent organizational organisation initiatives initiative informed ' +
      'specialist analyst manager management developer development engineer engineering spearheaded ' +
      'spearhead coordinator supervisor director assistant officer accountant accounting accounts payable ' +
      'process recruitment compliance control finance financial audit auditing taxation treasury ' +
      'operations operational marketing sales business administration administrative secretary receptionist ' +
      'technician technical consultant professional experience education educational skill skills university ' +
      'institute academy polytechnic bachelor master diploma certificate certification portfolio linkedin ' +
      'gmail curriculum vitae summary profile objective responsibility responsibilities achievement ' +
      'achievements accomplishment accomplishments project projects internship training workshop leadership ' +
      'communication collaboration negotiation presentation mentoring coaching facilitation documentation ' +
      'analytical organized multitasking prioritization strategy strategic planning budgeting forecasting ' +
      'reconciliation reporting governance risk procurement logistics inventory quality assurance executive ' +
      'controller treasurer implementation maintenance spearheaded supported managed led coordinated ' +
      'developed designed built created delivered improved increased reduced generated produced established ' +
      'monitored verified processed reconciled reported submitted filed computed forecasted budgeted tracked ' +
      'evaluated assessed tested resolved trained mentored supervised oversaw directed planned scheduled ' +
      'documented automated integrated transformed simplified enhanced conducted collaborated prepared ' +
      'reviewed calculated identified analyzed maintained leveraged assisted ensured implemented ' +
      'pengalaman pendidikan keahlian kemampuan sertifikasi sertifikat universitas institut politeknik ' +
      'sarjana magister dokter manajer analis desainer pengembang akuntan konsultan karyawan sekretaris ' +
      'resepsionis teknisi proyek riwayat pekerjaan jabatan posisi perusahaan industri keuangan ' +
      'akuntansi pajak perpajakan operasional pemasaran penjualan bisnis pengembangan manajemen ' +
      'administrasi kepemimpinan komunikasi kolaborasi negosiasi presentasi pelatihan lokasi domisili ' +
      'tanggal bulan tahun januari februari maret april mei juni juli agustus september oktober ' +
      'november desember january february march april may june july august september october ' +
      'november december the and of to for with from into over under about across through during ' +
      'while within team teams company companies client clients customer customers service services ' +
      'system systems data database software hardware network security testing analysis research ' +
      'report reports result results delivery support solution solutions product products program ' +
      'programs effort efforts ability able strong excellent good great new all more most other ' +
      'a i comprehensive cross functional enhance employee employees understanding system within ' +
      'responsible duties responsibility requirement requirements knowledge skills experience proven ' +
      'track record fast paced environment dynamic challenging opportunity seeking growth professional ' +
      'who has have been being will would can could should must our your their his her its this that these those'
    ).split(/\s+/).filter(Boolean));

    // Protect patterns that must not be touched by the repair steps below.
    const protectedPatterns = [];
    const protect = (re) => {
      t = t.replace(re, (m) => {
        const placeholder = `__PROTECTED_${protectedPatterns.length}__`;
        protectedPatterns.push(m);
        return placeholder;
      });
    };
    protect(/\+?\d[\d\s().-]{7,}\d/g); // phone
    protect(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi); // email
    protect(/https?:\/\/[^\s]+/gi); // URL
    protect(/\b(?:19|20)\d{2}\s*[-–—]\s*(?:(?:19|20)\d{2}|present|now|sekarang)\b/gi); // date range
    protect(/\b(?:PT|CV|Tbk|Ltd|Inc|LLC|Group|Co|Corp|Corporation|Inc)\b/gi); // company abbrev
    protect(/\b(?:S1|S2|S3|D1|D2|D3|D4|Ph\.?D|M\.?Sc|B\.?Sc|M\.?A|B\.?A|MBA|LLB|LLM|MD|JD)\b/gi); // degree abbrev
    protect(/\b\d+\.\d+\.\d+\b/); // version numbers

    // 0a. Split month/year and letter/year glue ("January2024" -> "January 2024").
    const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|Mei|Juni|Juli|Agustus|Oktober|Desember';
    t = t.replace(new RegExp(`\\b(${MONTHS})(\\d{4})\\b`, 'gi'), '$1 $2');
    t = t.replace(/\b([A-Za-z\u00C0-\u024F]{3,})(\d{4})\b/g, '$1 $2');

    // 0b. Merge broken fragments ("In ternal" -> "Internal") when the join is a
    // known CV word, so real two-word phrases ("In Control") stay intact.
    t = t.split('\n').map((line) => {
      const parts = line.split(' ');
      const out = [];
      for (const part of parts) {
        const prev = out.length ? out[out.length - 1] : '';
        if (prev && /^[A-Za-z\u00C0-\u024F]{2,}$/.test(prev) && /^[a-z\u00C0-\u024F]{2,}$/.test(part)) {
          const joined = prev + part;
          if (CV_DICT.has(joined.toLowerCase())) { out[out.length - 1] = joined; continue; }
        }
        out.push(part);
      }
      return out.join(' ');
    }).join('\n');

    // 0c. Segment glued words ("Spearheadedthe..." -> "Spearheaded the ...") using
    // greedy longest-match against CV_DICT; abort (keep original) if not fully covered.
    const segmentGlued = (token) => {
      if (token.length < 12) return token;
      if (!/^[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F\-]*$/.test(token)) return token;
      if (token.indexOf('-') >= 0) {
        return token.split('-').map((seg) => segmentGlued(seg)).join('-');
      }
      const letters = token;
      const lower = letters.toLowerCase();
      if (CV_DICT.has(lower)) return token;
      const parts = [];
      let i = 0;
      while (i < lower.length) {
        let found = 0;
        const max = Math.min(lower.length - i, 22);
        for (let len = max; len >= 1; len -= 1) {
          const sub = lower.substr(i, len);
          if (len === 1 && sub !== 'a' && sub !== 'i') continue;
          if (CV_DICT.has(sub)) { found = len; break; }
        }
        if (!found) return token;
        parts.push(letters.substr(i, found));
        i += found;
      }
      return parts.length >= 2 ? parts.join(' ') : token;
    };
    t = t.split('\n').map((line) => line.split(' ').map(segmentGlued).join(' ')).join('\n');

    // 1. Fix camelCase transitions: lowercase letter followed by uppercase -> add space
    // But not in the middle of what looks like an acronym (ALL_CAPS) or after digits
    t = t.replace(/([a-z])([A-Z][a-z])/g, '$1 $2');

    // 2. Fix missing space after punctuation (.,:;!?) when followed by letter
    // But not in protected patterns (already replaced)
    t = t.replace(/([.,:;!?])([A-Za-z\u00C0-\u024F])/g, '$1 $2');

    // 4. Fix multiple spaces
    t = t.replace(/\s{2,}/g, ' ');

    // 5. Restore protected patterns
    protectedPatterns.forEach((original, idx) => {
      t = t.replace(`__PROTECTED_${idx}__`, original);
    });

    return t.trim();
  },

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
          const items = [];
          (content.items || []).forEach((item, order) => {
            const rawText = String(item.str || '');
            if (!rawText.trim()) return;
            const transform = item.transform || [];
            const x = Number(transform[4]) || 0;
            const y = Number(transform[5]) || 0;
            const lineHeight = Math.abs(Number(transform[3]) || 10);
            const width = Number(item.width) || 0;
            rawText.split(/\r?\n/).forEach((chunk, chunkIndex) => {
              if (!chunk.trim()) return;
              items.push({ str: chunk, x, y: y - chunkIndex * lineHeight, order, width });
            });
          });
          const rows = [];
          items.forEach((item) => {
            const row = rows.find((entry) => Math.abs(entry.y - item.y) <= 3);
            if (row) row.items.push(item);
            else rows.push({ y: item.y, items: [item] });
          });
          rows.sort((a, b) => b.y - a.y);
          const joinRow = (rowItems) => {
            rowItems.sort((a, b) => a.x - b.x || a.order - b.order);
            let out = '';
            let prevEnd = null;
            rowItems.forEach((entry) => {
              const str = entry.str;
              if (out === '') { out = str; prevEnd = entry.x + (entry.width || 0); return; }
              const gap = prevEnd === null ? 0 : entry.x - prevEnd;
              const needsSpace = gap > Math.max(1.2, (entry.width || 0) * 0.18) && !/\s$/.test(out) && !/^\s/.test(str);
              out += (needsSpace ? ' ' : '') + str;
              prevEnd = entry.x + (entry.width || 0);
            });
            return out.replace(/[ \t]+/g, ' ').trim();
          };
          const pageText = rows.map((row) => joinRow(row.items)).filter(Boolean).join('\n');
          pages.push(pageText);
        }
        const text = pages.filter(Boolean).join('\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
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
    const normalizedText = this.normalizeCVText(text);
    const clean = this.normalizeText(normalizedText);
    const raw = String(normalizedText || '').replace(/\r/g, '');
    const lines = raw.split(/\n+/).map((l) => this.normalizeText(l)).filter(Boolean);
    const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const email = emailMatch ? String(emailMatch[0]).toLowerCase() : '';
    const cityMatch = clean.match(/(?:domisili|lokasi|location|kota|city|alamat|address)[\s:.-]*([A-Za-z\u00C0-\u024F'. ,]{2,50})/i);
    const yearMatch = clean.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)/i);
    const skillsMatch = clean.match(/(?:skill|skills|keahlian|kemampuan|tools?|kompetensi)[\s:.-]*([A-Za-z0-9,+#/(). -]{3,140})/i);

    const norm = (value) => this.normalizeText(value);
    const domicile = cityMatch ? this.normalizeText(cityMatch[1]).split(',')[0].trim() : '';
    const urlMatches = clean.match(/https?:\/\/[^\s]+|www\.[^\s]+/gi) || [];
    const urls = urlMatches.map((u) => u.replace(/[.,;)]+$/, '')).slice(0, 5);
    const experiences = [];
    const educationEntries = [];

    const isEducationHeader = (value) => /^(?:pendidikan|education|pendidikan terakhir|last education|pendidikan formal|formal education|academic|akademik|riwayat pendidikan|educational background)\b/i.test(this.normalizeText(value).replace(/[*_`~#]+/g, '').replace(/^\s*>\s*/, '').trim());
    const isEducationStopHeader = (value) => /^(?:pengalaman|experience|work experience|employment|riwayat pekerjaan|skills?|keahlian|kemampuan|contact|kontak|informasi kontak|contact information|projects?|proyek|certifications?|sertifikasi|awards?|penghargaan|languages?|bahasa|interests?|references?|summary|profile|profil|ringkasan|about|objective|tujuan|kompetensi|keahlian|soft skill|hard skill|technical skill|core competenc)/i.test(this.normalizeText(value).replace(/[*_`~#]+/g, '').replace(/^\s*>\s*/, '').trim());

    const degreePatterns = [
      /\b(?:S1|S2|S3|D1|D2|D3|D4|Strata\s+[123]|Diploma\s+[1234]|Sarjana|Magister|Doktor)\b/i,
      /\b(?:Bachelor|Master|Ph\.?D|Doctorate|Associate|B\.?Sc|M\.?Sc|B\.?A|M\.?A|B\.?Eng|M\.?Eng|B\.?Tech|M\.?Tech|MBA|LLB|LLM|MD|JD)\b/i,
      /\b(?:Sarjana\s+(?:Terapan|Pendidikan|Teknik|Hukum|Ekonomi|Manajemen|Akuntansi|Psikologi|Ilmu\s+Komputer|Teknik\s+Informatika|Sistem\s+Informasi)|Magister\s+(?:Manajemen|Teknik|Hukum|Ilmu\s+Komputer)|Doktor\s+(?:Ilmu\s+Komputer|Manajemen|Hukum))\b/i,
      /\b(?:SMA|SMK|SMU|MA|High\s+School|Secondary\s+School|SLTA)\b/i
    ];
    const degreeRe = new RegExp(degreePatterns.map(p => p.source).join('|'), 'i');
    const yearRe = /\b(?:19|20)\d{2}\b/;
    const institutionKeywords = /\b(?:Universitas|University|Institute|Institut|Academy|Akademi|Polytechnic|Politeknik|Sekolah\s+Tinggi|ST[a-zA-Z]*|College)\b/i;

    const skillLikeRe = /\b(?:strategy|strategic|business partner|partnering|organizational development|recruitment|talent|hr|human resource|people|operation|operation|management|leadership|development|end.to.end|end to end|core competenc|soft skill|hard skill|technical skill)\b/i;
    const pipeSeparatedRe = /\|/;
    const courseworkRe = /\b(?:major|minor|concentration|specialization|specialisation|focus|track|elective|coursework|courses|subject|mata kuliah|konsentrasi|minat|bidang studi|spesialisasi|jurusan)\b/i;
    const nonDegreeRe = /\b(?:internal control|finance accounting|financial accounting|management accounting|auditing|taxation|corporate finance|investment|banking|marketing|human resource|organizational behavior|business law|economics|statistics|quantitative|methodology|research|thesis|dissertation|final project|capstone|practicum|internship|coop|co.op)\b/i;

    // Split a line by pipe/semicolon and keep only degree-relevant segments
    const filterSegments = (text) => {
      const segments = text.split(/[|;]/).map(s => s.trim()).filter(Boolean);
      const keep = segments.filter(seg => {
        if (!seg || seg.length < 3) return false;
        if (skillLikeRe.test(seg)) return false;
        if (courseworkRe.test(seg) && !degreeRe.test(seg)) return false;
        if (nonDegreeRe.test(seg) && !degreeRe.test(seg)) return false;
        return degreeRe.test(seg) || institutionKeywords.test(seg) || yearRe.test(seg);
      });
      return keep.length > 0 ? keep.join('; ') : '';
    };

    let education = '';
    const eduHeaderIdx = lines.findIndex((line) => isEducationHeader(line));
    if (eduHeaderIdx >= 0) {
      const eduEntries = [];
      for (let i = eduHeaderIdx + 1; i < lines.length; i += 1) {
        const line = lines[i];
        if (isEducationHeader(line) || isEducationStopHeader(line)) break;
        const normalized = this.normalizeText(line);
        if (!normalized || normalized.length < 3) continue;
        if (/^(?:internship|praktikum|magang|practicum|mandatory professional internship)/i.test(normalized)) continue;
        if (/^(?:skill|keahlian|kemampuan|tools?|kompetensi|bahasa|language|certification|sertifikasi|award|penghargaan|project|proyek|interest|hobi|reference)/i.test(normalized)) continue;
        if (skillLikeRe.test(normalized) && !degreeRe.test(normalized)) continue;
        if (pipeSeparatedRe.test(normalized)) {
          const filtered = filterSegments(normalized);
          if (!filtered) continue;
          const cleaned = filtered
            .replace(/^\s*[-•*]\s*/, '')
            .replace(/\s{2,}/g, ' ')
            .trim();
          if (cleaned.length >= 5 && cleaned.length <= 200) {
            eduEntries.push(cleaned);
          }
          continue;
        }
        if (courseworkRe.test(normalized) && !degreeRe.test(normalized)) continue;
        if (nonDegreeRe.test(normalized) && !degreeRe.test(normalized)) continue;
        const hasDegree = degreeRe.test(normalized);
        const hasYear = yearRe.test(normalized);
        const hasInstitution = institutionKeywords.test(normalized);
        if (hasDegree || hasInstitution || (hasYear && normalized.length > 10 && institutionKeywords.test(normalized))) {
          const cleaned = normalized
            .replace(/^\s*[-•*]\s*/, '')
            .replace(/\s{2,}/g, ' ')
            .trim();
          if (cleaned.length >= 5 && cleaned.length <= 200) {
            eduEntries.push(cleaned);
          }
        }
      }
      if (eduEntries.length > 0) {
        education = eduEntries.slice(0, 3).join('; ');
      }
    }

    if (!education) {
      const fallbackMatch = clean.match(new RegExp(`(?:pendidikan|education|degree|jurusan|major|\\u5B66\\u5386|\\u6559\\u80B2)[\\s:.-]*([A-Za-z\\u00C0-\\u024F0-9/,&(). -]{5,120}?)(?=\\s+(?:pengalaman|experience|skills?|keahlian|kemampuan|contact|kontak|project|proyek|certification|sertifikasi|award|penghargaan|language|bahasa|summary|profile|ringkasan|about|objective|tujuan)\\b|$)`, 'i'));
      if (fallbackMatch) {
        const candidate = this.normalizeText(fallbackMatch[1]);
        if (!/^(?:internship|praktikum|magang|practicum|mandatory professional internship)/i.test(candidate)) {
          education = candidate;
        }
      }
    }
    if (!education) {
      const degreeMatch = clean.match(new RegExp(`((?:S1|S2|S3|D1|D2|D3|D4|Bachelor|Master|Ph\\.?D|Doctorate|Associate|B\\.?Sc|M\\.?Sc|B\\.?A|M\\.?A|B\\.?Eng|M\\.?Eng|MBA|Sarjana|Magister|Doktor|Diploma|Strata\\s+[123]|SMA|SMK|High\\s+School)[A-Za-z\\u00C0-\\u024F0-9/,&(). -]{0,100}?)(?=\\s+(?:pengalaman|experience|skills?|keahlian|kemampuan|contact|kontak|project|proyek|certification|sertifikasi|award|penghargaan|language|bahasa|summary|profile|ringkasan|about|objective|tujuan|\\d{4})\\b|$)`, 'i'));
      if (degreeMatch) {
        const candidate = this.normalizeText(degreeMatch[1]);
        if (!/^(?:internship|praktikum|magang|practicum|mandatory professional internship)/i.test(candidate)) {
          education = candidate;
        }
      }
    }

    // Validate: education must look like a degree or institution, otherwise rescan strictly
    if (education && !degreeRe.test(education) && !institutionKeywords.test(education)) {
      education = '';
    }
    if (!education) {
      const strict = clean.match(/\b((?:Bachelor|Master|Diploma|Sarjana|Magister|Doktor|S1|S2|S3|D1|D2|D3|D4|Strata\s+[123]|High\s+School|SMA|SMK)[A-Za-z\u00C0-\u024F0-9/,&(). -]{0,80}?)(?=\s+(?:(?:19|20)\d{2})\b|\s+(?:skills?|keahlian|kemampuan|experience|pengalaman|contact|kontak|projects?|proyek|certifications?|sertifikasi|summary|profile|about|objective|tujuan)\b|$)/i);
      if (strict) {
        const candidate = this.normalizeText(strict[1]).replace(/[\s.,;:-]+$/, '').trim();
        if (candidate.length >= 5 && candidate.length <= 120) education = candidate;
      }
    }

    // Post-process: strip coursework/specialization fragments
    if (education) {
      const cleanupRe = /\s*;?\s*(?:major|minor|concentration|specialization|specialisation|focus|track|elective|coursework|courses|subject|mata kuliah|konsentrasi|minat|bidang studi|spesialisasi|jurusan|internal control|finance accounting|financial accounting|management accounting|auditing|taxation|corporate finance|investment|banking|marketing|human resource|organizational behavior|business law|economics|statistics|quantitative|methodology|research|thesis|dissertation|final project|capstone|practicum|internship|coop|co\.op)[^;]*/gi;
      education = education.replace(cleanupRe, '').replace(/;\s*;/g, ';').replace(/^\s*[;,]\s*/, '').replace(/[;,]\s*$/, '').trim();
    }

    // Enrich education: split jammed words and attach institution name
    if (education) {
      education = education.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\s{2,}/g, ' ').trim();
      const instRe = /(?:STIE[A-Za-z]*|Universitas\s+[A-Za-z]+|University\s+of\s+[A-Za-z]+|Institut\s+[A-Za-z]+(?:\s+[A-Za-z]+)?|Politeknik\s+[A-Za-z]+|Sekolah\s+Tinggi\s+[A-Za-z]+|IPB|ITB|STAN|STPI|College\s+of\s+[A-Za-z]+)/i;
      if (!instRe.test(education)) {
        const etoks = clean.split(/\s+/);
        let degIdx = -1;
        for (let i = 0; i < etoks.length; i += 1) { if (degreeRe.test(etoks[i])) { degIdx = i; break; } }
        if (degIdx >= 0) {
          let inst = '';
          for (let i = degIdx - 1; i >= Math.max(0, degIdx - 25); i -= 1) { const m = etoks[i].match(instRe); if (m) { inst = m[0]; break; } }
          if (!inst) { for (let i = degIdx + 1; i < Math.min(etoks.length, degIdx + 25); i += 1) { const m = etoks[i].match(instRe); if (m) { inst = m[0]; break; } } }
          if (inst) {
            const instClean = this.normalizeText(inst).replace(/,.*$/, '').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
            if (instClean) education = `${education} - ${instClean}`;
          }
        }
      }
    }

    const stripNameDecorations = (value) => String(value || '').replace(/[*_`~#]+/g, '').replace(/^\s*>\s*/, '').trim();
    const cleanNameValue = (value) => {
      let v = stripNameDecorations(value).replace(/^\s*(?:nama lengkap|full name|nama|name)\s*[:.-]\s*/i, '');
      v = v.replace(/^[\s:.-]+/, '').replace(/[\s:.,;-]+$/, '');
      return this.normalizeText(v);
    };
    const titleCaseName = (value) => this.normalizeText(value).split(/\s+/).map((word) => word.split('-').map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : part)).join('-')).join(' ');
    const genericWordRe = /\b(?:highly|analytical|oriented|results[- ]?oriented|experienced|professional|summary|profile|profil|curriculum|vitae|resume|cv|objective|tujuan|skills?|keahlian|kemampuan|contact|kontak|engineer|developer|designer|manager|analyst|specialist|officer|staff|lead|intern|consultant|supervisor|administrator|coordinator|recruiter|hr|hrd|marketing|sales|accountant|teacher|nurse|doctor|programmer|architect|product|operations|finance|director|executive|assistant|clerk|senior|junior|freshman|fresh graduate|freshgrad|admin|info|support|team|career|careers|recruitment|noreply)\b/i;
    const headlineWordRe = /\b(?:highly|analytical|oriented|results[- ]?oriented|experienced|professional|summary|profile|profil|curriculum|vitae|resume|objective|tujuan|skilled|expertise|responsible|bertanggung jawab|berpengalaman|memiliki pengalaman|dengan pengalaman)\b/i;
    const jobTitleWordRe = /\b(?:engineer|developer|designer|manager|analyst|specialist|officer|staff|lead|intern|consultant|supervisor|administrator|coordinator|recruiter|hr|hrd|marketing|sales|accountant|teacher|nurse|doctor|programmer|architect|product|operations|finance|director|executive|assistant|clerk|senior|junior|freshman|fresh graduate|freshgrad)\b/i;
    const sectionTitleRe = /^(?:curriculum vitae|resume|cv|daftar riwayat hidup|data pribadi|personal data|informasi kontak|contact information|ringkasan|summary|profile|profil|about|objective|tujuan|pendidikan|education|pengalaman|experience|work experience|employment|riwayat pekerjaan|skill|keahlian|kemampuan|contact|kontak)$/i;
    const labelOnlyRe = /^(?:email|e-mail|phone|telepon|telp|hp|wa|whatsapp|alamat|address|domisili|lokasi|location|kota|city|linkedin|github|portfolio|nama lengkap|full name|nama|name)$/i;
    const emailLocal = emailMatch ? String(emailMatch[0]).split('@')[0].toLowerCase() : '';
    const emailNameTokens = emailLocal.split(/[^a-z\u00C0-\u024F]+/).filter((token) => token.length >= 2 && !genericWordRe.test(token));
    const emailNameOverlap = (value) => {
      if (!emailNameTokens.length) return 0;
      const words = cleanNameValue(value).toLowerCase().split(/\s+/).filter(Boolean);
      return words.reduce((total, word) => total + (emailNameTokens.some((token) => word === token || word.includes(token) || token.includes(word)) ? 1 : 0), 0);
    };
    const scoreName = (value, options = {}) => {
      const rawValue = stripNameDecorations(value);
      const n = cleanNameValue(value);
      if (!n || n.length > 60) return -100;
      if (/[@/\\]|https?:|www\.|linkedin|github|portfolio|\d/.test(n)) return -100;
      if (!/[A-Za-z\u00C0-\u024F]/.test(n)) return -100;
      if (/[!?;]/.test(n)) return -100;
      const words = n.split(/\s+/).filter(Boolean);
      if (words.length < 1 || words.length > 4) return -100;
      const index = Number(options.index) || 0;
      let score = 0;
      if (options.labeled) score += 8;
      score += Math.max(0, 5 - Math.min(index, 5));
      score += words.length === 1 ? 1 : 3;
      score += Math.min(emailNameOverlap(n), 4) * 6;
      if (/[-–—]\s*$/.test(rawValue)) score -= 10;
      if (sectionTitleRe.test(n.replace(/[:.-]+$/, ''))) score -= 12;
      if (labelOnlyRe.test(n.replace(/[:.-]/g, '').trim())) score -= 12;
      if (headlineWordRe.test(n)) score -= 8;
      if (jobTitleWordRe.test(n)) score -= 10;
      return score;
    };
    const nameCandidates = [];
    const labeledNameRe = /(?:^|[^A-Za-z\u00C0-\u024F])(?:nama lengkap|full name|nama|name)\s*[:.-]\s*([A-Za-z\u00C0-\u024F' .-]{1,60})(?=\s|$|[,;|])/gi;
    let labeledMatch;
    while ((labeledMatch = labeledNameRe.exec(clean)) !== null) {
      nameCandidates.push({ value: labeledMatch[1], score: scoreName(labeledMatch[1], { labeled: true, index: 0 }) });
    }
    lines.slice(0, 14).forEach((line, index) => {
      const score = scoreName(line, { labeled: false, index });
      if (score > 0) nameCandidates.push({ value: cleanNameValue(line), score });
    });
    const tokens = clean.split(/\s+/).slice(0, 24);
    const skipNameToken = /^(?:cv|resume|curriculum|vitae|profil|profile|ringkasan|summary|about|objective|tujuan)$/i;
    const stopNameToken = /^(?:email|e-mail|phone|telepon|telp|hp|wa|whatsapp|alamat|address|domisili|lokasi|location|kota|city)$/i;
    for (let i = 0; i < tokens.length; i += 1) {
      const firstToken = tokens[i].replace(/[.,;:|-]+$/, '');
      if (skipNameToken.test(firstToken)) continue;
      const chunk = [];
      for (let j = i; j < Math.min(tokens.length, i + 4); j += 1) {
        const token = tokens[j];
        if (/[-–—]$/.test(token)) break;
        if (/[:@]|https?:|www\.|linkedin|github|portfolio|\d/.test(token)) break;
        const cleanedToken = token.replace(/[.,;:|-]+$/, '');
        if (stopNameToken.test(cleanedToken)) break;
        chunk.push(token.replace(/[.,;]+$/, ''));
      }
      const value = chunk.join(' ');
      const score = scoreName(value, { labeled: false, index: 6 + i * 0.1 });
      if (score > 0) nameCandidates.push({ value, score });
    }
    if (emailNameTokens.length >= 1 && emailNameTokens.length <= 4) {
      const value = titleCaseName(emailNameTokens.join(' '));
      const score = scoreName(value, { labeled: false, index: 7 });
      if (score > 0) nameCandidates.push({ value, score });
    }
    // Name from profile URL slug (e.g. linkedin.com/in/ardi-wirawan-692a3b6b)
    const slugTokens = [];
    (urls || []).forEach((u) => {
      let slug = String(u).replace(/^https?:\/\//i, '').replace(/[?#].*$/, '');
      const inMatch = slug.match(/\/in\/([^/]+)/i);
      if (inMatch) slug = inMatch[1];
      else { const segs = slug.split('/').filter(Boolean); slug = segs[segs.length - 1] || ''; }
      slug.split(/[-_]+/).forEach((part) => {
        if (/^[A-Za-z\u00C0-\u024F]{2,20}$/.test(part) && !genericWordRe.test(part) && !/^(?:in|linkedin|www|com|id|profile|resume|cv)$/i.test(part)) {
          slugTokens.push(part);
        }
      });
    });
    const slugName = [...new Set(slugTokens)].slice(0, 4).join(' ');
    if (slugName) {
      const value = titleCaseName(slugName);
      const score = scoreName(value, { labeled: false, index: 8 });
      if (score > 0) nameCandidates.push({ value, score });
    }
    nameCandidates.sort((a, b) => b.score - a.score || a.value.localeCompare(b.value));
    const name = nameCandidates.length && nameCandidates[0].score > 0 ? titleCaseName(nameCandidates[0].value) : '';

    let phone = '';
    const phoneRegex = /(?:^|[^0-9])((?:\+62|62|0)(?:[\s().-]*\d){8,13})(?!\d)/g;
    let phoneMatch;
    while ((phoneMatch = phoneRegex.exec(clean)) !== null) {
      const digits = phoneMatch[1].replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 14) continue;
      if (!/^(?:0|62)\d{8,12}$/.test(digits)) continue;
      const normalized = digits.startsWith('62') ? `0${digits.slice(2)}` : digits;
      if (normalized.length < 9 || normalized.length > 14) continue;
      phone = normalized;
      break;
    }

    const sectionText = (value) => stripNameDecorations(this.normalizeText(value));
    const isExperienceHeader = (value) => /^(?:work\s+experience|employment(?:\s+history)?|work\s+history|pengalaman(?:\s+kerja)?|riwayat\s+pekerjaan|experience)\b/i.test(sectionText(value));
    const isSummaryHeader = (value) => /^(?:summary|profile|profil|about|tentang\s+saya|ringkasan|objective|tujuan)\b/i.test(sectionText(value));
    const isExperienceStopHeader = (value) => /^(?:education|pendidikan|skills?|keahlian|kemampuan|contact|kontak|informasi kontak|contact information|projects?|proyek|certifications?|sertifikasi|awards?|penghargaan|languages?|bahasa|interests?|references?)\b/i.test(sectionText(value));
    const isSkillHeader = (value) => /^(?:skills?|keahlian|kemampuan|tools?|kompetensi|technical\s+skills?|soft\s+skills?|hard\s+skills?|core\s+competenc(?:y|ies))\b/i.test(sectionText(value));
    const isCertHeader = (value) => /^(?:certifications?|sertifikasi|licenses?|lisensi|awards?|penghargaan)\b/i.test(sectionText(value));
    const isProjectHeader = (value) => /^(?:projects?|proyek|portfolios?)\b/i.test(sectionText(value));
    const isStopHeader = (value) => /^(?:education|pendidikan|experience|pengalaman|skills?|keahlian|kemampuan|contact|kontak|informasi kontak|contact information|projects?|proyek|certifications?|sertifikasi|awards?|penghargaan|languages?|bahasa|interests?|references?|summary|profile|profil|ringkasan|about|objective|tujuan)\b/i.test(sectionText(value));
    const stripExperienceLabel = (value) => this.normalizeText(stripNameDecorations(value).replace(/^(?:work\s+experience|employment(?:\s+history)?|work\s+history|pengalaman(?:\s+kerja)?|riwayat\s+pekerjaan|experience|pengalaman terakhir|posisi terakhir|jabatan terakhir|last experience|latest position|current position|most recent role|position applied|pekerjaan terakhir|posisi|jabatan|position)\s*[:.-]\s*/i, ''));
    const trimExperience = (value) => {
      const normalized = this.normalizeText(value);
      if (normalized.length <= 240) return normalized;
      return this.normalizeText(normalized.slice(0, 240).replace(/\s+\S*$/, ''));
    };
    const isYearOnly = (value) => /^(?:(?:19|20)\d{2})(?:\s*[-–—]\s*(?:(?:19|20)\d{2}|present|now|sekarang))?$/.test(this.normalizeText(value));
    const isDurationOnly = (value) => /^(?:(?:berpengalaman|memiliki pengalaman|pengalaman|experience|with)\s+)?\d{1,2}\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)(?:\s+(?:of\s+)?(?:pengalaman|experience|work experience|pengalaman kerja))?$/i.test(this.normalizeText(value));
    const isDurationPhrase = (value) => /\d{1,2}\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)|\b(?:19|20)\d{2}\s*[-–—]\s*(?:(?:19|20)\d{2}|present|now|sekarang)\b/i.test(this.normalizeText(value));
    const roleWordRe = /\b(?:engineer|developer|designer|manager|analyst|specialist|officer|staff|lead|intern|consultant|supervisor|administrator|coordinator|recruiter|hr|hrd|marketing|sales|accountant|teacher|nurse|doctor|programmer|architect|product|operations|finance|director|executive|assistant|clerk|frontend|backend|fullstack|ui|ux|data|software|business|development|staf|karyawan|konsultan|dosen|guru|perawat|akuntan|manajer|analis|desainer|pengembang)\b/i;
    const roleSuffixRe = /(?:engineer|developer|designer|manager|analyst|specialist|officer|staff|lead|intern|consultant|supervisor|administrator|coordinator|recruiter|accountant|teacher|nurse|doctor|programmer|architect|director|executive|assistant|clerk|operator|technician|representative|head|president|founder|partner|associate|vp|chief)$/i;
    const hasRole = (value) => {
      const n = this.normalizeText(value);
      if (roleWordRe.test(n)) return true;
      return n.split(/\s+/).some((t) => roleSuffixRe.test(t.replace(/[^A-Za-z\u00C0-\u024F]/g, '')));
    };
    const descVerbRe = /^(?:collaborated|collaborate|conducted|conduct|managed|manage|prepared|prepare|developed|develop|spearheaded|spearhead|played|play|successfully|identified|identify|reviewed|review|calculated|calculate|audited|audit|analyzed|analyze|maintained|maintain|leveraged|leverage|assisted|assist|responsible|ensured|ensure|implemented|implement|created|create|built|build|led|lead|coordinated|coordinate|executed|execute|performed|perform|handled|handle|supported|support|worked|work|helped|help|contributed|contribute|designed|design|organized|organize|streamlined|streamline|optimized|optimize|reduced|reduce|improved|improve|increased|increase|decreased|decrease|generated|generate|produced|produce|delivered|deliver|established|establish|monitored|monitor|verified|verify|processed|process|reconciled|reconcile|reported|report|submitted|submit|filed|file|computed|compute|forecasted|forecast|budgeted|budget|tracked|track|evaluated|evaluate|assessed|assess|tested|test|troubleshot|resolved|resolve|trained|train|mentored|mentor|supervised|supervise|oversaw|oversee|directed|direct|planned|plan|scheduled|schedule|documented|document|automated|automate|integrated|integrate|transformed|transform|simplified|simplify|enhanced|enhance)\b/i;
    const bulletPrefixRe = /^(?:[\s\u2022\u25CF\u25AA\u2023\u2043*\-\u2013\u2014]+|o\s+)+/;
    const isDescriptiveExperienceLine = (value) => descVerbRe.test(this.normalizeText(value).replace(bulletPrefixRe, '').trim()) || /^(?:responsible for|bertanggung jawab|dengan pengalaman|skilled in|expertise in)/i.test(this.normalizeText(value).replace(bulletPrefixRe, '').trim());

    const companyTailRe = /(?:\bPT\b|\bCV\b|\bTbk\b|\bLtd\b|\bInc\b|\bLLC\b|\bGroup\b|\bCompany\b|\bIndonesia\b|\bTechnolog(?:y|ies)\b|\bAgritech\b|\bManufacture\b|\bWoodworking\b|,|\||;)/i;
    const monthName = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.?';
    const dateRangeRe = new RegExp(`^(?:(?:(?:${monthName})\\s*)?(?:(?:19|20)\\d{2})(?:\\s*[-–—]\\s*(?:(?:(?:${monthName})\\s*)?(?:(?:19|20)\\d{2}|present|now|sekarang)))?|present|now|sekarang)\\s*[:–—-]?\\s*`, 'i');
    const inlineDateRe = /\b(?:19|20)\d{2}\s*[-–—]\s*(?:(?:19|20)\d{2}|present|now|sekarang)\b/i;
    const extractPositionTitle = (line) => {
      let s = this.normalizeText(line).replace(bulletPrefixRe, '').trim();
      // Remove leading date range if present
      s = s.replace(dateRangeRe, '');
      // If there's an inline date range (e.g., "Title 2020-2023"), split there and take the part before
      const dateMatch = s.match(inlineDateRe);
      if (dateMatch) {
        const dateIdx = s.indexOf(dateMatch[0]);
        s = s.substring(0, dateIdx).trim();
      }
      // Remove company suffix if present (PT, CV, etc.) but only if it's at the end
      s = s.replace(/\([^)]*\)/g, ' ').trim();
      s = s.split(/\s+[-–—|]\s+/)[0].trim();
      const cut = s.split(companyTailRe)[0].trim();
      const tokens = (cut || s).split(/\s+/).filter(Boolean);
      if (!tokens.length) return '';
      // Find the last role-like word (suffix)
      let idx = -1;
      for (let i = tokens.length - 1; i >= 0; i -= 1) {
        if (roleSuffixRe.test(tokens[i].replace(/[^A-Za-z\u00C0-\u024F]/g, ''))) { idx = i; break; }
      }
      if (idx === -1) return tokens.slice(0, 6).join(' ').replace(/[.,;:]$/, '').trim();
      // Include all words from start up to the role word (allowing multi-word titles like "Internal Control Specialist")
      const titleTokens = tokens.slice(0, idx + 1);
      return titleTokens.join(' ').replace(/^[&.\s]+/, '').replace(/[.,;:]$/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\s{2,}/g, ' ').trim();
    };

    // --- Enhanced Experience Parsing: extract multiple experiences with title, company, duration, jobdesk ---
    const expHeaderIdx = lines.findIndex((line) => isExperienceHeader(line));
    if (expHeaderIdx >= 0) {
      const sectionLines = [];
      for (let i = expHeaderIdx + 1; i < lines.length; i += 1) {
        const line = lines[i];
        if (isExperienceHeader(line) || isSummaryHeader(line) || isExperienceStopHeader(line)) break;
        const normalized = this.normalizeText(stripNameDecorations(line).replace(bulletPrefixRe, '').trim());
        if (normalized) sectionLines.push({ raw: line, norm: normalized });
      }

      // Group lines into experience entries: a role line starts a new entry, a
      // period/company line enriches the current entry, and bullet/descriptive
      // lines below become the jobdesk until the next role or CV section.
      const companyRe = /\b(?:PT|CV|Tbk|Ltd|Inc|LLC|Group|Company|Corporation|Corp|Indonesia|Technolog|Agritech|Manufacture|Woodworking|Bank|Mandiri|Unilever|Telkom|Gojek|Tokopedia)\b/i;
      const monthToken = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)[a-z]*\\.?';
      const periodRangeRe = new RegExp(`(?:(?:${monthToken})?\\s*)?(?:19|20)\\d{2}\\s*[-–—]\\s*(?:(?:(?:${monthToken})?\\s*)?(?:(?:19|20)\\d{2}|present|now|sekarang))`, 'i');
      const periodAnyRe = new RegExp(`(?:(?:${monthToken})\\s*)?(?:19|20)\\d{2}`, 'i');
      const yearOnlyRe = /^(?:\d{1,2}\+?\s*(?:tahun|years?|yrs?|thn|\u5E74))$/i;
      const bulletRe = /^[\s\u2022\u25CF\u25AA\u2023\u2043*\-\u2013\u2014]+/;
      const periodValue = (v) => {
        const m = v.match(periodRangeRe) || v.match(periodAnyRe);
        return m ? m[0].trim() : '';
      };
      const companyFrom = (v) => {
        const paren = String(v || '').match(/\(([^)]*)\)/);
        if (paren && paren[1].trim()) return paren[1].trim();
        const cm = v.match(companyRe);
        return cm ? v.substring(v.indexOf(cm[0])).split(/[,\|;]/)[0].trim() : '';
      };

      const entries = [];
      let currentEntry = null;
      const pushEntry = () => { if (currentEntry) entries.push(currentEntry); currentEntry = null; };

      // Drop contact info, links, headers/footers and the candidate's own name so
      // they never leak into the experience text.
      const contactEmailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
      const contactUrlRe = /https?:\/\/|www\.|linkedin\.com|github\.com|gitlab\.com|instagram\.com|facebook\.com|twitter\.com/i;
      const contactPhoneRe = /(?:\+?62|62|0)[\s().-]*\d{8,13}/;
      const contactLabelRe = /^(?:e-?mail|phone|telepon|telp|hp|wa|whatsapp|linkedin|github|gitlab|portfolio|website|web|situs|alamat|address|domisili|lokasi|location|kota|city)\b/i;
      const sectionNoiseRe = /^(?:curriculum\s+vitae|daftar\s+riwayat\s+hidup|resume|cv|page\s+\d+|\d+\s*\/\s*\d+)\b/i;
      const isContactNoise = (v) => {
        const n = v.trim();
        if (!n) return true;
        if (contactEmailRe.test(n) || contactUrlRe.test(n) || contactPhoneRe.test(n)) return true;
        if (contactLabelRe.test(n) || sectionNoiseRe.test(n)) return true;
        if (name && n.toLowerCase() === String(name).toLowerCase()) return true;
        return false;
      };

      // Split a single-paragraph section into blocks at "Title ... - Period" headers.
      const roleWordsAlt = 'Specialist|Analyst|Manager|Officer|Consultant|Coordinator|Supervisor|Director|Assistant|Lead|Head|Engineer|Developer|Designer|Accountant|Recruiter|Administrator|Executive|President|Founder|Partner|Associate|Intern|Staff|Clerk|Secretary|Technician|Controller|Treasurer|Auditor|Chairman|Owner|Freelancer';
      const headerRe = new RegExp(
        `((?:[A-Z0-9&][\\w&/().,'’\\-]*\\s+){0,10}?(?:${roleWordsAlt})\\b(?:\\s*\\([^)]*\\))?[\\sA-Za-z0-9&/().,'’\\-]{0,30}?\\s*[-–—]\\s*(?:(?:${monthToken})\\s*)?(?:19|20)\\d{2}(?:\\s*[-–—]\\s*(?:(?:${monthToken})\\s*)?(?:(?:19|20)\\d{2}|present|now|sekarang))?)`,
        'i');
      const cleanDescription = (desc) => {
        const points = [];
        for (let piece of String(desc || '').split(/(?<=[.!?])\s+|\s*[;|]\s*/)) {
          piece = piece.replace(bulletRe, '').trim();
          if (!piece) continue;
          piece = piece
            .replace(contactEmailRe, ' ')
            .replace(contactUrlRe, ' ')
            .replace(contactPhoneRe, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim();
          if (!piece || isContactNoise(piece)) continue;
          points.push(piece);
        }
        return points;
      };
      const flatSection = sectionLines.map((s) => s.norm).join(' ');
      const headerParts = flatSection.split(headerRe);
      const blocks = [];
      for (let p = 1; p < headerParts.length; p += 2) {
        blocks.push({ header: headerParts[p], desc: headerParts[p + 1] || '' });
      }

      if (blocks.length) {
        for (const block of blocks.slice(0, 5)) {
          const title = extractPositionTitle(block.header);
          const company = companyFrom(block.header);
          const duration = periodValue(block.header);
          const jobdesk = cleanDescription(block.desc);
          if (title || duration || jobdesk.length) {
            experiences.push({ title, company, duration, jobdesk: jobdesk.slice(0, 6).join('; ') });
          }
        }
      } else {
        for (const { norm } of sectionLines) {
          if (!norm) continue;
          const bullet = bulletRe.test(norm);
          let bare = norm.replace(bulletRe, '').trim();
          if (!bare) continue;
          // Strip inline contact/link tokens; drop the line only if nothing meaningful remains.
          bare = bare
            .replace(contactEmailRe, ' ')
            .replace(contactUrlRe, ' ')
            .replace(contactPhoneRe, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim();
          if (!bare) continue;
          if (isContactNoise(bare)) continue;
          if (yearOnlyRe.test(bare)) continue;
          const hasPeriod = periodRangeRe.test(bare) || periodAnyRe.test(bare);
          const looksRole = hasRole(bare) && !bullet && !descVerbRe.test(bare) && (bare.split(/\s+/).length <= 10 || hasPeriod);

          if (looksRole) {
            if (currentEntry && !currentEntry.title) {
              // Adopt a leading period/company line into this role.
              currentEntry.title = extractPositionTitle(bare);
              if (!currentEntry.duration) currentEntry.duration = periodValue(bare);
              if (!currentEntry.company) currentEntry.company = companyFrom(bare);
            } else {
              pushEntry();
              currentEntry = { title: extractPositionTitle(bare), company: companyFrom(bare), duration: periodValue(bare), jobdesk: [] };
            }
            continue;
          }

          if (!currentEntry) {
            if (hasPeriod || companyRe.test(bare)) {
              currentEntry = { title: '', company: companyFrom(bare), duration: periodValue(bare), jobdesk: [] };
            }
            continue;
          }

          if (!currentEntry.duration && hasPeriod) { currentEntry.duration = periodValue(bare); continue; }
          if (!currentEntry.company && companyRe.test(bare) && !isDescriptiveExperienceLine(bare)) {
            currentEntry.company = bare.split(/[,\|;]/)[0].trim();
            continue;
          }
          if (bare.length > 5) currentEntry.jobdesk.push(bare);
        }
        pushEntry();

        // Filter and limit to 5 entries
        for (const entry of entries.slice(0, 5)) {
          if (entry.title || entry.jobdesk.length) {
            experiences.push({
              title: entry.title,
              company: entry.company,
              duration: entry.duration,
              jobdesk: entry.jobdesk.slice(0, 6).join('; ')
            });
          }
        }
      }
    }

    // Fallback: flat regex if no structured section found
    if (!experiences.length) {
      const expStop = '(?:education|pendidikan|skills?|keahlian|kemampuan|summary|profile|profil|ringkasan|about|contact|kontak|informasi kontak|contact information|projects?|proyek|requirements?|kualifikasi|qualifications?|certifications?|sertifikasi|awards?|penghargaan|languages?|bahasa|interests?|references?)';
      const flatExp = clean.match(new RegExp(`(?:work\\s+experience|employment(?:\\s+history)?|work\\s+history|pengalaman(?:\\s+kerja)?|riwayat\\s+pekerjaan|experience)\\s*[:.-]?\\s*([A-Za-z\\u00C0-\\u024F0-9/&()., -]{3,500}?)(?=\\s+(?:${expStop})\\b|$)`, 'i'));
      if (flatExp) {
        const text = flatExp[1];
        // Split by double newline, or by patterns like "Title | Date" or "Title - Date" or bullet points
        const parts = text.split(/\n\s*\n|(?=\s*[-•*]\s*[A-Z])|(?=\b[A-Z][a-z]+\s*[\|\-–—]\s*\b(?:19|20)\d{2}\b)/g).filter(Boolean);
        for (const part of parts.slice(0, 5)) {
          const lines = part.split(/\n/).map(l => this.normalizeText(l)).filter(Boolean);
          if (!lines.length) continue;
          let title = extractPositionTitle(lines[0]);
          let company = '';
          let duration = '';
          let jobdesk = lines.slice(1).filter(l => l.length > 5).join('; ');
          const dateMatch = part.match(/\b(?:19|20)\d{2}\s*[-–—]\s*(?:(?:19|20)\d{2}|present|now|sekarang)\b/i);
          if (dateMatch) duration = dateMatch[0];
          // Try to extract company from first line if it has | or - separator
          const firstLine = lines[0];
          const companyMatch = firstLine.match(/[\|\-–—]\s*([^|\-–—]+)\s*[\|\-–—]\s*\b(?:19|20)\d{2}\b/);
          if (companyMatch) company = companyMatch[1].trim();
          if (title || duration || jobdesk) {
            experiences.push({ title, company, duration, jobdesk });
          }
        }
      }
    }

    // Build lastExperience from first (most recent) entry for backward compatibility
    let lastExperience = '';
    if (experiences.length) {
      const first = experiences[0];
      const parts = [first.title, first.company, first.duration].filter(Boolean);
      lastExperience = parts.join(' — ') + (first.jobdesk ? '\n' + first.jobdesk : '');
    }

// --- Skills parsing (categorized) ---
    const techSkillsRe = /\b(?:javascript|typescript|python|java|go|golang|rust|c\+\+|c#|php|ruby|swift|kotlin|react|vue|angular|svelte|next\.js|nuxt|node\.js|express|django|flask|spring|laravel|rails|django|sql|postgresql|mysql|mongodb|redis|elasticsearch|docker|kubernetes|aws|gcp|azure|terraform|ansible|jenkins|gitlab|github|ci\/cd|graphql|rest|api|microservices|webpack|vite|tailwind|html|css|sass|less|jest|cypress|testing|tdd|agile|scrum|jira|confluence|figma|sketch|adobe|photoshop|illustrator|indesign|after effects|premiere|blender|maya|unity|unreal|ml|ai|machine learning|deep learning|tensorflow|pytorch|pandas|numpy|scikit|nlp|cv|computer vision|data science|analytics|tableau|power bi|looker|sql|nosql|kafka|rabbitmq|redis|elasticsearch|nginx|apache|linux|ubuntu|centos|bash|shell|powershell|vim|vscode|intellij|eclipse)\b/gi;
    const softSkillsRe = /\b(?:communication|leadership|teamwork|problem solving|critical thinking|adaptability|time management|creativity|collaboration|negotiation|presentation|mentoring|coaching|facilitation|conflict resolution|decision making|strategic planning|project management|stakeholder management|client facing|customer service|empathy|emotional intelligence|work ethic|reliability|accountability|initiative|proactive|detail oriented|analytical|organized|multitasking|prioritization)\b/gi;
    const langSkillsRe = /\b(?:english|indonesian|bahasa indonesia|mandarin|chinese|japanese|korean|arabic|spanish|french|german|dutch|portuguese|italian|russian|hindi|tamil|malay|javanese|sundanese)\b/gi;

    const allSkillsText = skillsMatch ? norm(skillsMatch[1]) : '';
    const techSkills = [...new Set((allSkillsText.match(techSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 20);
    const softSkills = [...new Set((allSkillsText.match(softSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 10);
    const languages = [...new Set((allSkillsText.match(langSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 10);

    // Also extract from skills section if present
    const skillHeaderIdx = lines.findIndex(isSkillHeader);
    let sectionSkills = '';
    if (skillHeaderIdx >= 0) {
      const skillLines = [];
      for (let i = skillHeaderIdx + 1; i < lines.length; i += 1) {
        const line = lines[i];
        if (isStopHeader(line)) break;
        const normalized = norm(line);
        if (!normalized) continue;
        if (/^(?:education|pendidikan|experience|pengalaman|contact|kontak|project|proyek|certification|sertifikasi|award|penghargaan|language|bahasa|reference)/i.test(normalized)) continue;
        skillLines.push(normalized);
      }
      sectionSkills = skillLines.slice(0, 10).join(', ');
    }
    const combinedSkills = [allSkillsText, sectionSkills].filter(Boolean).join(', ');
    const techFromSection = [...new Set((combinedSkills.match(techSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 20);
    const softFromSection = [...new Set((combinedSkills.match(softSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 10);
    const langFromSection = [...new Set((combinedSkills.match(langSkillsRe) || []).map(s => s.toLowerCase()))].slice(0, 10);

    // --- Certifications ---
    const certifications = [];
    const certHeaderIdx = lines.findIndex(isCertHeader);
    if (certHeaderIdx >= 0) {
      for (let i = certHeaderIdx + 1; i < lines.length; i += 1) {
        const line = lines[i];
        if (isStopHeader(line)) break;
        const normalized = norm(line);
        if (!normalized || normalized.length < 3) continue;
        if (/^(?:education|pendidikan|experience|pengalaman|skills?|keahlian|contact|kontak|project|proyek|language|bahasa|reference)/i.test(normalized)) continue;
        certifications.push(normalized.replace(/^\s*[-•*]\s*/, '').trim());
      }
    }

    // --- Projects ---
    const projects = [];
    const projectHeaderIdx = lines.findIndex(isProjectHeader);
    if (projectHeaderIdx >= 0) {
      for (let i = projectHeaderIdx + 1; i < lines.length; i += 1) {
        const line = lines[i];
        if (isStopHeader(line)) break;
        const normalized = norm(line);
        if (!normalized || normalized.length < 5) continue;
        if (/^(?:education|pendidikan|experience|pengalaman|skills?|keahlian|contact|kontak|certification|sertifikasi|award|penghargaan|language|bahasa|reference)/i.test(normalized)) continue;
        projects.push(normalized.replace(/^\s*[-•*]\s*/, '').trim());
      }
    }

    // --- Calculate total years from experience date ranges ---
    const allDurations = [...experiences.map(e => e.duration), lastExperience].filter(Boolean);
    let totalYears = 0;
    for (const dur of allDurations) {
      const rangeMatch = dur.match(/\b(?:19|20)(\d{2})\s*[-–—]\s*(?:(?:19|20)(\d{2})|present|now|sekarang)\b/i);
      if (rangeMatch) {
        const start = parseInt('20' + rangeMatch[1], 10);
        const end = rangeMatch[2] ? parseInt('20' + rangeMatch[2], 10) : new Date().getFullYear();
        totalYears += Math.max(0, end - start);
      } else {
        const yearOnly = dur.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)/i);
        if (yearOnly) totalYears += parseInt(yearOnly[1], 10);
      }
    }
    if (totalYears === 0 && yearMatch) totalYears = parseInt(yearMatch[1], 10);

    // --- Notice period (rare) ---
    let noticePeriod = '';
    const noticeMatch = clean.match(/(?:notice period|masa notice|notice|preavis|resign|resignation)[\s:.-]*(\d{1,2}\s*(?:bulan|month|minggu|week|hari|day))/i);
    if (noticeMatch) noticePeriod = norm(noticeMatch[1]);

    // --- Expected salary (rare) ---
    let expectedSalary = '';
    const salaryMatch = clean.match(/(?:expected salary|salary expectation|gaji diharapkan|ekspektasi gaji|desired salary|ctc|compensation)[\s:.-]*([Rp$€£¥]?\s*\d[\d.,]*(?:\s*(?:juta|ribu|rb|k|m|million|thousand))?)/i);
    if (salaryMatch) expectedSalary = norm(salaryMatch[1]);

    // --- Years experience (from explicit mention) ---
    const years = yearMatch ? parseInt(yearMatch[1], 10) : totalYears;

    return {
      name,
      email,
      phone,
      domicile,
      education,
      educationEntries: educationEntries.slice(0, 3),
      years,
      totalYears,
      skillsText: allSkillsText || sectionSkills,
      technicalSkills: [...new Set([...techSkills, ...techFromSection])].slice(0, 20),
      softSkills: [...new Set([...softSkills, ...softFromSection])].slice(0, 10),
      languages: [...new Set([...languages, ...langFromSection])].slice(0, 10),
      lastExperience,
      experiences: experiences.slice(0, 5),
      certifications: certifications.slice(0, 5),
      projects: projects.slice(0, 5),
      urls: urls.slice(0, 5),
      noticePeriod,
      expectedSalary
    };
  },
  safeParseProfile(text) {
    let profile = {};
    try { profile = this.parseProfile(text) || {}; }
    catch (err) { console.warn('CvParser.parseProfile failed, using safe fallback', err); profile = {}; }
    const clean = this.normalizeText(text);
    const compact = clean.replace(/\s+/g, '');
    const compactDigits = clean.replace(/[^0-9+]/g, '');
    const emailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    if (!profile.email) {
      const m = clean.match(emailRe) || compact.match(emailRe);
      if (m) profile.email = String(m[0]).toLowerCase();
    }
    if (!profile.phone) {
      const pm = compactDigits.match(/(?:\+62|62|0)\d{8,13}/);
      if (pm) {
        let digits = String(pm[0]).replace(/\D/g, '');
        if (digits.startsWith('62')) digits = `0${digits.slice(2)}`;
        if (digits.length >= 9 && digits.length <= 14 && /^(?:0|62)\d{8,12}$/.test(digits)) profile.phone = digits;
      }
    }
    if (!profile.name && profile.email) {
      const local = String(profile.email).split('@')[0].replace(/[._\-]+/g, ' ').trim();
      const toks = local.split(/\s+/).filter((t) => t.length >= 2 && !/^\d+$/.test(t) && !/^(?:gmail|mail|email|resume|cv|www)$/i.test(t));
      if (toks.length >= 1 && toks.length <= 4) {
        profile.name = toks.map((t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()).join(' ');
      }
    }
    return profile;
  },

  // Parse with fallback: try normalized text first, then original text for missing critical fields
  parseProfileWithFallback(text) {
    const profile = this.parseProfile(text) || {};
    const criticalFields = ['phone', 'education', 'lastExperience', 'experiences'];
    const hasCritical = criticalFields.some(f => profile[f] && (Array.isArray(profile[f]) ? profile[f].length : profile[f].toString().trim()));
    if (hasCritical) return profile;

    // Fallback: parse with original text (minimal normalization only)
    const originalProfile = this.parseProfile(text) || {};
    // Merge: prefer original for critical fields if normalized didn't find them
    for (const f of criticalFields) {
      if (!profile[f] && originalProfile[f]) {
        profile[f] = originalProfile[f];
      }
    }
    return profile;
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

let cvFormatExperience = null;

function autoFillFromParsedCv(parsedText, options = {}) {
  return applyCvAutofill(parsedText, { ...options, auto: options.auto !== false, onlyEmpty: options.onlyEmpty !== false });
}

function sanitizeDomicile(value) {
  const raw = CvParser.normalizeText(value);
  if (!raw) return '';
  const lower = raw.toLowerCase();
  if (raw.length > 40) return '';
  if (/[.!?;]\s+\S/.test(raw)) return '';
  if (/^\d/.test(raw)) return '';
  const junkWords = ['prevent', 'fraudulent', 'activities', 'privacy', 'policy', 'terms', 'conditions', 'services', 'website', 'platform', 'account', 'information', 'company', 'gmail', 'http', 'www', 'experience', 'skills', 'education', 'position', 'requirement', 'candidate', 'applicant'];
  if (junkWords.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower))) return '';
  if (/\b(?:and|or|with|for|the|of|to)\b/i.test(lower) && raw.split(/\s+/).length > 3) return '';
  if (!/[A-Za-z\u00C0-\u024F]/.test(raw)) return '';
  if (!/^[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F .,/()\-]*$/.test(raw)) return '';
  return raw.split(',')[0].trim();
}

function applyCvAutofill(text, options = {}) {
  if (!hasHrCapability('pro')) { showToast(t('toast.cvAutofillLocked')); return { applied: false, filled: [] }; }
  let profile = CvParser.parseProfileWithFallback(text);
  // Reuse the richer multi-line profile parsed at upload time when re-parsing the
  // (possibly whitespace-collapsed) text yields no structured experience.
  const prevProfile = state.cvParse && state.cvParse.profile && typeof state.cvParse.profile === 'object' ? state.cvParse.profile : null;
  if ((!profile.experiences || !profile.experiences.length) && prevProfile && Array.isArray(prevProfile.experiences) && prevProfile.experiences.length) {
    profile = { ...profile, experiences: prevProfile.experiences, lastExperience: profile.lastExperience || prevProfile.lastExperience || '' };
  }
  const match = HrMatcher.evaluate(text, currentHrRequirement());
  const filled = [];
  const onlyEmpty = options.onlyEmpty === true || options.auto === true;
  // Newline-preserving normalizer: collapse spaces/tabs WITHIN a line but keep the
  // line breaks so multi-line experience blocks survive into the textarea.
  const normalizeValue = (value) => String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const setValue = (id, value) => {
    const clean = normalizeValue(value);
    if (!clean) return;
    const existingRaw = state.userResponses[id];
    const existing = normalizeValue(typeof existingRaw === 'object' && existingRaw ? (existingRaw.url || existingRaw.name || '') : existingRaw);
    if (onlyEmpty && existing) return;
    if (existing && existing === clean) return;
    state.userResponses[id] = clean;
    filled.push(id);
    const el = document.getElementById(id)
      || document.getElementById(`applicant-${id}-textarea-field`)
      || document.getElementById(`applicant-${id}-input-field`)
      || document.getElementById(`applicant-${id}-date-field`)
      || document.querySelector(`[data-question-id="${id}"] input, [data-question-id="${id}"] textarea, [data-question-id="${id}"] select`);
    if (el) {
      if (el.value !== clean) el.value = clean;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };
  setValue('recruit_name', profile.name);
  setValue('recruit_email', profile.email);
  setValue('recruit_wa', profile.phone);
  setValue('recruit_domisili', sanitizeDomicile(profile.domicile));
  setValue('recruit_education', profile.education);

  const isYearsOnly = (value) => /^\d+\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)/i.test(CvParser.normalizeText(value));
  const hasRoleTitle = (value) => {
    const roleWordRe = /\b(?:engineer|developer|designer|manager|analyst|specialist|officer|staff|lead|intern|consultant|supervisor|administrator|coordinator|recruiter|hr|hrd|marketing|sales|accountant|teacher|nurse|doctor|programmer|architect|product|operations|finance|director|executive|assistant|clerk|frontend|backend|fullstack|ui|ux|data|software|business|development|staf|karyawan|konsultan|dosen|guru|perawat|akuntan|manajer|analis|desainer|pengembang|control|finance|accounting|audit|tax|treasury|risk|compliance|legal|secretary|receptionist|admin|assistant|coordinator|supervisor|manager|head|lead|chief|director|vp|president|founder|partner|associate|principal|senior|junior|mid|entry|intern|trainee|fresh)\b/i;
    return roleWordRe.test(CvParser.normalizeText(value));
  };
  const isValidExperienceText = (text) => {
    const clean = CvParser.normalizeText(text);
    if (!clean || clean.length < 3) return false;
    if (isYearsOnly(clean)) return false;
    if (hasRoleTitle(clean)) return true;
    if (clean.length > 20 && /[A-Za-z\u00C0-\u024F]/.test(clean) && !/^(?:pengalaman|experience|work|employment|riwayat|pekerjaan|posisi|jabatan)[\s:.-]/i.test(clean)) return true;
    return false;
  };

  // Strip leading list/bullet markers (•, -, –, —, *, ▪, ▸, ●, ◦, ·, etc.)
  const stripListMarker = (v) => CvParser.normalizeText(String(v || ''))
    .replace(/^[\s\u2022\u25CF\u25AA\u2023\u2043*\-\u2013\u2014\u25B8\u25E6\u00B7]+/, '')
    .trim();
  const cleanExperienceBlock = (v) => String(v || '')
    .split('\n')
    .map((line) => stripListMarker(line))
    .filter(Boolean)
    .join('\n');

  // Split a jobdesk blob into readable sentence/line points.
  const splitDescriptionPoints = (text) => String(text || '')
    .split(/(?<=[.!?])\s+|\s*;\s*|\s*\|\s*/)
    .map((s) => s.replace(/^[\s\u2022\u25CF\u25AA\u2023\u2043*\-\u2013\u2014\u25B8\u25E6\u00B7]+/, '').trim())
    .filter(Boolean);

  // --- Experience tidy helpers: de-glue concatenated PDF words & rebuild blocks ---
  const COMMON_WORDS = new Set(('a an the to for of in into on at by with and or as is are was were be been being from that this these those it its we our us i my he she they their you your have has had do does did will would can could should may might must not no yes if then than so such per via within across between among during before after above below up down out over under again further once here there when where why how all any both each few more most other some only own same too very just also now new old good great high low large small big long short early late fast slow managed manage optimized optimize collaborated collaborate conducted conduct prepared prepare preparation developed develop spearheaded spearhead played play identified identify reviewed review calculated calculate audited audit analyzed analyze maintained maintain leveraged leverage assisted assist responsible ensured ensure implemented implement created create built build led lead coordinated coordinate executed execute performed perform handled handle supported support worked work helped help contributed contribute designed design organized organize streamlined streamline reduced reduce improved improve increased increase decreased decrease generated generate produced produce delivered deliver established establish monitored monitor verified verify processed process reconciled reconcile reported report submitted submit filed file computed compute forecasted forecast budgeted budget tracked track evaluated evaluate assessed assess tested test resolved resolve trained train mentored mentor supervised supervise oversaw oversee directed direct planned plan scheduled schedule documented document automated automate integrated integrate transformed transform simplified simplify enhanced enhance accurate inventory valuation valuations monthly financial reports report reporting accounts account payable process processes employee understanding improvements improvement stock taking task tasks control system comprehensive internal operational risk risks critical asset management team identify mitigate pengalaman kerja bertanggung jawab memimpin mengelola mengembangkan menganalisis memastikan meningkatkan mengurangi membuat membangun mengkoordinasi mendukung membantu menyusun melaporkan mengawasi melatih membimbing merencanakan mendokumentasikan mengotomatisasi mengintegrasikan menyederhanakan akuntan keuangan pajak audit treasury risiko kepatuhan legal sekretaris resepsionis admin operasional staf karyawan konsultan manajer analis desainer pengembang teknik teknologi informasi perusahaan bulan tahun januari februari maret april mei juni juli agustus september oktober november desember finance accounting tax treasury risk compliance legal secretary receptionist admin operational staff consultant manager analyst designer developer engineer specialist officer supervisor director assistant lead head president founder partner associate intern clerk technician controller treasurer auditor owner freelancer company group indonesia bank').split(/\s+/).filter(Boolean));
  const STARTER_WORDS = new Set(('a an the to for of in into with and managed manage optimized optimize collaborated collaborate conducted conduct prepared prepare developed develop led lead responsible accurate monthly financial generated produced delivered established monitored verified processed reconciled reported submitted filed computed forecasted budgeted tracked evaluated assessed tested resolved trained mentored supervised oversaw directed planned scheduled documented automated integrated transformed simplified enhanced performed handled supported worked helped contributed designed organized streamlined reduced improved increased decreased identified identify reviewed calculated audited analyzed maintained leveraged ensured implemented created built coordinated executed spearheaded played assist').split(/\s+/).filter(Boolean));
  ['ensuring','timely','payments','payment','processing','errors','error','preventing','prevent','losses','loss','insights','insight','key','cost','costs','stock-taking','providing','provide','minimizing','minimize','preparation','preparations','reporting','reports','valuation','valuations','inventory','compliance','operational','risks','risk','critical','asset','management','team','streamline','accurate','monthly','financial','payable','payables','process','processes','accounts','account','system','control','internal','comprehensive','accounting','finance','audit','tax','treasury','payroll','reconciliation','ledger','journal','entries','entry','balance','balances','sheet','sheets','cash','flow','budget','budgets','forecast','forecasts','variance','variances','asset','assets','fixed','depreciation','amortization','accrual','accruals','revenue','revenues','expense','expenses','invoice','invoices','vendor','vendors','supplier','suppliers','customer','customers','client','clients','stakeholder','stakeholders','procedure','procedures','policy','policies','standard','standards','regulation','regulations','deadline','deadlines','deadline','priority','priorities','workflow','workflows','project','projects','program','programs','initiative','initiatives','strategy','strategies','solution','solutions','service','services','product','products','market','markets','business','operations','operation','logistics','supply','chain','procurement','inventory','warehouse','stock','stocks','asset','maintenance','repair','repairs','quality','safety','health','environment','training','trainings','development','mentoring','coaching','recruitment','recruiting','interview','interviews','onboarding','employee','employees','employer','payroll','benefits','compensation','performance','appraisal','appraisals','engagement','retention','turnover','culture','values','leadership','communication','collaboration','coordination','planning','organizing','controlling','directing','staffing','reporting','analytics','analysis','data','database','system','systems','software','hardware','network','security','cloud','server','servers','application','applications','website','websites','digital','marketing','campaign','campaigns','content','social','media','advertisement','advertisements','promotion','promotions','event','events','customer','service','support','sales','revenue','target','targets','achievement','achievements','improvement','improvements','efficiency','productivity','effectiveness','success','successful','result','results','outcome','outcomes','impact','impacts','value','values','growth','increase','increases','decrease','decreases','reduction','reductions','saving','savings','optimization','optimizations','automation','integrations','integration','transformation','simplification','enhancement','enhancements','implementation','implementations','execution','management','monitoring','evaluation','assessment','testing','resolution','training','supervision','direction','scheduling','documentation','verification','validation','reconciliation','reporting','submission','filing','computation','forecasting','budgeting','tracking','evaluation','assessment','testing','resolution','mentoring','supervising','overseeing','directing','planning','scheduling','documenting','automating','integrating','transforming','simplifying','enhancing','identifying','reviewing','calculating','auditing','analyzing','maintaining','leveraging','implementing','creating','building','coordinating','executing','performing','handling','supporting','working','helping','contributing','designing','organizing','streamlining','reducing','improving','increasing','decreasing','generating','producing','delivering','establishing','monitoring','verifying','processing','reconciling','reporting','submitting','filing','computing','forecasting','budgeting','tracking','evaluating','assessing','testing','resolving','training','mentoring','supervising','overseeing','directing','planning','scheduling','documenting','automating','integrating','transforming','simplifying','enhancing'].forEach((w) => COMMON_WORDS.add(w));
  ['all','ensuring','ensure','minimizing','minimize','providing','provide','financial','conducted','collaborated','assisted','managed','preparing','preparation','developing','leading','reviewing','calculating','auditing','analyzing','maintaining','leveraging','implementing','creating','building','coordinating','executing','performing','handling','supporting','working','helping','contributing','designing','organizing','streamlining','reducing','improving','increasing','decreasing','generating','producing','delivering','establishing','monitoring','verifying','processing','reconciling','reporting','submitting','filing','computing','forecasting','budgeting','tracking','evaluating','assessing','testing','resolving','training','mentoring','supervising','overseeing','directing','planning','scheduling','documenting','automating','integrating','transforming','simplifying','enhancing','identifying','responsible','accurate','monthly'].forEach((w) => STARTER_WORDS.add(w));

  ['issues','issue','terms','term','conditions','condition','reported','system','systems','product','products','team','teams','identified','mitigate','operational','streamline','stock-taking','processes','payments','processing','monthly','reporting','financial','losses','comprehensive','internal','control','accounts','payable','before'].forEach((w) => COMMON_WORDS.add(w));

  const repairGluedToken = (token) => {
    if (!/^[A-Za-z][A-Za-z\-]*$/.test(token)) return token;
    if (token.length < 7) return token;
    const lower = token.toLowerCase();
    if (COMMON_WORDS.has(lower)) return token;
    const n = lower.length;
    const ok = new Array(n + 1).fill(false);
    const from = new Array(n + 1).fill(-1);
    ok[0] = true;
    for (let end = 1; end <= n; end += 1) {
      for (let start = end; start >= Math.max(1, end - 24); start -= 1) {
        if (ok[start - 1] && COMMON_WORDS.has(lower.slice(start - 1, end))) { ok[end] = true; from[end] = start - 1; break; }
      }
    }
    if (!ok[n]) return token;
    const parts = [];
    let idx = n;
    while (idx > 0) { const j = from[idx]; if (j < 0) return token; parts.unshift(token.slice(j, idx)); idx = j; }
    if (!parts.length || !STARTER_WORDS.has(parts[0].toLowerCase())) return token;
    return parts.join(' ');
  };
  const strayEmailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
  const strayUrlRe = /https?:\/\/|www\.|linkedin\.com|github\.com|gitlab\.com|instagram\.com|facebook\.com|twitter\.com/gi;
  const strayPhoneRe = /(?:\+?62|62|0)[\s().-]*\d{8,13}/g;

  // Re-join a word that PDF extraction split with a stray space (e.g. "prepa ration",
  // "risk s") only when the combined token is a known word and the two halves are not
  // both valid words on their own (so legitimate "in to" / "log in" stay untouched).
  const joinSplitWords = (tokens) => {
    const out = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const a = tokens[i];
      const b = tokens[i + 1];
      if (b && /^[A-Za-z]+$/.test(a) && /^[A-Za-z]+$/.test(b)) {
        if (a.toLowerCase() === 'in' && b.toLowerCase() === 'to') {
          const prevTok = out.length ? String(out[out.length - 1]).toLowerCase() : '';
          if (!/^(?:log|logged|logging|sign|signed|signing|check|checked|checking)$/.test(prevTok)) {
            out.push('into'); i += 1; continue;
          }
        }
        const joined = `${a}${b}`.toLowerCase();
        const bothKnown = COMMON_WORDS.has(a.toLowerCase()) && COMMON_WORDS.has(b.toLowerCase());
        if (COMMON_WORDS.has(joined) && !bothKnown) { out.push(`${a}${b}`); i += 1; continue; }
      }
      out.push(a);
    }
    return out;
  };

  // Stage 1 helper: strip bullets/contacts and normalise dashes/spaces (no word split).
  const stripLineNoise = (line) => stripListMarker(String(line || ''))
    .replace(strayEmailRe, ' ')
    .replace(strayUrlRe, ' ')
    .replace(strayPhoneRe, ' ')
    .replace(/(^|\s)&(?=[A-Za-z])/g, '$1& ')
    .replace(/(\d)\s*[-–—]\s*([A-Za-z])/g, '$1 - $2')
    .replace(/([A-Za-z])\s*[-–—]\s*(\d)/g, '$1 - $2')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  // Stage 3 helper: split glued words on an already-normalised line. Surrounding
  // punctuation is preserved so tokens like "financiallosses," are still repaired.
  const splitGluedWords = (text) => {
    const tokens = String(text || '').split(' ').map((tok) => {
      const m = tok.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z\-]*)([^A-Za-z]*)$/);
      if (!m) return tok;
      return `${m[1]}${repairGluedToken(m[2])}${m[3]}`;
    }).flatMap((t) => t.split(' ')).filter(Boolean);
    return joinSplitWords(tokens).join(' ').trim();
  };

  const tidyLine = (line) => splitGluedWords(stripLineNoise(line));

  // A trailing fragment that ends on a function word (the/a/to/of/in/with/and/...)
  // and has no closing punctuation is a dangling transition cut off from the next
  // position header — drop it so the new position starts on a clean line.
  const DANGLING_END_RE = /\b(?:the|a|an|to|for|of|in|into|with|and|or|at|by|on|from|that|this|these|those|as|is|are|was|were|be|been|being|over|under|about|including|such|leading|towards|toward|per|via|within|among|between|during|before|after|above|below|than|then|but|not|all|any|both|each|more|most|other|some|only|own|same|too|very|just|also)$/i;
  const isDanglingTail = (line) => {
    const t = String(line || '').trim();
    if (!t) return false;
    if (/[.!?;:]$/.test(t)) return false;
    return DANGLING_END_RE.test(t);
  };

  const ROLE_ALT = 'Specialist|Analyst|Manager|Officer|Consultant|Coordinator|Supervisor|Director|Assistant|Lead|Head|Engineer|Developer|Designer|Accountant|Recruiter|Administrator|Executive|President|Founder|Partner|Associate|Intern|Staff|Clerk|Secretary|Technician|Controller|Treasurer|Auditor|Chairman|Owner|Freelancer|Finance|Accounting|Audit|Tax|Treasury|Risk|Compliance|Legal|Admin|Receptionist|Operator|Representative|Chief';
  const MONTH_ALT = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)[a-z]*\\.?';
  const YEAR_ALT = '(?:19|20)\\d{2}';
  const PERIOD_ALT = `(?:(?:(?:${MONTH_ALT})\\s*)?${YEAR_ALT}(?:\\s*[-–—]\\s*(?:(?:(?:${MONTH_ALT})\\s*)?${YEAR_ALT}|present|now|sekarang))?|present|now|sekarang)`;
  const TITLE_TOK = `[A-Z0-9&][\\w&/().,'’\\-]*`;
  // Header = optional leading Title tokens + Role (+ optional "(Company)") +
  // optional Title-case company tokens + optional separator (- | ( ) or spaces) +
  // a period (month+year, year range, single year, or Present/Sekarang).
  const ROLE_HEADER_RE = new RegExp(`((?:${TITLE_TOK}\\s+){0,10}?(?:${ROLE_ALT})\\b(?:\\s*\\([^)]*\\))?(?:(?!(?:${ROLE_ALT})\\b)${TITLE_TOK}\\s+){0,6}?\\s*(?:[-–—|]\\s*)?${PERIOD_ALT})`, 'i');

  const localBulletRe = /^[\s\u2022\u25CF\u25AA\u2023\u2043*\-\u2013\u2014\u25B8\u25E6\u00B7]+/;
  const localRoleRe = /\b(?:specialist|analyst|manager|officer|consultant|coordinator|supervisor|director|assistant|lead|head|engineer|developer|designer|accountant|recruiter|administrator|executive|president|founder|partner|associate|intern|staff|clerk|secretary|technician|controller|treasurer|auditor|chairman|owner|freelancer|finance|accounting|audit|tax|treasury|risk|compliance|legal|admin|receptionist|operator|representative|chief)\b/i;
  const localDescVerbRe = /^(?:collaborated|collaborate|conducted|conduct|managed|manage|prepared|prepare|developed|develop|spearheaded|spearhead|played|play|identified|identify|reviewed|review|calculated|calculate|audited|audit|analyzed|analyze|maintained|maintain|leveraged|leverage|assisted|assist|responsible|ensured|ensure|implemented|implement|created|create|built|build|led|lead|coordinated|coordinate|executed|execute|performed|perform|handled|handle|supported|support|worked|work|helped|help|contributed|contribute|designed|design|organized|organize|streamlined|streamline|optimized|optimize|reduced|reduce|improved|improve|increased|increase|decreased|decrease|generated|generate|produced|produce|delivered|deliver|established|establish|monitored|monitor|verified|verify|processed|process|reconciled|reconcile|reported|report|submitted|submit|filed|file|computed|compute|forecasted|forecast|budgeted|budget|tracked|track|evaluated|evaluate|assessed|assess|tested|test|resolved|resolve|trained|train|mentored|mentor|supervised|supervise|oversaw|oversee|directed|direct|planned|plan|scheduled|schedule|documented|document|automated|automate|integrated|integrate|transformed|transform|simplified|simplify|enhanced|enhance|utilized|utilize|utilizing|ensuring|providing|provide|minimizing|minimize|preparing|leading|managing|developing|reviewing|calculating|auditing|analyzing|maintaining|implementing|creating|building|coordinating|executing|performing|handling|supporting|working|helping|contributing|designing|organizing|streamlining|reducing|improving|increasing|decreasing|generating|producing|delivering|establishing|monitoring|verifying|processing|reconciling|reporting|submitting|filing|computing|forecasting|budgeting|tracking|evaluating|assessing|testing|resolving|training|mentoring|supervising|overseeing|directing|planning|scheduling|documenting|automating|integrating|transforming|simplifying|enhancing)\b/i;
  const localCompanyRe = /\b(?:PT|CV|Tbk|Ltd|Inc|LLC|Group|Company|Corporation|Corp|Indonesia|Technolog|Agritech|Manufacture|Woodworking|Bank|Mandiri|Unilever|Telkom|Gojek|Tokopedia|Jiva|Agriculture)\b/i;
  const periodOf = (t) => { const m = String(t || '').match(new RegExp(PERIOD_ALT, 'i')); return m ? m[0].trim() : ''; };
  const extractCompany = (t) => {
    const s = String(t || '');
    const generic = /^(?:company|group|inc|ltd|llc|corp|corporation|pt|cv|tbk)$/i;
    const paren = s.match(/\(([^)]*)\)/);
    if (paren && paren[1].trim() && !generic.test(paren[1].trim())) return paren[1].trim();
    const cm = s.match(localCompanyRe);
    if (!cm) return '';
    const idx = s.toLowerCase().indexOf(cm[0].toLowerCase());
    const tail = s.substring(idx).split(/\s+[-–—]\s+|[,\|;]/)[0].trim();
    return tail.replace(/\s*\([^)]*\)\s*$/, '').trim();
  };
  const isRoleHeaderLike = (t) => {
    const s = String(t || '').trim();
    if (!s || localDescVerbRe.test(s.replace(localBulletRe, ''))) return false;
    return localRoleRe.test(s) && !!periodOf(s) && s.split(/\s+/).length <= 12;
  };
  const isRoleTitleOnly = (t) => {
    const s = String(t || '').trim();
    if (!s || /[.!?]$/.test(s) || localDescVerbRe.test(s.replace(localBulletRe, ''))) return false;
    return localRoleRe.test(s) && !periodOf(s) && s.split(/\s+/).length <= 8;
  };
  const isCompanyDateOnly = (t) => {
    const s = String(t || '').trim();
    if (!s || localDescVerbRe.test(s.replace(localBulletRe, ''))) return false;
    const wc = s.split(/\s+/).length;
    if (wc > 10) return false;
    return localCompanyRe.test(s) || (!!periodOf(s) && wc <= 6);
  };

  // ===== Experience pipeline: 4 one-way stages. Each stage consumes only the
  // previous stage's output and never re-processes or overwrites it. =====

  // Stage 1: normalise + rejoin sentence fragments cut by blank lines, strip raw
  // bullets and stray contacts/links. Output: one clean paragraph (no word split).
  const stage1Normalize = (text) => String(text || '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => stripLineNoise(line))
    .filter(Boolean)
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Stage 2: split into experience blocks at each "Role ... Period" header.
  const stage2SplitBlocks = (paragraph) => {
    const src = String(paragraph || '').trim();
    if (!src) return [];
    const parts = src.split(ROLE_HEADER_RE);
    if (parts.length <= 1) return [{ raw: src }];
    const blocks = [];
    for (let i = 1; i < parts.length; i += 2) blocks.push({ header: parts[i] || '', desc: parts[i + 1] || '' });
    const leading = String(parts[0] || '').trim();
    if (leading && isRoleTitleOnly(leading) && isRoleHeaderLike(blocks[0].header)) {
      blocks[0].header = `${leading} — ${blocks[0].header}`;
    }
    return blocks;
  };

  // Stage 3: split glued words inside each block (header + description). Words that
  // are already well separated are left untouched (repairGluedToken is idempotent).
  const stage3SplitWords = (blocks) => blocks.map((b) => (
    b.raw != null
      ? { raw: splitGluedWords(b.raw) }
      : { header: splitGluedWords(b.header), desc: splitGluedWords(b.desc) }
  ));

  // Merge a standalone role-title line (no period) or a duplicate title sharing the
  // same period into the following header so the header stays on one clean line.
  const refineExperienceBlocks = (blocks) => {
    const out = [];
    for (const b of blocks) {
      const prev = out[out.length - 1];
      const curHeader = b.raw != null ? stripLineNoise(b.raw) : stripLineNoise(b.header);
      const curDesc = b.raw != null ? '' : String(b.desc || '').trim();
      if (prev) {
        const prevHeader = prev.raw != null ? stripLineNoise(prev.raw) : stripLineNoise(prev.header);
        const prevDesc = prev.raw != null ? '' : String(prev.desc || '').trim();
        if (!prevDesc && !curDesc && isRoleTitleOnly(prevHeader) && isRoleHeaderLike(curHeader)) {
          out[out.length - 1] = { header: `${prevHeader} — ${curHeader}`, desc: '' };
          continue;
        }
        if (!prevDesc && !curDesc && isRoleHeaderLike(prevHeader) && isRoleHeaderLike(curHeader) && periodOf(prevHeader) && periodOf(prevHeader) === periodOf(curHeader)) {
          out[out.length - 1] = { header: `${prevHeader} — ${curHeader}`, desc: '' };
          continue;
        }
      }
      out.push(b);
    }
    return out;
  };

  const STARTER_VERBS = new Set(('serve serves serving manage manages managing lead leads leading coordinate coordinates coordinating conduct conducts conducting develop develops developing maintain maintains maintaining ensure ensures ensuring provide provides providing prepare prepares preparing review reviews reviewing analyze analyzes analyzing design designs designing organize organizes organizing implement implements implementing execute executes executing monitor monitors monitoring evaluate evaluates evaluating assess assesses assessing train trains training mentor mentors mentoring supervise supervises supervising direct directs directing plan plans planning schedule schedules scheduling document documents documenting automate automates automating integrate integrates integrating transform transforms transforming simplify simplifies simplifying enhance enhances enhancing identify identifies identifying collaborate collaborates collaborating communicate communicates communicating build builds building create creates creating deliver delivers delivering establish establishes establishing verify verifies verifying process processes processing reconcile reconciles reconciling report reports reporting submit submits submitting file files filing compute computes computing forecast forecasts forecasting budget budgets budgeting track tracks tracking resolve resolves resolving test tests testing handle handles handling support supports supporting work works working help helps helping contribute contributes contributing reduce reduces reducing improve improves improving increase increases increasing decrease decreases decreasing generate generates generating produce produces producing streamline streamlines streamlining optimize optimizes optimizing spearhead spearheads spearheading').split(/\s+/).filter(Boolean));
  // Split a run-on point where a new sentence starts with a capitalised verb but no
  // punctuation precedes it (e.g. "...informed HR Serve as the central liaison...").
  const splitRunOn = (point) => {
    const words = String(point || '').split(' ').filter(Boolean);
    const out = [];
    let cur = '';
    for (const w of words) {
      const core = w.replace(/^[^A-Za-z]*/, '').replace(/[^A-Za-z]*$/, '');
      if (cur && /^[A-Z]/.test(w) && STARTER_VERBS.has(core.toLowerCase())) {
        out.push(cur.trim());
        cur = w;
      } else {
        cur = cur ? `${cur} ${w}` : w;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };

  const splitDescPoints = (desc) => {
    const raw = [];
    for (const piece of String(desc || '').split(/(?<=[.!?])\s+(?=[A-Z0-9\[])|\s*;\s*|\s*\|\s*/)) {
      const p = stripLineNoise(piece);
      if (p) raw.push(p);
    }
    // Re-attach a fragment starting lowercase or "[" (e.g. a stray "terms.") to the
    // end of the previous point.
    const points = [];
    for (const p of raw) {
      if (points.length && /^[a-z\[]/.test(p)) points[points.length - 1] = `${points[points.length - 1]} ${p}`;
      else points.push(p);
    }
    return points.flatMap(splitRunOn);
  };

  // Reflow blocks before formatting: reattach orphan lowercase continuations, fold
  // stray company/date blocks into the header, and move a trailing role-title-only
  // point (e.g. "Independent HR Consultant") into the following header.
  const reflowBlocks = (blocks) => {
    const list = [];
    for (const b of blocks) {
      const prev = list[list.length - 1];
      if (b.raw != null) {
        const rawClean = stripLineNoise(b.raw);
        if (!rawClean) continue;
        if (prev && /^[a-z\[]/.test(rawClean)) {
          if (prev.raw != null) prev.raw = `${prev.raw} ${rawClean}`;
          else prev.desc = `${String(prev.desc || '')} ${rawClean}`.trim();
          continue;
        }
        if (prev && prev.raw == null && isCompanyDateOnly(rawClean)) {
          const company = extractCompany(rawClean);
          const period = periodOf(rawClean);
          const hp = periodOf(prev.header);
          let base = hp ? prev.header.replace(hp, '').replace(/\s*[-–—|]\s*$/, '').trim() : prev.header;
          if (company && !base.toLowerCase().includes(company.toLowerCase())) base = `${base} (${company})`;
          prev.header = hp ? `${base} - ${hp}` : (period && !periodOf(base) ? `${base} - ${period}` : base);
          continue;
        }
        list.push({ raw: rawClean });
        continue;
      }
      list.push({ header: b.header, desc: b.desc });
    }
    for (let i = 0; i < list.length - 1; i += 1) {
      const b = list[i];
      if (b.raw != null) continue;
      const pts = splitDescPoints(b.desc);
      while (pts.length && isDanglingTail(pts[pts.length - 1])) pts.pop();
      if (pts.length >= 1 && isRoleTitleOnly(pts[pts.length - 1])) {
        const title = pts.pop();
        b.desc = pts.join(' ');
        const next = list[i + 1];
        const nextHeader = next.raw != null ? stripLineNoise(next.raw) : stripLineNoise(next.header);
        const nextDesc = next.raw != null ? '' : next.desc;
        list[i + 1] = { header: `${title} — ${nextHeader}`, desc: nextDesc };
      } else {
        b.desc = pts.join(' ');
      }
    }
    return list;
  };

  // Stage 4: format each block (header line + description lines) and join blocks
  // with one blank line. No word splitting here — Stage 3 already handled it.
  const stage4Format = (blocks) => refineExperienceBlocks(reflowBlocks(blocks))
    .map((block) => {
      if (block.raw != null) return stripLineNoise(block.raw);
      let header = stripLineNoise(block.header);
      const points = splitDescPoints(block.desc);
      if (points.length && isCompanyDateOnly(points[0])) {
        const company = extractCompany(points[0]);
        const period = periodOf(points[0]);
        const hp = periodOf(header);
        let base = hp ? header.replace(hp, '').replace(/\s*[-–—|]\s*$/, '').trim() : header;
        if (company && !base.toLowerCase().includes(company.toLowerCase())) base = `${base} (${company})`;
        header = hp ? `${base} - ${hp}` : (period && !periodOf(base) ? `${base} - ${period}` : base);
        points.shift();
      }
      const lines = [];
      if (header) lines.push(header);
      while (points.length && isDanglingTail(points[points.length - 1])) points.pop();
      for (const p of points.slice(0, 8)) lines.push(p);
      return lines.join('\n');
    })
    .filter((block) => block.trim().length > 0)
    .join('\n\n');

  const reblockExperience = (text) => stage4Format(stage3SplitWords(stage2SplitBlocks(stage1Normalize(text))));
  cvFormatExperience = reblockExperience;

  // Build formatted experience text from profile.experiences array (title, company, duration, jobdesk)
  const buildExperienceText = (exps) => {
    if (!exps || !exps.length) return '';
    return exps
      .map((e) => {
        const title = stripListMarker(e.title);
        const company = stripListMarker(e.company);
        const duration = stripListMarker(e.duration);
        const posisiParts = [];
        if (title) posisiParts.push(title);
        if (company && !title.toLowerCase().includes(company.toLowerCase())) posisiParts.push(`(${company})`);
        const posisi = posisiParts.join(' ');
        const header = duration ? (posisi ? `${posisi} - ${duration}` : duration) : posisi;
        const lines = [];
        if (header) lines.push(header);
        const points = [];
        if (e.jobdesk) {
          for (const chunk of e.jobdesk.split(';')) {
            for (const point of splitDescriptionPoints(chunk)) points.push(point);
          }
        }
        for (const point of points.slice(0, 6)) lines.push(point);
        return lines.join('\n');
      })
      .filter((block) => block.trim().length > 0)
      .join('\n\n');
  };

  const rawExperience = buildExperienceText(profile.experiences)
    || (() => {
      const lastExp = cleanExperienceBlock(profile.lastExperience || '');
      return isValidExperienceText(lastExp) ? lastExp : '';
    })();
  const experienceText = reblockExperience(rawExperience);
  setValue('recruit_experience', experienceText);

  const validSkills = (profile.technicalSkills && profile.technicalSkills.length)
      ? profile.technicalSkills.slice(0, 15).join(', ')
      : '';
  setValue('recruit_skills', validSkills);

  const extractedExperience = experienceText || '';
  const previous = state.cvParse && typeof state.cvParse === 'object' ? state.cvParse : {};
  const extracted = {
    name: getHrAnswerValue('recruit_name') || profile.name || '',
    email: getHrAnswerValue('recruit_email') || profile.email || '',
    phone: getHrAnswerValue('recruit_wa') || profile.phone || '',
    education: getHrAnswerValue('recruit_education') || profile.education || '',
    experience: extractedExperience
  };
  const detected = ['name','email','phone','education','experience'].filter((k) => CvParser.normalizeText(extracted[k]));
  const missingExtract = ['name','email','phone','education','experience'].filter((k) => !CvParser.normalizeText(extracted[k]));
  state.cvParse = {
    ...previous, text: CvParser.normalizeText(text), filled, matched: match.matched, missing: match.missing,
    score: match.score, level: match.statusLabel, status: match.status, role: currentHrRequirement().position || '',
    requirement: currentHrRequirement(), profile, match, fileName: options.fileName || previous.fileName || '', readable: true,
    extracted, detected, missingExtract
  };
  state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
  renderCurrentQuestion();
  return { applied: true, filled, match, extracted, detected, missingExtract };
}

function buildCvExtractSummaryHtml(cvParse) {
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : {};
  const extracted = cv.extracted || {};
  const missingExtract = Array.isArray(cv.missingExtract) ? cv.missingExtract : [];
  const extractRows = [
    ['name', t('label.name')],
    ['email', t('label.email')],
    ['phone', t('label.phone')],
    ['education', t('label.education')],
    ['experience', t('label.experience')]
  ];
  const extractHtml = extractRows.map(([k, label]) => {
    const val = CvParser.normalizeText(extracted[k]);
    const ok = Boolean(val);
    return `<div class="cv-extract-row ${ok ? 'is-ok' : 'is-missing'}"><span class="cv-extract-label">${escapeHtml(label)}</span><span class="cv-extract-value">${escapeHtml(ok ? val : t('cv.extractNotDetected'))}</span><span class="cv-extract-badge ${ok ? 'is-ok' : 'is-missing'}">${escapeHtml(ok ? t('cv.extractDetected') : t('cv.extractManual'))}</span></div>`;
  }).join('');
  const missingExtractText = missingExtract.length ? missingExtract.map((k) => extractRows.find(r => r[0] === k)?.[1] || k).join(', ') : '';
  return { extractHtml, missingExtract, missingExtractText, extractRows };
}

function ensureCvParseModalElement() {
  let modal = document.getElementById('cv-parse-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'cv-parse-modal';
    modal.className = 'modal-overlay hidden';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-card cv-parse-modal-card" role="dialog" aria-modal="true" aria-labelledby="cv-parse-modal-title">
        <button type="button" class="modal-close" onclick="closeCvParseModal()" aria-label="Close">&#10005;</button>
        <span class="modal-eyebrow" data-i18n="cv.modalEyebrow"></span>
        <h3 class="modal-title" id="cv-parse-modal-title" data-i18n="cv.modalTitle"></h3>
        <p class="modal-description" id="cv-parse-modal-desc"></p>
        <div id="cv-parse-modal-summary" class="cv-parse-modal-summary"></div>
        <div class="modal-actions-row cv-parse-modal-actions">
          <button type="button" class="modal-secondary" onclick="saveAndContinueCvParse()">Simpan &amp; Lanjutkan</button>
          <button type="button" class="modal-primary" id="cv-parse-apply-btn" onclick="applyCvParseModal()" data-i18n="cv.modalApply">Terapkan &amp; Lanjutkan</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  if (modal.parentElement !== document.body) document.body.appendChild(modal);
  return modal;
}

function openCvParseModal(cvParse, options = {}) {
  const modal = ensureCvParseModalElement();
  const summary = modal.querySelector('#cv-parse-modal-summary');
  const desc = modal.querySelector('#cv-parse-modal-desc');
  const applyBtn = modal.querySelector('#cv-parse-apply-btn');
  if (!modal || !summary) { console.warn('CV modal missing'); showToast(t('toast.pdfError')); return; }
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : (state.cvParse || {});
  const canAutofill = options.canAutofill !== false;
  state.pendingCvParse = { ...cv, options: { ...options, canAutofill } };
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);
  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
  const loading = options.loading === true;
  const fileName = escapeHtml(cv.fileName || t('cv.unknownFile'));
  if (desc) desc.textContent = loading ? t('cv.modalDescLoading') : (readable ? t('cv.modalDesc') : t('cv.modalDescUnreadable'));
  summary.innerHTML = `
    <div class="cv-parse-file"><b>${escapeHtml(t('cv.modalFile'))}</b><span>${fileName}</span></div>
    <div class="cv-extract-card cv-extract-card-modal">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(loading ? t('cv.modalLoadingBadge') : t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${loading ? 'is-warn' : (missingExtract.length ? 'is-warn' : 'is-ok')}">${escapeHtml(loading ? t('cv.modalLoadingNote') : (readable ? (missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk')) : t('cv.modalUnreadableNote')))}</p>
    </div>`;
  if (applyBtn) {
    const disabled = loading || !readable || !canAutofill;
    applyBtn.disabled = disabled;
    applyBtn.textContent = loading ? t('cv.modalLoadingBtn') : (!readable ? t('cv.modalCloseOnly') : (!canAutofill ? t('cv.modalApplyLocked') : t('cv.modalApply')));
    applyBtn.style.display = 'none';
  }
  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.setProperty('visibility', 'visible', 'important');
  modal.style.setProperty('opacity', '1', 'important');
  modal.style.setProperty('z-index', '1200', 'important');
  modal.style.setProperty('pointer-events', 'auto', 'important');
  document.body.classList.add('modal-open');
  const focusTarget = modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);
}

function closeCvParseModal() {
  const modal = document.getElementById('cv-parse-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('hidden', '');
  modal.style.setProperty('display', 'none', 'important');
  modal.style.removeProperty('visibility');
  modal.style.removeProperty('opacity');
  modal.style.removeProperty('z-index');
  modal.style.removeProperty('pointer-events');
  modal.setAttribute('aria-hidden', 'true');
  state.pendingCvParse = null;
  if (!document.querySelector('.modal-overlay:not(.hidden)')) document.body.classList.remove('modal-open');
}

function applyCvParseModal() {
  const pending = state.pendingCvParse;
  if (!pending || !pending.text) { closeCvParseModal(); return; }
  if (pending.options && pending.options.canAutofill === false) { showToast(t('toast.cvAutofillLocked')); return; }
  const out = autoFillFromParsedCv(pending.text, { fileName: pending.fileName || '', auto: true, onlyEmpty: true });
  closeCvParseModal();
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (state.view === 'form' && state.activePresetKey === 'recruit') {
    renderCurrentQuestion();
    renderCandidatePortal();
  }
  if (isModalOpen) {
    renderApplicantModalQuestion();
  }
  if (out && out.missingExtract && out.missingExtract.length) showToast(t('toast.cvAutofilledPartial'));
  else showToast(out && out.filled && out.filled.length ? t('toast.cvAutofilledCheck') : t('toast.pdfAutofilled'));
}

function saveAndContinueCvParse() {
  const pending = state.pendingCvParse;
  const canAutofill = Boolean(pending && pending.options && pending.options.canAutofill !== false);
  if (canAutofill) {
    applyCvParseModal();
  } else {
    closeCvParseModal();
  }
}

function renderCvMatchPanel(prefix = '') {
  const panel = document.getElementById(`${prefix}cv-match-panel`);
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
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);
  const isApplicant = prefix === 'applicant-';
  panel.innerHTML = `
    <span class="cv-badge">${escapeHtml(t('cv.badge'))}</span>
    <strong class="cv-title">${escapeHtml(t('cv.title'))}</strong>
    <span class="cv-subtitle">${escapeHtml(t('cv.subtitle'))}</span>
    ${isApplicant ? '' : `<div class="cv-extract-card">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${missingExtract.length ? 'is-warn' : 'is-ok'}">${escapeHtml(missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk'))}</p>
    </div>`}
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
    ${!isBusiness && !isApplicant ? `<div class="cv-business-teaser"><b>${escapeHtml(t('hr.businessUpsellTitle'))}</b><p>${escapeHtml(t('hr.businessUpsellDesc'))}</p><button type="button" class="cv-business-teaser-btn" onclick="openHrBusinessUpsell()">${escapeHtml(t('hr.businessUpsellCta'))}</button></div>` : ''}
    <p class="cv-disclaimer">${escapeHtml(t('cv.disclaimer'))}</p>`;
  panel.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  loadSheetSettingsFromStorage();
  loadHrBuilderSettingsFromStorage();
  state.paymentMethod = defaultPaymentMethodForLanguage(state.currentLanguage);
  applyHrTemplate(state.hrTemplateKey, true);
  applyPersistedHrCustomFields();
  renderHrCardboxOverview();
  applyTranslations();
  updateDisplayTrigger();
  renderDashboard();
  renderSyncStatus();
  renderPaymentMethod();
  renderPricing();
  updateQrisPreview();
  setupHrPackageTriggers();
  setupHrFinishingTriggers();
  setupApplicantModalTriggers();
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
  const questionDock = document.getElementById('recruit-question-dock');
  const isForm = state.view === 'form';
  const isRecruitForm = isForm && state.activePresetKey === 'recruit';
  const isCandidatePortal = isRecruitForm && state.hrActiveSide === 'b';
  const isPublicApplicant = isPublicApplicantMode();
  const isApplicantFullTemplate = isRecruitForm && state.hrActiveSide === 'b' && isPublicApplicant;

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
  // Hide form questions in main view when on candidate portal side (modal will show them)
  if (questionDock) questionDock.classList.toggle('hidden', isCandidatePortal && !isPublicApplicant);
  const formNavRow = document.getElementById('form-nav-row');
  const workspaceGuide = document.getElementById('workspace-guide');
  const appHeader = document.querySelector('.app-header');
  const appSubheader = document.querySelector('.app-subheader');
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

  // Applicant modal for recruit side 'b' (HR preview mode only)
  // Modal is opened explicitly by "Lamar Sekarang" button, not auto-opened by state
  // If modal is already open and we're no longer on candidate portal side, close it
  const modal = document.getElementById('applicant-modal');
  if (modal && !modal.classList.contains('hidden') && !isCandidatePortal) {
    closeApplicantModal();
  }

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
    .filter((field) => field && typeof field.id === 'string' && field.id && typeof field.label === 'string')
    .map((field) => ({
      id: String(field.id),
      label: field.label,
      type: field.type === 'textarea' ? 'textarea' : 'text',
      required: Boolean(field.required)
    }));
}

function getHrCardboxSetting(id) {
  return state.hrCardboxSettings[id] || {};
}

function isHrCardboxVisible(id) {
  if (id === HR_DETAIL_CARDBOX_ID) return getHrCardboxSetting(id).visible === true;
  if (id === 'recruit_cover_letter') return currentHrRequirement().coverLetterEnabled === true;
  return getHrCardboxSetting(id).visible !== false;
}

function getHrDetailCardbox() {
  if (!state.hrDetailCardbox || typeof state.hrDetailCardbox !== 'object') {
    state.hrDetailCardbox = { preset: 'custom', title: '', content: '' };
  }
  if (!HR_DETAIL_CARDBOX_PRESETS.includes(state.hrDetailCardbox.preset)) state.hrDetailCardbox.preset = 'custom';
  if (typeof state.hrDetailCardbox.title !== 'string') state.hrDetailCardbox.title = '';
  if (typeof state.hrDetailCardbox.content !== 'string') state.hrDetailCardbox.content = '';
  return state.hrDetailCardbox;
}

function getHrDetailCardboxPresetLabel(preset) {
  if (preset === 'location') return t('hr.detailCardboxTypeLocation');
  if (preset === 'salary') return t('hr.detailCardboxTypeSalary');
  return t('hr.detailCardboxTypeCustom');
}

function getHrDetailCardboxPresetDefaults(preset) {
  const r = currentHrRequirement();
  if (preset === 'location') {
    const parts = [];
    if (String(r.location || '').trim()) parts.push(`${t('hr.location')}: ${String(r.location).trim()}`);
    if (String(r.jobType || '').trim()) parts.push(`${t('portal.jobTypeLabel')}: ${String(r.jobType).trim()}`);
    return { title: t('hr.detailCardboxTypeLocation'), content: parts.join('\n') };
  }
  if (preset === 'salary') {
    const parts = [];
    if (String(r.salary || '').trim()) parts.push(`${t('hr.salary')}: ${String(r.salary).trim()}`);
    if (String(r.benefit || '').trim()) parts.push(`${t('hr.benefit')}: ${String(r.benefit).trim()}`);
    return { title: t('hr.detailCardboxTypeSalary'), content: parts.join('\n') };
  }
  return { title: '', content: '' };
}

function getHrDetailCardboxDisplay() {
  const cardbox = getHrDetailCardbox();
  const presetLabel = getHrDetailCardboxPresetLabel(cardbox.preset);
  const title = String(cardbox.title || '').trim();
  const content = String(cardbox.content || '').trim();
  const enabled = isHrCardboxVisible(HR_DETAIL_CARDBOX_ID);
  return {
    enabled,
    presetLabel,
    title: title || presetLabel,
    content,
    hasContent: enabled && Boolean(title || content)
  };
}

function getHrCardboxOrder() {
  return Array.isArray(state.hrCardboxOrder) ? state.hrCardboxOrder : [];
}

function applyHrCardboxOrder(items) {
  const order = getHrCardboxOrder();
  if (!order.length) return items;
  const rankMap = new Map(order.map((id, index) => [id, index]));
  return items
    .map((item, index) => ({
      item,
      index,
      rank: rankMap.has(item.id) ? rankMap.get(item.id) : order.length + index
    }))
    .sort((a, b) => (a.rank - b.rank) || (a.index - b.index))
    .map((entry) => entry.item);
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
  const merged = [...fixed, ...custom].map((item) => {
    let visible = isHrCardboxVisible(item.id);
    let required = item.required;
    if (item.id === 'recruit_cover_letter') {
      visible = requirement.coverLetterEnabled === true;
      required = visible && requirement.coverLetterRequired === true;
    }
    const special = item.special || (item.id === 'recruit_cover_letter' ? 'coverLetter' : '');
    return { ...item, visible, required, special };
  });
  return applyHrCardboxOrder(merged);
}

function commitHrCardboxOrder(ids) {
  state.hrCardboxOrder = Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : [];
  persistHrBuilderSettingsToStorage();
  refreshHrRequirementViews();
  updateFloatingDock();
}

function moveHrCardbox(id, delta) {
  const ids = getHrCardboxManifest().map((item) => item.id);
  const from = ids.indexOf(id);
  if (from < 0) return;
  const to = from + delta;
  if (to < 0 || to >= ids.length) return;
  const next = ids.slice();
  next.splice(from, 1);
  next.splice(to, 0, id);
  commitHrCardboxOrder(next);
}

function reorderHrCardbox(sourceId, targetId, after) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const ids = getHrCardboxManifest().map((item) => item.id);
  const from = ids.indexOf(sourceId);
  if (from < 0 || ids.indexOf(targetId) < 0) return;
  const next = ids.slice();
  next.splice(from, 1);
  let to = next.indexOf(targetId);
  if (to < 0) return;
  if (after) to += 1;
  next.splice(to, 0, sourceId);
  commitHrCardboxOrder(next);
}

let hrCardboxDragId = '';

function onHrCardboxDragStart(event, id) {
  hrCardboxDragId = id;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    try { event.dataTransfer.setData('text/plain', id); } catch (_) {}
  }
  const row = event.currentTarget.closest('.hr-cardbox-row');
  if (row) row.classList.add('is-dragging');
}

function clearHrCardboxDropMarks() {
  document.querySelectorAll('.hr-cardbox-row.drop-before, .hr-cardbox-row.drop-after').forEach((row) => {
    row.classList.remove('drop-before', 'drop-after');
  });
}

function onHrCardboxDragOver(event) {
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  const row = event.currentTarget;
  if (!row || row.classList.contains('is-dragging')) return;
  const rect = row.getBoundingClientRect();
  const after = (event.clientY - rect.top) > rect.height / 2;
  clearHrCardboxDropMarks();
  row.classList.add(after ? 'drop-after' : 'drop-before');
}

function onHrCardboxDragLeave(event) {
  const row = event.currentTarget;
  if (row) row.classList.remove('drop-before', 'drop-after');
}

function onHrCardboxDrop(event, targetId) {
  event.preventDefault();
  const row = event.currentTarget;
  const after = row ? row.classList.contains('drop-after') : false;
  const sourceId = hrCardboxDragId || (event.dataTransfer ? event.dataTransfer.getData('text/plain') : '');
  clearHrCardboxDropMarks();
  if (sourceId) reorderHrCardbox(sourceId, targetId, after);
  hrCardboxDragId = '';
}

function onHrCardboxDragEnd(event) {
  const row = event.currentTarget.closest ? event.currentTarget.closest('.hr-cardbox-row') : null;
  if (row) row.classList.remove('is-dragging');
  clearHrCardboxDropMarks();
  hrCardboxDragId = '';
}

function getHrCustomFields() {
  return getHrCustomFieldsRaw().filter((field) => isHrCardboxVisible(field.id) && field.label.trim());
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

  const rowsBefore = new Map();
  list.querySelectorAll('.hr-cardbox-row').forEach((row) => {
    const id = row.dataset.cardboxId;
    if (id) {
      const rect = row.getBoundingClientRect();
      rowsBefore.set(id, { top: rect.top, left: rect.left, height: rect.height });
    }
  });

  list.innerHTML = manifest.map((item, index) => {
    const total = manifest.length;
    const requiredLabel = item.required ? t('form.required') : t('form.optional');
    const statusLabel = item.visible ? t('hr.cardboxVisible') : t('hr.cardboxHidden');
    const sourceLabel = item.source === 'custom'
      ? t('hr.cardboxSourceCustom')
      : item.source === 'detail'
        ? t('hr.cardboxSourceDetail')
        : t('hr.cardboxSourceStandard');
    const detailSpecial = item.special === 'detailCardbox';
    const sheetLabel = detailSpecial
      ? t('hr.detailCardboxSheetNote')
      : item.visible
        ? t('hr.cardboxSheetIncluded')
        : t('hr.cardboxSheetExcluded');
    const cvLocked = item.id === 'recruit_cv';
    const coverSpecial = item.special === 'coverLetter';
    const requiredDisabled = cvLocked || detailSpecial || (coverSpecial && !item.visible);
    const ruleLabel = cvLocked ? t('hr.cardboxCvRule') : coverSpecial ? t('hr.cardboxCoverRule') : '';
    const visibleChecked = item.visible ? ' checked' : '';
    const requiredChecked = item.required ? ' checked' : '';
    const itemActions = detailSpecial
      ? `<button type="button" class="hr-cardbox-mini" onclick="focusHrDetailCardboxInputs()">${escapeHtml(t('hr.cardboxEdit'))}</button>`
      : item.customIndex >= 0
        ? `
          <button type="button" class="hr-cardbox-mini" onclick="focusHrCustomItem(${item.customIndex})">${escapeHtml(t('hr.cardboxEdit'))}</button>
          <button type="button" class="hr-cardbox-mini danger" onclick="removeHrCustomField(${item.customIndex})" aria-label="${escapeHtml(t('hr.cardboxDelete'))}" title="${escapeHtml(t('hr.cardboxDelete'))}"><span aria-hidden="true">&#128465;</span> ${escapeHtml(t('hr.cardboxDelete'))}</button>`
        : '';
    const safeId = escapeHtml(item.id);
    const moveUpDisabled = index === 0 ? ' disabled' : '';
    const moveDownDisabled = index === total - 1 ? ' disabled' : '';
    return `
      <div class="hr-cardbox-row ${item.visible ? '' : 'is-hidden'}" draggable="true" data-cardbox-id="${safeId}" ondragstart="onHrCardboxDragStart(event, '${safeId}')" ondragover="onHrCardboxDragOver(event)" ondragleave="onHrCardboxDragLeave(event)" ondrop="onHrCardboxDrop(event, '${safeId}')" ondragend="onHrCardboxDragEnd(event)">
        <span class="hr-cardbox-drag-handle" aria-hidden="true" title="${escapeHtml(t('hr.cardboxDragHint'))}">&#8942;&#8942;</span>
        <div class="hr-cardbox-main">
          <b><span class="hr-cardbox-order-badge">#${index + 1}</span>${escapeHtml(item.title)}</b>
          <small>${escapeHtml(item.category)} \u00B7 ${escapeHtml(sourceLabel)}</small>
        </div>
        <div class="hr-cardbox-tags">
          <span class="hr-cardbox-tag ${item.visible ? 'active' : 'muted'}">${escapeHtml(statusLabel)}</span>
          <span class="hr-cardbox-tag">${escapeHtml(requiredLabel)}${ruleLabel ? ` \u00B7 ${escapeHtml(ruleLabel)}` : ''}</span>
          <span class="hr-cardbox-tag ${item.visible ? '' : 'muted'}">${escapeHtml(sheetLabel)}</span>
        </div>
        <div class="hr-cardbox-controls">
          <span class="hr-cardbox-move-group">
            <button type="button" class="hr-cardbox-move-btn" onclick="moveHrCardbox('${safeId}', -1)"${moveUpDisabled} aria-label="${escapeHtml(t('hr.cardboxMoveUp'))}" title="${escapeHtml(t('hr.cardboxMoveUp'))}">&#8593;</button>
            <button type="button" class="hr-cardbox-move-btn" onclick="moveHrCardbox('${safeId}', 1)"${moveDownDisabled} aria-label="${escapeHtml(t('hr.cardboxMoveDown'))}" title="${escapeHtml(t('hr.cardboxMoveDown'))}">&#8595;</button>
          </span>
          <label class="hr-cardbox-control"><input type="checkbox"${visibleChecked} onchange="setHrCardboxVisible('${safeId}', this.checked)"> <span>${escapeHtml(t('hr.cardboxShow'))}</span></label>
          ${detailSpecial ? '' : `<label class="hr-cardbox-control"><input type="checkbox"${requiredChecked}${requiredDisabled ? ' disabled' : ''} onchange="setHrCardboxRequired('${safeId}', this.checked)"> <span>${escapeHtml(t('form.required'))}</span></label>`}
          ${itemActions}
        </div>
      </div>`;
  }).join('');

  requestAnimationFrame(() => {
    list.querySelectorAll('.hr-cardbox-row').forEach((row) => {
      const id = row.dataset.cardboxId;
      if (!id) return;
      const before = rowsBefore.get(id);
      if (!before) return;
      const after = row.getBoundingClientRect();
      const deltaY = before.top - after.top;
      const deltaX = before.left - after.left;
      if (Math.abs(deltaY) > 0.5 || Math.abs(deltaX) > 0.5) {
        row.style.transition = 'none';
        row.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        row.offsetHeight;
        row.style.transition = 'transform 250ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms cubic-bezier(0.16, 1, 0.3, 1), background-color 250ms cubic-bezier(0.16, 1, 0.3, 1)';
        row.style.transform = '';
        row.style.boxShadow = '0 0 0 3px var(--accent-ring)';
        row.style.backgroundColor = 'var(--accent-soft)';
        setTimeout(() => {
          row.style.boxShadow = '';
          row.style.backgroundColor = '';
        }, 350);
      }
    });
  });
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
  if (!visible && id !== HR_DETAIL_CARDBOX_ID) {
    const manifest = getHrCardboxManifest();
    if (manifest.filter((item) => item.visible).length <= 1) {
      renderHrCardboxOverview();
      showToast(t('hr.cardboxAtLeastOne'));
      return;
    }
  }
  if (!state.hrCardboxSettings[id]) state.hrCardboxSettings[id] = {};
  state.hrCardboxSettings[id].visible = Boolean(visible);
  persistHrBuilderSettingsToStorage();
  refreshHrRequirementViews();
  updateFloatingDock();
}

function setHrCardboxRequired(id, required) {
  if (id === HR_DETAIL_CARDBOX_ID) return;
  if (id === 'recruit_cover_letter') {
    setHrCoverLetterState({ coverLetterRequired: Boolean(required) });
    return;
  }
  const item = getHrCardboxManifest().find((entry) => entry.id === id);
  if (!item || item.source !== 'custom') {
    if (!state.hrCardboxSettings[id]) state.hrCardboxSettings[id] = {};
    state.hrCardboxSettings[id].required = Boolean(required);
  } else if (state.hrRequirement && Array.isArray(state.hrRequirement.customFields)) {
    const field = state.hrRequirement.customFields.find((entry) => entry && entry.id === id);
    if (field) field.required = Boolean(required);
    renderHrCustomFieldEditor();
  }
  persistHrBuilderSettingsToStorage();
  refreshHrRequirementViews();
}

function resetHrCardboxSettings() {
  state.hrCardboxSettings = {};
  state.hrCardboxOrder = [];
  if (state.hrRequirement) {
    state.hrRequirement.coverLetterEnabled = false;
    state.hrRequirement.coverLetterRequired = false;
  }
  persistHrBuilderSettingsToStorage();
  renderHrCustomFieldEditor();
  renderHrCoverLetterControl();
  renderHrDetailCardboxEditor();
  refreshHrRequirementViews();
  renderHrDetailCardbox();
  updateFloatingDock();
  showToast(t('hr.cardboxResetDone'));
}

function renderHrDetailCardboxEditor() {
  const cardbox = getHrDetailCardbox();
  const enabledInput = document.getElementById('hr-detail-cardbox-enabled');
  if (enabledInput) enabledInput.checked = isHrCardboxVisible(HR_DETAIL_CARDBOX_ID);
  const presetInput = document.getElementById('hr-detail-cardbox-preset');
  if (presetInput) presetInput.value = cardbox.preset;
  const titleInput = document.getElementById('hr-detail-cardbox-title');
  if (titleInput && document.activeElement !== titleInput) titleInput.value = cardbox.title;
  const contentInput = document.getElementById('hr-detail-cardbox-content');
  if (contentInput && document.activeElement !== contentInput) contentInput.value = cardbox.content;
}

function setHrDetailCardboxEnabled(enabled) {
  if (!state.hrCardboxSettings[HR_DETAIL_CARDBOX_ID]) state.hrCardboxSettings[HR_DETAIL_CARDBOX_ID] = {};
  state.hrCardboxSettings[HR_DETAIL_CARDBOX_ID].visible = Boolean(enabled);
  persistHrBuilderSettingsToStorage();
  renderHrDetailCardboxEditor();
  renderHrDetailCardbox();
  refreshHrRequirementViews();
  if (enabled) {
    const cardbox = getHrDetailCardbox();
    if (!String(cardbox.title || '').trim() && !String(cardbox.content || '').trim()) {
      showToast(t('hr.detailCardboxEmptyHint'));
    }
  }
}

function updateHrDetailCardboxPreset(preset) {
  const cardbox = getHrDetailCardbox();
  cardbox.preset = HR_DETAIL_CARDBOX_PRESETS.includes(preset) ? preset : 'custom';
  if (cardbox.preset !== 'custom') {
    const defaults = getHrDetailCardboxPresetDefaults(cardbox.preset);
    cardbox.title = defaults.title;
    cardbox.content = defaults.content;
  }
  persistHrBuilderSettingsToStorage();
  renderHrDetailCardboxEditor();
  renderHrDetailCardbox();
  renderHrCardboxOverview();
}

function updateHrDetailCardboxField(field, value) {
  if (!['title', 'content'].includes(field)) return;
  const cardbox = getHrDetailCardbox();
  cardbox[field] = field === 'title' ? String(value || '').slice(0, 300) : String(value || '').slice(0, 3000);
  persistHrBuilderSettingsToStorage();
  renderHrDetailCardbox();
  renderHrCardboxOverview();
}

function focusHrDetailCardboxInputs() {
  const container = document.getElementById('hr-detail-cardbox-block');
  if (container) {
    container.classList.add('is-focused');
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => container.classList.remove('is-focused'), 1600);
  }
  const titleInput = document.getElementById('hr-detail-cardbox-title');
  if (titleInput) titleInput.focus({ preventScroll: true });
}

function renderHrDetailCardbox() {
  const data = getHrDetailCardboxDisplay();
  const showcaseCard = document.getElementById('career-detail-cardbox');
  if (showcaseCard) {
    showcaseCard.classList.toggle('hidden', !data.hasContent);
    const eyebrow = document.getElementById('career-detail-cardbox-eyebrow');
    if (eyebrow) eyebrow.textContent = data.presetLabel;
    const title = document.getElementById('career-detail-cardbox-title');
    if (title) title.textContent = data.title;
    const content = document.getElementById('career-detail-cardbox-content');
    if (content) {
      content.textContent = data.content;
      content.classList.toggle('hidden', !data.content);
    }
  }
  const modalCard = document.getElementById('applicant-detail-cardbox');
  if (modalCard) {
    modalCard.classList.toggle('hidden', !data.hasContent);
    const eyebrow = document.getElementById('applicant-detail-cardbox-eyebrow');
    if (eyebrow) eyebrow.textContent = data.presetLabel;
    const title = document.getElementById('applicant-detail-cardbox-title');
    if (title) title.textContent = data.title;
    const content = document.getElementById('applicant-detail-cardbox-content');
    if (content) {
      content.textContent = data.content;
      content.classList.toggle('hidden', !data.content);
    }
  }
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

function isValidImageSource(src) {
  const value = String(src || '').trim();
  if (!value) return false;
  return /^data:image\//i.test(value) || /^https?:\/\//i.test(value) || /^blob:/i.test(value);
}

function setCompanyLogoFallback(img) {
  const parent = img && img.parentElement ? img.parentElement : null;
  if (!parent) return;
  parent.classList.remove('has-logo');
  parent.textContent = parent.getAttribute('data-initials') || 'iF';
}

function setCompanyLogoMarkup(element, logo, name) {
  if (!element) return;
  const initials = getHrCompanyInitials(name);
  const src = isValidImageSource(logo) ? String(logo).trim() : '';
  element.setAttribute('data-initials', initials);
  if (src) {
    element.classList.add('has-logo');
    element.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(name || 'Company logo')}" onerror="setCompanyLogoFallback(this)">`;
    return;
  }
  element.classList.remove('has-logo');
  element.textContent = initials;
}

function setBannerBackground(element, banner) {
  if (!element) return;
  element.style.backgroundImage = isValidImageSource(banner) ? `url("${String(banner).trim()}")` : '';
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

const HR_UPLOAD_MAX_DIMENSIONS = { logo: { maxWidth: 400, maxHeight: 400 }, banner: { maxWidth: 1200, maxHeight: 600 } };
const HR_UPLOAD_QUALITY = 0.85;

function resizeImage(file, maxWidth, maxHeight, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      let { width, height } = img;
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width *= ratio;
        height *= ratio;
      }
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      canvas.toBlob((blob) => {
        if (!blob) { reject(new Error('canvas toBlob failed')); return; }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      }, mimeType, quality);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

function setHrUploadLoading(kind, isLoading) {
  const zone = document.querySelector(`.hr-upload-dropzone[data-upload-target="${kind}"]`);
  if (!zone) return;
  zone.classList.toggle('is-loading', Boolean(isLoading));
  zone.setAttribute('aria-busy', isLoading ? 'true' : 'false');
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
  const dims = HR_UPLOAD_MAX_DIMENSIONS[kind] || { maxWidth: 800, maxHeight: 800 };
  setHrUploadLoading(kind, true);
  resizeImage(file, dims.maxWidth, dims.maxHeight, HR_UPLOAD_QUALITY)
    .then((dataUrl) => {
      if (kind === 'logo') setHrCompanyLogo(dataUrl);
      else setHrCompanyBanner(dataUrl);
      clearHrUploadError(kind);
      setHrUploadLoading(kind, false);
    })
    .catch(() => {
      setHrUploadLoading(kind, false);
      showHrUploadError(kind, t('hr.uploadReadError'));
    });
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
      if (zone.classList.contains('is-loading')) return;
      if (event.target.closest('button, label, input')) return;
      input.click();
    });
    zone.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (zone.classList.contains('is-loading')) return;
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

function getHrCompanyShowcaseCards() {
  return Array.isArray(state.hrCompanyShowcaseCards) ? state.hrCompanyShowcaseCards : [];
}

function getFilledHrCompanyShowcaseCards() {
  return getHrCompanyShowcaseCards().filter((card) => card && String(card.title || '').trim());
}

function addHrCompanyShowcaseCard() {
  const cards = getHrCompanyShowcaseCards();
  cards.push({ id: 'showcase_' + Date.now(), title: '', content: '', visible: true });
  state.hrTemplateKey = 'custom';
  renderHrCompanyShowcaseEditor();
  renderHrCompanyShowcaseCards();
}

function updateHrCompanyShowcaseCard(index, field, value) {
  const cards = getHrCompanyShowcaseCards();
  if (!cards[index] || !['title', 'content', 'visible'].includes(field)) return;
  if (field === 'visible') cards[index][field] = Boolean(value);
  else cards[index][field] = String(value || '');
  state.hrTemplateKey = 'custom';
  renderHrCompanyShowcaseEditor();
  renderHrCompanyShowcaseCards();
}

function removeHrCompanyShowcaseCard(index) {
  const cards = getHrCompanyShowcaseCards();
  if (!cards[index]) return;
  cards.splice(index, 1);
  state.hrTemplateKey = 'custom';
  renderHrCompanyShowcaseEditor();
  renderHrCompanyShowcaseCards();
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
  if (preview) setBannerBackground(preview, state.hrCompanyBanner);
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
  if (!isHrFontPairUnlocked()) return template.fontPair;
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

function isHrFontPairUnlocked() {
  return hasHrCapability('pro');
}

function renderHrFontPairControl() {
  const select = document.getElementById('hr-font-pair-select');
  if (!select) return;
  const template = getHrUiTemplate();
  const locked = !isHrFontPairUnlocked();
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
  if (!isHrFontPairUnlocked()) {
    renderHrFontPairControl();
    return;
  }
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
  showToast(`${t('toast.hrTemplate')}: ${getHrTemplateLabel(getHrUiTemplate())}`);
  openHrApplicantLink();
}

function setTextById(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function setSkillTags(id, value) {
  const element = document.getElementById(id);
  if (!element) return;
  const tags = String(value || '')
    .split(/[,;|\u3001]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  if (!tags.length) {
    element.textContent = '';
    element.classList.add('hidden');
    return;
  }
  element.classList.remove('hidden');
  element.classList.add('career-skill-tags');
  element.innerHTML = tags
    .map((tag) => `<span class="career-skill-pill">${escapeHtml(tag)}</span>`)
    .join('');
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
  setTextOrHide('showcase-position-title', r.position);
  setTextOrHide('showcase-industry', profile.industry);
  setTextOrHide('showcase-description', profile.description, '.career-profile-note');
  setTextOrHide('showcase-website', profile.website);
  if (isPublicApplicantMode()) {
    setSkillTags('candidate-skills', r.skills);
  } else {
    setText('candidate-skills', r.skills);
  }
  setText('showcase-role-summary', r.roleSummary);
  setText('showcase-responsibilities', r.responsibilities);
  setText('showcase-job-type', r.jobType);
  setText('showcase-must-have', r.mustHave);
  setText('showcase-qualification', r.qualification);
  setText('showcase-certification', r.certification);
  setText('showcase-plus-points', r.plusPoints);
  const banner = document.getElementById('career-company-banner');
  if (banner) setBannerBackground(banner, state.hrCompanyBanner);
  renderHrDetailCardbox();
  renderHrCompanyShowcaseCards();
  updateCandidatePortalOffsets();
}

function renderHrSideSwitcher() {
  const isSideA = state.hrActiveSide !== 'b';
  const aButton = document.getElementById('hr-side-a-btn');
  if (aButton) aButton.classList.toggle('active', isSideA);
  const backBtn = document.getElementById('form-side-a-btn');
  if (backBtn) backBtn.classList.remove('active');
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
  // Single candidate pathway: HR always opens the shared applicant link instead of
  // rendering an embedded copy of the candidate portal inside the HR workspace.
  if (nextSide === 'b' && !isPublicApplicantMode() && !state.isSimulation) {
    openHrApplicantLink();
    return;
  }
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
    // Candidate portal side: show candidate portal in main view, modal stays closed until explicitly opened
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
  renderHrDetailCardboxEditor();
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

function resolveHrCustomFieldIndex(index) {
  const fields = state.hrRequirement && Array.isArray(state.hrRequirement.customFields) ? state.hrRequirement.customFields : [];
  const target = getHrCustomFieldsRaw()[index];
  if (target) {
    const found = fields.findIndex((field) => field && field.id === target.id);
    if (found >= 0) return found;
  }
  return index;
}

function addHrCustomField() {
  if (!state.hrRequirement) return;
  if (!Array.isArray(state.hrRequirement.customFields)) state.hrRequirement.customFields = [];
  const orderedIds = getHrCardboxManifest().map((item) => item.id);
  const index = state.hrRequirement.customFields.length + 1;
  const id = `hr_custom_${Date.now().toString(36)}_${index}`;
  state.hrRequirement.customFields.push({
    id,
    label: '',
    type: 'text',
    required: false
  });
  state.hrCardboxSettings[id] = { visible: true, required: false };
  state.hrCardboxOrder = [...orderedIds, id];
  state.hrTemplateKey = 'custom';
  state.userResponses[id] = '';
  persistHrBuilderSettingsToStorage();
  renderHrCustomFieldEditor();
  refreshHrRequirementViews();
  renderCandidatePortal();
  focusHrCustomItem(state.hrRequirement.customFields.length - 1);
}

function updateHrCustomField(index, field, value) {
  if (!state.hrRequirement || !Array.isArray(state.hrRequirement.customFields)) return;
  const target = state.hrRequirement.customFields[resolveHrCustomFieldIndex(index)];
  if (!target || !(field in target)) return;
  target[field] = value;
  state.hrTemplateKey = 'custom';
  persistHrBuilderSettingsToStorage();
  refreshHrRequirementViews();
  renderCandidatePortal();
}

function removeHrCustomField(index) {
  if (!state.hrRequirement || !Array.isArray(state.hrRequirement.customFields)) return;
  const fields = state.hrRequirement.customFields;
  const [removed] = fields.splice(resolveHrCustomFieldIndex(index), 1);
  if (removed && removed.id) {
    delete state.userResponses[removed.id];
    delete state.hrCardboxSettings[removed.id];
    state.hrCardboxOrder = getHrCardboxOrder().filter((id) => id !== removed.id);
  }
  state.hrTemplateKey = 'custom';
  persistHrBuilderSettingsToStorage();
  renderHrCustomFieldEditor();
  refreshHrRequirementViews();
  renderCandidatePortal();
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
  const googleReady = hasGoogleAccount();
  const portalUrl = googleReady ? getHrApplicantLink() : '';
  const sheetReady = Boolean(googleReady && state.hrSheetId && state.hrSheetUrl);
  const sheetUrl = sheetReady ? state.hrSheetUrl : '';
  const rows = [
    [t('hr.packageReceiptPlan'), `${meta.name} \u00B7 ${state.hrPackage.price || meta.price}`],
    [t('hr.packageReceiptName'), state.hrPackage.companyName || state.hrCompanyName],
    [t('hr.packageReceiptEmail'), state.hrPackage.email || state.googleEmail],
    [t('hr.packageReceiptStorage'), t('hr.packageReceiptStorageValue')]
  ];
  if (state.hrPackage.notes) rows.push([t('hr.packageReceiptNotes'), state.hrPackage.notes]);
  const linkRow = (label, url, copyKey, openKey, pending) => {
    const safeUrl = url || '';
    const val = safeUrl
      ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener" class="hr-receipt-link">${escapeHtml(safeUrl)}</a>`
      : `<span class="hr-receipt-pending">${escapeHtml(pending)}</span>`;
    const actions = safeUrl
      ? `<span class="hr-receipt-actions"><button type="button" class="hr-cardbox-mini" onclick="copyTextToClipboard('${escapeHtml(safeUrl).replace(/'/g, "\\'")}', '${escapeHtml(t('toast.copied',{url:safeUrl})).replace(/'/g, "\\'")}')">${escapeHtml(t(copyKey))}</button><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener" class="hr-cardbox-mini">${escapeHtml(t(openKey))}</a></span>`
      : '';
    return `<div class="hr-receipt-row-links"><span>${escapeHtml(label)}</span><b>${val}${actions}</b></div>`;
  };
  const lockedNotice = !googleReady ? `<div class="hr-receipt-locked"><span>${escapeHtml(t('hr.portalLinkLocked'))}</span></div>` : '';
  receipt.innerHTML = rows.map(([label, value]) => `
    <div><span>${escapeHtml(label)}</span><b>${escapeHtml(value)}</b></div>`).join('')
    + lockedNotice
    + linkRow(t('hr.finishingPortalLink'), portalUrl, 'hr.finishingCopyLink', 'hr.openApplicantLink', googleReady ? t('hr.packageSheetPendingLink') : t('hr.portalLinkLocked'))
    + linkRow(t('hr.packageSheetLink'), sheetUrl, 'hr.packageCopySheetLink', 'hr.sheetOpen', googleReady ? t('hr.packageSheetPendingLink') : t('hr.portalLinkLocked'));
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
    const btnPlan = button.getAttribute('data-hr-select-plan');
    const selected = active && btnPlan === plan;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? t('hr.planSelected') : (btnPlan === 'free' ? t('pricing.freeCta') : t('hr.packageSelect'));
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
  renderHrWatermarkVisibility();
}

function renderHrWatermarkVisibility() {
  const activePlan = state.hrPackage && state.hrPackage.active ? normalizeHrPackagePlan(state.hrPackage.plan) : 'free';
  const show = activePlan === 'free';
  document.querySelectorAll('.iziform-banner-watermark').forEach((el) => {
    el.classList.toggle('hidden', !show);
  });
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
  state.hrPackageModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.classList.remove('hidden');
  const card = modal.querySelector('.modal-card');
  if (card) card.scrollTop = 0;
  requestAnimationFrame(() => {
    const closeBtn = modal.querySelector('[data-hr-package-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function closeHrPackageModal() {
  const modal = document.getElementById('hr-package-modal');
  if (!modal || modal.classList.contains('hidden')) { state.hrTemplatePaymentGate = false; return; }
  modal.classList.add('hidden');
  state.hrTemplatePaymentGate = false;
  const focusTarget = state.hrPackageModalReturnFocus;
  state.hrPackageModalReturnFocus = null;
  if (focusTarget && document.contains(focusTarget)) focusTarget.focus({ preventScroll: true });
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
    const googleReady = hasGoogleAccount();
    const portalUrl = googleReady ? data.portalUrl : '';
    const sheetUrl = (googleReady && state.hrSheetId && state.hrSheetUrl) ? state.hrSheetUrl : '';

    const linkActions = (url, copyKey, openLabelKey) => url ? `<div class="hr-finishing-link-actions"><button type="button" class="modal-secondary hr-finishing-copy-inline" onclick="copyTextToClipboard('${escapeHtml(url).replace(/'/g, "\\'")}', '${escapeHtml(t('toast.copied',{url})).replace(/'/g, "\\'")}')">${escapeHtml(t(copyKey))}</button><a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="modal-secondary hr-finishing-copy-inline">${escapeHtml(t(openLabelKey || 'hr.sheetOpen'))}</a></div>` : '';
    const lockedNotice = !googleReady ? `<div class="hr-finishing-storage-locked"><small>${escapeHtml(t('hr.portalLinkLocked'))}</small></div>` : '';
    storage.innerHTML = `
      <div class="hr-finishing-storage-head">
        <b>${escapeHtml(t('hr.finishingStorage'))}</b>
        <small>${escapeHtml(data.email || '-')}</small>
      </div>
      ${lockedNotice}
      <div class="hr-finishing-storage-row">
        <div class="hr-finishing-storage-copy">
          <b>${escapeHtml(t('hr.finishingPortalLink'))}</b>
          <small class="hr-finishing-link-value ${portalUrl ? '' : 'hr-finishing-link-pending'}" title="${escapeHtml(portalUrl || '')}">${escapeHtml(portalUrl ? compactUrl(portalUrl) : t('hr.portalLinkLocked'))}</small>
          ${linkActions(portalUrl, 'hr.finishingCopyLink', 'hr.openApplicantLink')}
        </div>
      </div>
      <div class="hr-finishing-storage-row">
        <div class="hr-finishing-storage-copy">
          <b>${escapeHtml(t('hr.packageSheetLink'))}</b>
          <small class="hr-finishing-link-value ${sheetUrl ? '' : 'hr-finishing-link-pending'}" title="${escapeHtml(sheetUrl || '')}">${escapeHtml(sheetUrl ? compactUrl(sheetUrl) : (googleReady ? t('hr.packageSheetPendingLink') : t('hr.portalLinkLocked')))}</small>
          ${linkActions(sheetUrl, 'hr.packageCopySheetLink', 'hr.sheetOpen')}
        </div>
      </div>
      <div class="hr-finishing-storage-row">
        <div class="hr-finishing-storage-copy">
          <b>${escapeHtml(t('hr.finishingDriveDetail'))}</b>
          <small>${escapeHtml(data.driveReady ? t('hr.driveStatusConnected') : t('hr.driveStatusPending'))}</small>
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
    `${t('hr.finishingPortalLink')}: ${hasGoogleAccount() ? data.portalUrl : t('hr.portalLinkLocked')}`,
    `${t('hr.packageSheetLink')}: ${(hasGoogleAccount() && state.hrSheetId && state.hrSheetUrl) ? state.hrSheetUrl : (hasGoogleAccount() ? t('hr.packageSheetPendingLink') : t('hr.portalLinkLocked'))}`
  ].join('\n');
}

function openHrFinishingModal() {
  closeHrPackageModal();
  renderHrFinishingSummary();
  const modal = document.getElementById('hr-finishing-modal');
  if (!modal) return;
  state.hrFinishingModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.classList.remove('hidden');
  const card = modal.querySelector('.modal-card');
  if (card) card.scrollTop = 0;
  requestAnimationFrame(() => {
    const closeBtn = modal.querySelector('[data-hr-finishing-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}


function compactUrl(url, maxLen = 72) {
  const s = String(url || '').trim();
  if (!s) return '';
  const limit = Math.max(24, Number(maxLen) || 72);
  if (s.length <= limit) return s;
  const tail = Math.min(18, Math.floor(limit / 3));
  const head = Math.max(10, limit - tail - 3);
  return s.slice(0, head) + '...' + s.slice(-tail);
}
function closeHrFinishingModal() {
  const modal = document.getElementById('hr-finishing-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  const focusTarget = state.hrFinishingModalReturnFocus;
  state.hrFinishingModalReturnFocus = null;
  if (focusTarget && document.contains(focusTarget)) focusTarget.focus({ preventScroll: true });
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


function copyTextToClipboard(text, successMessage) {
  const value = String(text || '').trim();
  if (!value) return;
  const done = () => showToast(successMessage || t('toast.copied', { url: value }));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(done).catch(() => showToast(t('toast.copyFailed')));
    return;
  }
  showToast(t('toast.copyFailed'));
}
function copyHrFinishingSummary() {
  const data = getHrFinishingData();
  if (!hasGoogleAccount()) {
    showToast(t('hr.portalLinkLocked'));
    return;
  }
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

function setupApplicantModalTriggers() {
  const modal = document.getElementById('applicant-modal');
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeApplicantModal();
    });
  }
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
  ensureHrSheetProvisioned({ silent: true }).then(() => { renderHrPackageReceipt(); renderHrFinishingSummary(); renderSyncStatus(); }).catch(() => {});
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

function renderHrCompanyShowcaseEditor() {
  const list = document.getElementById('hr-company-showcase-list');
  if (!list) return;
  const cards = getHrCompanyShowcaseCards();
  if (!cards.length) {
    list.innerHTML = `<p class="hr-company-showcase-empty">${escapeHtml(t('hr.companyShowcaseEmpty'))}</p>`;
    return;
  }
  list.innerHTML = cards.map((card, index) => `
    <div class="hr-company-showcase-row">
      <label class="hr-form-field">
        <span data-i18n="hr.companyShowcaseTitle">Judul Cardbox</span>
        <input type="text" value="${escapeHtml(card.title)}" oninput="updateHrCompanyShowcaseCard(${index}, 'title', this.value)" placeholder="${escapeHtml(t('hr.companyShowcaseTitlePlaceholder'))}">
      </label>
      <label class="hr-form-field hr-form-wide">
        <span data-i18n="hr.companyShowcaseContent">Isi / Deskripsi Cardbox</span>
        <textarea rows="2" oninput="updateHrCompanyShowcaseCard(${index}, 'content', this.value)" placeholder="${escapeHtml(t('hr.companyShowcaseContentPlaceholder'))}">${escapeHtml(card.content)}</textarea>
      </label>
      <label class="hr-form-field hr-check-field">
        <span data-i18n="hr.companyShowcaseVisible">Tampilkan di Portal</span>
        <input type="checkbox"${card.visible === false ? '' : ' checked'} onchange="updateHrCompanyShowcaseCard(${index}, 'visible', this.checked)">
      </label>
      <button type="button" class="hr-company-showcase-remove" onclick="removeHrCompanyShowcaseCard(${index})" aria-label="${escapeHtml(t('hr.companyShowcaseRemove'))}"><span aria-hidden="true">&times;</span> <span data-i18n="hr.companyShowcaseRemove">Hapus</span></button>
    </div>`).join('');
  applyTranslations();
}

function renderHrCompanyShowcaseCards() {
  const container = document.getElementById('career-company-showcase-cards');
  if (!container) return;
  const cards = getFilledHrCompanyShowcaseCards().filter((card) => card.visible !== false);
  if (!cards.length) {
    container.classList.add('hidden');
    return;
  }
  container.classList.remove('hidden');
  container.innerHTML = cards.map((card) => `
    <article class="career-showcase-card career-showcase-custom-card">
      <h3 class="career-showcase-card-title">${escapeHtml(card.title)}</h3>
      <div class="career-showcase-card-content">${escapeHtml(card.content).replace(/\n/g, '<br>')}</div>
    </article>`).join('');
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
  renderHrCompanyShowcaseEditor();
  renderHrDetailCardboxEditor();
  renderHrTemplateButtons();
  renderHrUiTemplateGallery();
  renderHrFontPairControl();
  renderHrUiPreview();
  renderHrPreview();
  renderHrCustomFieldEditor();
  renderHrCardboxOverview();
  renderHrDetailCardbox();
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

function getHrMatchFilterValue() {
  const allowed = ['all', 'high', 'medium', 'low'];
  return allowed.includes(state.hrMatchFilter) ? state.hrMatchFilter : 'all';
}
function setHrMatchFilter(filter) {
  const allowed = ['all', 'high', 'medium', 'low'];
  state.hrMatchFilter = allowed.includes(filter) ? filter : 'all';
  renderHrRecap(true);
}
function renderHrMatchFilter() {
  const wrap = document.getElementById('hr-match-filter-list');
  const block = wrap ? wrap.closest('.hr-match-filter-block') : null;
  if (!wrap) return;
  const show = hasHrCapability('pro');
  if (block) block.classList.toggle('hidden', !show);
  if (!show) { wrap.innerHTML = ''; return; }
  const current = getHrMatchFilterValue();
  const items = [['all', t('hr.matchFilterAll'), 'all'],['high', t('cv.statusHigh'), 'high'],['medium', t('cv.statusMedium'), 'medium'],['low', t('cv.statusLow'), 'low']];
  wrap.innerHTML = items.map(([key, label, cls]) => `<button type="button" class="hr-match-filter-btn ${current===key?'active':''} hr-match-${cls}" onclick="setHrMatchFilter('${key}')">${escapeHtml(label)}</button>`).join('');
}
function renderHrBusinessUpsell() {
  const box = document.getElementById('hr-business-upsell');
  if (!box) return;
  const show = !hasHrCapability('business') && hasHrCapability('pro');
  box.classList.toggle('hidden', !show);
  if (!show) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="hr-business-upsell-copy"><b>${escapeHtml(t('hr.businessUpsellTitle'))}</b><span>${escapeHtml(t('hr.businessUpsellDesc'))}</span></div><button type="button" class="hr-business-upsell-btn" onclick="openHrBusinessUpsell()">${escapeHtml(t('hr.businessUpsellCta'))}</button>`;
}
function openHrBusinessUpsell() {
  renderHrBusinessUpsell();
  const box = document.getElementById('hr-business-upsell');
  if (box) { box.classList.remove('hidden'); box.classList.add('is-highlight'); setTimeout(() => box.classList.remove('is-highlight'), 1200); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  showToast(t('hr.businessUpsellDesc'));
}
window.openHrBusinessUpsell = openHrBusinessUpsell;
window.setHrMatchFilter = setHrMatchFilter;

function renderHrRecap(animate = false) {
  renderHrMatchFilter();
  renderHrBusinessUpsell();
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
  const matchStatus = candidate.matchStatus || (candidate.score >= 70 ? 'high' : candidate.score >= 40 ? 'medium' : 'low');
  candidate.matchStatus = matchStatus;
  if (candidate.status !== activeStatus) {
    body.innerHTML = `<tr><td colspan="${colSpan}"><b>${escapeHtml(t('hr.noCandidateForStatus', { status: hrStatusLabel(activeStatus) }))}</b><small>${escapeHtml(t('hr.statusHint'))}</small></td></tr>`;
    return;
  }
  const activeMatchFilter = getHrMatchFilterValue();
  if (activeMatchFilter !== 'all' && matchStatus !== activeMatchFilter) {
    body.innerHTML = `<tr><td colspan="${colSpan}"><b>${escapeHtml(t('hr.noCandidate'))}</b><small>${escapeHtml(t('hr.matchFilterLabel'))}: ${escapeHtml(activeMatchFilter==='high'?t('cv.statusHigh'):activeMatchFilter==='medium'?t('cv.statusMedium'):t('cv.statusLow'))}</small></td></tr>`;
    return;
  }
  const score = businessEnabled ? (candidate.score ? ` (${candidate.score}%)` : '') : '';
  const benefit = String(candidate.benefit || '').trim() || t('hr.noBenefit');
  const answers = Array.isArray(candidate.customAnswers) ? candidate.customAnswers : [];
  const customAnswers = answers.length ? answers.map((answer) => { const display = answer.display === undefined || answer.display === null || answer.display === '' ? '-' : answer.display; return `<b>${escapeHtml(answer.label || '-')}:</b> ${escapeHtml(display)}`; }).join('<br>') : '-';
  const documents = [renderHrDocumentCell(t('hr.docCv'), candidate.cv), renderHrDocumentCell(t('hr.docCover'), candidate.coverLetter)].join('<br>');
  const screeningDetail = [candidate.screeningDetail, candidate.selectionNote].map((value) => String(value || '').trim()).filter(Boolean).join(' \u00B7 ') || '-';
  const matchLabel = candidate.match || t('cv.levelLow');
  const matchBadge = `<span class="hr-match-badge hr-match-${escapeHtml(matchStatus)}">${escapeHtml(matchLabel)}${escapeHtml(score)}</span>`;
  const cells = [`<td><b>${escapeHtml(candidate.name || '-')}</b><br><span>${escapeHtml(candidate.email || '-')} \u00B7 ${escapeHtml(candidate.wa || '-')}</span></td>`];
  if (matchEnabled) cells.push(`<td>${matchBadge}${!businessEnabled ? `<button type="button" class="hr-match-upgrade-link" onclick="openHrBusinessUpsell()">${escapeHtml(t('hr.businessUpsellCta'))}</button>` : ''}</td>`);
  cells.push(`<td>${escapeHtml(hrStatusLabel(candidate.status))}</td>`, `<td>${escapeHtml(benefit)}</td>`, `<td>${customAnswers}</td>`);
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
  setText('candidate-education', r.education);
  setText('candidate-salary', r.salary);
  setText('candidate-notice', r.noticePeriod);
  setText('candidate-screening', r.screening);
  if (isPublicApplicantMode()) {
    setSkillTags('candidate-skills', r.skills);
  } else {
    setText('candidate-skills', r.skills);
  }
  setText('candidate-progress-text', `${index + 1} / ${total}`);

  const progressBar = document.getElementById('candidate-progress-bar');
  if (progressBar) progressBar.style.width = `${Math.round(((index + 1) / total) * 100)}%`;
  renderHrWatermarkVisibility();

  const steps = document.getElementById('candidate-step-list');
  if (steps) {
    steps.innerHTML = questions.map((_, stepIndex) => `
      <span class="candidate-step-dot ${stepIndex < index ? 'done' : stepIndex === index ? 'active' : ''}"></span>
    `).join('');
  }

  const autofillEnabled = hasHrCapability('pro');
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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if ((state.view !== 'form' && !isModalOpen) || state.activePresetKey !== 'recruit') return;
  const total = Math.max(getPreset('recruit').questions.length, 1);
  clearAdvanceTimer();
  state.currentStepIndex = Math.max(0, Math.min(index, total - 1));
  renderCurrentQuestion();
  if (isModalOpen) renderApplicantModalQuestion();
  scrollCandidateCardIntoView();
}

function getRecruitQuestionIndex(id) {
  const questions = getPreset('recruit').questions;
  const index = questions.findIndex((question) => question.id === id);
  return index >= 0 ? index : questions.length - 1;
}

function jumpToQuestionById(id) {
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if ((state.view !== 'form' && !isModalOpen) || state.activePresetKey !== 'recruit') return;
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

async function ensureHrSheetProvisioned(options = {}) {
  if (!hasGoogleAccount()) return null;
  if (state.hrSheetId) return state.hrSheetId;
  return provisionGoogleSheet({ silent: options.silent !== false });
}

async function connectGoogleAccount() {
  try {
    await requestGoogleAccessToken(true);
    showToast(t('hr.googleConnectOk', { email: state.googleAuth.email || '' }));
    await ensureHrSheetProvisioned({ silent: true });
    renderHrPackageReceipt();
    renderHrFinishingSummary();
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

async function ensureHrDriveFolder(options = {}) {
  const interactive = options.interactive === true;
  if (!hasGoogleAccount()) return null;
  try { await ensureGoogleAccessToken(interactive); } catch (_) { return null; }
  if (state.hrDriveFolderId) {
    try {
      const f = await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(state.hrDriveFolderId)}?fields=id,name,mimeType,trashed,webViewLink`, { method: 'GET' });
      if (f && f.id && !f.trashed) { state.hrDriveFolderUrl = f.webViewLink || state.hrDriveFolderUrl || `https://drive.google.com/drive/folders/${f.id}`; persistSheetSettingsToStorage(); return f.id; }
    } catch (e) { if (e && e.status !== 404) throw e; }
    state.hrDriveFolderId = ''; state.hrDriveFolderUrl = '';
  }
  const q = "mimeType='application/vnd.google-apps.folder' and name='iziForm' and trashed=false and 'root' in parents";
  const search = await googleApiFetch(`${GOOGLE_DRIVE_API}?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)&pageSize=1`, { method: 'GET' });
  let folder = search && search.files && search.files[0];
  if (!folder) {
    folder = await googleApiFetch(GOOGLE_DRIVE_API, {
      method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ name: 'iziForm', mimeType: 'application/vnd.google-apps.folder' })
    });
  }
  state.hrDriveFolderId = folder.id;
  state.hrDriveFolderUrl = folder.webViewLink || `https://drive.google.com/drive/folders/${folder.id}`;
  persistSheetSettingsToStorage();
  return folder.id;
}

async function uploadFileToHrDriveFolder(file, options = {}) {
  if (!file || !hasGoogleAccount()) return null;
  try { await ensureGoogleAccessToken(false); } catch (_) { return null; }
  let folderId = options.folderId || null;
  try { folderId = folderId || await ensureHrDriveFolder({ interactive: false }); } catch (_) { return null; }
  if (!folderId) return null;
  const boundary = 'iziform_' + Math.random().toString(36).slice(2);
  const metadata = { name: file.name || 'upload', parents: [folderId] };
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`,
    `--${boundary}\r\nContent-Type: ${file.type || 'application/octet-stream'}\r\n\r\n`,
    file,
    `\r\n--${boundary}--`
  ], { type: `multipart/related; boundary=${boundary}` });
  const res = await googleApiFetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink', {
    method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body
  }, false);
  try { await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}/permissions`, { method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'}, body: JSON.stringify({ role:'reader', type:'anyone' }) }, false); } catch (_) {}
  const info = await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}?fields=id,name,webViewLink,webContentLink`, { method:'GET' }, false);
  return { id: info.id, name: info.name || file.name, url: info.webViewLink || info.webContentLink || `https://drive.google.com/file/d/${info.id}/view` };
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
    const folderId = await ensureHrDriveFolder();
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
      const createBody = { properties: { title }, sheets: tabs.map((tab, index) => ({ properties: { sheetId: index, title: tab.name } })) };
      let created;
      if (folderId) {
        created = await googleApiFetch(`${GOOGLE_DRIVE_API}?fields=id,name,webViewLink,mimeType`, {
          method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ name: title, mimeType: 'application/vnd.google-apps.spreadsheet', parents: [folderId] })
        });
        created.spreadsheetId = created.id;
        created.spreadsheetUrl = created.webViewLink || `https://docs.google.com/spreadsheets/d/${created.id}/edit`;
      } else {
        created = await googleApiFetch(GOOGLE_SHEETS_API, {
          method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(createBody)
        });
      }
      sheetId = created.spreadsheetId || created.id;
      sheetUrl = created.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${sheetId}/edit`;
    } else if (folderId) {
      try {
        const meta = await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(sheetId)}?fields=id,parents`, { method:'GET' });
        const parents = Array.isArray(meta.parents) ? meta.parents : [];
        if (!parents.includes(folderId)) {
          await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(sheetId)}?addParents=${encodeURIComponent(folderId)}&removeParents=${encodeURIComponent(parents.join(','))}&fields=id,parents`, { method:'PATCH', headers:{'Content-Type':'application/json; charset=utf-8'}, body: JSON.stringify({}) });
        }
      } catch (_) {}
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

function getHrSheetAppendMessage(err, fallback) {
  if (!err) return fallback;
  if (err.status === 401 || err.status === 403) return t('sync.sendAuthHint');
  if (err.status === 404) return t('hr.sheetNotFound');
  return err.detail || err.message || fallback;
}

async function appendRecruitmentRowsToGoogleSheet(payload) {
  if (!state.hrSheetId) {
    const id = await provisionGoogleSheet({ silent: true });
    if (!id) throw new Error('sheet_not_ready');
  }
  const appendOnce = async () => {
    const tabs = Array.isArray(payload.sheetTabs) && payload.sheetTabs.length ? payload.sheetTabs : getHrSheetTabDefinitions();
    await ensureHrSheetTabsAndHeaders(state.hrSheetId, tabs);
    let totalUpdates = 0;
    for (const tab of tabs) {
      const rows = Array.isArray(tab.rows) && tab.rows.length ? tab.rows : [];
      if (!rows.length) continue;
      const range = encodeURIComponent(`'${String(tab.name).replace(/'/g, "''")}'!A:A`);
      const res = await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(state.hrSheetId)}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ values: rows })
      });
      const updates = Number((res && res.updates && (res.updates.updatedRows || res.updates.updatedCells)) || 0);
      if (!res || !res.updates || updates < 1) {
        const err = new Error('sheet_append_no_update');
        err.detail = JSON.stringify(res && res.updates ? res.updates : res || {}).slice(0, 300);
        throw err;
      }
      totalUpdates += updates;
    }
    if (totalUpdates < 1) throw new Error('sheet_append_no_update');
    return { ok: true, simulated: false, message: t('hr.sheetAppendOk') };
  };
  try {
    return await appendOnce();
  } catch (err) {
    if (err && (err.status === 401 || err.status === 403)) {
      clearGoogleAccessToken();
      await ensureGoogleAccessToken(true);
      return await appendOnce();
    }
    if (err && err.status === 404) {
      state.hrSheetId = ''; state.hrSheetUrl = ''; state.hrSheetProvisionedAt = '';
      const id = await provisionGoogleSheet({ silent: true });
      if (id) return await appendOnce();
      const e = new Error('sheet_not_found'); e.status = 404; e.detail = t('hr.sheetNotFound'); throw e;
    }
    throw err;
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

const HR_SHARE_IMAGE_MAX = 400000;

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
    outputLanguage: getHrSheetOutputLanguage(),
    // Non-sensitive diagnostics for public applicant delivery troubleshooting.
    sheetId: state.hrSheetId ? String(state.hrSheetId).slice(0, 16) + '…' : '',
    sheetReady: Boolean(state.hrSheetId && state.hrSheetUrl),
    provisionedAt: state.hrSheetProvisionedAt || '',
    directAuthRequired: true
  };
  return {
    v: 1,
    slug: getPreset('recruit').slug,
    lang: (window.IZI_I18N || I18N)[state.currentLanguage] ? state.currentLanguage : 'id',
    plan: normalizeHrPackagePlan(state.hrPackage && state.hrPackage.active ? state.hrPackage.plan : (state.hrPackageModalPlan || state.hrPackage.plan || 'free')),
    templateKey: state.hrUiTemplate,
    hrTemplateKey: state.hrTemplateKey,
    templateTier: template.tier,
    fontPair: getHrFontPair(),
    company: safeHrShareString(state.hrCompanyName, 180),
    companyLogo: safeHrShareString(state.hrCompanyLogo, HR_SHARE_IMAGE_MAX),
    companyBanner: safeHrShareString(state.hrCompanyBanner, HR_SHARE_IMAGE_MAX),
    profile: {
      industry: safeHrShareString(state.hrCompanyProfile.industry, 300),
      description: safeHrShareString(state.hrCompanyProfile.description, 1200),
      website: safeHrShareString(state.hrCompanyProfile.website, 500)
    },
    identityItems: getFilledHrCustomDetailItems().map((item) => ({
      label: safeHrShareString(item.label, 180),
      value: safeHrShareString(item.value, 600)
    })),
    companyShowcaseCards: getFilledHrCompanyShowcaseCards().map((card) => ({
      id: safeHrShareString(card.id, 120),
      title: safeHrShareString(card.title, 200),
      content: safeHrShareString(card.content, 3000),
      visible: card.visible === true
    })),
    detailCardbox: {
      preset: getHrDetailCardbox().preset,
      title: safeHrShareString(getHrDetailCardbox().title, 300),
      content: safeHrShareString(getHrDetailCardbox().content, 3000)
    },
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
    cardboxOrder: getHrCardboxOrder().filter((id) => typeof id === 'string' && id.length <= 120).slice(0, 60),
    sheet
  };
}

function getHrApplicantLink() {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#hr=${encodeHrSharePayload(createHrSharePayload())}`;
}

function openHrApplicantLink() {
  if (!hasGoogleAccount()) {
    showToast(t('hr.portalLinkLocked'));
    return;
  }
  const anchor = document.createElement('a');
  anchor.href = getHrApplicantLink();
  anchor.target = '_blank';
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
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
    ? rawRequirement.customFields.slice(0, 30).filter((field) => field && field.id && typeof field.label === 'string').map((field) => ({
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
  const cardboxOrder = Array.isArray(raw.cardboxOrder)
    ? raw.cardboxOrder.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 120).slice(0, 60)
    : [];
  const rawSheet = raw.sheet && typeof raw.sheet === 'object' ? raw.sheet : {};
  const rawProfile = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
  return {
    lang,
    plan,
    templateKey: template.key,
    hrTemplateKey: HR_TEMPLATES[raw.hrTemplateKey] ? raw.hrTemplateKey : 'tech',
    fontPair: HR_FONT_PAIR_KEYS.includes(raw.fontPair) ? raw.fontPair : template.fontPair,
    company: safeHrShareString(raw.company, 180),
    companyLogo: safeHrShareString(raw.companyLogo, HR_SHARE_IMAGE_MAX),
    companyBanner: safeHrShareString(raw.companyBanner, HR_SHARE_IMAGE_MAX),
    profile: {
      industry: safeHrShareString(rawProfile.industry, 300),
      description: safeHrShareString(rawProfile.description, 1200),
      website: safeHrShareString(rawProfile.website, 500)
    },
    identityItems: Array.isArray(raw.identityItems) ? raw.identityItems.slice(0, 30).map((item) => ({
      label: safeHrShareString(item && item.label, 180),
      value: safeHrShareString(item && item.value, 600)
    })).filter((item) => item.label && item.value) : [],
    detailCardbox: {
      preset: raw.detailCardbox && HR_DETAIL_CARDBOX_PRESETS.includes(raw.detailCardbox.preset) ? raw.detailCardbox.preset : 'custom',
      title: safeHrShareString(raw.detailCardbox && raw.detailCardbox.title, 300),
      content: safeHrShareString(raw.detailCardbox && raw.detailCardbox.content, 3000)
    },
    requirement,
    cardbox,
    cardboxOrder,
    sheet: {
      email: isValidEmail(rawSheet.email) ? rawSheet.email : '',
      webhook: isValidWebhook(rawSheet.webhook) ? safeHrShareString(rawSheet.webhook, 2000) : '',
      gform: isValidWebhook(rawSheet.gform) ? safeHrShareString(rawSheet.gform, 2000) : '',
      drive: isValidWebhook(rawSheet.drive) ? safeHrShareString(rawSheet.drive, 2000) : '',
      tested: rawSheet.tested === true,
      outputLanguage: normalizeHrSheetOutputLanguage(rawSheet.outputLanguage, plan),
      sheetId: safeHrShareString(rawSheet.sheetId, 40),
      sheetReady: rawSheet.sheetReady === true,
      provisionedAt: safeHrShareString(rawSheet.provisionedAt, 40),
      directAuthRequired: rawSheet.directAuthRequired !== false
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
  state.hrCompanyLogo = config.companyLogo || state.hrCompanyLogo;
  state.hrCompanyBanner = config.companyBanner || state.hrCompanyBanner;
  state.hrCompanyProfile = { ...config.profile };
  state.hrCompanyIdentityItems = config.identityItems;
  state.hrCompanyShowcaseCards = config.companyShowcaseCards || [];
  state.hrDetailCardbox = { ...config.detailCardbox };
  state.hrCardboxSettings = config.cardbox;
  state.hrCardboxOrder = Array.isArray(config.cardboxOrder) ? config.cardboxOrder.slice() : [];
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
  closeApplicantModal();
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
  renderQuestionInto('' /* no prefix for main view */);
}

function renderApplicantModalQuestion() {
  renderApplicantModalSlide();
}

function renderQuestionInto(prefix) {
  const p = getPreset(state.activePresetKey);
  const qList = p.questions;
  const idx = state.currentStepIndex;
  const q = qList[idx];
  if (!q) return;

  const formCategory = document.getElementById('form-category-label');
  if (formCategory) formCategory.textContent = p.categoryLabel;

  const catTag = document.getElementById(`${prefix}q-category-tag`);
  const counterTag = document.getElementById(`${prefix}q-counter-tag`);
  const headline = document.getElementById(`${prefix}q-headline-text`);
  const subtitle = document.getElementById(`${prefix}q-subtitle-text`);

  if (catTag) catTag.textContent = q.category;
  if (counterTag) counterTag.textContent = t('form.questionCounter', { current: idx + 1, total: qList.length });
  if (headline) headline.textContent = q.required ? `${q.title} *` : q.title;
  if (subtitle) subtitle.textContent = q.subtitle;

  const bodyElem = document.getElementById(`${prefix}q-interactive-body`);
  if (!bodyElem) return;

  let bodyHtml = '';
  const requiredAttr = q.required ? ' required aria-required="true"' : '';
  const autofillChip = getCvAutofillChip(q);

  if (q.type === 'text' || q.type === 'tel') {
    const val = state.userResponses[q.id] !== undefined ? state.userResponses[q.id] : q.defaultValue;
    bodyHtml = `
      <div>
        <input type="${q.type}"
               id="${prefix}large-input-field"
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
        <textarea id="${prefix}large-textarea-field" rows="4"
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
        <input type="date" id="${prefix}large-date-field" value="${escapeHtml(val)}"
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
        <input type="file" id="${prefix}large-file-input" onchange="handleFileInput('${q.id}', this.files[0])" class="file-input-native">
        <input type="url" placeholder="${escapeHtml(q.placeholder)}" value="${escapeHtml(linkValue)}"
               oninput="handleDocLinkInput('${q.id}', this.value)" class="large-open-input doc-link-input">
        <p id="${prefix}file-link-label" class="file-name-label">${escapeHtml(currentLabel)}</p>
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

  // Render CV match panel for both main and modal
  const cvMatchPanel = document.getElementById(`${prefix}cv-match-panel`);
  if (cvMatchPanel) {
    renderCvMatchPanel(prefix);
  }

  if (!prefix) {
    renderCandidatePortal();
  }

  const questionKey = `${state.activePresetKey}:${idx}`;
  const card = document.getElementById(`${prefix}active-question-card`);
  if (card && lastRenderedQuestionKey !== questionKey) {
    card.classList.remove('animate-question-in');
    void card.offsetWidth;
    card.classList.add('animate-question-in');
  }
  lastRenderedQuestionKey = questionKey;

  updateFloatingDock(prefix);

  setTimeout(() => {
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.hr-builder-grid')) return;
    const inp = document.getElementById(`${prefix}large-input-field`) || document.getElementById(`${prefix}large-textarea-field`) || document.getElementById(`${prefix}large-date-field`);
    if (inp) inp.focus({ preventScroll: true });
  }, 80);
}

// --- Applicant modal slide rendering (single candidate pathway: 5 questions per slide) ---

function getApplicantModalQuestions() {
  const p = getPreset(state.activePresetKey);
  const questions = [...(p.questions || [])];
  if (state.activePresetKey === 'recruit') {
    const cvIdx = questions.findIndex((q) => q && q.id === 'recruit_cv');
    if (cvIdx > 0) {
      const cv = questions.splice(cvIdx, 1)[0];
      questions.unshift(cv);
    }
  }
  return questions.filter(Boolean);
}

function getApplicantModalSlides() {
  const questions = getApplicantModalQuestions();
  const slides = [];
  for (let i = 0; i < questions.length; i += 5) slides.push(questions.slice(i, i + 5));
  return slides;
}

function buildApplicantQuestionBodyHtml(q) {
  const id = q.id;
  const requiredAttr = q.required ? ' required aria-required="true"' : '';
  const autofillChip = getCvAutofillChip(q);
  let bodyHtml = '';
  let val = state.userResponses[id] !== undefined ? state.userResponses[id] : '';
  // Safety net: always render the experience field through the 4-stage formatter so
  // no raw/glued text can reach the textarea, regardless of how state was filled.
  if (id === 'recruit_experience' && typeof cvFormatExperience === 'function' && val) {
    try { val = cvFormatExperience(val); } catch (_) {}
  }
  const currentLabel = val ? (val.url || val.name) : t('form.noDocument');
  const linkValue = val && val.kind === 'link' ? val.url : '';
  const coverHint = id === 'recruit_cover_letter' ? `<p class="file-drop-hint" data-i18n="hr.coverLetterUploadHint">${escapeHtml(t('hr.coverLetterUploadHint'))}</p>` : '';

  if (q.type === 'text' || q.type === 'tel') {
    bodyHtml = `<div><input type="${q.type}" id="applicant-${id}-input-field" value="${escapeHtml(val)}" placeholder="${escapeHtml(q.placeholder)}" oninput="state.userResponses['${id}'] = this.value" class="large-open-input"${requiredAttr}>${autofillChip}</div>`;
  } else if (q.type === 'textarea') {
    bodyHtml = `<div><textarea id="applicant-${id}-textarea-field" rows="4" placeholder="${escapeHtml(q.placeholder)}" oninput="state.userResponses['${id}'] = this.value" class="large-open-input large-textarea"${requiredAttr}>${escapeHtml(val)}</textarea>${autofillChip}</div>`;
  } else if (q.type === 'date') {
    bodyHtml = `<div><input type="date" id="applicant-${id}-date-field" value="${escapeHtml(val)}" onchange="state.userResponses['${id}'] = this.value" class="large-open-input date-input"${requiredAttr}>${autofillChip}</div>`;
  } else if (q.type === 'rating') {
    const selected = state.userResponses[id] !== undefined ? state.userResponses[id] : undefined;
    bodyHtml = `<div class="rating-stars">${[1, 2, 3, 4, 5].map((n) => `<button type="button" onclick="selectRating('${id}', ${n})" class="rating-star ${selected >= n ? 'active' : ''}">\u2605</button>`).join('')}<span class="rating-caption">${selected ? `${escapeHtml(selected)} / 5` : escapeHtml(t('form.ratingSelect'))}</span></div>`;
  } else if (q.type === 'file') {
    bodyHtml = `<div class="file-input-row ${id === 'recruit_cover_letter' ? 'cover-letter-upload' : ''}"><input type="file" id="applicant-${id}-file-input" onchange="handleFileInput('${id}', this.files[0])" class="file-input-native"><input type="url" placeholder="${escapeHtml(q.placeholder)}" value="${escapeHtml(linkValue)}" oninput="handleDocLinkInput('${id}', this.value)" class="large-open-input doc-link-input"><p id="applicant-${id}-file-link-label" class="file-name-label">${escapeHtml(currentLabel)}</p>${coverHint}</div>`;
  } else if (q.type === 'choice') {
    const selectedIdx = state.userResponses[id] !== undefined ? state.userResponses[id] : undefined;
    const isMultiCol = q.options.length > 2;
    bodyHtml = `<div class="choice-tile-grid ${isMultiCol ? 'multi-col' : ''}">${q.options.map((opt, oIdx) => `<div onclick="selectOptionTile('${id}', ${oIdx})" class="choice-tile ${selectedIdx === oIdx ? 'selected' : ''}"><div class="flex items-center gap-3"><span class="hotkey-badge">${escapeHtml(opt.hotkey)}</span><div><span class="text-sm font-extrabold" style="color: var(--text-headline)">${escapeHtml(opt.icon)} ${escapeHtml(opt.title)}</span><span class="text-xs text-slate-500" style="color: var(--text-muted)">${escapeHtml(opt.desc)}</span></div></div><span class="text-sm font-black" style="color: var(--accent-color)">${selectedIdx === oIdx ? '\u2713' : ''}</span></div>`).join('')}</div>`;
  }
  return bodyHtml;
}

function cleanApplicantCategory(category) {
  return String(category == null ? '' : category).replace(/^\s*\d+\s*[•·.\-–—:)]*\s*/, '').trim();
}

function renderApplicantModalSlide() {
  const m = document.getElementById('applicant-modal');
  if (!m || m.classList.contains('hidden')) return;
  const slides = getApplicantModalSlides();
  if (!slides.length) return;
  let slideIdx = Math.max(0, Math.min(state.applicantModalSlideIndex || 0, slides.length - 1));
  state.applicantModalSlideIndex = slideIdx;
  const chunk = slides[slideIdx];
  const totalQuestions = getApplicantModalQuestions().length;
  const container = document.getElementById('applicant-slide-container');
  if (!container) return;
  renderHrDetailCardbox();

  const catTag = document.getElementById('applicant-q-category-tag');
  if (catTag) catTag.textContent = chunk[0] ? cleanApplicantCategory(chunk[0].category) : '';

  let html = '';
  let globalNo = slideIdx * 5 + 1;
  chunk.forEach((q) => {
    const requiredMark = q.required ? ' *' : '';
    html += `
      <div class="applicant-question-block" id="applicant-q-block-${escapeHtml(q.id)}">
        <div class="applicant-question-head">
          <span class="applicant-q-number">${globalNo}</span>
          <span class="applicant-q-category">${escapeHtml(cleanApplicantCategory(q.category))}</span>
        </div>
        <h3 class="question-headline">${escapeHtml(q.title)}${requiredMark}</h3>
        <p class="question-subtitle">${escapeHtml(q.subtitle)}</p>
        <div class="applicant-q-body" id="applicant-q-body-${escapeHtml(q.id)}">${buildApplicantQuestionBodyHtml(q)}</div>
      </div>`;
    globalNo += 1;
  });
  container.innerHTML = html;
  const isLastSlide = slideIdx >= slides.length - 1;
  if (isLastSlide) {
    renderCvMatchPanel('applicant-');
  } else {
    const applicantPanel = document.getElementById('applicant-cv-match-panel');
    if (applicantPanel) { applicantPanel.classList.add('hidden'); applicantPanel.innerHTML = ''; }
  }
  updateApplicantModalNav(slides.length, slideIdx, totalQuestions);

  setTimeout(() => {
    const firstInput = container.querySelector('input, textarea, select, button');
    if (firstInput) firstInput.focus({ preventScroll: true });
  }, 80);
}

function updateApplicantModalNav(totalSlides, slideIdx, totalQuestions) {
  const prevBtn = document.getElementById('applicant-question-btn-prev');
  const nextBtn = document.getElementById('applicant-question-btn-next');
  const finishBtn = document.getElementById('applicant-question-btn-finish');
  const indicator = document.getElementById('applicant-slide-indicator');
  const counter = document.getElementById('applicant-slide-counter');
  const isLast = slideIdx >= totalSlides - 1;
  const start = slideIdx * 5 + 1;
  const end = Math.min((slideIdx + 1) * 5, totalQuestions);

  if (prevBtn) {
    prevBtn.disabled = slideIdx === 0;
    prevBtn.className = slideIdx === 0 ? 'dock-btn dock-btn-secondary cursor-not-allowed' : 'dock-btn dock-btn-secondary cursor-pointer';
  }
  if (nextBtn) nextBtn.classList.toggle('hidden', isLast);
  if (finishBtn) finishBtn.classList.toggle('hidden', !isLast);
  if (indicator) indicator.textContent = `Slide ${slideIdx + 1} of ${totalSlides}`;
  if (counter) counter.textContent = `Pertanyaan ${start}\u2013${end} dari ${totalQuestions}`;
}

function resetApplicantModalScroll() {
  const ids = ['applicant-modal-body', 'applicant-slide-container'];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollTop = 0;
  });
  const m = document.getElementById('applicant-modal');
  if (m) {
    m.scrollTop = 0;
    const card = m.querySelector('.applicant-modal-card');
    if (card) card.scrollTop = 0;
  }
  window.scrollTo(0, 0);
}

function applyApplicantSlideScrollReset() {
  resetApplicantModalScroll();
  requestAnimationFrame(resetApplicantModalScroll);
  setTimeout(resetApplicantModalScroll, 160);
}

function applicantModalNextSlide() {
  const slides = getApplicantModalSlides();
  const slideIdx = state.applicantModalSlideIndex || 0;
  if (slideIdx >= slides.length - 1) {
    finishApplicantApplication();
    return;
  }
  const chunk = slides[slideIdx];
  if (state.activePresetKey === 'recruit' && !state.isSimulation) {
    const invalid = chunk.find((q) => q && !isQuestionAnswerValid(q));
    if (invalid) {
      showToast(invalid.id === 'recruit_cv' ? t('toast.cvRequired') : t('toast.required'));
      return;
    }
  }
  state.applicantModalSlideIndex = slideIdx + 1;
  renderApplicantModalSlide();
  applyApplicantSlideScrollReset();
}

function applicantModalPrevSlide() {
  const slideIdx = state.applicantModalSlideIndex || 0;
  if (slideIdx > 0) {
    state.applicantModalSlideIndex = slideIdx - 1;
    renderApplicantModalSlide();
    applyApplicantSlideScrollReset();
  }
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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (isModalOpen) renderApplicantModalQuestion();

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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (isModalOpen) renderApplicantModalQuestion();
  advanceTimer = setTimeout(() => {
    advanceTimer = null;
    nextStepQuestion();
  }, 320);
}

function _cvUploadEnsureRoot() {
  let root = document.getElementById('cv-upload-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'cv-upload-root';
    document.body.appendChild(root);
  }
  return root;
}

function showCvUploadProgress(fileName) {
  const root = _cvUploadEnsureRoot();
  let el = document.getElementById('cv-upload-progress');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cv-upload-progress';
    el.className = 'cv-upload-progress';
    el.innerHTML = `<span class="cv-upload-progress-file">${escapeHtml(fileName || '')}</span><div class="cv-upload-progress-bar"><div class="cv-upload-progress-fill"></div></div><span class="cv-upload-progress-label">0%</span>`;
    root.appendChild(el);
  }
  return el;
}

function setCvUploadProgress(percent) {
  const el = document.getElementById('cv-upload-progress');
  if (!el) return;
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const fill = el.querySelector('.cv-upload-progress-fill');
  const label = el.querySelector('.cv-upload-progress-label');
  if (fill) fill.style.width = p + '%';
  if (label) label.textContent = p + '%';
}

function hideCvUploadProgress() {
  const el = document.getElementById('cv-upload-progress');
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

function dismissCvUploadSuccess() {
  const el = document.getElementById('cv-upload-success');
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

function showCvUploadSuccess(fileName) {
  const root = _cvUploadEnsureRoot();
  dismissCvUploadSuccess();
  const el = document.createElement('div');
  el.id = 'cv-upload-success';
  el.className = 'cv-upload-success';
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="cv-upload-success-icon">\u2713</span>
    <div class="cv-upload-success-body">
      <div class="cv-upload-success-title">CV berhasil terupload</div>
      <div class="cv-upload-success-file">${escapeHtml(fileName || '')}</div>
    </div>
    <button type="button" class="cv-upload-success-close" aria-label="Tutup" onclick="dismissCvUploadSuccess()">\u00D7</button>`;
  root.appendChild(el);
  clearTimeout(el._t);
  el._t = setTimeout(() => { dismissCvUploadSuccess(); }, 5000);
}

function runCvUploadProgress(fileName) {
  return new Promise((resolve) => {
    showCvUploadProgress(fileName);
    setCvUploadProgress(0);
    let p = 0;
    const step = () => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        setCvUploadProgress(100);
        setTimeout(() => {
          hideCvUploadProgress();
          showCvUploadSuccess(fileName);
          resolve();
        }, 220);
        return;
      }
      setCvUploadProgress(p);
      setTimeout(step, 90);
    };
    setTimeout(step, 60);
  });
}

async function handleFileInput(qId, file) {
  if (!file) return;
  try { clearAdvanceTimer(); } catch (_) {}
  try { state.userResponses[qId] = { kind: 'upload', name: file.name, size: file.size, type: file.type, url: '', driveFileId: '' }; } catch (_) {}
  if (qId === 'recruit_cv') {
    state.cvParse = null;
    // Clear previous CV auto-fill fields so new CV can overwrite
    const cvAutoFillFields = ['recruit_name', 'recruit_email', 'recruit_wa', 'recruit_domisili', 'recruit_education', 'recruit_experience', 'recruit_skills'];
    for (const field of cvAutoFillFields) {
      delete state.userResponses[field];
    }
  }
  try { renderCurrentQuestion(); } catch (e) { console.warn('renderCurrentQuestion before CV parse failed', e); }
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (isModalOpen) {
    try { renderApplicantModalQuestion(); } catch (e) { console.warn('renderApplicantModalQuestion before CV parse failed', e); }
  }

  if (qId !== 'recruit_cv') {
    if (hasGoogleAccount()) {
      uploadFileToHrDriveFolder(file).then((uploaded) => {
        if (uploaded && uploaded.url) {
          const cur = state.userResponses[qId];
          if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
        }
      }).catch((err) => console.warn('Drive upload skipped', err));
    }
    return;
  }

  // CV flow: parse + modal first, Drive upload in background (no blocking OAuth popup)
  if (hasGoogleAccount()) {
    uploadFileToHrDriveFolder(file).then((uploaded) => {
      if (uploaded && uploaded.url) {
        const cur = state.userResponses[qId];
        if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
      }
    }).catch((err) => console.warn('Drive upload skipped', err));
  }

  await runCvUploadProgress(file.name);
  const canAutofill = typeof hasHrCapability === 'function' ? hasHrCapability('pro') : false;
  if (!canAutofill) {
    try { renderCurrentQuestion(); } catch (_) {}
    const isModalOpenFree = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
    if (isModalOpenFree) { try { renderApplicantModalQuestion(); } catch (_) {} }
    return;
  }
  const req = typeof currentHrRequirement === 'function' ? currentHrRequirement() : {};
  const baseCv = {
    text: '', filled: [], matched: [], missing: [], score: 0,
    level: typeof t === 'function' ? t('cv.statusLow') : 'Low', status: 'low', role: req.position || '',
    requirement: req, profile: {}, fileName: file.name, readable: false,
    match: { matched: [], missing: [], score: 0, status: 'low', statusLabel: typeof t === 'function' ? t('cv.statusLow') : 'Low' },
    extracted: { name:'', email:'', phone:'', education:'', experience:'' },
    detected: [], missingExtract: ['name','email','phone','education','experience'], reason: 'loading'
  };

  try {
    state.cvParse = { ...baseCv };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill, loading: true }); } catch (e) { console.error('openCvParseModal loading failed', e); }
    try { showToast(t('toast.pdfReading')); } catch (_) {}

    let result = { text: '', readable: false, reason: 'unreadable' };
    try {
      if (typeof CvParser !== 'undefined' && CvParser && typeof CvParser.extractText === 'function') result = await CvParser.extractText(file);
    } catch (e) { console.warn('CvParser.extractText failed', e); result = { text: '', readable: false, reason: 'error' }; }

    if (result && result.readable && result.text) {
      let profile = {};
      try { profile = CvParser.parseProfileWithFallback(result.text) || {}; } catch (e) { console.warn('parseProfile failed', e); }
      let match = baseCv.match;
      try { match = HrMatcher.evaluate(result.text, req); } catch (e) { console.warn('HrMatcher.evaluate failed', e); }
      const extracted = {
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        education: profile.education || '',
        experience: profile.lastExperience || (profile.years ? `${profile.years}+ ${typeof t==='function'?t('cv.yearsUnit'):'years'}` : '')
      };
      const keys = ['name','email','phone','education','experience'];
      const detected = keys.filter((k) => String(extracted[k] || '').trim());
      const missingExtract = keys.filter((k) => !String(extracted[k] || '').trim());
      state.cvParse = {
        text: String(result.text || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(), filled: [], matched: match.matched || [], missing: match.missing || [],
        score: Number(match.score) || 0, level: match.statusLabel || baseCv.level, status: match.status || 'low', role: req.position || '',
        requirement: req, profile, match, fileName: file.name, readable: true,
        extracted, detected, missingExtract
      };
      try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal readable failed', e); }
    } else {
      state.cvParse = { ...baseCv, reason: (result && result.reason) || 'unreadable', readable: false };
      try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal unreadable failed', e); }
      try { showToast(result && result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable')); } catch (_) {}
    }
  } catch (err) {
    console.error('CV upload flow failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); alert((typeof t==='function'?t('toast.pdfError'):'Failed to read CV') + ' (modal blocked)'); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}

function handleDocLinkInput(qId, value) {
  state.userResponses[qId] = { kind: 'link', name: '', size: 0, type: 'url', url: value };
  if (qId === 'recruit_cv') {
    state.cvParse = null;
    // Clear previous CV auto-fill fields so new CV can overwrite
    const cvAutoFillFields = ['recruit_name', 'recruit_email', 'recruit_wa', 'recruit_domisili', 'recruit_education', 'recruit_experience', 'recruit_skills'];
    for (const field of cvAutoFillFields) {
      delete state.userResponses[field];
    }
  }
  const label = document.getElementById('file-link-label');
  if (label) label.textContent = value ? t('form.linkPrefix', { value }) : t('form.noDocument');
  const modalLabel = document.getElementById('applicant-' + qId + '-file-link-label') || document.getElementById('applicant-file-link-label');
  if (modalLabel) modalLabel.textContent = value ? t('form.linkPrefix', { value }) : t('form.noDocument');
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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (state.view !== 'form' && !isModalOpen) return;
  clearAdvanceTimer();
  const modal = document.getElementById('applicant-modal');
  const modalVisible = modal && !modal.classList.contains('hidden');
  if (modalVisible) {
    applicantModalNextSlide();
    return;
  }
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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (state.view !== 'form' && !isModalOpen) return;
  clearAdvanceTimer();
  triggerFormSubmissionSuccess();
}

function prevStepQuestion() {
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (state.view !== 'form' && !isModalOpen) return;
  clearAdvanceTimer();
  const modal = document.getElementById('applicant-modal');
  const modalVisible = modal && !modal.classList.contains('hidden');
  if (modalVisible) {
    applicantModalPrevSlide();
    return;
  }
  if (state.currentStepIndex > 0) {
    state.currentStepIndex--;
    renderCurrentQuestion();
    return;
  }
}

function updateFloatingDock(prefix = '') {
  const p = getPreset(state.activePresetKey);
  const total = Math.max(p.questions.length, 1);
  const idx = Math.max(0, state.currentStepIndex);
  const percent = Math.round(((idx + 1) / total) * 100);

  const prevBtn = document.getElementById(`${prefix}question-btn-prev`);
  const nextBtn = document.getElementById(`${prefix}question-btn-next`);
  const nextLabel = document.getElementById(`${prefix}question-next-label`);
  const finishBtn = document.getElementById(`${prefix}question-btn-finish`);
  const progressBar = document.getElementById(`${prefix}question-progress-bar`);
  const percentText = document.getElementById(`${prefix}question-percent-text`);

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
      ts: 'Timestamp', name: 'Nama Pelamar', email: 'Email', wa: 'No. Telepon', domicile: 'Domisili', position: 'Posisi Dilamar', company: 'Perusahaan',
      selection: 'Status Seleksi', cvMatchStatus: 'Status Kecocokan', cvScore: 'Skor Kecocokan (%)', cvFile: 'Link/Nama CV', cvLink: 'Link CV', coverLink: 'Link Surat Lamaran', hrEmail: 'Email HR',
      screeningAnswer: 'Jawaban Screening', advScreening: 'Screening Lanjutan', selectionNote: 'Catatan Seleksi', matchLevel: 'Status Kecocokan', matchNote: 'Catatan Kecocokan',
      education: 'Pendidikan/Jurusan', experience: 'Perkiraan Pengalaman (Tahun)', skills: 'Keahlian', salary: 'Harapan Gaji', notice: 'Notice Period', benefit: 'Benefit',
      cvStrengths: 'Keunggulan Utama', cvNotes: 'Catatan Evaluasi', cvDetail: 'Analisis Detail (Business)', cvMatchedKeywords: 'Kata kunci cocok', businessOnly: '(Tersedia di Paket Business)'
    },
    en: {
      tabRecap: 'Candidate Recap', tabScreening: 'Screening', tabDetail: 'Applicant Details',
      ts: 'Timestamp', name: 'Applicant Name', email: 'Email', wa: 'Phone Number', domicile: 'Location', position: 'Applied Position', company: 'Company',
      selection: 'Selection Status', cvMatchStatus: 'Match Status', cvScore: 'Match Score (%)', cvFile: 'CV Link/Name', cvLink: 'CV Link', coverLink: 'Cover Letter Link', hrEmail: 'HR Email',
      screeningAnswer: 'Screening Answer', advScreening: 'Advanced Screening', selectionNote: 'Selection Note', matchLevel: 'Match Status', matchNote: 'Match Notes',
      education: 'Education/Major', experience: 'Estimated Experience (Years)', skills: 'Skills', salary: 'Salary Expectation', notice: 'Notice Period', benefit: 'Benefits',
      cvStrengths: 'Key Strengths', cvNotes: 'Evaluation Notes', cvDetail: 'Detailed Analysis (Business)', cvMatchedKeywords: 'Matched keywords', businessOnly: '(Available in Business plan)'
    },
    zh: {
      tabRecap: '\u5019\u9009\u4EBA\u6C47\u603B', tabScreening: '\u7B5B\u9009', tabDetail: '\u7533\u8BF7\u4EBA\u8BE6\u60C5',
      ts: '\u65F6\u95F4\u6233', name: '\u7533\u8BF7\u4EBA\u59D3\u540D', email: '\u90AE\u7BB1', wa: '\u7535\u8BDD\u53F7\u7801', domicile: '\u73B0\u5C45\u5730', position: '\u7533\u8BF7\u804C\u4F4D', company: '\u516C\u53F8',
      selection: '\u9009\u62D4\u72B6\u6001', cvMatchStatus: '\u5339\u914D\u72B6\u6001', cvScore: '\u5339\u914D\u5206\u6570(%)', cvFile: 'CV\u94FE\u63A5/\u6587\u4EF6\u540D', cvLink: '\u7B80\u5386\u94FE\u63A5', coverLink: '\u6C42\u804C\u4FE1\u94FE\u63A5', hrEmail: 'HR \u90AE\u7BB1',
      screeningAnswer: '\u7B5B\u9009\u56DE\u7B54', advScreening: '\u8FDB\u9636\u7B5B\u9009', selectionNote: '\u9009\u62D4\u5907\u6CE8', matchLevel: '\u5339\u914D\u72B6\u6001', matchNote: '\u5339\u914D\u8BF4\u660E',
      education: '\u6559\u80B2/\u4E13\u4E1A', experience: '\u9884\u4F30\u7ECF\u9A8C(\u5E74)', skills: '\u6280\u80FD', salary: '\u671F\u671B\u85AA\u8D44', notice: '\u5230\u5C97\u65F6\u95F4', benefit: '\u798F\u5229',
      cvStrengths: '\u4E3B\u8981\u4F18\u52BF', cvNotes: '\u8BC4\u4F30\u5907\u6CE8', cvDetail: '\u8BE6\u7EC6\u5206\u6790(Business)', cvMatchedKeywords: '\u5339\u914D\u5173\u952E\u8BCD', businessOnly: '(\u4EC5\u9650 Business \u5957\u9910)'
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
  const businessEnabled = hasHrCapability('business');
  const businessOnly = L.businessOnly || t('hr.businessOnlyValue');
  const cvLevel = cvMatch ? cvMatch.statusLabel : (state.cvParse ? state.cvParse.level : '');
  const cvScoreValue = cvMatch ? cvMatch.score : (state.cvParse ? state.cvParse.score : 0);
  const cvScore = businessEnabled ? cvScoreValue : (cvMatch || state.cvParse ? businessOnly : '');
  const cvMatched = cvMatch && Array.isArray(cvMatch.matched) ? cvMatch.matched.join(' | ') : (state.cvParse && Array.isArray(state.cvParse.matched) ? state.cvParse.matched.join(' | ') : '');
  const cvAnalysisSummary = cvAnalysis ? String(cvAnalysis.summary || '') : '';
  const cvStrengths = cvAnalysis && Array.isArray(cvAnalysis.strengths) ? cvAnalysis.strengths.join(' | ') : '';
  const cvNotes = cvAnalysis && Array.isArray(cvAnalysis.notes) ? cvAnalysis.notes.join(' | ') : '';
  const cvDetailAnalysis = businessEnabled ? [cvAnalysisSummary, cvMatched ? `${L.cvMatchedKeywords || 'Matched'}: ${cvMatched}` : '', cvNotes].filter(Boolean).join(' | ') : (cvMatch || state.cvParse ? businessOnly : '');
  const customColumns = customAnswers.map((item) => item.label);
  const customRow = customAnswers.map((item) => item.display);
  const name = answer('recruit_name');
  const email = answer('recruit_email');
  const selectionStatus = state.hrSelectionStatus || '';
  const benefit = String(currentHrRequirement().benefit || '').trim();
  return [
    {
      key: 'candidate_recap',
      name: L.tabRecap,
      outputLanguage,
      columns: [L.ts, L.name, L.email, L.wa, L.position, L.education, L.experience, L.cvFile, L.cvMatchStatus, L.cvStrengths, L.cvNotes, L.cvScore, L.cvDetail, L.selection, L.hrEmail],
      rows: [[
        timestamp, name, email, answer('recruit_wa'),
        currentHrRequirement().position || '', answer('recruit_education'), answer('recruit_experience'),
        docValue(cv), cvLevel, cvStrengths, cvNotes, cvScore, cvDetailAnalysis, selectionStatus, state.googleEmail
      ]]
    },
    {
      key: 'screening',
      name: L.tabScreening,
      outputLanguage,
      columns: [
        L.ts, L.name, L.email, L.screeningAnswer,
        ...(businessEnabled ? [L.advScreening, L.selectionNote] : []),
        L.matchLevel, L.cvStrengths, L.cvNotes, L.cvScore, L.cvDetail, L.selection, ...customColumns
      ],
      rows: [[
        timestamp, name, email, answer('recruit_screening'),
        ...(businessEnabled ? [answer('recruit_screening_detail'), answer('recruit_selection_note')] : []),
        cvLevel, cvStrengths, cvNotes, cvScore, cvDetailAnalysis, selectionStatus, ...customRow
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
      autofilled: state.cvParse.filled,
      fileName: state.cvParse.fileName || '',
      fileType: state.cvParse.fileType || '',
      parsedChars: String(state.cvParse.text || '').length,
      summary: (state.cvParse.analysis && state.cvParse.analysis.summary) ? state.cvParse.analysis.summary : ''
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
  const hasWebhook = Boolean(webhookUrl && String(webhookUrl).trim());
  const isPublicRecruit = Boolean(payload && payload.action === 'submit' && payload.preset === 'recruit' && isPublicApplicantMode());

  if (isPublicRecruit) {
    if (hasWebhook) return sendToGoogleSheetWebhook(payload, webhookUrl);
    if (hasDirect) {
      try {
        try { await ensureGoogleAccessToken(false); } catch (_) { await ensureGoogleAccessToken(true); }
        return await appendRecruitmentRowsToGoogleSheet(payload);
      } catch (err) {
        const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
        const detail = err && err.detail ? ` ${err.detail}` : '';
        return { ok: false, simulated: false, status: err && err.status, message: t('sync.publicNoWebhook') + ' ' + ((err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg + detail) };
      }
    }
    if (hasGoogleAccount()) {
      try {
        try { await ensureGoogleAccessToken(false); } catch (_) { await ensureGoogleAccessToken(true); }
        return await appendRecruitmentRowsToGoogleSheet(payload);
      } catch (err) {
        const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
        const detail = err && err.detail ? ` ${err.detail}` : '';
        return { ok: false, simulated: false, status: err && err.status, message: t('sync.publicNoWebhook') + ' ' + ((err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg + detail) };
      }
    }
    return { ok: false, simulated: false, message: t('sync.publicNoWebhook') };
  }

  if (hasDirect && payload && payload.action === 'submit' && payload.preset === 'recruit') {
    try {
      try { await ensureGoogleAccessToken(false); } catch (_) { await ensureGoogleAccessToken(true); }
      return await appendRecruitmentRowsToGoogleSheet(payload);
    } catch (err) {
      if (hasWebhook) {
        try { return await sendToGoogleSheetWebhook(payload, webhookUrl); } catch (_) {}
      }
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
      if (hasWebhook) {
        try { return await sendToGoogleSheetWebhook(payload, webhookUrl); } catch (_) {}
      }
      const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
      return { ok: false, simulated: false, status: err && err.status, message: (err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg };
    }
  }
  if (!hasWebhook) {
    if (payload && payload.action === 'submit' && payload.preset === 'recruit' && hasGoogleAccount()) {
      try {
        try { await ensureGoogleAccessToken(false); } catch (_) { await ensureGoogleAccessToken(true); }
        return await appendRecruitmentRowsToGoogleSheet(payload);
      } catch (err) {
        const authMsg = (err && (err.status === 401 || err.status === 403)) ? ` ${t('sync.sendAuthHint')}` : '';
        const detail = err && err.detail ? ` ${err.detail}` : '';
        return { ok: false, simulated: false, status: err && err.status, message: (err && err.status ? t('sync.sendHttpError', { status: err.status }) : t('sync.sendUnreachable')) + authMsg + detail };
      }
    }
    return { ok: false, simulated: true, message: t('sync.sendSimulated') };
  }
  return sendToGoogleSheetWebhook(payload, webhookUrl);
}

async function sendToGoogleSheetWebhook(payload, webhookUrl) {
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
  const isModalOpen = state.hrActiveSide === 'b' && state.activePresetKey === 'recruit' && !isPublicApplicantMode();
  if (state.view !== 'form' && !isModalOpen) return;
  clearAdvanceTimer();
  const p = getPreset(state.activePresetKey);
  if (state.activePresetKey === 'recruit' && !state.isSimulation) {
    const invalidIndex = p.questions.findIndex((item) => !isQuestionAnswerValid(item));
    if (invalidIndex >= 0) {
      state.currentStepIndex = invalidIndex;
      if (isPublicApplicantMode()) {
        const invalidQuestion = p.questions[invalidIndex];
        const modalIndex = getApplicantModalQuestions().findIndex((item) => item && item.id === invalidQuestion.id);
        const slideIndex = modalIndex >= 0 ? Math.floor(modalIndex / 5) : 0;
        openApplicantModal();
        state.applicantModalSlideIndex = slideIndex;
        renderApplicantModalSlide();
        applyApplicantSlideScrollReset();
      } else {
        renderCurrentQuestion();
      }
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
      matchStatus: hasHrCapability('pro') && state.cvParse && state.cvParse.match ? state.cvParse.match.status : (state.cvParse && state.cvParse.score >= 70 ? 'high' : state.cvParse && state.cvParse.score >= 40 ? 'medium' : 'low'),
      score: hasHrCapability('pro') && state.cvParse ? (state.cvParse.match ? state.cvParse.match.score : state.cvParse.score) : 0,
      strengths: hasHrCapability('pro') && state.cvParse && state.cvParse.analysis ? (state.cvParse.analysis.strengths || []).join(' | ') : '',
      notes: hasHrCapability('pro') && state.cvParse && state.cvParse.analysis ? (state.cvParse.analysis.notes || []).join(' | ') : '',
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
  const portalUrl = state.activePresetKey === 'recruit' ? getHrApplicantLink() : '';
  const portalReady = portalUrl && hasGoogleAccount();

  const renderSummary = (syncLabel) => {
    if (!summaryText) return;
    const rows = [
      [t('success.labelRespondent'), nameVal || '-'],
      [t('success.labelForm'), p.companyName || '-']
    ];
    if (state.activePresetKey === 'recruit') {
      if (hasHrCapability('pro')) rows.push([t('portal.matchLabel'), state.cvParse ? state.cvParse.level : t('cv.levelLow')]);
      rows.push([t('hr.statusLabel'), hrStatusLabel(state.hrSelectionStatus)]);
    }
    rows.push([t('success.labelSync'), syncLabel]);
    summaryText.innerHTML = rows.map(([k,v]) => `<span class="summary-row"><span class="summary-key">${escapeHtml(k)}</span><span class="summary-val">${escapeHtml(String(v || '-'))}</span></span>`).join('');
  };

  renderSummary(t('success.sendingShort'));
  if (statusText) { statusText.textContent = t('success.sending'); statusText.classList.remove('sync-status-error'); }
  if (sheetStatusText) { sheetStatusText.textContent = ''; sheetStatusText.classList.add('hidden'); }
  if (applicantLinkText) {
    if (portalReady) {
      applicantLinkText.innerHTML = `<span class="summary-row"><span class="summary-key">${escapeHtml(t('success.labelLink'))}</span><span class="summary-val summary-val-link" title="${escapeHtml(portalUrl)}">${escapeHtml(compactUrl(portalUrl))}</span></span><span class="summary-link-actions"><button type="button" class="hr-cardbox-mini summary-copy-btn" onclick="copyTextToClipboard('${escapeHtml(portalUrl).replace(/'/g, "\\'")}', '${escapeHtml(t('toast.copied',{url:compactUrl(portalUrl)})).replace(/'/g, "\\'")}')">${escapeHtml(t('hr.finishingCopyLink'))}</button><a href="${escapeHtml(portalUrl)}" target="_blank" rel="noopener" class="hr-cardbox-mini summary-copy-btn">${escapeHtml(t('hr.openApplicantLink'))}</a></span>`;
      applicantLinkText.classList.remove('hidden');
    } else {
      applicantLinkText.innerHTML = '';
      applicantLinkText.classList.add('hidden');
    }
  }
  if (modal) modal.classList.remove('hidden');
  showToast(t('success.title'));

  let result = { ok: false, simulated: true, message: t('sync.sendSimulated') };
  try {
    const payload = buildSubmissionPayload();
    if (state.activePresetKey === 'recruit' && hasGoogleAccount()) {
      try { await ensureGoogleAccessToken(false); } catch (_) { await ensureGoogleAccessToken(true); }
      try { await ensureHrSheetProvisioned({ silent: true }); } catch (_) {}
      try {
        result = await appendRecruitmentRowsToGoogleSheet(buildSubmissionPayload());
      } catch (err) {
        console.error('HR direct sheet append failed', err);
        const msg = getHrSheetAppendMessage(err, t('sync.sendUnreachable'));
        if (state.webhookUrl && String(state.webhookUrl).trim()) {
          const wb = await sendToGoogleSheetWebhook(buildSubmissionPayload(), state.webhookUrl);
          result = wb.ok ? wb : { ok: false, simulated: false, status: err && err.status, message: msg };
        } else {
          result = { ok: false, simulated: false, status: err && err.status, message: msg };
        }
      }
    } else {
      result = await sendToGoogleSheet(payload, state.webhookUrl);
    }
  } catch (err) {
    console.error('Form submission failed', err);
    result = { ok: false, simulated: false, message: getHrSheetAppendMessage(err, t('sync.sendUnreachable')) };
  }
  const statusLabel = result.ok ? t('success.sent') : result.simulated ? t('success.simulated') : t('success.failed');
  renderSummary(statusLabel);
  const statusDetail = result.ok ? `${t('success.statusPrefix')}${statusLabel}` : (result.message || `${t('success.statusPrefix')}${statusLabel}`);
  if (statusText) {
    statusText.textContent = statusDetail;
    statusText.classList.toggle('sync-status-error', !result.ok);
  }
  if (sheetStatusText) { sheetStatusText.textContent = ''; sheetStatusText.classList.add('hidden'); }
  showToast(result.ok ? t('success.title') : (result.message || statusLabel));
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
    const activeModal = document.querySelector('.modal-overlay:not(.hidden)');
    if (e.key === 'Escape' && activeModal) {
      e.preventDefault();
      if (activeModal.id === 'hr-package-modal') { closeHrPackageModal(); return; }
      if (activeModal.id === 'hr-finishing-modal') { closeHrFinishingModal(); return; }
      if (activeModal.id === 'paste-link-modal') { closePasteModal(); return; }
      if (activeModal.id === 'hr-template-preview-modal') { closeHrTemplatePreviewModal(); return; }
      if (activeModal.id === 'payment-qris-modal') { closeQrisModal(); return; }
      if (activeModal.id === 'cv-parse-modal') { closeCvParseModal(); return; }
      if (activeModal.id === 'applicant-modal') { closeApplicantModal(); return; }
      if (activeModal.id === 'applicant-review-modal') { closeApplicantReviewModal(); return; }
      const closeBtn = activeModal.querySelector('.modal-close, [data-hr-package-close], [data-hr-finishing-close]');
      if (closeBtn) closeBtn.click();
      return;
    }
    if (activeModal) return;
    if (isPublicApplicantMode()) return;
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
  if (!m) return;
  state.pasteModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  m.classList.remove('hidden');
  renderSyncStatus();
  renderGoogleAuthUi();
  const card = m.querySelector('.modal-card');
  if (card) card.scrollTop = 0;
  requestAnimationFrame(() => { const b = m.querySelector('.modal-close'); if (b) b.focus({ preventScroll: true }); });
}

function closePasteModal() {
  const m = document.getElementById('paste-link-modal');
  if (!m || m.classList.contains('hidden')) return;
  m.classList.add('hidden');
  const f = state.pasteModalReturnFocus; state.pasteModalReturnFocus = null;
  if (f && document.contains(f)) f.focus({ preventScroll: true });
}

function openApplicantFromPortal() {
  // Ensure we're on the candidate portal side
  if (state.hrActiveSide !== 'b') {
    setHrActiveSide('b');
  }
  // Explicitly open the modal
  openApplicantModal();
}

function openApplicantModal() {
  const m = document.getElementById('applicant-modal');
  if (!m) return;
  m.classList.remove('hidden');
  document.body.classList.add('modal-open');
  state.applicantModalSlideIndex = 0;
  const card = m.querySelector('.applicant-modal-card');
  if (card) card.scrollTop = 0;
  renderApplicantModalSlide();
  requestAnimationFrame(() => { const b = m.querySelector('.modal-close'); if (b) b.focus({ preventScroll: true }); });
}

function closeApplicantModal() {
  const m = document.getElementById('applicant-modal');
  if (!m || m.classList.contains('hidden')) return;
  m.classList.add('hidden');
  document.body.classList.remove('modal-open');
  // Stay on candidate portal side (side 'b') - just close modal, don't switch views
  // The candidate portal remains visible in main view
}

// --- Applicant review modal (pre-submit confirmation) ---

function getApplicantReviewAnswerHtml(q) {
  const raw = state.userResponses[q.id];
  if (raw === undefined || raw === null) {
    return `<span class="applicant-review-empty">${t('form.reviewNotAnswered')}</span>`;
  }
  if (q.type === 'choice' && q.options && typeof raw === 'number') {
    const opt = q.options[raw];
    return opt ? `<span>${escapeHtml(opt.title)}</span>` : `<span>${escapeHtml(String(raw))}</span>`;
  }
  if (q.type === 'file') {
    if (typeof raw === 'object' && raw !== null) {
      if (raw.kind === 'upload') {
        return raw.name ? `<span class="applicant-review-file">${escapeHtml(raw.name)}</span>` : `<span class="applicant-review-empty">${t('form.reviewCvMissing')}</span>`;
      }
      if (raw.kind === 'link') {
        return raw.url ? `<a href="${escapeHtml(raw.url)}" target="_blank" rel="noopener" class="applicant-review-file">${escapeHtml(raw.url)}</a>` : `<span class="applicant-review-empty">${t('form.reviewCvMissing')}</span>`;
      }
    }
    return `<span class="applicant-review-empty">${t('form.reviewCvMissing')}</span>`;
  }
  if (typeof raw === 'object' && raw !== null) {
    return `<span>${escapeHtml(raw.url || raw.name || '')}</span>`;
  }
  return `<span>${escapeHtml(String(raw))}</span>`;
}

function openApplicantReviewModal() {
  const m = document.getElementById('applicant-review-modal');
  const a = document.getElementById('applicant-modal');
  if (!m) return;
  if (a) a.classList.add('hidden');
  const body = document.getElementById('applicant-review-body');
  if (!body) return;
  const questions = getApplicantModalQuestions();
  let html = `<div class="applicant-review-list">`;
  questions.forEach((q) => {
    const requiredMark = q.required ? ' *' : '';
    const answerHtml = getApplicantReviewAnswerHtml(q);
    const isEmpty = answerHtml.includes('applicant-review-empty');
    html += `
      <div class="applicant-review-item">
        <div class="applicant-review-item-head">
          <span class="applicant-review-item-label">${escapeHtml(q.title)}${requiredMark}</span>
          <span class="applicant-review-item-tag">${isEmpty ? t('form.reviewNotAnswered') : t('form.reviewAnswered')}</span>
        </div>
        <p class="applicant-review-item-sub">${escapeHtml(q.subtitle)}</p>
        <div class="applicant-review-item-value">${answerHtml}</div>
      </div>`;
  });
  html += `</div>`;
  body.innerHTML = html;
  m.classList.remove('hidden');
  document.body.classList.add('modal-open');
  const card = m.querySelector('.applicant-review-card');
  if (card) card.scrollTop = 0;
  requestAnimationFrame(() => { const b = m.querySelector('.modal-close'); if (b) b.focus({ preventScroll: true }); });
}

function closeApplicantReviewModal() {
  const m = document.getElementById('applicant-review-modal');
  if (!m || m.classList.contains('hidden')) return;
  m.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function reopenApplicantModal() {
  closeApplicantReviewModal();
  setTimeout(() => { openApplicantModal(); }, 60);
}

function submitApplicantReview() {
  closeApplicantReviewModal();
  finishApplicantApplication();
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

window.copyTextToClipboard = copyTextToClipboard;
