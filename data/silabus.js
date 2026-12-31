const COURSES = [
  {
    "id": "matdas",
    "name": "Matematika Dasar / Pengantar Matematika",
    "shortName": "Matematika Dasar",
    "code": "WT25-00001 / WT25-00009",
    "sks": 4,
    "cluster": "Sains Dasar",
    "cpmkStatus": "CPMK Siap",
    "icon": "sigma",
    "description": "Sistem bilangan real, fungsi, limit, kekontinuan, turunan, optimasi, serta integral tak tentu dan integral tentu.",
    "cpmk": [
      "CPMK-1: Memahami sistem bilangan real, pertidaksamaan, fungsi, grafik, serta komposisi dan invers fungsi.",
      "CPMK-2: Menganalisis limit fungsi, kekontinuan, dan sifat-sifat turunan fungsi satu peubah termasuk fungsi transenden.",
      "CPMK-3: Menerapkan turunan untuk garis singgung, laju terkait, optimasi, dan limit bentuk tak tentu (Aturan L'Hopital).",
      "CPMK-4: Menghitung integral tak tentu dan tentu menggunakan berbagai teknik pengintegralan serta aplikasinya untuk luas dan volume benda putar.",
      "CPMK-5: Menyelesaikan persamaan diferensial orde satu sederhana dan operasi dasar matriks/determinan."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Sistem Bilangan Real, Pertidaksamaan & Nilai Mutlak",
        "Pertemuan 2: Fungsi, Daerah Asal, Operasi & Komposisi Fungsi",
        "Pertemuan 3: Limit Fungsi Aljabar & Limit Trigonometri",
        "Pertemuan 4: Kekontinuan Fungsi & Asimtot",
        "Pertemuan 5: Definisi Turunan & Aturan Dasar Turunan",
        "Pertemuan 6: Aturan Rantai & Turunan Implisit",
        "Pertemuan 7: Aplikasi Turunan: Garis Singgung, Ekstrem & Optimasi",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Bentuk Tak Tentu & Aturan L'Hopital",
        "Pertemuan 10: Antiturunan & Integral Tak Tentu",
        "Pertemuan 11: Integral Tentu & Teorema Dasar Kalkulus",
        "Pertemuan 12: Teknik Pengintegralan: Substitusi & Parsial",
        "Pertemuan 13: Aplikasi Integral: Luas Daerah & Volume Benda Putar",
        "Pertemuan 14: Persamaan Diferensial Orde Satu Terpisah",
        "Pertemuan 15: Matriks, Determinan & Sistem Persamaan Linear",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Sistem Bilangan Real & Pertidaksamaan",
        "summary": "Untuk $a > 0$, pertidaksamaan nilai mutlak memenuhi $|x| < a \\iff -a < x < a$ dan $|x| > a \\iff x < -a$ atau $x > a$. Domain akar real $\\sqrt{g(x)}$ mensyaratkan $g(x) \\ge 0$.",
        "formulas": [
          "$|a + b| \\le |a| + |b|$ (Ketaksamaan Segitiga)",
          "$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$"
        ]
      },
      {
        "title": "Limit & Kekontinuan Fungsi",
        "summary": "Fungsi $f$ kontinu di $x = c$ apabila $f(c)$ terdefinisi, $\\lim_{x\\to c} f(x)$ ada, dan $\\lim_{x\\to c} f(x) = f(c)$.",
        "formulas": [
          "$\\lim_{x\\to 0}\\frac{\\sin ax}{bx} = \\frac{a}{b}$",
          "$\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$"
        ]
      },
      {
        "title": "Turunan, Optimasi, & Integral Tentu",
        "summary": "Turunan menyatakan gradien garis singgung dan laju sesaat. Integral tentu menghitung luas bertanda di bawah kurva melalui Teorema Dasar Kalkulus.",
        "formulas": [
          "Aturan Rantai: $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$",
          "$\\int_a^b f(x)\\,dx = F(b) - F(a)$ dengan $F'(x) = f(x)$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Limit Trigonometri Dasar",
          "content": "$\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}$, $\\lim_{x \\to 0} \\frac{\\tan(ax)}{bx} = \\frac{a}{b}$"
        },
        {
          "title": "Aturan Rantai",
          "content": "$\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)$"
        },
        {
          "title": "Aturan L'Hopital",
          "content": "Bentuk $\\frac{0}{0}$ atau $\\frac{\\infty}{\\infty}$: $\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f'(x)}{g'(x)}$"
        },
        {
          "title": "Integral Parsial",
          "content": "$\\int u\\,dv = uv - \\int v\\,du$"
        },
        {
          "title": "Volume Benda Putar (Cakram)",
          "content": "$V = \\pi \\int_a^b [f(x)]^2\\,dx$"
        }
      ],
      "uas": [
        {
          "title": "Limit Trigonometri Dasar",
          "content": "$\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}$, $\\lim_{x \\to 0} \\frac{\\tan(ax)}{bx} = \\frac{a}{b}$"
        },
        {
          "title": "Aturan Rantai",
          "content": "$\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)$"
        },
        {
          "title": "Aturan L'Hopital",
          "content": "Bentuk $\\frac{0}{0}$ atau $\\frac{\\infty}{\\infty}$: $\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f'(x)}{g'(x)}$"
        },
        {
          "title": "Integral Parsial",
          "content": "$\\int u\\,dv = uv - \\int v\\,du$"
        },
        {
          "title": "Volume Benda Putar (Cakram)",
          "content": "$V = \\pi \\int_a^b [f(x)]^2\\,dx$"
        }
      ]
    },
    "checklist": {
      "uts": [
        "Pertidaksamaan kuadrat & nilai mutlak",
        "Menentukan domain & range fungsi",
        "Limit bentuk 0/0 dan trigonometri",
        "Uji kekontinuan fungsi",
        "Turunan aturan rantai & implisit"
      ],
      "uas": [
        "Titik kritis, kemonotonan, & kecekungan",
        "Soal cerita optimasi maks/min",
        "Aturan L’Hôpital bentuk tak tentu",
        "Integral substitusi & TDK",
        "Luas daerah antara dua kurva"
      ]
    }
  },
  {
    "id": "fisdas",
    "name": "Fisika Dasar / Pengantar Fisika",
    "shortName": "Fisika Dasar",
    "code": "WT25-00010",
    "sks": 4,
    "cluster": "Sains Dasar",
    "cpmkStatus": "CPMK Siap",
    "icon": "atom",
    "description": "Vektor, kinematika 1D/2D, Hukum Newton, usaha-energi, momentum, dinamika rotasi, fluida, serta termodinamika dasar.",
    "cpmk": [
      "CPMK-1: Menerapkan analisis dimensi, angka penting, dan operasi vektor dalam pemodelan besaran fisika.",
      "CPMK-2: Menganalisis gerak benda dalam satu dan dua dimensi (kinematika) serta dinamika partikel menggunakan Hukum Newton.",
      "CPMK-3: Menerapkan prinsip usaha-energi, kekekalan energi mekanik, impuls, dan momentum linear pada berbagai sistem.",
      "CPMK-4: Menganalisis dinamika rotasi benda tegar, momen inersia, dan kesetimbangan statis.",
      "CPMK-5: Menganalisis fenomena fluida statis-dinamis, getaran harmonik, gelombang mekanik, serta hukum-hukum termodinamika dasar."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Besaran, Satuan, Dimensi & Operasi Vektor",
        "Pertemuan 2: Kinematika Gerak Lurus (GLB & GLBB)",
        "Pertemuan 3: Gerak 2 Dimensi: Gerak Parabola & Melingkar",
        "Pertemuan 4: Hukum-Hukum Newton & Gaya Gesek",
        "Pertemuan 5: Aplikasi Hukum Newton: Katrol & Bidang Miring",
        "Pertemuan 6: Usaha, Energi Kinetik, Potensial & Kekekalan Energi",
        "Pertemuan 7: Momentum Linear, Impuls & Tumbukan",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Dinamika Rotasi, Torsi & Momen Inersia",
        "Pertemuan 10: Gerak Menggelinding & Momentum Sudut",
        "Pertemuan 11: Fluida Statis: Tekanan Hidrostatis & Hukum Archimedes",
        "Pertemuan 12: Fluida Dinamis: Kontinuitas & Persamaan Bernoulli",
        "Pertemuan 13: Osilasi & Gerak Harmonik Sederhana (GHS)",
        "Pertemuan 14: Gelombang Mekanik & Superposisi",
        "Pertemuan 15: Suhu, Kalor & Hukum I–II Termodinamika",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Kinematika & Hukum Newton",
        "summary": "Kecepatan adalah turunan posisi $v = \\frac{dx}{dt}$ dan percepatan $a = \\frac{dv}{dt}$. Gambarlah Diagram Benda Bebas sebelum menulis $\\sum \\vec{F} = m\\vec{a}$.",
        "formulas": [
          "$x = x_0 + v_0 t + \\frac{1}{2}at^2$, $v^2 = v_0^2 + 2a\\Delta x$",
          "$f_k = \\mu_k N$, $h_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}$"
        ]
      },
      {
        "title": "Usaha, Energi, & Momentum",
        "summary": "Gaya konservatif menjaga total energi mekanik konstan ($K_1 + U_1 = K_2 + U_2$). Pada tumbukan tanpa gaya luar, momentum total kekal.",
        "formulas": [
          "$K = \\frac{1}{2}mv^2$, $U_g = mgh$",
          "$m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$"
        ]
      },
      {
        "title": "Rotasi, Fluida, & Termodinamika",
        "summary": "Torsi $\\tau = I\\alpha$ adalah analogi rotasi dari Hukum II Newton. Hukum I Termodinamika menyatakan kekekalan energi sistem gas.",
        "formulas": [
          "$A_1 v_1 = A_2 v_2$, $F_A = \\rho_f g V_{\\text{celup}}$",
          "$\\Delta U = Q - W$, $\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Kinematika GLBB",
          "content": "$v = v_0 + at$, $s = v_0 t + \\frac{1}{2}at^2$, $v^2 = v_0^2 + 2as$"
        },
        {
          "title": "Dinamika & Gesekan",
          "content": "$\\Sigma \\vec{F} = m\\vec{a}$, $f_k = \\mu_k N$"
        },
        {
          "title": "Energi & Rotasi",
          "content": "$E_k = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$, $\\tau = rF\\sin\\theta = I\\alpha$"
        },
        {
          "title": "Fluida Bernoulli",
          "content": "$P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{konstan}$, $A_1 v_1 = A_2 v_2$"
        },
        {
          "title": "Termodinamika",
          "content": "$\\Delta U = Q - W$, $\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$"
        }
      ],
      "uas": [
        {
          "title": "Kinematika GLBB",
          "content": "$v = v_0 + at$, $s = v_0 t + \\frac{1}{2}at^2$, $v^2 = v_0^2 + 2as$"
        },
        {
          "title": "Dinamika & Gesekan",
          "content": "$\\Sigma \\vec{F} = m\\vec{a}$, $f_k = \\mu_k N$"
        },
        {
          "title": "Energi & Rotasi",
          "content": "$E_k = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$, $\\tau = rF\\sin\\theta = I\\alpha$"
        },
        {
          "title": "Fluida Bernoulli",
          "content": "$P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{konstan}$, $A_1 v_1 = A_2 v_2$"
        },
        {
          "title": "Termodinamika",
          "content": "$\\Delta U = Q - W$, $\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$"
        }
      ]
    },
    "checklist": {
      "uts": [
        "Menguraikan vektor komponen x dan y",
        "Menghitung tinggi & jarak gerak parabola",
        "Diagram benda bebas bidang miring & gesek",
        "Kekekalan energi mekanik",
        "Tumbukan lenting & tak lenting"
      ],
      "uas": [
        "Torsi & percepatan sudut katrol/silinder",
        "Gaya apung Archimedes",
        "Persamaan Kontinuitas & Bernoulli",
        "Hukum I Termodinamika (Q, W, ΔU)",
        "Efisiensi mesin kalor Carnot"
      ]
    }
  },
  {
    "id": "kimdas",
    "name": "Kimia Dasar",
    "shortName": "Kimia Dasar",
    "code": "WT25-00004",
    "sks": 3,
    "cluster": "Sains Dasar",
    "cpmkStatus": "CPMK Siap",
    "icon": "flask-conical",
    "description": "Stoikiometri, struktur atom & ikatan kimia, termokimia, kinetika reaksi, kesetimbangan kimia, serta asam-basa dan buffer.",
    "cpmk": [
      "CPMK-1: Memahami struktur atom, konfigurasi elektron, sifat periodik unsur, serta ikatan kimia dan geometri molekul.",
      "CPMK-2: Menerapkan konsep mol, stoikiometri reaksi, pereaksi pembatas, dan konsentrasi larutan.",
      "CPMK-3: Menganalisis perilaku gas ideal, sifat koligatif larutan, serta perubahan entalpi dalam termokimia.",
      "CPMK-4: Menentukan hukum laju reaksi (kinetika) dan tetapan kesetimbangan kimia serta pergeserannya.",
      "CPMK-5: Menganalisis kesetimbangan asam-basa (pH, penyangga, titrasi) dan prinsip dasar elektrokimia (sel Volta & elektrolisis)."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Materi, Pengukuran & Struktur Atom",
        "Pertemuan 2: Konfigurasi Elektron & Sistem Periodik Unsur",
        "Pertemuan 3: Ikatan Kimia, Struktur Lewis & Teori VSEPR",
        "Pertemuan 4: Konsep Mol, Rumus Empiris & Rumus Molekul",
        "Pertemuan 5: Stoikiometri Reaksi, Pereaksi Pembatas & Rendemen",
        "Pertemuan 6: Konsentrasi Larutan, Pengenceran & Reaksi Redoks",
        "Pertemuan 7: Sifat Gas Ideal & Hukum-Hukum Gas",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Termokimia: Entalpi Reaksi & Hukum Hess",
        "Pertemuan 10: Sifat Koligatif Larutan",
        "Pertemuan 11: Kinetika Kimia: Orde & Hukum Laju Reaksi",
        "Pertemuan 12: Kesetimbangan Kimia ($K_c$, $K_p$ & Asas Le Chatelier)",
        "Pertemuan 13: Teori Asam-Basa & Perhitungan pH",
        "Pertemuan 14: Larutan Penyangga (Buffer) & Hidrolisis Garam",
        "Pertemuan 15: Elektrokimia: Sel Volta & Hukum Faraday",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Stoikiometri & Konsentrasi Larutan",
        "summary": "Pereaksi pembatas adalah reaktan yang habis terlebih dahulu sehingga menentukan jumlah produk maksimum yang terbentuk.",
        "formulas": [
          "$n = \\frac{m}{M_r}$, $M = \\frac{n}{V(\\text{L})}$, $M_1 V_1 = M_2 V_2$"
        ]
      },
      {
        "title": "Struktur Atom & Geometri Molekul",
        "summary": "Setiap elektron memiliki 4 bilangan kuantum ($n, l, m_l, m_s$). Teori VSEPR memprediksi bentuk molekul berdasarkan tolakan pasangan elektron.",
        "formulas": [
          "Kode subkulit: $s(l=0), p(l=1), d(l=2), f(l=3)$",
          "$AX_4$ tetrahedral, $AX_3E$ piramida trigonal, $AX_2E_2$ bengkok"
        ]
      },
      {
        "title": "Termokimia, Kesetimbangan, & Asam-Basa",
        "summary": "Reaksi eksoterm melepas kalor ($\\Delta H < 0$). Larutan buffer mempertahankan pH saat ditambah sedikit asam atau basa.",
        "formulas": [
          "$\\Delta H^\\circ = \\sum \\Delta H^\\circ_f(\\text{produk}) - \\sum \\Delta H^\\circ_f(\\text{reaktan})$",
          "$K_p = K_c(RT)^{\\Delta n}$, $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Stoikiometri & Gas Ideal",
          "content": "$n = \\frac{m}{M_r} = M \\cdot V$, $PV = nRT$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)"
        },
        {
          "title": "Pengenceran & Entalpi",
          "content": "$M_1 V_1 = M_2 V_2$, $\\Delta H_{\\text{rxn}}^\\circ = \\Sigma \\Delta H_f^\\circ(\\text{produk}) - \\Sigma \\Delta H_f^\\circ(\\text{reaktan})$"
        },
        {
          "title": "Asam Lemah & Buffer",
          "content": "$[\\text{H}^+] = \\sqrt{K_a \\cdot M}$, $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$"
        },
        {
          "title": "Sifat Koligatif",
          "content": "$\\Delta T_b = K_b \\cdot m \\cdot i$"
        },
        {
          "title": "Elektrokimia",
          "content": "$E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}}$, $w = \\frac{A_r \\cdot I \\cdot t}{n \\cdot F}$"
        }
      ],
      "uas": [
        {
          "title": "Stoikiometri & Gas Ideal",
          "content": "$n = \\frac{m}{M_r} = M \\cdot V$, $PV = nRT$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)"
        },
        {
          "title": "Pengenceran & Entalpi",
          "content": "$M_1 V_1 = M_2 V_2$, $\\Delta H_{\\text{rxn}}^\\circ = \\Sigma \\Delta H_f^\\circ(\\text{produk}) - \\Sigma \\Delta H_f^\\circ(\\text{reaktan})$"
        },
        {
          "title": "Asam Lemah & Buffer",
          "content": "$[\\text{H}^+] = \\sqrt{K_a \\cdot M}$, $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$"
        },
        {
          "title": "Sifat Koligatif",
          "content": "$\\Delta T_b = K_b \\cdot m \\cdot i$"
        },
        {
          "title": "Elektrokimia",
          "content": "$E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}}$, $w = \\frac{A_r \\cdot I \\cdot t}{n \\cdot F}$"
        }
      ]
    },
    "checklist": {
      "uts": [
        "Menentukan pereaksi pembatas & rendemen",
        "Perhitungan molaritas & pengenceran",
        "Menentukan 4 bilangan kuantum",
        "Struktur Lewis & geometri VSEPR"
      ],
      "uas": [
        "Menghitung entalpi dengan Hukum Hess",
        "Menentukan orde reaksi",
        "Prediksi pergeseran Le Chatelier",
        "Menghitung pH asam lemah & buffer"
      ]
    }
  },
  {
    "id": "biodas",
    "name": "Biologi Dasar",
    "shortName": "Biologi Dasar",
    "code": "WT25-00002",
    "sks": 3,
    "cluster": "Sains Dasar",
    "cpmkStatus": "CPMK Siap",
    "icon": "dna",
    "description": "Biologi sel, transpor membran, metabolisme (respirasi & fotosintesis), pembelahan sel, genetika Mendel, dogma sentral, dan ekologi.",
    "cpmk": [
      "CPMK-1: Memahami hakikat biologi, metode ilmiah, organisasi kehidupan, serta struktur dan fungsi biomolekul.",
      "CPMK-2: Menganalisis struktur sel prokariotik dan eukariotik, sistem endomembran, serta mekanisme transpor membran.",
      "CPMK-3: Menjelaskan metabolisme seluler, kerja enzim, respirasi seluler aerob-anaerob, dan fotosintesis.",
      "CPMK-4: Menganalisis siklus sel (mitosis-meiosis), pewarisan sifat Mendel, replikasi DNA, dan ekspresi gen.",
      "CPMK-5: Memahami mekanisme evolusi, keanekaragaman hayati, serta prinsip ekologi dan aliran energi ekosistem."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Hakikat Biologi, Metode Ilmiah & Organisasi Kehidupan",
        "Pertemuan 2: Kimia Kehidupan: Air & Makromolekul (Karbohidrat, Lipid, Protein, Asam Nukleat)",
        "Pertemuan 3: Struktur & Fungsi Sel Prokariotik dan Eukariotik",
        "Pertemuan 4: Membran Plasma & Mekanisme Transpor Sel",
        "Pertemuan 5: Energetika Sel & Kinetika Enzim",
        "Pertemuan 6: Respirasi Seluler (Glikolisis, Siklus Krebs, Fosforilasi Oksidatif)",
        "Pertemuan 7: Fotosintesis: Reaksi Terang & Siklus Calvin",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Siklus Sel, Mitosis & Meiosis",
        "Pertemuan 10: Genetika Mendel & Penyimpangan Semu",
        "Pertemuan 11: Struktur DNA, Replikasi & Ekspresi Gen (Transkripsi–Translasi)",
        "Pertemuan 12: Regulasi Gen & Pengantar Bioteknologi",
        "Pertemuan 13: Evolusi, Seleksi Alam & Genetika Populasi (Hardy–Weinberg)",
        "Pertemuan 14: Klasifikasi & Keanekaragaman Hayati (Mikroba, Tumbuhan, Hewan)",
        "Pertemuan 15: Ekologi Populasi, Komunitas & Aliran Energi Ekosistem",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Struktur Sel & Transpor Membran",
        "summary": "Sel prokariotik tidak memiliki membran inti. Osmosis adalah perpindahan air dari larutan hipotonik ke hipertonik melalui membran semipermeabel.",
        "formulas": [
          "Mitokondria $\\to$ ATP; Ribosom $\\to$ Sintesis Protein; Kloroplas $\\to$ Fotosintesis"
        ]
      },
      {
        "title": "Respirasi Seluler & Fotosintesis",
        "summary": "Glikolisis berlangsung di sitoplasma, sedangkan Siklus Krebs dan Rantai Transpor Elektron di mitokondria.",
        "formulas": [
          "$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ATP}$"
        ]
      },
      {
        "title": "Genetika & Ekologi",
        "summary": "Dogma Sentral: $\\text{DNA} \\xrightarrow{\\text{Transkripsi}} \\text{mRNA} \\xrightarrow{\\text{Translasi}} \\text{Protein}$.",
        "formulas": [
          "Hardy-Weinberg: $p + q = 1, \\quad p^2 + 2pq + q^2 = 1$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Reaksi Respirasi Aerob",
          "content": "$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\to 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ATP}$"
        },
        {
          "title": "Reaksi Fotosintesis",
          "content": "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{cahaya}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$"
        },
        {
          "title": "Dogma Sentral Biologi Molekuler",
          "content": "$\\text{DNA} \\xrightarrow{\\text{Transkripsi}} \\text{mRNA} \\xrightarrow{\\text{Translasi}} \\text{Polipeptida}$"
        },
        {
          "title": "Kesetimbangan Hardy–Weinberg",
          "content": "$p + q = 1$ dan $p^2 + 2pq + q^2 = 1$"
        },
        {
          "title": "Efisiensi Trofik",
          "content": "Hukum $10\\%$: hanya $\\approx 10\\%$ energi berpindah ke tingkat trofik berikutnya."
        }
      ],
      "uas": [
        {
          "title": "Reaksi Respirasi Aerob",
          "content": "$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\to 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{ATP}$"
        },
        {
          "title": "Reaksi Fotosintesis",
          "content": "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{cahaya}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$"
        },
        {
          "title": "Dogma Sentral Biologi Molekuler",
          "content": "$\\text{DNA} \\xrightarrow{\\text{Transkripsi}} \\text{mRNA} \\xrightarrow{\\text{Translasi}} \\text{Polipeptida}$"
        },
        {
          "title": "Kesetimbangan Hardy–Weinberg",
          "content": "$p + q = 1$ dan $p^2 + 2pq + q^2 = 1$"
        },
        {
          "title": "Efisiensi Trofik",
          "content": "Hukum $10\\%$: hanya $\\approx 10\\%$ energi berpindah ke tingkat trofik berikutnya."
        }
      ]
    },
    "checklist": {
      "uts": [
        "Perbedaan sel prokariotik vs eukariotik",
        "Difusi, osmosis, & transpor aktif",
        "Tahapan respirasi & fotosintesis",
        "Fase mitosis & meiosis"
      ],
      "uas": [
        "Persilangan monohibrid & dihibrid",
        "Transkripsi DNA ke mRNA",
        "Perhitungan Hardy-Weinberg",
        "Aliran energi & piramida ekologi"
      ]
    }
  },
  {
    "id": "prakkim",
    "name": "Praktikum Kimia Dasar",
    "shortName": "Prak. Kimia Dasar",
    "code": "WT25-00006",
    "sks": 1,
    "cluster": "Praktikum",
    "cpmkStatus": "CPMK Siap",
    "icon": "test-tubes",
    "description": "K3 laboratorium, pengenalan alat gelas & MSDS, pembuatan larutan, pemisahan campuran, kalorimetri, titrasi asam-basa, dan kinetika.",
    "cpmk": [
      "CPMK-1: Menerapkan keselamatan kerja laboratorium (K3), simbol bahaya bahan kimia (GHS/MSDS), serta penggunaan alat gelas dan neraca analitik dengan tepat.",
      "CPMK-2: Melakukan pembuatan larutan dari padatan maupun pengenceran larutan pekat secara kuantitatif dan tepat angka penting.",
      "CPMK-3: Melaksanakan percobaan stoikiometri, teknik pemisahan campuran (filtrasi, kristalisasi, destilasi, kromatografi), dan menentukan rendemen.",
      "CPMK-4: Melakukan titrasi asam-basa untuk menentukan konsentrasi larutan sampel serta menganalisis kesalahan pengukuran.",
      "CPMK-5: Melakukan pengukuran kalorimetri (termokimia), faktor laju reaksi, serta pergeseran kesetimbangan kimia."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Asistensi, K3 Laboratorium, GHS/MSDS & Pengenalan Alat",
        "Pertemuan 2: Teknik Penimbangan, Pengukuran Volume & Angka Penting",
        "Pertemuan 3: Modul 1: Pembuatan Larutan & Pengenceran",
        "Pertemuan 4: Modul 2: Stoikiometri Reaksi & Pereaksi Pembatas",
        "Pertemuan 5: Modul 3: Teknik Pemisahan Campuran (Filtrasi & Rekristalisasi)",
        "Pertemuan 6: Modul 4: Destilasi Sederhana & Kromatografi Kertas/KLT",
        "Pertemuan 7: Review Laporan & Responsi Tengah Semester",
        "Pertemuan 8: Ujian Tengah Praktikum (UTP)"
      ],
      "praUas": [
        "Pertemuan 9: Modul 5: Standardisasi Larutan & Titrasi Asam-Basa",
        "Pertemuan 10: Modul 6: Penentuan Kadar Asam Asetat dalam Cuka",
        "Pertemuan 11: Modul 7: Termokimia & Kalorimetri Sederhana",
        "Pertemuan 12: Modul 8: Kinetika Kimia (Pengaruh Konsentrasi, Suhu & Katalis)",
        "Pertemuan 13: Modul 9: Kesetimbangan Kimia & Asas Le Chatelier",
        "Pertemuan 14: Modul 10: Reaksi Redoks & Pengantar Elektrokimia",
        "Pertemuan 15: Pengolahan Data, Galat Relatif & Persiapan Responsi Akhir",
        "Pertemuan 16: Ujian Akhir Praktikum (UAP)"
      ]
    },
    "chapters": [
      {
        "title": "K3 Lab & Alat Gelas Presisi",
        "summary": "Selalu tuang ASAM PEKAT ke dalam AIR (bukan sebaliknya). Baca meniskus larutan bening sejajar mata pada cekungan bawah.",
        "formulas": [
          "Buret: titrasi presisi; Labu ukur: membuat larutan baku"
        ]
      },
      {
        "title": "Titrasi, Kromatografi, & Kalorimetri",
        "summary": "Titik akhir titrasi ditandai perubahan warna indikator (fenolftalein: bening menjadi merah muda pucat).",
        "formulas": [
          "$M_a V_a a = M_b V_b b$",
          "$R_f = \\frac{\\text{jarak noda}}{\\text{jarak eluen}}$, $q_{\\text{rxn}} = -mc\\Delta T$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Pengenceran & Pembuatan Larutan",
          "content": "$M_1 V_1 = M_2 V_2$, $m = M \\cdot V(\\text{L}) \\cdot M_r$"
        },
        {
          "title": "Titrasi Asam-Basa",
          "content": "$a \\cdot M_a \\cdot V_a = b \\cdot M_b \\cdot V_b$"
        },
        {
          "title": "Faktor Retensi Kromatografi",
          "content": "$R_f = \\frac{\\text{jarak tempuh noda}}{\\text{jarak tempuh eluen}}$"
        },
        {
          "title": "Kalorimetri Sederhana",
          "content": "$q_{\\text{larutan}} = m \\cdot c \\cdot \\Delta T$, $\\Delta H = -\\frac{q_{\\text{larutan}}}{n}$"
        },
        {
          "title": "Rendemen & Galat Relatif",
          "content": "$\\%\\text{Rendemen} = \\frac{m_{\\text{aktual}}}{m_{\\text{teoretis}}} \\times 100\\%$, $\\%\\text{Galat} = \\frac{|x_{\\text{ukur}} - x_{\\text{benar}}|}{x_{\\text{benar}}} \\times 100\\%$"
        }
      ],
      "uas": [
        {
          "title": "Pengenceran & Pembuatan Larutan",
          "content": "$M_1 V_1 = M_2 V_2$, $m = M \\cdot V(\\text{L}) \\cdot M_r$"
        },
        {
          "title": "Titrasi Asam-Basa",
          "content": "$a \\cdot M_a \\cdot V_a = b \\cdot M_b \\cdot V_b$"
        },
        {
          "title": "Faktor Retensi Kromatografi",
          "content": "$R_f = \\frac{\\text{jarak tempuh noda}}{\\text{jarak tempuh eluen}}$"
        },
        {
          "title": "Kalorimetri Sederhana",
          "content": "$q_{\\text{larutan}} = m \\cdot c \\cdot \\Delta T$, $\\Delta H = -\\frac{q_{\\text{larutan}}}{n}$"
        },
        {
          "title": "Rendemen & Galat Relatif",
          "content": "$\\%\\text{Rendemen} = \\frac{m_{\\text{aktual}}}{m_{\\text{teoretis}}} \\times 100\\%$, $\\%\\text{Galat} = \\frac{|x_{\\text{ukur}} - x_{\\text{benar}}|}{x_{\\text{benar}}} \\times 100\\%$"
        }
      ]
    },
    "checklist": {
      "uts": [
        "Simbol bahaya MSDS",
        "Pembacaan meniskus buret",
        "Menghitung massa untuk larutan baku",
        "Prinsip destilasi & filtrasi"
      ],
      "uas": [
        "Menghitung konsentrasi hasil titrasi",
        "Menghitung faktor retensi Rf",
        "Perhitungan kalorimetri lab",
        "Analisis kesalahan praktikum"
      ]
    }
  },
  {
    "id": "prakbio",
    "name": "Praktikum Biologi Dasar",
    "shortName": "Prak. Biologi Dasar",
    "code": "TPB-PBIO",
    "sks": 1,
    "cluster": "Praktikum",
    "cpmkStatus": "CPMK Siap",
    "icon": "microscope",
    "description": "Pengoperasian mikroskop cahaya, preparat basah sel tumbuhan & hewan, osmosis-plasmolisis, uji fotosintesis, mitosis, dan ekologi kuadran.",
    "cpmk": [
      "CPMK-1: Terampil mengoperasikan mikroskop cahaya majemuk, membuat preparat basah, dan memperkirakan ukuran mikroskopis sel.",
      "CPMK-2: Mengidentifikasi perbedaan struktur sel tumbuhan, sel hewan, dan mikroorganisme melalui pengamatan mikroskopis.",
      "CPMK-3: Menganalisis fenomena fisiologis sel meliputi difusi, osmosis, plasmolisis, kerja enzim, dan fotosintesis melalui percobaan.",
      "CPMK-4: Mengamati tahapan pembelahan sel (mitosis) serta mengidentifikasi keanekaragaman morfologi organisme.",
      "CPMK-5: Menerapkan metode sampling ekologi (kuadrat) dan menyajikan data laporan praktikum secara ilmiah."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Asistensi, Tata Tertib Lab Biologi & Pengenalan Mikroskop",
        "Pertemuan 2: Modul 1: Penggunaan Mikroskop Cahaya & Kalibrasi Lapang Pandang",
        "Pertemuan 3: Modul 2: Pengamatan Struktur Sel Tumbuhan & Sel Hewan",
        "Pertemuan 4: Modul 3: Difusi, Osmosis & Pengamatan Plasmolisis",
        "Pertemuan 5: Modul 4: Uji Kandungan Biomolekul (Amilum, Gula Reduksi, Protein, Lipid)",
        "Pertemuan 6: Modul 5: Aktivitas Enzim Katalase & Amilase",
        "Pertemuan 7: Review & Persiapan Ujian Tengah Praktikum",
        "Pertemuan 8: Ujian Tengah Praktikum (UTP)"
      ],
      "praUas": [
        "Pertemuan 9: Modul 6: Fotosintesis (Percobaan Ingenhousz & Sachs)",
        "Pertemuan 10: Modul 7: Respirasi Seluler (Respirometer & Fermentasi Ragi)",
        "Pertemuan 11: Modul 8: Pengamatan Mitosis pada Ujung Akar Bawang (Allium cepa)",
        "Pertemuan 12: Modul 9: Simulasi Genetika Mendel & Uji Chi-Square",
        "Pertemuan 13: Modul 10: Morfologi, Anatomi & Klasifikasi Tumbuhan",
        "Pertemuan 14: Modul 11: Keanekaragaman & Determinasi Hewan",
        "Pertemuan 15: Modul 12: Analisis Ekosistem & Metode Kuadrat",
        "Pertemuan 16: Ujian Akhir Praktikum (UAP)"
      ]
    },
    "chapters": [
      {
        "title": "Mikroskopi & Pengamatan Sel",
        "summary": "Mulai fokus dari objektif lemah ($4\\times/10\\times$) dengan makrometer. Saat pindah ke $40\\times$, gunakan hanya mikrometer agar kaca preparat tidak pecah.",
        "formulas": [
          "$\\text{Perbesaran Total} = \\text{Okuler} \\times \\text{Objektif}$"
        ]
      },
      {
        "title": "Osmosis, Plasmolisis, & Uji Fotosintesis",
        "summary": "Plasmolisis terjadi pada larutan hipertonik. Percobaan Ingenhousz membuktikan $\\text{O}_2$, sedangkan Sachs membuktikan amilum dengan Lugol.",
        "formulas": [
          "$\\text{Amilum} + \\text{Lugol} \\rightarrow \\text{Biru Kehitaman}$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Perbesaran Total Mikroskop",
          "content": "$M_{\\text{total}} = M_{\\text{okuler}} \\times M_{\\text{objektif}}$"
        },
        {
          "title": "Estimasi Ukuran Sel",
          "content": "$\\text{Ukuran sel} = \\frac{\\text{Diameter lapang pandang}}{\\text{Jumlah sel melintang}}$"
        },
        {
          "title": "Indeks Mitosis",
          "content": "$\\text{IM} = \\frac{\\text{Jumlah sel membelah}}{\\text{Total sel diamati}} \\times 100\\%$"
        },
        {
          "title": "Uji Biomolekul",
          "content": "Lugol $\\to$ Amilum (biru-hitam); Biuret $\\to$ Protein (ungu); Benedict + panas $\\to$ Gula reduksi (merah bata)"
        },
        {
          "title": "Kerapatan Populasi Kuadrat",
          "content": "$D = \\frac{\\text{Total individu}}{\\text{Jumlah plot} \\times \\text{Luas tiap plot}}$"
        }
      ],
      "uas": [
        {
          "title": "Perbesaran Total Mikroskop",
          "content": "$M_{\\text{total}} = M_{\\text{okuler}} \\times M_{\\text{objektif}}$"
        },
        {
          "title": "Estimasi Ukuran Sel",
          "content": "$\\text{Ukuran sel} = \\frac{\\text{Diameter lapang pandang}}{\\text{Jumlah sel melintang}}$"
        },
        {
          "title": "Indeks Mitosis",
          "content": "$\\text{IM} = \\frac{\\text{Jumlah sel membelah}}{\\text{Total sel diamati}} \\times 100\\%$"
        },
        {
          "title": "Uji Biomolekul",
          "content": "Lugol $\\to$ Amilum (biru-hitam); Biuret $\\to$ Protein (ungu); Benedict + panas $\\to$ Gula reduksi (merah bata)"
        },
        {
          "title": "Kerapatan Populasi Kuadrat",
          "content": "$D = \\frac{\\text{Total individu}}{\\text{Jumlah plot} \\times \\text{Luas tiap plot}}$"
        }
      ]
    },
    "checklist": {
      "uts": [
        "Fungsi diafragma, makrometer, mikrometer",
        "Menghitung perbesaran total",
        "Ciri sel bawang vs epitel pipi"
      ],
      "uas": [
        "Mekanisme plasmolisis & deplasmolisis",
        "Tujuan alkohol panas di uji Sachs",
        "Fase mitosis & metode kuadran"
      ]
    }
  },
  {
    "id": "dtd",
    "name": "Dasar Teknologi Digital",
    "shortName": "Dasar Tek. Digital",
    "code": "TPB-DTD",
    "sks": 2,
    "cluster": "Digital & Keberlanjutan",
    "cpmkStatus": "CPMK Siap",
    "icon": "cpu",
    "description": "Sistem bilangan biner & heksadesimal, berpikir komputasional, algoritma & Python dasar, keamanan siber, serta literasi AI.",
    "cpmk": [
      "CPMK-1: Memahami sistem bilangan digital (biner, oktal, heksadesimal), representasi data, dan gerbang logika dasar.",
      "CPMK-2: Menjelaskan arsitektur sistem komputer, sistem operasi, jaringan komputer, internet, dan komputasi awan (cloud computing).",
      "CPMK-3: Menerapkan berpikir komputasional (computational thinking), perancangan algoritma/flowchart, dan pemrograman dasar Python.",
      "CPMK-4: Melakukan pengolahan data, analisis dasar, serta memahami prinsip kerja Kecerdasan Buatan (AI), Machine Learning, dan IoT.",
      "CPMK-5: Menerapkan prinsip keamanan siber (cybersecurity), perlindungan privasi data, serta etika digital secara bertanggung jawab."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Pengantar Revolusi Industri 4.0/5.0 & Literasi Digital",
        "Pertemuan 2: Sistem Bilangan (Desimal, Biner, Oktal, Heksadesimal) & Representasi Data",
        "Pertemuan 3: Aljabar Boolean & Gerbang Logika Dasar (AND, OR, NOT, XOR)",
        "Pertemuan 4: Arsitektur Komputer (CPU, RAM, Storage) & Sistem Operasi",
        "Pertemuan 5: Jaringan Komputer, IP Address, DNS, HTTP/HTTPS & Bandwidth",
        "Pertemuan 6: Cloud Computing (IaaS, PaaS, SaaS) & Kolaborasi Digital",
        "Pertemuan 7: Berpikir Komputasional (Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma)",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Pemrograman Dasar Python: Variabel, Tipe Data & Percabangan",
        "Pertemuan 10: Pemrograman Dasar Python: Perulangan (Loop) & Fungsi",
        "Pertemuan 11: Pengolahan Data, Spreadsheet & Visualisasi Data",
        "Pertemuan 12: Pengantar Basis Data Relasional & Konsep API/JSON",
        "Pertemuan 13: Kecerdasan Buatan (AI), Machine Learning & Prompt Engineering",
        "Pertemuan 14: Internet of Things (IoT) & Sensor Cerdas",
        "Pertemuan 15: Keamanan Siber (Phishing, Enkripsi, 2FA), Privasi & Etika Digital",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Sistem Bilangan & Logika Digital",
        "summary": "Komputer bekerja dalam basis 2 (bit 0 dan 1). $1\\text{ Byte} = 8\\text{ bit}$.",
        "formulas": [
          "$(1011)_2 = 8 + 0 + 2 + 1 = (11)_{10}$",
          "Binary Search: $O(\\log_2 n)$"
        ]
      },
      {
        "title": "Python Dasar, Keamanan Siber, & AI",
        "summary": "4 pilar Computational Thinking: Decomposition, Pattern Recognition, Abstraction, Algorithm. Keamanan data berpegang pada CIA Triad.",
        "formulas": [
          "CIA = Confidentiality + Integrity + Availability"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Konversi Biner ke Desimal",
          "content": "$d = \\sum b_i \\cdot 2^i$ (contoh: $110101_2 = 32+16+4+1 = 53_{10}$)"
        },
        {
          "title": "Satuan Data & Transfer",
          "content": "$1\\text{ Byte} = 8\\text{ bit}$; Waktu transfer $t = \\frac{\\text{Ukuran (MB)} \\times 8}{\\text{Kecepatan (Mbps)}}$"
        },
        {
          "title": "4 Pilar Computational Thinking",
          "content": "Dekomposisi, Pengenalan Pola, Abstraksi, dan Perancangan Algoritma."
        },
        {
          "title": "Model Layanan Cloud",
          "content": "IaaS (infrastruktur/VM), PaaS (platform deploy), SaaS (aplikasi siap pakai)."
        },
        {
          "title": "Triad Keamanan Informasi (CIA)",
          "content": "Confidentiality (Kerahasiaan), Integrity (Keutuhan), Availability (Ketersediaan)."
        }
      ],
      "uas": [
        {
          "title": "Konversi Biner ke Desimal",
          "content": "$d = \\sum b_i \\cdot 2^i$ (contoh: $110101_2 = 32+16+4+1 = 53_{10}$)"
        },
        {
          "title": "Satuan Data & Transfer",
          "content": "$1\\text{ Byte} = 8\\text{ bit}$; Waktu transfer $t = \\frac{\\text{Ukuran (MB)} \\times 8}{\\text{Kecepatan (Mbps)}}$"
        },
        {
          "title": "4 Pilar Computational Thinking",
          "content": "Dekomposisi, Pengenalan Pola, Abstraksi, dan Perancangan Algoritma."
        },
        {
          "title": "Model Layanan Cloud",
          "content": "IaaS (infrastruktur/VM), PaaS (platform deploy), SaaS (aplikasi siap pakai)."
        },
        {
          "title": "Triad Keamanan Informasi (CIA)",
          "content": "Confidentiality (Kerahasiaan), Integrity (Keutuhan), Availability (Ketersediaan)."
        }
      ]
    },
    "checklist": {
      "uts": [
        "Konversi biner-desimal-heksadesimal",
        "Gerbang logika AND/OR/NOT",
        "Percabangan & loop Python"
      ],
      "uas": [
        "List, Tuple, & Dictionary Python",
        "Kompleksitas Binary Search",
        "Prinsip CIA Triad & Etika AI"
      ]
    }
  },
  {
    "id": "tbs",
    "name": "Transformasi Berkelanjutan Sumatera",
    "shortName": "Transf. Berkelanjutan",
    "code": "TPB-TBS",
    "sks": 2,
    "cluster": "Digital & Keberlanjutan",
    "cpmkStatus": "CPMK Siap",
    "icon": "leaf",
    "description": "Pembangunan berkelanjutan (17 SDGs), biodiversitas & gambut Sumatera, transisi energi hijau, ekonomi sirkular, dan mitigasi bencana.",
    "cpmk": [
      "CPMK-1: Memahami karakteristik geografis, ekologis, sosial-budaya, dan potensi sumber daya strategis Pulau Sumatera.",
      "CPMK-2: Menganalisis prinsip pembangunan berkelanjutan (3 pilar ESG/Triple Bottom Line) dan 17 Tujuan Pembangunan Berkelanjutan (SDGs).",
      "CPMK-3: Mengevaluasi tantangan ekologis Sumatera meliputi deforestasi, pengelolaan lahan gambut, dan mitigasi bencana geologis-hidrometeorologis.",
      "CPMK-4: Merumuskan solusi transisi energi baru terbarukan (EBT) dan ekonomi sirkular berbasis potensi lokal Sumatera.",
      "CPMK-5: Mengintegrasikan pendekatan multidisiplin dan pemberdayaan masyarakat dalam transformasi wilayah Sumatera yang tangguh."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Pengantar Transformasi Berkelanjutan & Visi Pengembangan Sumatera",
        "Pertemuan 2: Karakteristik Geografis, Geologis (Bukit Barisan & Sesar Sumatera) & Ekologis",
        "Pertemuan 3: Konsep Pembangunan Berkelanjutan, Triple Bottom Line & 17 SDGs",
        "Pertemuan 4: Keanekaragaman Hayati Endemik & Konservasi Hutan Tropis Sumatera",
        "Pertemuan 5: Ekosistem Lahan Gambut, Karhutla & Restorasi 3R (Rewetting, Revegetation, Revitalization)",
        "Pertemuan 6: Dinamika Sosial-Budaya, Kearifan Lokal & Tantangan Demografi Sumatera",
        "Pertemuan 7: Mitigasi Bencana Alam Sumatera (Gempa Sesar, Megathrust, Vulkanik, Banjir)",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Transisi Energi & Potensi EBT Sumatera (Panas Bumi, Surya, Hidro, Biomassa)",
        "Pertemuan 10: Hilirisasi Agroindustri Berkelanjutan (Sawit, Kopi, Karet) & Pengolahan Limbah POME",
        "Pertemuan 11: Ekonomi Sirkular, Pengelolaan Sampah & Net Zero Emission (NZE 2060)",
        "Pertemuan 12: Ketahanan Pangan, Air Bersih & Pertanian Cerdas Iklim",
        "Pertemuan 13: Inovasi Teknologi Tepat Guna & Transformasi Digital Pedesaan Sumatera",
        "Pertemuan 14: Tata Kelola Kolaboratif (Pentahelix: Akademisi, Bisnis, Komunitas, Pemerintah, Media)",
        "Pertemuan 15: Presentasi Proyek Gagasan Transformasi Berkelanjutan Sumatera",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Triple Bottom Line & Ekosistem Sumatera",
        "summary": "Pembangunan berkelanjutan menyeimbangkan Profit (Ekonomi), People (Sosial), dan Planet (Lingkungan). Lahan gambut menyimpan karbon masif yang rentan karhutla bila dikeringkan.",
        "formulas": [
          "Target Net Zero Emission Indonesia: tahun $2060$"
        ]
      },
      {
        "title": "Energi Hijau & Mitigasi Bencana",
        "summary": "Zona subduksi dan Sesar Semangko memicu risiko gempa sekaligus melahirkan potensi panas bumi (geotermal) terbesar di sepanjang Bukit Barisan.",
        "formulas": [
          "Ekonomi Sirkular: *Reduce, Reuse, Recycle, Recover*"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Tiga Pilar Pembangunan Berkelanjutan",
          "content": "Ekonomi (Profit), Sosial (People), Lingkungan (Planet) — keseimbangan antargenerasi."
        },
        {
          "title": "Restorasi Gambut 3R",
          "content": "Rewetting (pembasahan kembali), Revegetation (penanaman kembali), Revitalization (revitalisasi ekonomi)."
        },
        {
          "title": "Estimasi Produksi PLTS Harian",
          "content": "$E_{\\text{harian}} = P_{\\text{peak}} \\times \\text{PSH} \\times \\text{PR}$"
        },
        {
          "title": "Model Kolaborasi Pentahelix",
          "content": "Akademisi + Bisnis + Komunitas + Pemerintah + Media (A-B-C-G-M)."
        },
        {
          "title": "Potensi EBT Kunci Sumatera",
          "content": "Panas bumi Bukit Barisan (Ulubelu, Sarulla, Muara Laboh), biomassa/biogas sawit, tenaga air, dan surya."
        }
      ],
      "uas": [
        {
          "title": "Tiga Pilar Pembangunan Berkelanjutan",
          "content": "Ekonomi (Profit), Sosial (People), Lingkungan (Planet) — keseimbangan antargenerasi."
        },
        {
          "title": "Restorasi Gambut 3R",
          "content": "Rewetting (pembasahan kembali), Revegetation (penanaman kembali), Revitalization (revitalisasi ekonomi)."
        },
        {
          "title": "Estimasi Produksi PLTS Harian",
          "content": "$E_{\\text{harian}} = P_{\\text{peak}} \\times \\text{PSH} \\times \\text{PR}$"
        },
        {
          "title": "Model Kolaborasi Pentahelix",
          "content": "Akademisi + Bisnis + Komunitas + Pemerintah + Media (A-B-C-G-M)."
        },
        {
          "title": "Potensi EBT Kunci Sumatera",
          "content": "Panas bumi Bukit Barisan (Ulubelu, Sarulla, Muara Laboh), biomassa/biogas sawit, tenaga air, dan surya."
        }
      ]
    },
    "checklist": {
      "uts": [
        "3 pilar keberlanjutan & 17 SDGs",
        "Fungsi gambut & mangrove",
        "Satwa endemik Sumatera"
      ],
      "uas": [
        "Potensi geotermal & biogas POME",
        "Sesar Semangko & tradisi Smong",
        "Target Net Zero Emission 2060"
      ]
    }
  },
  {
    "id": "azaz",
    "name": "Azaz-Azaz Perencanaan dan Perancangan",
    "shortName": "Azaz Perencanaan",
    "code": "TPB-APP",
    "sks": 2,
    "cluster": "Perencanaan & Infrastruktur",
    "cpmkStatus": "CPMK Siap",
    "icon": "compass",
    "description": "Perencanaan vs perancangan, elemen & prinsip desain, antropometri, analisis tapak tropis, zonasi ruang, serta regulasi KDB/KLB.",
    "cpmk": [
      "CPMK-1: Memahami perbedaan konseptual dan keterkaitan antara perencanaan (planning) dan perancangan (design).",
      "CPMK-2: Mengidentifikasi dan menerapkan unsur serta prinsip dasar tata rupa/komposisi desain (titik, garis, bidang, ruang, skala, proporsi, keseimbangan, irama).",
      "CPMK-3: Menerapkan tahapan Design Thinking dan metode pemecahan masalah kreatif berbasis kebutuhan pengguna.",
      "CPMK-4: Melakukan analisis tapak (site analysis), faktor iklim tropis, ergonomi, antropometri, dan prinsip Universal Design.",
      "CPMK-5: Mengomunikasikan gagasan rancangan melalui gambar berskala, diagram konsep, serta perhitungan dasar intensitas bangunan (KDB/KLB)."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Pengantar Hakikat Perencanaan (Planning) vs Perancangan (Design)",
        "Pertemuan 2: Elemen Dasar Desain: Titik, Garis, Bidang, Volume, Warna & Tekstur",
        "Pertemuan 3: Prinsip Komposisi: Proporsi, Skala, Keseimbangan, Irama, Penekanan & Kesatuan",
        "Pertemuan 4: Proses Berpikir Desain (Design Thinking: Empathize–Define–Ideate–Prototype–Test)",
        "Pertemuan 5: Metode Identifikasi Masalah, Analisis Pengguna & Penyusunan Program Ruang",
        "Pertemuan 6: Ergonomi, Antropometri & Ruang Gerak Manusia",
        "Pertemuan 7: Aksesibilitas & 7 Prinsip Universal Design",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Analisis Tapak (Site Analysis): Orientasi Matahari, Angin, Topografi & Sirkulasi",
        "Pertemuan 10: Desain Responsif Iklim Tropis Lembap (Penghawaan & Pencahayaan Alami)",
        "Pertemuan 11: Representasi Grafis, Skala Gambar, Denah, Tampak & Potongan",
        "Pertemuan 12: Diagram Konsep, Bubble Diagram & Organisasi Ruang",
        "Pertemuan 13: Ketentuan Dasar Tata Bangunan: KDB, KLB, KDH & GSB",
        "Pertemuan 14: Konteks Sosial-Budaya, Lokalitas & Keberlanjutan dalam Perancangan",
        "Pertemuan 15: Evaluasi, Kritik Desain & Presentasi Karya Perancangan",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Elemen, Prinsip Desain, & Antropometri",
        "summary": "Titik bergerak membentuk garis, garis membentuk bidang. Antropometri mengukur dimensi tubuh manusia agar ruang nyaman dan ergonomis.",
        "formulas": [
          "Golden Ratio: $\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1{,}618$"
        ]
      },
      {
        "title": "Analisis Tapak & Regulasi KDB/KLB",
        "summary": "Di iklim tropis lembap, bukaan jendela utama sebaiknya menghadap Utara–Selatan untuk meminimalkan panas matahari langsung dari Timur–Barat.",
        "formulas": [
          "$\\text{KDB} = \\frac{L_{\\text{dasar}}}{L_{\\text{lahan}}} \\times 100\\%$, $\\text{KLB} = \\frac{L_{\\text{total}}}{L_{\\text{lahan}}}$"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Tahapan Design Thinking",
          "content": "Empathize $\\to$ Define $\\to$ Ideate $\\to$ Prototype $\\to$ Test (bersifat iteratif)."
        },
        {
          "title": "Skala Gambar Teknis",
          "content": "$\\text{Ukuran nyata} = \\text{Ukuran gambar} \\times \\text{Penyebut skala}$"
        },
        {
          "title": "Intensitas Lahan (KDB & KLB)",
          "content": "$\\text{Luas Lantai Dasar Maks} = \\text{KDB} \\times L_{\\text{lahan}}$; $\\text{Total Lantai Maks} = \\text{KLB} \\times L_{\\text{lahan}}$"
        },
        {
          "title": "Kemiringan Ram Kursi Roda",
          "content": "Standar maksimal $1:12$ ($\\text{panjang datar} \\ge 12 \\times \\text{beda tinggi}$)."
        },
        {
          "title": "Prinsip Desain Utama",
          "content": "Keseimbangan, Proporsi, Skala, Irama, Penekanan (Focal Point), dan Kesatuan (Unity)."
        }
      ],
      "uas": [
        {
          "title": "Tahapan Design Thinking",
          "content": "Empathize $\\to$ Define $\\to$ Ideate $\\to$ Prototype $\\to$ Test (bersifat iteratif)."
        },
        {
          "title": "Skala Gambar Teknis",
          "content": "$\\text{Ukuran nyata} = \\text{Ukuran gambar} \\times \\text{Penyebut skala}$"
        },
        {
          "title": "Intensitas Lahan (KDB & KLB)",
          "content": "$\\text{Luas Lantai Dasar Maks} = \\text{KDB} \\times L_{\\text{lahan}}$; $\\text{Total Lantai Maks} = \\text{KLB} \\times L_{\\text{lahan}}$"
        },
        {
          "title": "Kemiringan Ram Kursi Roda",
          "content": "Standar maksimal $1:12$ ($\\text{panjang datar} \\ge 12 \\times \\text{beda tinggi}$)."
        },
        {
          "title": "Prinsip Desain Utama",
          "content": "Keseimbangan, Proporsi, Skala, Irama, Penekanan (Focal Point), dan Kesatuan (Unity)."
        }
      ]
    },
    "checklist": {
      "uts": [
        "Perbedaan perencanaan & perancangan",
        "Elemen & prinsip desain",
        "Konsep antropometri & Form Follows Function"
      ],
      "uas": [
        "Menghitung batas KDB & KLB",
        "Orientasi bangunan iklim tropis",
        "Bubble diagram & Universal Design"
      ]
    }
  },
  {
    "id": "pik",
    "name": "Pengantar Infrastruktur dan Kewilayahan",
    "shortName": "Infrastruktur & Wilayah",
    "code": "TPB-PIK",
    "sks": 2,
    "cluster": "Perencanaan & Infrastruktur",
    "cpmkStatus": "CPMK Siap",
    "icon": "map-pinned",
    "description": "Konsep wilayah, infrastruktur dasar (transportasi, air, sanitasi, energi), struktur ruang kota, model gravitasi, titik henti, dan KPBU.",
    "cpmk": [
      "CPMK-1: Memahami konsep ruang, wilayah (formal, fungsional, perencanaan), dan sistem penataan ruang nasional/daerah (RTRW).",
      "CPMK-2: Mengklasifikasikan jenis dan fungsi infrastruktur dasar wilayah (transportasi, sumber daya air, sanitasi, energi, telekomunikasi).",
      "CPMK-3: Menganalisis keterkaitan konektivitas infrastruktur terhadap pemerataan pembangunan dan pertumbuhan ekonomi wilayah (termasuk konteks Sumatera).",
      "CPMK-4: Menerapkan perhitungan dasar kebutuhan pelayanan infrastruktur (kepadatan penduduk, air bersih, drainase/limpasan, efisiensi transportasi).",
      "CPMK-5: Mengevaluasi siklus hidup infrastruktur, pembiayaan (APBN/KPBU), infrastruktur hijau, serta ketangguhan wilayah terhadap bencana."
    ],
    "syllabus": {
      "praUts": [
        "Pertemuan 1: Pengantar Konsep Wilayah, Ruang & Pembangunan Kewilayahan",
        "Pertemuan 2: Tipologi Wilayah (Formal, Fungsional/Nodal, Perencanaan) & Pusat Pertumbuhan",
        "Pertemuan 3: Sistem Penataan Ruang Indonesia (RTRWN, RTRWP, RTRWK, RDTR) & RTH",
        "Pertemuan 4: Definisi, Klasifikasi & Peran Infrastruktur Ekonomi dan Sosial",
        "Pertemuan 5: Infrastruktur Transportasi, Aksesibilitas & Konektivitas Wilayah (Studi Kasus Sumatera)",
        "Pertemuan 6: Infrastruktur Sumber Daya Air, Air Minum (SPAM) & Drainase Perkotaan",
        "Pertemuan 7: Infrastruktur Sanitasi, Pengelolaan Air Limbah & Persampahan",
        "Pertemuan 8: Ujian Tengah Semester (UTS)"
      ],
      "praUas": [
        "Pertemuan 9: Infrastruktur Energi, Ketenagalistrikan & Telekomunikasi Digital",
        "Pertemuan 10: Siklus Hidup Infrastruktur (Perencanaan, Konstruksi, Operasi & Pemeliharaan)",
        "Pertemuan 11: Pembiayaan Infrastruktur & Skema Kerjasama Pemerintah dengan Badan Usaha (KPBU/PPP)",
        "Pertemuan 12: Infrastruktur Hijau (Green Infrastructure) & Solusi Berbasis Alam (NbS)",
        "Pertemuan 13: Infrastruktur Tangguh Bencana & Adaptasi Perubahan Iklim Wilayah",
        "Pertemuan 14: Kota Cerdas (Smart City), Transit-Oriented Development (TOD) & Keterpaduan Antarmoda",
        "Pertemuan 15: Analisis Studi Kasus Isu Infrastruktur & Kewilayahan Indonesia",
        "Pertemuan 16: Ujian Akhir Semester (UAS)"
      ]
    },
    "chapters": [
      {
        "title": "Wilayah & Infrastruktur Dasar",
        "summary": "Wilayah homogen berdasarkan kesamaan ciri, sedangkan wilayah nodal berdasarkan hubungan pusat (*core*) dan daerah belakang (*hinterland*).",
        "formulas": [
          "Debit Rasional Drainase: $Q = 0{,}278 \\cdot C \\cdot I \\cdot A$"
        ]
      },
      {
        "title": "Model Gravitasi & Titik Henti",
        "summary": "Interaksi dua kota berbanding lurus dengan jumlah penduduknya dan berbanding terbalik dengan kuadrat jaraknya.",
        "formulas": [
          "$I_{AB} = k\\frac{P_A P_B}{d_{AB}^2}$",
          "Titik Henti: $D_{AB} = \\frac{d_{AB}}{1 + \\sqrt{P_A / P_B}}$ (dari kota lebih kecil $B$)"
        ]
      }
    ],
    "cheatSheet": {
      "uts": [
        {
          "title": "Kepadatan Penduduk",
          "content": "$\\rho_p = \\frac{\\text{Jumlah Penduduk}}{\\text{Luas Wilayah (km}^2\\text{)}}$"
        },
        {
          "title": "Kebutuhan Air Bersih Domestik",
          "content": "$Q_{\\text{air}} = \\text{Jumlah Penduduk} \\times \\text{Standar Pemakaian (L/orang/hari)}$"
        },
        {
          "title": "Debit Limpasan Rasional (Drainase)",
          "content": "$Q = 0{,}278 \\cdot C \\cdot I \\cdot A$ ($C$: koef. limpasan, $I$: mm/jam, $A$: $\\text{km}^2$, $Q$: $\\text{m}^3/\\text{s}$)"
        },
        {
          "title": "Proporsi RTH Kota (UU No. 26/2007)",
          "content": "Minimal $30\\%$ luas wilayah kota ($20\\%$ RTH publik + $10\\%$ RTH privat)."
        },
        {
          "title": "Siklus Hidup Infrastruktur",
          "content": "Perencanaan $\\to$ Perancangan $\\to$ Pengadaan/Konstruksi $\\to$ Operasi & Pemeliharaan (O&M) $\\to$ Rehabilitasi/Dekomisioning."
        }
      ],
      "uas": [
        {
          "title": "Kepadatan Penduduk",
          "content": "$\\rho_p = \\frac{\\text{Jumlah Penduduk}}{\\text{Luas Wilayah (km}^2\\text{)}}$"
        },
        {
          "title": "Kebutuhan Air Bersih Domestik",
          "content": "$Q_{\\text{air}} = \\text{Jumlah Penduduk} \\times \\text{Standar Pemakaian (L/orang/hari)}$"
        },
        {
          "title": "Debit Limpasan Rasional (Drainase)",
          "content": "$Q = 0{,}278 \\cdot C \\cdot I \\cdot A$ ($C$: koef. limpasan, $I$: mm/jam, $A$: $\\text{km}^2$, $Q$: $\\text{m}^3/\\text{s}$)"
        },
        {
          "title": "Proporsi RTH Kota (UU No. 26/2007)",
          "content": "Minimal $30\\%$ luas wilayah kota ($20\\%$ RTH publik + $10\\%$ RTH privat)."
        },
        {
          "title": "Siklus Hidup Infrastruktur",
          "content": "Perencanaan $\\to$ Perancangan $\\to$ Pengadaan/Konstruksi $\\to$ Operasi & Pemeliharaan (O&M) $\\to$ Rehabilitasi/Dekomisioning."
        }
      ]
    },
    "checklist": {
      "uts": [
        "Membedakan wilayah homogen & nodal",
        "Jenis infrastruktur dasar & hijau",
        "Rumus debit limpasan rasional"
      ],
      "uas": [
        "Menghitung lokasi Titik Henti",
        "Teori struktur ruang kota & Christaller",
        "Konsep TOD, Smart City, & KPBU"
      ]
    }
  }
];
