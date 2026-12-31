const SESSION_BANK = {
  "matdas": [
    {
      "id": "matdas-s1-01",
      "session": 1,
      "topic": "Pertidaksamaan Linear",
      "difficulty": "Mudah",
      "q": "Himpunan penyelesaian dari pertidaksamaan $2x - 5 < 3x + 1$ untuk $x \\in \\mathbb{R}$ adalah...",
      "options": [
        "$x < 6$",
        "$x > -6$",
        "$x < -6$",
        "$x > 6$"
      ],
      "ans": 1,
      "hint": "Kumpulkan suku bervariabel $x$ di satu ruas, dan balik tanda pertidaksamaan saat mengalikan/membagi dengan bilangan negatif.",
      "steps": [
        "Kurangi kedua ruas dengan $3x$ dan tambah $5$: $-x < 6$. Kalikan kedua ruas dengan $-1$ (tanda berbalik) sehingga diperoleh $x > -6$."
      ]
    },
    {
      "id": "matdas-s1-02",
      "session": 1,
      "topic": "Daerah Asal Fungsi",
      "difficulty": "Mudah",
      "q": "Daerah asal (domain) alami dari fungsi real $f(x) = \\sqrt{2x - 6}$ adalah...",
      "options": [
        "$x \\ge 3$",
        "$x \\ge 0$",
        "$x > 3$",
        "$x \\le 3$"
      ],
      "ans": 0,
      "hint": "Ekspresi di dalam tanda akar kuadrat harus lebih besar atau sama dengan nol agar bernilai real.",
      "steps": [
        "Syarat terdefinisi di $\\mathbb{R}$ adalah $2x - 6 \\ge 0 \\Rightarrow 2x \\ge 6 \\Rightarrow x \\ge 3$."
      ]
    },
    {
      "id": "matdas-s1-03",
      "session": 1,
      "topic": "Komposisi Fungsi",
      "difficulty": "Mudah",
      "q": "Diketahui $f(x) = 3x + 1$ dan $g(x) = x^2 - 2$. Nilai dari $(f \\circ g)(2)$ adalah...",
      "options": [
        "$7$",
        "$13$",
        "$5$",
        "$11$"
      ],
      "ans": 0,
      "hint": "Gunakan definisi $(f \\circ g)(2) = f(g(2))$. Hitung $g(2)$ terlebih dahulu.",
      "steps": [
        "Hitung $g(2) = 2^2 - 2 = 2$. Substitusikan ke $f(x)$: $f(g(2)) = f(2) = 3(2) + 1 = 7$."
      ]
    },
    {
      "id": "matdas-s1-04",
      "session": 1,
      "topic": "Limit Fungsi Aljabar",
      "difficulty": "Mudah",
      "q": "Nilai dari $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$ adalah...",
      "options": [
        "$6$",
        "$3$",
        "$9$",
        "$0$"
      ],
      "ans": 0,
      "hint": "Substitusi langsung menghasilkan $0/0$. Faktorkan pembilang dengan identitas $a^2 - b^2 = (a-b)(a+b)$.",
      "steps": [
        "Faktorkan: $\\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ untuk $x \\ne 3$. Maka $\\lim_{x \\to 3}(x + 3) = 3 + 3 = 6$."
      ]
    },
    {
      "id": "matdas-s1-05",
      "session": 1,
      "topic": "Aturan Dasar Turunan",
      "difficulty": "Mudah",
      "q": "Jika $f(x) = 4x^3 - 6x^2 + 5x - 9$, maka nilai turunan pertama $f'(2)$ adalah...",
      "options": [
        "$25$",
        "$21$",
        "$33$",
        "$29$"
      ],
      "ans": 3,
      "hint": "Gunakan aturan pangkat $\\frac{d}{dx}(x^n) = nx^{n-1}$ lalu masukkan $x = 2$.",
      "steps": [
        "$f'(x) = 12x^2 - 12x + 5$. Substitusi $x = 2$: $f'(2) = 12(4) - 12(2) + 5 = 48 - 24 + 5 = 29$."
      ]
    },
    {
      "id": "matdas-s1-06",
      "session": 1,
      "topic": "Integral Tak Tentu",
      "difficulty": "Mudah",
      "q": "Hasil dari integral tak tentu $\\int (6x^2 + 4x - 1)\\,dx$ adalah...",
      "options": [
        "$3x^3 + 2x^2 - x + C$",
        "$2x^3 + 2x^2 - x + C$",
        "$12x + 4 + C$",
        "$2x^3 + 4x^2 - x + C$"
      ],
      "ans": 1,
      "hint": "Gunakan aturan $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$.",
      "steps": [
        "Integralkan tiap suku: $\\frac{6}{3}x^3 + \\frac{4}{2}x^2 - x + C = 2x^3 + 2x^2 - x + C$."
      ]
    },
    {
      "id": "matdas-s2-01",
      "session": 2,
      "topic": "Limit Trigonometri",
      "difficulty": "Menengah",
      "q": "Nilai dari $\\lim_{x \\to 0} \\frac{\\sin(6x)}{2x}$ adalah...",
      "options": [
        "$3$",
        "$6$",
        "$1$",
        "$2$"
      ],
      "ans": 0,
      "hint": "Manfaatkan sifat dasar $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$.",
      "steps": [
        "Tulis ulang menjadi $3 \\cdot \\lim_{x \\to 0} \\frac{\\sin(6x)}{6x} = 3 \\cdot 1 = 3$."
      ]
    },
    {
      "id": "matdas-s2-02",
      "session": 2,
      "topic": "Kekontinuan Fungsi",
      "difficulty": "Menengah",
      "q": "Agar fungsi $f(x) = \\begin{cases} kx + 1, & x \\le 2 \\\\ x^2 + 3, & x > 2 \\end{cases}$ kontinu di $x = 2$, nilai konstanta $k$ adalah...",
      "options": [
        "$6$",
        "$4$",
        "$2$",
        "$3$"
      ],
      "ans": 3,
      "hint": "Syarat kontinu di $x=2$: limit kiri harus sama dengan limit kanan dan sama dengan $f(2)$.",
      "steps": [
        "Limit kiri $= 2k + 1$, limit kanan $= 2^2 + 3 = 7$. Agar kontinu: $2k + 1 = 7 \\Rightarrow k = 3$."
      ]
    },
    {
      "id": "matdas-s2-03",
      "session": 2,
      "topic": "Aturan Rantai",
      "difficulty": "Menengah",
      "q": "Diketahui $f(x) = (3x^2 - 2x)^4$. Nilai dari $f'(1)$ adalah...",
      "options": [
        "$12$",
        "$16$",
        "$4$",
        "$24$"
      ],
      "ans": 1,
      "hint": "Turunkan fungsi luar (pangkat 4) lalu kalikan dengan turunan fungsi di dalam kurung.",
      "steps": [
        "$f'(x) = 4(3x^2 - 2x)^3 (6x - 2)$. Untuk $x = 1$: $f'(1) = 4(3 - 2)^3(6 - 2) = 4(1)(4) = 16$."
      ]
    },
    {
      "id": "matdas-s2-04",
      "session": 2,
      "topic": "Persamaan Garis Singgung",
      "difficulty": "Menengah",
      "q": "Persamaan garis singgung kurva $y = x^3 - 2x + 1$ di titik dengan absis $x = 1$ adalah...",
      "options": [
        "$y = x - 1$",
        "$y = -x + 1$",
        "$y = x + 1$",
        "$y = 3x - 3$"
      ],
      "ans": 0,
      "hint": "Cari $y(1)$ dan gradien $m = y'(1)$, lalu pakai $y - y_1 = m(x - x_1)$.",
      "steps": [
        "$y(1) = 1 - 2 + 1 = 0$, sehingga titik singgung $(1,0)$. Gradien $y'(x) = 3x^2 - 2 \\Rightarrow m = 3(1) - 2 = 1$. Garis singgung: $y - 0 = 1(x - 1) \\Rightarrow y = x - 1$."
      ]
    },
    {
      "id": "matdas-s2-05",
      "session": 2,
      "topic": "Integral Tentu",
      "difficulty": "Menengah",
      "q": "Nilai dari integral tentu $\\int_0^2 (3x^2 + 2x)\\,dx$ adalah...",
      "options": [
        "$16$",
        "$10$",
        "$12$",
        "$8$"
      ],
      "ans": 2,
      "hint": "Cari antiturunan $F(x)$ lalu hitung $F(2) - F(0)$.",
      "steps": [
        "$F(x) = x^3 + x^2$. Evaluasi batas: $(2^3 + 2^2) - (0) = 8 + 4 = 12$."
      ]
    },
    {
      "id": "matdas-s2-06",
      "session": 2,
      "topic": "Integral Substitusi",
      "difficulty": "Menengah",
      "q": "Nilai dari $\\int_0^1 2x(x^2 + 1)^3\\,dx$ adalah...",
      "options": [
        "$\\frac{17}{4}$",
        "$4$",
        "$\\frac{7}{4}$",
        "$\\frac{15}{4}$"
      ],
      "ans": 3,
      "hint": "Substitusi $u = x^2 + 1 \\Rightarrow du = 2x\\,dx$, dan ubah batas ke $u$.",
      "steps": [
        "Saat $x=0 \\Rightarrow u=1$; saat $x=1 \\Rightarrow u=2$. $\\int_1^2 u^3\\,du = \\left[\\frac{u^4}{4}\\right]_1^2 = \\frac{16 - 1}{4} = \\frac{15}{4}$."
      ]
    },
    {
      "id": "matdas-s2-07",
      "session": 2,
      "topic": "Luas Daerah Antara Dua Kurva",
      "difficulty": "Menengah",
      "q": "Luas daerah yang dibatasi oleh kurva $y = x^2$ dan garis $y = 2x$ pada interval $0 \\le x \\le 2$ adalah...",
      "options": [
        "$4$ satuan luas",
        "$\\frac{4}{3}$ satuan luas",
        "$\\frac{8}{3}$ satuan luas",
        "$\\frac{2}{3}$ satuan luas"
      ],
      "ans": 1,
      "hint": "Pada $[0,2]$, $2x \\ge x^2$. Integralkan selisih kurva atas dikurangi kurva bawah.",
      "steps": [
        "$L = \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$ satuan luas."
      ]
    },
    {
      "id": "matdas-s3-01",
      "session": 3,
      "topic": "Aturan L'Hopital",
      "difficulty": "Lanjut",
      "q": "Nilai dari $\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$ adalah...",
      "options": [
        "$4$",
        "$0$",
        "$1$",
        "$2$"
      ],
      "ans": 3,
      "hint": "Bentuk awal adalah $0/0$. Terapkan Aturan L'Hopital dua kali berturut-turut.",
      "steps": [
        "L'Hopital 1: $\\lim_{x \\to 0} \\frac{2e^{2x} - 2}{2x}$ (masih $0/0$). L'Hopital 2: $\\lim_{x \\to 0} \\frac{4e^{2x}}{2} = \\frac{4}{2} = 2$."
      ]
    },
    {
      "id": "matdas-s3-02",
      "session": 3,
      "topic": "Optimasi dengan Turunan",
      "difficulty": "Lanjut",
      "q": "Seutas kawat sepanjang $40\\text{ m}$ dibentuk menjadi pagar kebun persegi panjang. Luas maksimum kebun yang dapat dibentuk adalah...",
      "options": [
        "$120\\text{ m}^2$",
        "$100\\text{ m}^2$",
        "$96\\text{ m}^2$",
        "$80\\text{ m}^2$"
      ],
      "ans": 1,
      "hint": "Dari keliling $2(p+l) = 40$, nyatakan $l = 20 - p$, lalu maksimalkan $L(p) = p(20-p)$.",
      "steps": [
        "$L(p) = 20p - p^2 \\Rightarrow L'(p) = 20 - 2p = 0 \\Rightarrow p = 10\\text{ m}$ dan $l = 10\\text{ m}$ ($L'' = -2 < 0$). Luas maksimum $= 10 \\times 10 = 100\\text{ m}^2$."
      ]
    },
    {
      "id": "matdas-s3-03",
      "session": 3,
      "topic": "Turunan Implisit",
      "difficulty": "Lanjut",
      "q": "Diberikan persamaan kurva implisit $x^2 + xy + y^2 = 7$. Nilai $\\frac{dy}{dx}$ di titik $(1, 2)$ adalah...",
      "options": [
        "$-\\frac{2}{5}$",
        "$\\frac{4}{5}$",
        "$-\\frac{5}{4}$",
        "$-\\frac{4}{5}$"
      ],
      "ans": 3,
      "hint": "Turunkan kedua ruas terhadap $x$ (ingat aturan perkalian untuk $xy$), lalu substitusi $x=1, y=2$.",
      "steps": [
        "$2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{2x+y}{x+2y}$. Di $(1,2)$: $\\frac{dy}{dx} = -\\frac{2(1)+2}{1+2(2)} = -\\frac{4}{5}$."
      ]
    },
    {
      "id": "matdas-s3-04",
      "session": 3,
      "topic": "Integral Parsial",
      "difficulty": "Lanjut",
      "q": "Nilai dari integral tentu $\\int_0^1 x e^x\\,dx$ adalah...",
      "options": [
        "$e$",
        "$1$",
        "$e + 1$",
        "$e - 1$"
      ],
      "ans": 1,
      "hint": "Pilih $u = x$ dan $dv = e^x\\,dx$ dalam rumus integral parsial.",
      "steps": [
        "$\\left[x e^x\\right]_0^1 - \\int_0^1 e^x\\,dx = (e - 0) - (e - 1) = 1$."
      ]
    },
    {
      "id": "matdas-s3-05",
      "session": 3,
      "topic": "Volume Benda Putar",
      "difficulty": "Lanjut",
      "q": "Daerah di bawah kurva $y = \\sqrt{x}$ pada $0 \\le x \\le 4$ diputar $360^\\circ$ mengelilingi sumbu-$x$. Volume benda putar yang terbentuk adalah...",
      "options": [
        "$12\\pi$ satuan volume",
        "$8\\pi$ satuan volume",
        "$16\\pi$ satuan volume",
        "$4\\pi$ satuan volume"
      ],
      "ans": 1,
      "hint": "Gunakan metode cakram $V = \\pi \\int_a^b [f(x)]^2\\,dx$.",
      "steps": [
        "$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\left[\\frac{x^2}{2}\\right]_0^4 = \\pi \\cdot 8 = 8\\pi$ satuan volume."
      ]
    },
    {
      "id": "matdas-s3-06",
      "session": 3,
      "topic": "Persamaan Diferensial Terpisah",
      "difficulty": "Lanjut",
      "q": "Jika $y(x)$ memenuhi $\\frac{dy}{dx} = 2xy$ dengan syarat awal $y(0) = 3$, maka nilai $y(1)$ adalah...",
      "options": [
        "$3e$",
        "$6e$",
        "$3e^2$",
        "$3$"
      ],
      "ans": 0,
      "hint": "Pisahkan variabel menjadi $\\frac{1}{y}\\,dy = 2x\\,dx$ lalu integralkan kedua ruas.",
      "steps": [
        "$\\ln|y| = x^2 + C \\Rightarrow y = Ae^{x^2}$. Karena $y(0)=3$, maka $A=3$ dan $y(1) = 3e^{1^2} = 3e$."
      ]
    },
    {
      "id": "matdas-s3-07",
      "session": 3,
      "topic": "Determinan Matriks 3x3",
      "difficulty": "Lanjut",
      "q": "Determinan dari matriks $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 3 & 4 & 2 \\\\ 1 & 0 & 3 \\end{pmatrix}$ adalah...",
      "options": [
        "$19$",
        "$15$",
        "$17$",
        "$24$"
      ],
      "ans": 2,
      "hint": "Ekspansi kofaktor baris pertama karena memiliki satu elemen $0$.",
      "steps": [
        "$\\det(A) = 2(4\\cdot 3 - 2\\cdot 0) - 1(3\\cdot 3 - 2\\cdot 1) + 0 = 24 - 7 = 17$."
      ]
    }
  ],
  "fisdas": [
    {
      "id": "fisdas-s1-01",
      "session": 1,
      "topic": "Analisis Dimensi",
      "difficulty": "Mudah",
      "q": "Dimensi dari besaran gaya ($F = m \\cdot a$) dalam sistem SI adalah...",
      "options": [
        "$[M][L][T]^{-2}$",
        "$[M][L][T]^{-1}$",
        "$[M][L]^{-1}[T]^{-2}$",
        "$[M][L]^2[T]^{-2}$"
      ],
      "ans": 0,
      "hint": "Uraikan satuan newton ($\\text{kg}\\cdot\\text{m/s}^2$) ke dalam dimensi massa $[M]$, panjang $[L]$, dan waktu $[T]$.",
      "steps": [
        "Massa berdimensi $[M]$ dan percepatan ($\\text{m/s}^2$) berdimensi $[L][T]^{-2}$, sehingga dimensi gaya adalah $[M][L][T]^{-2}$."
      ]
    },
    {
      "id": "fisdas-s1-02",
      "session": 1,
      "topic": "Perkalian Titik Vektor",
      "difficulty": "Mudah",
      "q": "Diketahui vektor $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ dan $\\vec{B} = 2\\hat{i} - \\hat{j}$. Hasil perkalian titik (dot product) $\\vec{A} \\cdot \\vec{B}$ adalah...",
      "options": [
        "$2$",
        "$-2$",
        "$6$",
        "$10$"
      ],
      "ans": 0,
      "hint": "Gunakan rumus $\\vec{A}\\cdot\\vec{B} = A_x B_x + A_y B_y$.",
      "steps": [
        "$\\vec{A} \\cdot \\vec{B} = (3)(2) + (4)(-1) = 6 - 4 = 2$."
      ]
    },
    {
      "id": "fisdas-s1-03",
      "session": 1,
      "topic": "Kinematika GLBB",
      "difficulty": "Mudah",
      "q": "Sebuah partikel bergerak lurus dengan kecepatan awal $4\\text{ m/s}$ dan percepatan tetap $3\\text{ m/s}^2$. Jarak yang ditempuh partikel selama $5\\text{ s}$ adalah...",
      "options": [
        "$35{,}0\\text{ m}$",
        "$75{,}0\\text{ m}$",
        "$57{,}5\\text{ m}$",
        "$47{,}5\\text{ m}$"
      ],
      "ans": 2,
      "hint": "Substitusikan $v_0, a, t$ ke persamaan $s = v_0 t + \\frac{1}{2}at^2$.",
      "steps": [
        "$s = (4)(5) + \\frac{1}{2}(3)(5^2) = 20 + 37{,}5 = 57{,}5\\text{ m}$."
      ]
    },
    {
      "id": "fisdas-s1-04",
      "session": 1,
      "topic": "Hukum II Newton",
      "difficulty": "Mudah",
      "q": "Sebuah balok bermassa $5\\text{ kg}$ diletakkan di lantai datar licin lalu ditarik gaya mendatar konstan $20\\text{ N}$. Percepatan balok adalah...",
      "options": [
        "$5\\text{ m/s}^2$",
        "$10\\text{ m/s}^2$",
        "$4\\text{ m/s}^2$",
        "$2\\text{ m/s}^2$"
      ],
      "ans": 2,
      "hint": "Lantai licin berarti gaya gesek nol. Gunakan $a = \\Sigma F / m$.",
      "steps": [
        "Berdasarkan Hukum II Newton: $a = \\frac{F}{m} = \\frac{20\\text{ N}}{5\\text{ kg}} = 4\\text{ m/s}^2$."
      ]
    },
    {
      "id": "fisdas-s1-05",
      "session": 1,
      "topic": "Energi Kinetik",
      "difficulty": "Mudah",
      "q": "Benda bermassa $2\\text{ kg}$ bergerak dengan kelajuan $6\\text{ m/s}$. Besar energi kinetik translasi benda tersebut adalah...",
      "options": [
        "$18\\text{ J}$",
        "$12\\text{ J}$",
        "$36\\text{ J}$",
        "$72\\text{ J}$"
      ],
      "ans": 2,
      "hint": "Gunakan rumus $E_k = \\frac{1}{2}mv^2$.",
      "steps": [
        "$E_k = \\frac{1}{2}(2\\text{ kg})(6\\text{ m/s})^2 = 1 \\times 36 = 36\\text{ J}$."
      ]
    },
    {
      "id": "fisdas-s1-06",
      "session": 1,
      "topic": "Tekanan Hidrostatis",
      "difficulty": "Mudah",
      "q": "Besar tekanan hidrostatis (tidak termasuk tekanan atmosfer) pada kedalaman $5\\text{ m}$ di dalam air ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) adalah...",
      "options": [
        "$500\\text{ kPa}$",
        "$50\\text{ kPa}$",
        "$5\\text{ kPa}$",
        "$25\\text{ kPa}$"
      ],
      "ans": 1,
      "hint": "Gunakan $P_h = \\rho g h$ lalu konversi pascal ke kilopascal ($1\\text{ kPa} = 1000\\text{ Pa}$).",
      "steps": [
        "$P_h = 1000 \\times 10 \\times 5 = 50.000\\text{ Pa} = 50\\text{ kPa}$."
      ]
    },
    {
      "id": "fisdas-s2-01",
      "session": 2,
      "topic": "Gerak Parabola",
      "difficulty": "Menengah",
      "q": "Peluru ditembakkan dari tanah dengan kecepatan awal $20\\text{ m/s}$ dan sudut elevasi $30^\\circ$ ($g = 10\\text{ m/s}^2$). Tinggi maksimum yang dicapai peluru adalah...",
      "options": [
        "$2{,}5\\text{ m}$",
        "$15{,}0\\text{ m}$",
        "$5{,}0\\text{ m}$",
        "$10{,}0\\text{ m}$"
      ],
      "ans": 2,
      "hint": "Gunakan $h_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}$ dengan $\\sin 30^\\circ = 0{,}5$.",
      "steps": [
        "$h_{\\max} = \\frac{20^2 \\cdot (0{,}5)^2}{2(10)} = \\frac{400 \\cdot 0{,}25}{20} = \\frac{100}{20} = 5{,}0\\text{ m}$."
      ]
    },
    {
      "id": "fisdas-s2-02",
      "session": 2,
      "topic": "Gaya Gesek Kinetis",
      "difficulty": "Menengah",
      "q": "Balok bermassa $4\\text{ kg}$ ditarik gaya mendatar $20\\text{ N}$ di atas bidang datar kasar dengan $\\mu_k = 0{,}2$ ($g = 10\\text{ m/s}^2$). Percepatan balok adalah...",
      "options": [
        "$4\\text{ m/s}^2$",
        "$3\\text{ m/s}^2$",
        "$2\\text{ m/s}^2$",
        "$5\\text{ m/s}^2$"
      ],
      "ans": 1,
      "hint": "Hitung gaya normal $N = mg$, lalu $f_k = \\mu_k N$, kemudian $a = (F - f_k)/m$.",
      "steps": [
        "$N = 4 \\times 10 = 40\\text{ N}$, sehingga $f_k = 0{,}2 \\times 40 = 8\\text{ N}$. Maka $a = \\frac{20 - 8}{4} = 3\\text{ m/s}^2$."
      ]
    },
    {
      "id": "fisdas-s2-03",
      "session": 2,
      "topic": "Usaha oleh Gaya Bersudut",
      "difficulty": "Menengah",
      "q": "Sebuah peti ditarik dengan gaya $50\\text{ N}$ yang membentuk sudut $60^\\circ$ terhadap lantai horizontal hingga berpindah sejauh $8\\text{ m}$. Usaha yang dilakukan gaya tersebut adalah...",
      "options": [
        "$400\\text{ J}$",
        "$250\\text{ J}$",
        "$200\\sqrt{3}\\text{ J}$",
        "$200\\text{ J}$"
      ],
      "ans": 3,
      "hint": "Gunakan $W = F \\cdot s \\cdot \\cos\\theta$ dengan $\\cos 60^\\circ = 0{,}5$.",
      "steps": [
        "$W = 50 \\times 8 \\times \\cos 60^\\circ = 400 \\times 0{,}5 = 200\\text{ J}$."
      ]
    },
    {
      "id": "fisdas-s2-04",
      "session": 2,
      "topic": "Tumbukan Tidak Lenting Sama Sekali",
      "difficulty": "Menengah",
      "q": "Benda A bermassa $2\\text{ kg}$ bergerak $6\\text{ m/s}$ menumbuk benda B bermassa $4\\text{ kg}$ yang diam. Jika setelah tumbukan keduanya menyatu, kecepatan gabungan keduanya adalah...",
      "options": [
        "$3\\text{ m/s}$",
        "$2\\text{ m/s}$",
        "$4\\text{ m/s}$",
        "$1\\text{ m/s}$"
      ],
      "ans": 1,
      "hint": "Terapkan Hukum Kekekalan Momentum: $m_A v_A + m_B v_B = (m_A + m_B)v'$.",
      "steps": [
        "$(2)(6) + (4)(0) = (2 + 4)v' \\Rightarrow 12 = 6v' \\Rightarrow v' = 2\\text{ m/s}$."
      ]
    },
    {
      "id": "fisdas-s2-05",
      "session": 2,
      "topic": "Momen Gaya (Torsi)",
      "difficulty": "Menengah",
      "q": "Seorang teknisi memutar baut menggunakan kunci pas sepanjang $40\\text{ cm}$ dengan gaya $25\\text{ N}$ tegak lurus terhadap gagang kunci. Besar torsi yang dihasilkan adalah...",
      "options": [
        "$62{,}5\\text{ N}\\cdot\\text{m}$",
        "$10\\text{ N}\\cdot\\text{m}$",
        "$100\\text{ N}\\cdot\\text{m}$",
        "$1000\\text{ N}\\cdot\\text{m}$"
      ],
      "ans": 1,
      "hint": "Konversikan panjang lengan ke meter ($40\\text{ cm} = 0{,}4\\text{ m}$) lalu hitung $\\tau = rF\\sin 90^\\circ$.",
      "steps": [
        "$\\tau = r F \\sin 90^\\circ = 0{,}4\\text{ m} \\times 25\\text{ N} \\times 1 = 10\\text{ N}\\cdot\\text{m}$."
      ]
    },
    {
      "id": "fisdas-s2-06",
      "session": 2,
      "topic": "Persamaan Kontinuitas Fluida",
      "difficulty": "Menengah",
      "q": "Air mengalir melalui pipa berpenampang $20\\text{ cm}^2$ dengan kelajuan $2\\text{ m/s}$, lalu masuk ke pipa menyempit berpenampang $5\\text{ cm}^2$. Kelajuan air di pipa sempit adalah...",
      "options": [
        "$10\\text{ m/s}$",
        "$0{,}5\\text{ m/s}$",
        "$8\\text{ m/s}$",
        "$4\\text{ m/s}$"
      ],
      "ans": 2,
      "hint": "Gunakan kekekalan debit $A_1 v_1 = A_2 v_2$.",
      "steps": [
        "$v_2 = \\frac{A_1 v_1}{A_2} = \\frac{20 \\times 2}{5} = 8\\text{ m/s}$."
      ]
    },
    {
      "id": "fisdas-s2-07",
      "session": 2,
      "topic": "Periode Osilasi Pegas",
      "difficulty": "Menengah",
      "q": "Sebuah beban bermassa $0{,}4\\text{ kg}$ digantung pada pegas berkonstanta $k = 10\\text{ N/m}$ lalu digetarkan harmonis. Periode getaran sistem pegas-massa tersebut adalah...",
      "options": [
        "$2\\pi\\text{ s}$",
        "$0{,}4\\pi\\text{ s}$",
        "$0{,}8\\pi\\text{ s}$",
        "$0{,}2\\pi\\text{ s}$"
      ],
      "ans": 1,
      "hint": "Gunakan rumus periode pegas $T = 2\\pi\\sqrt{\\frac{m}{k}}$.",
      "steps": [
        "$T = 2\\pi\\sqrt{\\frac{0{,}4}{10}} = 2\\pi\\sqrt{0{,}04} = 2\\pi(0{,}2) = 0{,}4\\pi\\text{ s}$."
      ]
    },
    {
      "id": "fisdas-s3-01",
      "session": 3,
      "topic": "Mesin Atwood (Katrol Licin)",
      "difficulty": "Lanjut",
      "q": "Dua beban $m_1 = 3\\text{ kg}$ dan $m_2 = 5\\text{ kg}$ dihubungkan tali lewat katrol licin tak bermassa ($g = 10\\text{ m/s}^2$). Tegangan tali $T$ saat sistem dilepaskan adalah...",
      "options": [
        "$25{,}0\\text{ N}$",
        "$37{,}5\\text{ N}$",
        "$42{,}5\\text{ N}$",
        "$30{,}0\\text{ N}$"
      ],
      "ans": 1,
      "hint": "Cari percepatan sistem $a = \\frac{m_2 - m_1}{m_1 + m_2}g$, lalu cari $T$ dari benda $m_1$ yang naik ($T - m_1 g = m_1 a$).",
      "steps": [
        "Percepatan $a = \\frac{5 - 3}{5 + 3}(10) = 2{,}5\\text{ m/s}^2$. Untuk $m_1$ yang bergerak ke atas: $T = m_1(g + a) = 3(10 + 2{,}5) = 37{,}5\\text{ N}$."
      ]
    },
    {
      "id": "fisdas-s3-02",
      "session": 3,
      "topic": "Kekekalan Energi & Pegas",
      "difficulty": "Lanjut",
      "q": "Balok bermassa $2\\text{ kg}$ meluncur dari diam dari ketinggian $1{,}8\\text{ m}$ pada lintasan licin lalu menumbuk pegas mendatar berkonstanta $800\\text{ N/m}$ ($g = 10\\text{ m/s}^2$). Pemendekan maksimum pegas adalah...",
      "options": [
        "$30\\text{ cm}$",
        "$45\\text{ cm}$",
        "$15\\text{ cm}$",
        "$20\\text{ cm}$"
      ],
      "ans": 0,
      "hint": "Seluruh energi potensial gravitasi $mgh$ diubah menjadi energi potensial pegas $\\frac{1}{2}kx^2$ saat pegas tertekan maksimum.",
      "steps": [
        "$mgh = \\frac{1}{2}kx^2 \\Rightarrow (2)(10)(1{,}8) = \\frac{1}{2}(800)x^2 \\Rightarrow 36 = 400x^2 \\Rightarrow x^2 = 0{,}09 \\Rightarrow x = 0{,}3\\text{ m} = 30\\text{ cm}$."
      ]
    },
    {
      "id": "fisdas-s3-03",
      "session": 3,
      "topic": "Gerak Menggelinding Silinder Pejal",
      "difficulty": "Lanjut",
      "q": "Sebuah silinder pejal ($I = \\frac{1}{2}mR^2$) menggelinding tanpa selip dari keadaan diam menuruni bidang miring setinggi $h = 3\\text{ m}$ ($g = 10\\text{ m/s}^2$). Kelajuan pusat massa di dasar bidang adalah...",
      "options": [
        "$2\\sqrt{15}\\text{ m/s}$",
        "$\\sqrt{30}\\text{ m/s}$",
        "$2\\sqrt{10}\\text{ m/s}$",
        "$6\\text{ m/s}$"
      ],
      "ans": 2,
      "hint": "Gunakan kekekalan energi mekanik: $mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ dengan $\\omega = v/R$.",
      "steps": [
        "$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mR^2\\right)\\frac{v^2}{R^2} = \\frac{3}{4}mv^2 \\Rightarrow v = \\sqrt{\\frac{4}{3}gh} = \\sqrt{\\frac{4}{3}(10)(3)} = \\sqrt{40} = 2\\sqrt{10}\\text{ m/s}$."
      ]
    },
    {
      "id": "fisdas-s3-04",
      "session": 3,
      "topic": "Teorema Torricelli",
      "difficulty": "Lanjut",
      "q": "Tangki air besar terbuka memiliki lubang bocor kecil pada kedalaman $5\\text{ m}$ di bawah permukaan air ($g = 10\\text{ m/s}^2$). Kecepatan semburan air keluar dari lubang adalah...",
      "options": [
        "$15\\text{ m/s}$",
        "$7{,}1\\text{ m/s}$",
        "$10\\text{ m/s}$",
        "$5\\text{ m/s}$"
      ],
      "ans": 2,
      "hint": "Terapkan persamaan Bernoulli antara permukaan atas tangki dan lubang kecil: $v = \\sqrt{2gh}$.",
      "steps": [
        "Menurut Teorema Torricelli (turunan Bernoulli): $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = \\sqrt{100} = 10\\text{ m/s}$."
      ]
    },
    {
      "id": "fisdas-s3-05",
      "session": 3,
      "topic": "Persamaan Gelombang Berjalan",
      "difficulty": "Lanjut",
      "q": "Gelombang berjalan pada tali memenuhi $y(x,t) = 0{,}04\\sin(20\\pi t - 4\\pi x)$ dengan $x, y$ dalam meter dan $t$ dalam sekon. Cepat rambat gelombang dan panjang gelombangnya berturut-turut adalah...",
      "options": [
        "$5\\text{ m/s}$ dan $2{,}0\\text{ m}$",
        "$10\\text{ m/s}$ dan $0{,}5\\text{ m}$",
        "$5\\text{ m/s}$ dan $0{,}5\\text{ m}$",
        "$20\\text{ m/s}$ dan $4{,}0\\text{ m}$"
      ],
      "ans": 2,
      "hint": "Identifikasi $\\omega = 20\\pi$ dan $k = 4\\pi$, lalu hitung $v = \\omega/k$ dan $\\lambda = 2\\pi/k$.",
      "steps": [
        "Dari bentuk $A\\sin(\\omega t - kx)$, diperoleh $\\omega = 20\\pi\\text{ rad/s}$ dan $k = 4\\pi\\text{ rad/m}$. Maka $v = \\frac{\\omega}{k} = \\frac{20\\pi}{4\\pi} = 5\\text{ m/s}$ dan $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{4\\pi} = 0{,}5\\text{ m}$."
      ]
    },
    {
      "id": "fisdas-s3-06",
      "session": 3,
      "topic": "Mesin Carnot",
      "difficulty": "Lanjut",
      "q": "Sebuah mesin Carnot bekerja antara reservoir panas $600\\text{ K}$ dan reservoir dingin $300\\text{ K}$. Jika mesin menyerap kalor $800\\text{ J}$ per siklus, usaha maksimum yang dihasilkan adalah...",
      "options": [
        "$400\\text{ J}$",
        "$600\\text{ J}$",
        "$200\\text{ J}$",
        "$300\\text{ J}$"
      ],
      "ans": 0,
      "hint": "Hitung efisiensi Carnot $\\eta = 1 - \\frac{T_C}{T_H}$, lalu cari $W = \\eta \\cdot Q_H$.",
      "steps": [
        "$\\eta = 1 - \\frac{300}{600} = 0{,}5$ ($50\\%$). Maka usaha yang dihasilkan $W = 0{,}5 \\times 800\\text{ J} = 400\\text{ J}$."
      ]
    },
    {
      "id": "fisdas-s3-07",
      "session": 3,
      "topic": "Hukum I Termodinamika",
      "difficulty": "Lanjut",
      "q": "Suatu gas ideal menyerap kalor $500\\text{ J}$ dan memuai secara isobarik pada tekanan $200\\text{ Pa}$ dengan pertambahan volume $1{,}5\\text{ m}^3$. Perubahan energi dalam ($\\Delta U$) gas adalah...",
      "options": [
        "$100\\text{ J}$",
        "$800\\text{ J}$",
        "$300\\text{ J}$",
        "$200\\text{ J}$"
      ],
      "ans": 3,
      "hint": "Hitung usaha isobarik $W = P\\Delta V$, lalu gunakan $\\Delta U = Q - W$.",
      "steps": [
        "Usaha ekspansi isobarik $W = P\\Delta V = 200 \\times 1{,}5 = 300\\text{ J}$. Menurut Hukum I Termodinamika: $\\Delta U = Q - W = 500 - 300 = 200\\text{ J}$."
      ]
    }
  ],
  "kimdas": [
    {
      "id": "kimdas-s1-01",
      "session": 1,
      "topic": "Partikel Subatomik",
      "difficulty": "Mudah",
      "q": "Jumlah proton, neutron, dan elektron dalam ion $^{23}_{11}\\text{Na}^+$ berturut-turut adalah...",
      "options": [
        "$11, 12, 10$",
        "$11, 12, 11$",
        "$11, 23, 10$",
        "$12, 11, 10$"
      ],
      "ans": 0,
      "hint": "Nomor atom = jumlah proton, neutron = nomor massa $-$ nomor atom, dan muatan $+1$ berarti melepas 1 elektron.",
      "steps": [
        "Proton $= 11$, neutron $= 23 - 11 = 12$, dan karena bermuatan $+1$ maka elektron $= 11 - 1 = 10$."
      ]
    },
    {
      "id": "kimdas-s1-02",
      "session": 1,
      "topic": "Massa Molar Senyawa",
      "difficulty": "Mudah",
      "q": "Jika $A_r\\text{ H} = 1$, $\\text{S} = 32$, dan $\\text{O} = 16$, massa molar ($M_r$) asam sulfat ($\\text{H}_2\\text{SO}_4$) adalah...",
      "options": [
        "$82\\text{ g/mol}$",
        "$49\\text{ g/mol}$",
        "$96\\text{ g/mol}$",
        "$98\\text{ g/mol}$"
      ],
      "ans": 3,
      "hint": "Jumlahkan massa atom relatif setiap atom penyusun: $2(A_r\\text{ H}) + A_r\\text{ S} + 4(A_r\\text{ O})$.",
      "steps": [
        "$M_r(\\text{H}_2\\text{SO}_4) = 2(1) + 32 + 4(16) = 2 + 32 + 64 = 98\\text{ g/mol}$."
      ]
    },
    {
      "id": "kimdas-s1-03",
      "session": 1,
      "topic": "Konsep Mol & Bilangan Avogadro",
      "difficulty": "Mudah",
      "q": "Jumlah molekul air yang terdapat dalam $18\\text{ gram}$ $\\text{H}_2\\text{O}$ ($M_r = 18\\text{ g/mol}$) adalah...",
      "options": [
        "$6{,}02 \\times 10^{23}$ molekul",
        "$3{,}01 \\times 10^{23}$ molekul",
        "$1{,}20 \\times 10^{24}$ molekul",
        "$18 \\times 10^{23}$ molekul"
      ],
      "ans": 0,
      "hint": "Hitung mol dengan $n = m/M_r$, lalu kalikan dengan bilangan Avogadro $N_A = 6{,}02 \\times 10^{23}$.",
      "steps": [
        "$n = \\frac{18}{18} = 1\\text{ mol}$, sehingga jumlah molekul $= 1 \\times 6{,}02 \\times 10^{23} = 6{,}02 \\times 10^{23}$ molekul."
      ]
    },
    {
      "id": "kimdas-s1-04",
      "session": 1,
      "topic": "Konfigurasi Elektron",
      "difficulty": "Mudah",
      "q": "Konfigurasi elektron keadaan dasar atom klorin ($_{17}\\text{Cl}$) adalah...",
      "options": [
        "$[\\text{Ne}]\\,3s^2\\,3p^6$",
        "$[\\text{Ne}]\\,3s^2\\,3p^4$",
        "$[\\text{Ne}]\\,3s^2\\,3p^3$",
        "$[\\text{Ne}]\\,3s^2\\,3p^5$"
      ],
      "ans": 3,
      "hint": "Inti neon ($\\text{Ne}$) mewakili 10 elektron; sisa 7 elektron menempati kulit $n = 3$.",
      "steps": [
        "Atom $_{17}\\text{Cl}$ memiliki 17 elektron: $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5$ atau disingkat $[\\text{Ne}]\\,3s^2\\,3p^5$."
      ]
    },
    {
      "id": "kimdas-s1-05",
      "session": 1,
      "topic": "Molaritas Larutan",
      "difficulty": "Mudah",
      "q": "Sebanyak $4\\text{ gram}$ $\\text{NaOH}$ ($M_r = 40\\text{ g/mol}$) dilarutkan dalam air hingga volume total $500\\text{ mL}$. Molaritas larutan yang terbentuk adalah...",
      "options": [
        "$0{,}5\\text{ M}$",
        "$0{,}2\\text{ M}$",
        "$0{,}4\\text{ M}$",
        "$0{,}1\\text{ M}$"
      ],
      "ans": 1,
      "hint": "Ubah volume ke liter ($500\\text{ mL} = 0{,}5\\text{ L}$), lalu gunakan $M = n / V$.",
      "steps": [
        "$n = \\frac{4}{40} = 0{,}1\\text{ mol}$ dan $V = 0{,}5\\text{ L}$. Maka $M = \\frac{0{,}1}{0{,}5} = 0{,}2\\text{ M}$."
      ]
    },
    {
      "id": "kimdas-s1-06",
      "session": 1,
      "topic": "pH Asam Kuat",
      "difficulty": "Mudah",
      "q": "Nilai pH dari larutan asam kuat $\\text{HCl}$ $0{,}001\\text{ M}$ pada suhu $25^\\circ\\text{C}$ adalah...",
      "options": [
        "$2$",
        "$1$",
        "$3$",
        "$11$"
      ],
      "ans": 2,
      "hint": "$\\text{HCl}$ terionisasi sempurna sehingga $[\\text{H}^+] = M_{\\text{HCl}} = 10^{-3}\\text{ M}$, lalu pakai $\\text{pH} = -\\log[\\text{H}^+]$.",
      "steps": [
        "$[\\text{H}^+] = 10^{-3}\\text{ M} \\Rightarrow \\text{pH} = -\\log(10^{-3}) = 3$."
      ]
    },
    {
      "id": "kimdas-s2-01",
      "session": 2,
      "topic": "Persamaan Gas Ideal",
      "difficulty": "Menengah",
      "q": "Volume yang ditempati oleh $2\\text{ mol}$ gas ideal pada suhu $300\\text{ K}$ dan tekanan $2\\text{ atm}$ ($R = 0{,}082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$) adalah...",
      "options": [
        "$24{,}6\\text{ L}$",
        "$22{,}4\\text{ L}$",
        "$49{,}2\\text{ L}$",
        "$12{,}3\\text{ L}$"
      ],
      "ans": 0,
      "hint": "Gunakan persamaan gas ideal $V = \\frac{nRT}{P}$.",
      "steps": [
        "$V = \\frac{2 \\times 0{,}082 \\times 300}{2} = 0{,}082 \\times 300 = 24{,}6\\text{ L}$."
      ]
    },
    {
      "id": "kimdas-s2-02",
      "session": 2,
      "topic": "Pereaksi Pembatas",
      "difficulty": "Menengah",
      "q": "Pada reaksi $2\\text{H}_2(g) + \\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l)$, jika $3\\text{ mol}$ $\\text{H}_2$ direaksikan dengan $2\\text{ mol}$ $\\text{O}_2$, massa maksimum $\\text{H}_2\\text{O}$ ($M_r = 18$) yang terbentuk adalah...",
      "options": [
        "$54\\text{ g}$",
        "$36\\text{ g}$",
        "$90\\text{ g}$",
        "$72\\text{ g}$"
      ],
      "ans": 0,
      "hint": "Bandingkan rasio mol terhadap koefisien reaksi untuk menemukan pereaksi pembatas.",
      "steps": [
        "Rasio $\\text{H}_2 = 3/2 = 1{,}5$ dan rasio $\\text{O}_2 = 2/1 = 2$, sehingga $\\text{H}_2$ adalah pereaksi pembatas. Mol $\\text{H}_2\\text{O} = \\frac{2}{2} \\times 3 = 3\\text{ mol}$, sehingga massanya $3 \\times 18 = 54\\text{ g}$."
      ]
    },
    {
      "id": "kimdas-s2-03",
      "session": 2,
      "topic": "Pengenceran Larutan",
      "difficulty": "Menengah",
      "q": "Volume larutan stok $\\text{H}_2\\text{SO}_4$ $2\\text{ M}$ yang diperlukan untuk membuat $200\\text{ mL}$ larutan $\\text{H}_2\\text{SO}_4$ $0{,}5\\text{ M}$ adalah...",
      "options": [
        "$150\\text{ mL}$",
        "$100\\text{ mL}$",
        "$25\\text{ mL}$",
        "$50\\text{ mL}$"
      ],
      "ans": 3,
      "hint": "Gunakan rumus pengenceran $M_1 V_1 = M_2 V_2$.",
      "steps": [
        "$2 \\cdot V_1 = 0{,}5 \\cdot 200 \\Rightarrow V_1 = \\frac{100}{2} = 50\\text{ mL}$."
      ]
    },
    {
      "id": "kimdas-s2-04",
      "session": 2,
      "topic": "Bilangan Oksidasi",
      "difficulty": "Menengah",
      "q": "Bilangan oksidasi atom kromium ($\\text{Cr}$) dalam senyawa kalium dikromat ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) adalah...",
      "options": [
        "$+7$",
        "$+4$",
        "$+3$",
        "$+6$"
      ],
      "ans": 3,
      "hint": "Jumlah seluruh bilangan oksidasi dalam senyawa netral adalah $0$, dengan $\\text{K} = +1$ dan $\\text{O} = -2$.",
      "steps": [
        "$2(+1) + 2(\\text{biloks Cr}) + 7(-2) = 0 \\Rightarrow 2(\\text{biloks Cr}) = 12 \\Rightarrow \\text{biloks Cr} = +6$."
      ]
    },
    {
      "id": "kimdas-s2-05",
      "session": 2,
      "topic": "Termokimia (Entalpi Pembentukan)",
      "difficulty": "Menengah",
      "q": "Diketahui $\\Delta H_f^\\circ$ $\\text{CH}_4(g) = -75\\text{ kJ/mol}$, $\\text{CO}_2(g) = -394\\text{ kJ/mol}$, dan $\\text{H}_2\\text{O}(l) = -286\\text{ kJ/mol}$. Perubahan entalpi pembakaran $\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$ adalah...",
      "options": [
        "$-605\\text{ kJ/mol}$",
        "$-891\\text{ kJ/mol}$",
        "$-966\\text{ kJ/mol}$",
        "$-1041\\text{ kJ/mol}$"
      ],
      "ans": 1,
      "hint": "Ingat $\\Delta H_f^\\circ(\\text{O}_2) = 0$, lalu hitung $\\Sigma\\Delta H_f^\\circ(\\text{produk}) - \\Sigma\\Delta H_f^\\circ(\\text{reaktan})$.",
      "steps": [
        "$\\Delta H_{\\text{rxn}}^\\circ = [(-394) + 2(-286)] - [(-75) + 0] = -966 + 75 = -891\\text{ kJ/mol}$."
      ]
    },
    {
      "id": "kimdas-s2-06",
      "session": 2,
      "topic": "Tetapan Kesetimbangan Kc",
      "difficulty": "Menengah",
      "q": "Pada kesetimbangan $\\text{A}(g) + \\text{B}(g) \\rightleftharpoons 2\\text{C}(g)$, konsentrasi kesetimbangan adalah $[\\text{A}] = 0{,}5\\text{ M}$, $[\\text{B}] = 0{,}5\\text{ M}$, dan $[\\text{C}] = 1{,}0\\text{ M}$. Nilai tetapan kesetimbangan $K_c$ adalah...",
      "options": [
        "$4$",
        "$2$",
        "$8$",
        "$0{,}25$"
      ],
      "ans": 0,
      "hint": "Tuliskan ekspresi $K_c = \\frac{[\\text{C}]^2}{[\\text{A}][\\text{B}]}$.",
      "steps": [
        "$K_c = \\frac{(1{,}0)^2}{(0{,}5)(0{,}5)} = \\frac{1{,}0}{0{,}25} = 4$."
      ]
    },
    {
      "id": "kimdas-s2-07",
      "session": 2,
      "topic": "pH Asam Lemah",
      "difficulty": "Menengah",
      "q": "Nilai pH larutan asam asetat ($\\text{CH}_3\\text{COOH}$) $0{,}1\\text{ M}$ dengan tetapan ionisasi $K_a = 1 \\times 10^{-5}$ adalah...",
      "options": [
        "$5$",
        "$4$",
        "$2$",
        "$3$"
      ],
      "ans": 3,
      "hint": "Hitung $[\\text{H}^+] = \\sqrt{K_a \\cdot M}$, kemudian ambil $-\\log[\\text{H}^+]$.",
      "steps": [
        "$[\\text{H}^+] = \\sqrt{10^{-5} \\times 0{,}1} = \\sqrt{10^{-6}} = 10^{-3}\\text{ M}$, sehingga $\\text{pH} = -\\log(10^{-3}) = 3$."
      ]
    },
    {
      "id": "kimdas-s3-01",
      "session": 3,
      "topic": "Rumus Empiris & Molekul",
      "difficulty": "Lanjut",
      "q": "Suatu senyawa organik mengandung $40\\%\\text{ C}$, $6{,}67\\%\\text{ H}$, dan $53{,}33\\%\\text{ O}$ ($A_r$: $\\text{C}=12, \\text{H}=1, \\text{O}=16$). Jika $M_r = 180\\text{ g/mol}$, rumus molekulnya adalah...",
      "options": [
        "$\\text{C}_6\\text{H}_{12}\\text{O}_6$",
        "$\\text{C}_5\\text{H}_{10}\\text{O}_5$",
        "$\\text{C}_2\\text{H}_4\\text{O}_2$",
        "$\\text{C}_3\\text{H}_6\\text{O}_3$"
      ],
      "ans": 0,
      "hint": "Tentukan perbandingan mol $\\text{C}:\\text{H}:\\text{O}$ dari basis $100\\text{ g}$ untuk mendapat rumus empiris, lalu bandingkan dengan $M_r = 180$.",
      "steps": [
        "Mol $\\text{C} = 40/12 = 3{,}33$, $\\text{H} = 6{,}67/1 = 6{,}67$, $\\text{O} = 53{,}33/16 = 3{,}33 \\Rightarrow$ rasio $1:2:1$, rumus empiris $\\text{CH}_2\\text{O}$ ($M_r = 30$). Faktor kelipatan $n = 180/30 = 6$, sehingga rumus molekulnya $\\text{C}_6\\text{H}_{12}\\text{O}_6$."
      ]
    },
    {
      "id": "kimdas-s3-02",
      "session": 3,
      "topic": "Orde Reaksi Kinetika",
      "difficulty": "Lanjut",
      "q": "Data laju reaksi $\\text{A} + \\text{B} \\to \\text{Produk}$: (1) $[\\text{A}]=0{,}1, [\\text{B}]=0{,}1 \\Rightarrow r=2\\times 10^{-3}$; (2) $[\\text{A}]=0{,}2, [\\text{B}]=0{,}1 \\Rightarrow r=8\\times 10^{-3}$; (3) $[\\text{A}]=0{,}1, [\\text{B}]=0{,}2 \\Rightarrow r=4\\times 10^{-3}$. Orde total reaksi adalah...",
      "options": [
        "$2$",
        "$1$",
        "$3$",
        "$4$"
      ],
      "ans": 2,
      "hint": "Bandingkan percobaan (2)/(1) untuk orde terhadap A, dan percobaan (3)/(1) untuk orde terhadap B.",
      "steps": [
        "Dari (2)/(1): $(0{,}2/0{,}1)^m = 8/2 \\Rightarrow 2^m = 4 \\Rightarrow m = 2$. Dari (3)/(1): $(0{,}2/0{,}1)^n = 4/2 \\Rightarrow 2^n = 2 \\Rightarrow n = 1$. Orde total $= m + n = 2 + 1 = 3$."
      ]
    },
    {
      "id": "kimdas-s3-03",
      "session": 3,
      "topic": "Larutan Penyangga (Buffer)",
      "difficulty": "Lanjut",
      "q": "Larutan penyangga dibuat dari $0{,}2\\text{ mol}$ $\\text{CH}_3\\text{COOH}$ ($K_a = 10^{-5}$) dan $0{,}2\\text{ mol}$ $\\text{CH}_3\\text{COONa}$ dalam $1\\text{ L}$ air. Nilai pH larutan penyangga tersebut adalah...",
      "options": [
        "$5$",
        "$4$",
        "$6$",
        "$9$"
      ],
      "ans": 0,
      "hint": "Gunakan persamaan Henderson-Hasselbalch: $\\text{pH} = \\text{p}K_a + \\log\\frac{n_{\\text{basa konjugasi}}}{n_{\\text{asam}}}$.",
      "steps": [
        "$\\text{p}K_a = -\\log(10^{-5}) = 5$. Karena mol asam dan basa konjugasinya sama ($0{,}2 / 0{,}2 = 1$), maka $\\text{pH} = 5 + \\log(1) = 5$."
      ]
    },
    {
      "id": "kimdas-s3-04",
      "session": 3,
      "topic": "Kenaikan Titik Didih",
      "difficulty": "Lanjut",
      "q": "Sebanyak $18\\text{ g}$ glukosa ($M_r = 180$, nonelektrolit) dilarutkan dalam $250\\text{ g}$ air ($K_b = 0{,}52\\,^\\circ\\text{C/m}$). Titik didih larutan pada tekanan $1\\text{ atm}$ adalah...",
      "options": [
        "$100{,}208\\,^\\circ\\text{C}$",
        "$100{,}104\\,^\\circ\\text{C}$",
        "$100{,}416\\,^\\circ\\text{C}$",
        "$100{,}520\\,^\\circ\\text{C}$"
      ],
      "ans": 0,
      "hint": "Hitung molalitas $m = \\frac{n_{\\text{terlarut}}}{\\text{kg pelarut}}$, lalu $\\Delta T_b = K_b \\cdot m$.",
      "steps": [
        "$n = 18/180 = 0{,}1\\text{ mol}$, massa pelarut $= 0{,}25\\text{ kg}$, sehingga $m = 0{,}1/0{,}25 = 0{,}4\\text{ molal}$. $\\Delta T_b = 0{,}52 \\times 0{,}4 = 0{,}208\\,^\\circ\\text{C} \\Rightarrow T_b = 100{,}208\\,^\\circ\\text{C}$."
      ]
    },
    {
      "id": "kimdas-s3-05",
      "session": 3,
      "topic": "Teori VSEPR & Hibridisasi",
      "difficulty": "Lanjut",
      "q": "Berdasarkan teori VSEPR, molekul amonia ($\\text{NH}_3$) yang memiliki 3 pasangan elektron ikatan dan 1 pasangan elektron bebas pada atom pusat N berbentuk geometri molekul dan hibridisasi...",
      "options": [
        "Bentuk-T, $sp^3d$",
        "Trigonal planar, $sp^2$",
        "Piramida trigonal, $sp^3$",
        "Tetrahedral, $sp^3$"
      ],
      "ans": 2,
      "hint": "Total domain elektron $= 3 + 1 = 4$ (geometri domain tetrahedral, hibridisasi $sp^3$), namun 1 domain berupa pasangan elektron bebas.",
      "steps": [
        "Atom pusat N ($\\text{elektron valensi } 5$) membentuk 3 ikatan tunggal dengan H dan menyisakan 1 PEB (tipe $\\text{AX}_3\\text{E}$), sehingga hibridisasinya $sp^3$ dengan bentuk molekul piramida trigonal."
      ]
    },
    {
      "id": "kimdas-s3-06",
      "session": 3,
      "topic": "Potensial Sel Volta",
      "difficulty": "Lanjut",
      "q": "Diketahui potensial reduksi standar $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0{,}76\\text{ V}$ dan $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}34\\text{ V}$. Potensial sel standar ($E^\\circ_{\\text{sel}}$) sel Volta $\\text{Zn}|\\text{Zn}^{2+}||\\text{Cu}^{2+}|\\text{Cu}$ adalah...",
      "options": [
        "$-1{,}10\\text{ V}$",
        "$+0{,}42\\text{ V}$",
        "$+1{,}10\\text{ V}$",
        "$+0{,}76\\text{ V}$"
      ],
      "ans": 2,
      "hint": "Katoda mengalami reduksi (nilai $E^\\circ$ lebih positif), anoda mengalami oksidasi. Gunakan $E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}}$.",
      "steps": [
        "$\\text{Cu}^{2+}/\\text{Cu}$ bertindak sebagai katoda ($+0{,}34\\text{ V}$) dan $\\text{Zn}^{2+}/\\text{Zn}$ sebagai anoda ($-0{,}76\\text{ V}$). $E^\\circ_{\\text{sel}} = 0{,}34 - (-0{,}76) = +1{,}10\\text{ V}$."
      ]
    },
    {
      "id": "kimdas-s3-07",
      "session": 3,
      "topic": "Hukum I Faraday (Elektrolisis)",
      "difficulty": "Lanjut",
      "q": "Larutan $\\text{CuSO}_4$ dielektrolisis dengan arus $9{,}65\\text{ A}$ selama $1000\\text{ s}$ ($A_r\\text{ Cu} = 63{,}5$, $F = 96.500\\text{ C/mol}$). Massa logam Cu yang mengendap di katoda adalah...",
      "options": [
        "$3{,}175\\text{ g}$",
        "$12{,}70\\text{ g}$",
        "$1{,}588\\text{ g}$",
        "$6{,}350\\text{ g}$"
      ],
      "ans": 0,
      "hint": "Reaksi di katoda adalah $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ ($n = 2$). Gunakan $w = \\frac{A_r \\cdot I \\cdot t}{n \\cdot F}$.",
      "steps": [
        "Mol elektron $= \\frac{I \\cdot t}{F} = \\frac{9{,}65 \\times 1000}{96.500} = 0{,}1\\text{ mol}$. Karena $n = 2$, mol $\\text{Cu} = 0{,}05\\text{ mol}$, sehingga massa $= 0{,}05 \\times 63{,}5 = 3{,}175\\text{ g}$."
      ]
    }
  ],
  "biodas": [
    {
      "id": "biodas-s1-01",
      "session": 1,
      "topic": "Biomolekul Protein",
      "difficulty": "Mudah",
      "q": "Monomer penyusun polipeptida/protein yang dihubungkan oleh ikatan peptida adalah...",
      "options": [
        "Monosakarida",
        "Asam lemak",
        "Asam amino",
        "Nukleotida"
      ],
      "ans": 2,
      "hint": "Protein tersusun dari rantai unit yang memiliki gugus amina ($-\\text{NH}_2$) dan karboksil ($-\\text{COOH}$).",
      "steps": [
        "Protein adalah polimer yang tersusun atas monomer asam amino yang saling berikatan melalui ikatan peptida hasil reaksi kondensasi."
      ]
    },
    {
      "id": "biodas-s1-02",
      "session": 1,
      "topic": "Organel Sel",
      "difficulty": "Mudah",
      "q": "Organel bermembran ganda pada sel eukariotik yang menjadi tempat utama sintesis ATP melalui fosforilasi oksidatif adalah...",
      "options": [
        "Mitokondria",
        "Retikulum endoplasma halus",
        "Lisosom",
        "Badan Golgi"
      ],
      "ans": 0,
      "hint": "Organel ini sering disebut sebagai pusat pembangkit energi sel dan memiliki lipatan membran dalam (krista).",
      "steps": [
        "Mitokondria memiliki membran ganda dengan krista tempat berlangsungnya rantai transpor elektron dan kemiosmosis untuk menghasilkan ATP."
      ]
    },
    {
      "id": "biodas-s1-03",
      "session": 1,
      "topic": "Perbedaan Prokariotik & Eukariotik",
      "difficulty": "Mudah",
      "q": "Ciri struktural utama yang membedakan sel prokariotik (seperti bakteri) dari sel eukariotik adalah...",
      "options": [
        "Tidak memiliki membran inti (nukleus sejati)",
        "Tidak memiliki DNA",
        "Tidak memiliki ribosom",
        "Tidak memiliki membran plasma"
      ],
      "ans": 0,
      "hint": "DNA prokariotik berada bebas di wilayah nukleoid tanpa selubung membran.",
      "steps": [
        "Sel prokariotik tetap memiliki DNA, ribosom, dan membran plasma, tetapi tidak memiliki membran inti sejati maupun organel bermembran."
      ]
    },
    {
      "id": "biodas-s1-04",
      "session": 1,
      "topic": "Transpor Membran",
      "difficulty": "Mudah",
      "q": "Perpindahan molekul pelarut (air) melintasi membran selektif permeabel dari larutan berkonsentrasi zat terlarut rendah ke tinggi disebut...",
      "options": [
        "Eksositosis",
        "Transpor aktif primer",
        "Endositosis",
        "Osmosis"
      ],
      "ans": 3,
      "hint": "Ini adalah bentuk khusus difusi air melintasi membran tanpa memerlukan energi ATP.",
      "steps": [
        "Osmosis adalah difusi air melalui membran selektif permeabel dari daerah berpotensi air tinggi (hipotonik) ke daerah berpotensi air rendah (hipertonik)."
      ]
    },
    {
      "id": "biodas-s1-05",
      "session": 1,
      "topic": "Cara Kerja Enzim",
      "difficulty": "Mudah",
      "q": "Enzim mempercepat laju reaksi biokimia di dalam sel dengan cara...",
      "options": [
        "Mengubah kesetimbangan termodinamika reaksi",
        "Menurunkan energi aktivasi ($E_a$) reaksi",
        "Meningkatkan perubahan energi bebas ($\\Delta G$) reaksi",
        "Menyumbangkan energi panas ke substrat"
      ],
      "ans": 1,
      "hint": "Enzim adalah biokatalisator yang mempermudah terbentuknya keadaan transisi tanpa mengubah $\\Delta G$ total.",
      "steps": [
        "Enzim menurunkan energi aktivasi ($E_a$) yang dibutuhkan agar substrat mencapai keadaan transisi, sehingga laju reaksi meningkat tanpa mengubah $\\Delta G$ maupun kesetimbangan."
      ]
    },
    {
      "id": "biodas-s1-06",
      "session": 1,
      "topic": "Struktur DNA",
      "difficulty": "Mudah",
      "q": "Pada heliks ganda DNA, pasangan basa nitrogen komplementer yang dihubungkan oleh ikatan hidrogen adalah...",
      "options": [
        "Adenin–Urasil dan Guanin–Sitosin",
        "Adenin–Timin dan Guanin–Sitosin",
        "Timin–Urasil dan Adenin–Sitosin",
        "Adenin–Guanin dan Timin–Sitosin"
      ],
      "ans": 1,
      "hint": "Ingat aturan Chargaff pada DNA (urasil hanya ada pada RNA).",
      "steps": [
        "Pada DNA, Adenin (A) berpasangan dengan Timin (T) melalui 2 ikatan hidrogen, sedangkan Guanin (G) berpasangan dengan Sitosin (C) melalui 3 ikatan hidrogen."
      ]
    },
    {
      "id": "biodas-s2-01",
      "session": 2,
      "topic": "Tonisitas Larutan",
      "difficulty": "Menengah",
      "q": "Jika sel darah merah manusia dimasukkan ke dalam larutan garam hipertonik (konsentrasi garam jauh lebih tinggi dari sitoplasma), sel akan mengalami...",
      "options": [
        "Krenasi (mengkerut)",
        "Turgid",
        "Lisis (pecah)",
        "Tidak berubah volume"
      ],
      "ans": 0,
      "hint": "Air keluar dari sel menuju lingkungan yang lebih pekat secara osmosis.",
      "steps": [
        "Dalam larutan hipertonik, air keluar dari sel darah merah secara osmosis sehingga sel kehilangan volume dan mengkerut (krenasi)."
      ]
    },
    {
      "id": "biodas-s2-02",
      "session": 2,
      "topic": "Respirasi Seluler",
      "difficulty": "Menengah",
      "q": "Tahapan respirasi seluler yang berlangsung di sitosol, tidak membutuhkan oksigen secara langsung, dan memecah 1 molekul glukosa menjadi 2 molekul piruvat adalah...",
      "options": [
        "Siklus asam sitrat (Krebs)",
        "Glikolisis",
        "Rantai transpor elektron",
        "Dekarboksilasi oksidatif"
      ],
      "ans": 1,
      "hint": "Tahapan pertama ini terjadi di luar mitokondria dan menghasilkan 2 ATP neto serta 2 NADH.",
      "steps": [
        "Glikolisis terjadi di sitosol baik pada kondisi aerob maupun anaerob, menghasilkan 2 piruvat, 2 ATP neto, dan 2 NADH per molekul glukosa."
      ]
    },
    {
      "id": "biodas-s2-03",
      "session": 2,
      "topic": "Fotosintesis",
      "difficulty": "Menengah",
      "q": "Pada fotosintesis tumbuhan, gas oksigen ($\\text{O}_2$) yang dilepaskan ke atmosfer berasal langsung dari pemecahan molekul...",
      "options": [
        "Glukosa ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)",
        "Air ($\\text{H}_2\\text{O}$) pada fotosistem II",
        "Karbon dioksida ($\\text{CO}_2$)",
        "NADPH di stroma"
      ],
      "ans": 1,
      "hint": "Ingat proses fotolisis yang menggantikan elektron di pusat reaksi P680 pada membran tilakoid.",
      "steps": [
        "Pada reaksi terang di membran tilakoid, fotolisis air ($2\\text{H}_2\\text{O} \\to 4\\text{H}^+ + 4e^- + \\text{O}_2$) di fotosistem II menghasilkan gas $\\text{O}_2$."
      ]
    },
    {
      "id": "biodas-s2-04",
      "session": 2,
      "topic": "Pembelahan Sel (Meiosis)",
      "difficulty": "Menengah",
      "q": "Peristiwa pindah silang (crossing over) antar kromatid non-saudara dari kromosom homolog yang meningkatkan variasi genetik terjadi pada fase...",
      "options": [
        "Metafase II meiosis",
        "Anafase I meiosis",
        "Profase I meiosis",
        "Profase mitosis"
      ],
      "ans": 2,
      "hint": "Pindah silang terjadi saat kromosom homolog berpasangan membentuk tetrad (sinapsis).",
      "steps": [
        "Sinapsis dan pindah silang (crossing over) terjadi secara spesifik pada subfase pakiten di Profase I meiosis."
      ]
    },
    {
      "id": "biodas-s2-05",
      "session": 2,
      "topic": "Transkripsi DNA ke mRNA",
      "difficulty": "Menengah",
      "q": "Jika urutan basa pada untai cetakan (template strand) DNA adalah $3'-\\text{TAC\\,GGA\\,CTT}-5'$, maka urutan basa mRNA hasil transkripsi adalah...",
      "options": [
        "$5'-\\text{UAC\\,GGA\\,CUU}-3'$",
        "$5'-\\text{ATG\\,CCT\\,GAA}-3'$",
        "$5'-\\text{AUG\\,CCU\\,GAA}-3'$",
        "$3'-\\text{AUG\\,CCU\\,GAA}-5'$"
      ],
      "ans": 2,
      "hint": "RNA polimerase menyintesis mRNA dari arah $5' \\to 3'$ secara antiparalel terhadap cetakan $3' \\to 5'$, dengan U menggantikan T.",
      "steps": [
        "Pasangan antiparalel dari $3'-\\text{TAC\\,GGA\\,CTT}-5'$ adalah $5'-\\text{AUG\\,CCU\\,GAA}-3'$ (T$\\to$A, A$\\to$U, C$\\to$G, G$\\to$C)."
      ]
    },
    {
      "id": "biodas-s2-06",
      "session": 2,
      "topic": "Inhibisi Enzim",
      "difficulty": "Menengah",
      "q": "Inhibitor yang memiliki bentuk mirip substrat, berikatan secara reversibel pada sisi aktif enzim, dan pengaruhnya dapat diatasi dengan menaikkan konsentrasi substrat adalah...",
      "options": [
        "Kofaktor logam",
        "Inhibitor kompetitif",
        "Inhibitor nonkompetitif",
        "Inhibitor alosterik permanen"
      ],
      "ans": 1,
      "hint": "Inhibitor ini bersaing langsung dengan substrat untuk memperebutkan sisi aktif enzim.",
      "steps": [
        "Inhibitor kompetitif bersaing langsung di sisi aktif sehingga menaikkan $K_m$ semu, tetapi $V_{\\max}$ tetap dapat dicapai bila konsentrasi substrat ditingkatkan tinggi."
      ]
    },
    {
      "id": "biodas-s2-07",
      "session": 2,
      "topic": "Jaringan Pengangkut Tumbuhan",
      "difficulty": "Menengah",
      "q": "Jaringan vaskular tumbuhan yang berfungsi mengangkut hasil fotosintesis (sukrosa) dari daun (source) ke seluruh bagian tumbuhan (sink) adalah...",
      "options": [
        "Parenkim palisade",
        "Xilem",
        "Sklerenkim",
        "Floem"
      ],
      "ans": 3,
      "hint": "Translokasi hasil fotosintesis terjadi melalui pembuluh tapis dan sel pengiring.",
      "steps": [
        "Floem mengangkut zat organik hasil fotosintesis secara dua arah (translokasi), sedangkan xilem mengangkut air dan mineral dari akar ke daun."
      ]
    },
    {
      "id": "biodas-s3-01",
      "session": 3,
      "topic": "Persilangan Dihibrid Mendel",
      "difficulty": "Lanjut",
      "q": "Pada persilangan dihibrid antara dua individu heterozigot sempurna ($AaBb \\times AaBb$) dengan kedua gen memisah bebas dan dominansi penuh, peluang memperoleh keturunan homozigot resesif ganda ($aabb$) adalah...",
      "options": [
        "$6{,}25\\%$",
        "$25\\%$",
        "$12{,}5\\%$",
        "$18{,}75\\%$"
      ],
      "ans": 0,
      "hint": "Peluang $aa$ dari $Aa \\times Aa$ adalah $1/4$ dan peluang $bb$ dari $Bb \\times Bb$ adalah $1/4$. Kalikan keduanya.",
      "steps": [
        "Berdasarkan Hukum II Mendel (rasio fenotipe $9:3:3:1$), peluang $aabb$ adalah $\\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{16} = 6{,}25\\%$."
      ]
    },
    {
      "id": "biodas-s3-02",
      "session": 3,
      "topic": "Kesetimbangan Hardy–Weinberg",
      "difficulty": "Lanjut",
      "q": "Dalam suatu populasi yang memenuhi kesetimbangan Hardy–Weinberg, $9\\%$ individu menunjukkan fenotipe resesif ($aa$). Persentase individu heterozigot pembawa sifat ($Aa$) dalam populasi tersebut adalah...",
      "options": [
        "$30\\%$",
        "$42\\%$",
        "$49\\%$",
        "$21\\%$"
      ],
      "ans": 1,
      "hint": "Diketahui $q^2 = 0{,}09$. Cari $q$, lalu $p = 1 - q$, kemudian hitung frekuensi heterozigot $2pq$.",
      "steps": [
        "$q^2 = 0{,}09 \\Rightarrow q = 0{,}3$, sehingga $p = 1 - 0{,}3 = 0{,}7$. Frekuensi heterozigot $2pq = 2(0{,}7)(0{,}3) = 0{,}42 = 42\\%$."
      ]
    },
    {
      "id": "biodas-s3-03",
      "session": 3,
      "topic": "Piramida & Aliran Energi Ekosistem",
      "difficulty": "Lanjut",
      "q": "Jika produsen (tingkat trofik 1) dalam suatu ekosistem menyimpan energi sebesar $10.000\\text{ kJ}$, dengan asumsi efisiensi transfer energi $10\\%$ tiap tingkat trofik, energi yang tersedia bagi konsumen tersier (tingkat trofik 4) adalah...",
      "options": [
        "$10\\text{ kJ}$",
        "$1.000\\text{ kJ}$",
        "$1\\text{ kJ}$",
        "$100\\text{ kJ}$"
      ],
      "ans": 0,
      "hint": "Hitung perpindahan energi sebanyak 3 kali: Produsen $\\to$ Primer $\\to$ Sekunder $\\to$ Tersier.",
      "steps": [
        "Produsen $= 10.000\\text{ kJ}$ $\\to$ Konsumen primer $= 1.000\\text{ kJ}$ $\\to$ Konsumen sekunder $= 100\\text{ kJ}$ $\\to$ Konsumen tersier $= 10\\text{ kJ}$ ($10.000 \\times 0{,}1^3$)."
      ]
    },
    {
      "id": "biodas-s3-04",
      "session": 3,
      "topic": "Fosforilasi Oksidatif & Sianida",
      "difficulty": "Lanjut",
      "q": "Racun sianida ($\\text{CN}^-$) menghambat kompleks IV (sitokrom c oksidase) pada rantai transpor elektron mitokondria. Dampak langsung yang paling tepat dari hambatan ini adalah...",
      "options": [
        "Siklus Calvin terhenti di kloroplas",
        "Sel langsung menghentikan glikolisis di sitosol",
        "Laju produksi ATP di ATP sintase melonjak drastis",
        "Gradien proton ($\\text{H}^+$) antarmembran runtuh dan sintesis ATP aerob terhenti"
      ],
      "ans": 3,
      "hint": "Kompleks IV mentransfer elektron ke akseptor akhir $\\text{O}_2$ untuk mempertahankan pemompaan proton.",
      "steps": [
        "Terhambatnya kompleks IV menghentikan aliran elektron ke $\\text{O}_2$, sehingga pemompaan $\\text{H}^+$ ke ruang antarmembran berhenti, gradien proton hilang, dan produksi ATP melalui fosforilasi oksidatif terhenti."
      ]
    },
    {
      "id": "biodas-s3-05",
      "session": 3,
      "topic": "Adaptasi Fotosintesis CAM",
      "difficulty": "Lanjut",
      "q": "Tumbuhan CAM (seperti kaktus dan nanas) beradaptasi terhadap lingkungan kering dengan cara...",
      "options": [
        "Membuka stomata di malam hari untuk memfiksasi $\\text{CO}_2$ menjadi asam organik, lalu menjalankan siklus Calvin di siang hari",
        "Menjalankan seluruh reaksi terang tanpa klorofil",
        "Menutup stomata sepanjang hari dan malam",
        "Menghindari penggunaan enzim RuBisCO sepenuhnya"
      ],
      "ans": 0,
      "hint": "Tumbuhan CAM memisahkan fiksasi karbon awal dan siklus Calvin secara waktu (malam vs siang) untuk menghemat air.",
      "steps": [
        "Tumbuhan CAM membuka stomata pada malam hari yang lebih sejuk agar transpirasi minimal, menyimpan $\\text{CO}_2$ sebagai malat di vakuola, lalu melepaskannya ke siklus Calvin saat siang hari ketika ATP dan NADPH tersedia."
      ]
    },
    {
      "id": "biodas-s3-06",
      "session": 3,
      "topic": "Regulasi Operon Lac",
      "difficulty": "Lanjut",
      "q": "Pada bakteri E. coli, kondisi lingkungan yang menghasilkan tingkat transkripsi tertinggi pada lac operon adalah...",
      "options": [
        "Glukosa tinggi dan laktosa tinggi",
        "Glukosa tinggi dan laktosa tidak ada",
        "Glukosa rendah dan laktosa tidak ada",
        "Glukosa rendah (cAMP tinggi) dan laktosa tersedia"
      ],
      "ans": 3,
      "hint": "Operon lac membutuhkan pelepasan represor (oleh alolaktosa) sekaligus aktivasi kompleks CAP-cAMP (saat glukosa rendah).",
      "steps": [
        "Laktosa (alolaktosa) menonaktifkan protein represor sehingga operator terbuka, sementara glukosa rendah menaikkan kadar cAMP yang mengaktifkan CAP untuk mempercepat pengikatan RNA polimerase."
      ]
    },
    {
      "id": "biodas-s3-07",
      "session": 3,
      "topic": "Spesies Kunci (Keystone Species)",
      "difficulty": "Lanjut",
      "q": "Hilangnya suatu keystone species (spesies kunci) dari sebuah ekosistem meskipun biomassanya relatif kecil dapat mengakibatkan...",
      "options": [
        "Semua spesies berubah menjadi produsen",
        "Perubahan drastis struktur komunitas hingga runtuhnya keanekaragaman hayati (kaskade trofik)",
        "Tidak ada perubahan struktur komunitas karena populasinya sedikit",
        "Peningkatan otomatis produktivitas primer secara permanen"
      ],
      "ans": 1,
      "hint": "Peran ekologis spesies kunci jauh lebih besar dibandingkan proporsi kelimpahan populasinya.",
      "steps": [
        "Spesies kunci (misalnya predator puncak atau penyerbuk utama) mengendalikan populasi spesies dominan; kehilangannya memicu kaskade trofik dan menurunkan keanekaragaman ekosistem secara drastis."
      ]
    }
  ],
  "prakkim": [
    {
      "id": "pkim-s1-01",
      "session": 1,
      "topic": "K3 Pengenceran Asam Pekat",
      "difficulty": "Mudah",
      "q": "Prosedur K3 yang paling benar saat mengencerkan asam sulfat pekat ($\\text{H}_2\\text{SO}_4$) dengan akuades adalah...",
      "options": [
        "Menuangkan asam pekat perlahan-lahan ke dalam air melalui dinding gelas sambil diaduk",
        "Memanaskan asam pekat terlebih dahulu sebelum diberi air",
        "Mencampur keduanya sekaligus di dalam labu takar tertutup",
        "Menuangkan air ke dalam asam pekat secara cepat"
      ],
      "ans": 0,
      "hint": "Pelarutan asam pekat bersifat sangat eksotermis; massa air yang lebih banyak membantu menyerap panas.",
      "steps": [
        "Prinsip K3 'Add Acid to Water': tuangkan asam pekat sedikit demi sedikit ke dalam air agar panas pelarutan terserap oleh air sehingga tidak terjadi letupan/percikan asam."
      ]
    },
    {
      "id": "pkim-s1-02",
      "session": 1,
      "topic": "Alat Gelas Kuantitatif",
      "difficulty": "Mudah",
      "q": "Alat gelas laboratorium yang dirancang paling akurat untuk membuat larutan standar dengan volume tepat $250{,}0\\text{ mL}$ adalah...",
      "options": [
        "Tabung reaksi besar",
        "Labu Erlenmeyer $250\\text{ mL}$",
        "Labu takar (labu ukur) $250\\text{ mL}$",
        "Gelas beker $250\\text{ mL}$"
      ],
      "ans": 2,
      "hint": "Alat ini memiliki leher sempit dengan satu garis tera kalibrasi presisi.",
      "steps": [
        "Labu takar (volumetric flask) dikalibrasi khusus untuk menampung volume larutan secara sangat presisi hingga tanda batas tera, sedangkan gelas beker dan Erlenmeyer hanya perkiraan."
      ]
    },
    {
      "id": "pkim-s1-03",
      "session": 1,
      "topic": "Pembacaan Meniskus",
      "difficulty": "Mudah",
      "q": "Untuk larutan bening berbasis air di dalam buret atau pipet ukur, posisi mata yang benar saat membaca volume guna menghindari kesalahan paralaks adalah...",
      "options": [
        "Sejajar tepat dengan dasar lengkungan (meniskus bawah)",
        "Membaca dari jarak 1 meter tanpa sejajar mata",
        "Melihat dari bawah ke atas secara miring",
        "Melihat dari atas sejajar tepi atas meniskus"
      ],
      "ans": 0,
      "hint": "Air membasahi kaca sehingga membentuk meniskus cekung.",
      "steps": [
        "Pada cairan bening bermeniskus cekung, mata harus tegak lurus sejajar dengan bagian terendah lengkungan (meniskus bawah) agar bebas dari galat paralaks."
      ]
    },
    {
      "id": "pkim-s1-04",
      "session": 1,
      "topic": "Simbol Bahaya GHS",
      "difficulty": "Mudah",
      "q": "Piktogram GHS bergambar tetesan cairan yang mengikis permukaan tangan dan batang logam menandakan bahan kimia bersifat...",
      "options": [
        "Oksidator (Oxidizer)",
        "Berbahaya bagi lingkungan akuatik",
        "Korosif (Corrosive)",
        "Mudah terbakar (Flammable)"
      ],
      "ans": 2,
      "hint": "Simbol ini umum dijumpai pada botol $\\text{HCl}$ pekat dan $\\text{NaOH}$ pekat.",
      "steps": [
        "Piktogram tetesan pada tangan dan logam menandakan sifat korosif yang dapat merusak jaringan kulit, mata, dan logam."
      ]
    },
    {
      "id": "pkim-s1-05",
      "session": 1,
      "topic": "Pemisahan Campuran",
      "difficulty": "Mudah",
      "q": "Metode pemisahan paling tepat untuk memisahkan dua cairan yang saling bercampur sempurna tetapi memiliki perbedaan titik didih cukup besar (misal etanol $78^\\circ\\text{C}$ dan air $100^\\circ\\text{C}$) adalah...",
      "options": [
        "Sentrifugasi",
        "Filtrasi",
        "Dekantasi",
        "Destilasi"
      ],
      "ans": 3,
      "hint": "Metode ini memanfaatkan perbedaan volatilitas/titik didih melalui penguapan dan kondensasi.",
      "steps": [
        "Destilasi memisahkan campuran homogen cair-cair berdasarkan perbedaan titik didih melalui proses penguapan dan pengembunan kembali di kondensor."
      ]
    },
    {
      "id": "pkim-s1-06",
      "session": 1,
      "topic": "Indikator Fenolftalein",
      "difficulty": "Mudah",
      "q": "Pada titrasi asam asetat ($\\text{CH}_3\\text{COOH}$) dengan basa kuat $\\text{NaOH}$ menggunakan indikator fenolftalein (PP), titik akhir titrasi ditandai oleh perubahan warna larutan dari...",
      "options": [
        "Biru menjadi kuning pekat",
        "Merah muda menjadi tidak berwarna",
        "Tidak berwarna menjadi merah muda pucat yang bertahan",
        "Kuning menjadi jingga permanen"
      ],
      "ans": 2,
      "hint": "Fenolftalein tidak berwarna dalam suasana asam ($\\text{pH} < 8{,}2$) dan merah muda dalam suasana basa.",
      "steps": [
        "Larutan asam asetat di Erlenmeyer awalnya tidak berwarna; tepat saat titik akhir sedikit melewati ekuivalen basa, indikator PP berubah menjadi merah muda pucat stabil."
      ]
    },
    {
      "id": "pkim-s2-01",
      "session": 2,
      "topic": "Pengenceran Larutan",
      "difficulty": "Menengah",
      "q": "Sebanyak $10{,}0\\text{ mL}$ larutan $\\text{HCl}$ $1{,}0\\text{ M}$ dipipet ke dalam labu takar $250\\text{ mL}$ lalu diencerkan dengan akuades hingga tanda batas. Molaritas larutan $\\text{HCl}$ yang dihasilkan adalah...",
      "options": [
        "$0{,}02\\text{ M}$",
        "$0{,}05\\text{ M}$",
        "$0{,}04\\text{ M}$",
        "$0{,}25\\text{ M}$"
      ],
      "ans": 2,
      "hint": "Gunakan $M_1 V_1 = M_2 V_2$ dengan $V_2 = 250\\text{ mL}$.",
      "steps": [
        "$M_2 = \\frac{M_1 V_1}{V_2} = \\frac{1{,}0 \\times 10{,}0}{250} = 0{,}04\\text{ M}$."
      ]
    },
    {
      "id": "pkim-s2-02",
      "session": 2,
      "topic": "Pembuatan Larutan dari Padatan",
      "difficulty": "Menengah",
      "q": "Massa padatan $\\text{NaCl}$ ($M_r = 58{,}5\\text{ g/mol}$) yang harus ditimbang untuk membuat $250\\text{ mL}$ larutan $\\text{NaCl}$ $0{,}2\\text{ M}$ adalah...",
      "options": [
        "$2{,}925\\text{ g}$",
        "$1{,}463\\text{ g}$",
        "$5{,}850\\text{ g}$",
        "$11{,}70\\text{ g}$"
      ],
      "ans": 0,
      "hint": "Hitung mol yang dibutuhkan $n = M \\cdot V(\\text{L})$, lalu kalikan dengan $M_r$.",
      "steps": [
        "$n = 0{,}2\\text{ M} \\times 0{,}25\\text{ L} = 0{,}05\\text{ mol}$. Massa $= 0{,}05 \\times 58{,}5 = 2{,}925\\text{ g}$."
      ]
    },
    {
      "id": "pkim-s2-03",
      "session": 2,
      "topic": "Titrasi Asam Asetat – NaOH",
      "difficulty": "Menengah",
      "q": "Sebanyak $25{,}0\\text{ mL}$ sampel larutan $\\text{CH}_3\\text{COOH}$ dititrasi tepat habis oleh $20{,}0\\text{ mL}$ larutan standar $\\text{NaOH}$ $0{,}10\\text{ M}$. Molaritas larutan $\\text{CH}_3\\text{COOH}$ tersebut adalah...",
      "options": [
        "$0{,}125\\text{ M}$",
        "$0{,}05\\text{ M}$",
        "$0{,}08\\text{ M}$",
        "$0{,}10\\text{ M}$"
      ],
      "ans": 2,
      "hint": "Reaksi 1:1 ($\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}$), gunakan $M_a V_a = M_b V_b$.",
      "steps": [
        "$M_a = \\frac{M_b V_b}{V_a} = \\frac{0{,}10 \\times 20{,}0}{25{,}0} = 0{,}08\\text{ M}$."
      ]
    },
    {
      "id": "pkim-s2-04",
      "session": 2,
      "topic": "Kromatografi (Nilai Rf)",
      "difficulty": "Menengah",
      "q": "Pada percobaan kromatografi kertas, jarak tempuh pelarut (eluen) dari garis awal adalah $6{,}0\\text{ cm}$, sedangkan jarak tempuh pusat noda zat warna adalah $3{,}6\\text{ cm}$. Nilai $R_f$ noda tersebut adalah...",
      "options": [
        "$0{,}60$",
        "$0{,}50$",
        "$0{,}40$",
        "$1{,}67$"
      ],
      "ans": 0,
      "hint": "Nilai $R_f$ selalu berada antara $0$ dan $1$: $R_f = \\frac{d_{\\text{noda}}}{d_{\\text{eluen}}}$.",
      "steps": [
        "$R_f = \\frac{3{,}6\\text{ cm}}{6{,}0\\text{ cm}} = 0{,}60$."
      ]
    },
    {
      "id": "pkim-s2-05",
      "session": 2,
      "topic": "Persen Rendemen",
      "difficulty": "Menengah",
      "q": "Berdasarkan perhitungan stoikiometri, massa endapan teoretis suatu percobaan adalah $5{,}0\\text{ g}$. Setelah disaring dan dikeringkan, massa endapan yang diperoleh sebesar $4{,}2\\text{ g}$. Persen rendemen percobaan tersebut adalah...",
      "options": [
        "$84\\%$",
        "$76\\%$",
        "$80\\%$",
        "$119\\%$"
      ],
      "ans": 0,
      "hint": "Gunakan $\\%\\text{Rendemen} = \\frac{\\text{massa aktual}}{\\text{massa teoretis}} \\times 100\\%$.",
      "steps": [
        "$\\%\\text{Rendemen} = \\frac{4{,}2}{5{,}0} \\times 100\\% = 84\\%$."
      ]
    },
    {
      "id": "pkim-s2-06",
      "session": 2,
      "topic": "Kalorimetri Sederhana",
      "difficulty": "Menengah",
      "q": "Reaksi penetralan dilakukan dalam kalorimeter berisi total $100\\text{ g}$ larutan ($c = 4{,}2\\text{ J/g}\\cdot^\\circ\\text{C}$). Suhu larutan naik dari $23{,}0^\\circ\\text{C}$ menjadi $28{,}0^\\circ\\text{C}$. Kalor yang diserap larutan ($q_{\\text{larutan}}$) adalah...",
      "options": [
        "$4{,}20\\text{ kJ}$",
        "$1{,}05\\text{ kJ}$",
        "$2{,}10\\text{ kJ}$",
        "$21{,}0\\text{ kJ}$"
      ],
      "ans": 2,
      "hint": "Hitung $\\Delta T = T_{\\text{akhir}} - T_{\\text{awal}}$ lalu $q = m c \\Delta T$.",
      "steps": [
        "$\\Delta T = 28{,}0 - 23{,}0 = 5{,}0^\\circ\\text{C}$. Maka $q = 100 \\times 4{,}2 \\times 5{,}0 = 2100\\text{ J} = 2{,}10\\text{ kJ}$."
      ]
    },
    {
      "id": "pkim-s2-07",
      "session": 2,
      "topic": "Galat Relatif Pengukuran",
      "difficulty": "Menengah",
      "q": "Dari hasil titrasi diperoleh konsentrasi sampel sebesar $0{,}098\\text{ M}$, padahal konsentrasi standar sesungguhnya adalah $0{,}100\\text{ M}$. Persentase galat relatif (error) percobaan tersebut adalah...",
      "options": [
        "$0{,}2\\%$",
        "$1{,}0\\%$",
        "$2{,}0\\%$",
        "$4{,}0\\%$"
      ],
      "ans": 2,
      "hint": "Hitung $\\frac{|0{,}098 - 0{,}100|}{0{,}100} \\times 100\\%$.",
      "steps": [
        "Galat relatif $= \\frac{|0{,}098 - 0{,}100|}{0{,}100} \\times 100\\% = \\frac{0{,}002}{0{,}100} \\times 100\\% = 2{,}0\\%$."
      ]
    },
    {
      "id": "pkim-s3-01",
      "session": 3,
      "topic": "Titrasi Asam Diprotik",
      "difficulty": "Lanjut",
      "q": "Sebanyak $20{,}0\\text{ mL}$ larutan $\\text{H}_2\\text{SO}_4$ dititrasi hingga titik ekuivalen sempurna oleh $40{,}0\\text{ mL}$ larutan $\\text{NaOH}$ $0{,}10\\text{ M}$. Molaritas larutan $\\text{H}_2\\text{SO}_4$ adalah...",
      "options": [
        "$0{,}20\\text{ M}$",
        "$0{,}10\\text{ M}$",
        "$0{,}40\\text{ M}$",
        "$0{,}05\\text{ M}$"
      ],
      "ans": 1,
      "hint": "$\\text{H}_2\\text{SO}_4$ adalah asam diprotik ($a = 2$): $\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$.",
      "steps": [
        "Gunakan $2 \\cdot M_a \\cdot V_a = 1 \\cdot M_b \\cdot V_b \\Rightarrow 2 \\cdot M_a \\cdot 20{,}0 = 0{,}10 \\cdot 40{,}0 \\Rightarrow 40 M_a = 4{,}0 \\Rightarrow M_a = 0{,}10\\text{ M}$."
      ]
    },
    {
      "id": "pkim-s3-02",
      "session": 3,
      "topic": "Analisis Kesalahan Titrasi",
      "difficulty": "Lanjut",
      "q": "Saat mengisi buret dengan $\\text{NaOH}$, terdapat gelembung udara di ujung bawah (tip) buret yang kemudian keluar selama titrasi berlangsung. Dampak langsung terhadap perhitungan konsentrasi asam sampel adalah...",
      "options": [
        "Tidak memengaruhi hasil sama sekali",
        "Volume titran terbaca lebih besar dari sebenarnya, sehingga konsentrasi asam terhitung terlalu tinggi",
        "Volume titran terbaca lebih kecil, sehingga konsentrasi asam terlalu rendah",
        "Mengubah nilai $M_r$ larutan standar"
      ],
      "ans": 1,
      "hint": "Ruang yang tadinya berisi gelembung udara terisi oleh $\\text{NaOH}$ tanpa benar-benar menetes ke labu Erlenmeyer.",
      "steps": [
        "Keluarnya gelembung udara membuat pembacaan volume $\\text{NaOH}$ terpakai tampak lebih besar dari volume nyata yang bereaksi, sehingga konsentrasi asam yang dihitung menjadi lebih tinggi dari nilai sebenarnya."
      ]
    },
    {
      "id": "pkim-s3-03",
      "session": 3,
      "topic": "Standardisasi NaOH",
      "difficulty": "Lanjut",
      "q": "Mengapa larutan $\\text{NaOH}$ tidak dapat dijadikan larutan standar primer langsung hanya dengan menimbang padatannya, melainkan harus distandardisasi terlebih dahulu (misalnya dengan asam oksalat atau KHP)?",
      "options": [
        "Karena massa molar $\\text{NaOH}$ berubah-ubah setiap hari",
        "Karena padatan $\\text{NaOH}$ bersifat higroskopis dan mudah menyerap $\\text{CO}_2$ dari udara",
        "Karena $\\text{NaOH}$ tidak larut dalam air",
        "Karena $\\text{NaOH}$ terlalu mudah menguap pada suhu ruang"
      ],
      "ans": 1,
      "hint": "Amati sifat fisik pelet $\\text{NaOH}$ saat dibiarkan terbuka di atas kaca arloji.",
      "steps": [
        "Pelet $\\text{NaOH}$ cepat menyerap uap air (higroskopis) dan bereaksi dengan $\\text{CO}_2$ udara membentuk $\\text{Na}_2\\text{CO}_3$, sehingga massa hasil penimbangan tidak mencerminkan mol $\\text{NaOH}$ murni."
      ]
    },
    {
      "id": "pkim-s3-04",
      "session": 3,
      "topic": "Kinetika Praktikum (Reaksi Tiosulfat)",
      "difficulty": "Lanjut",
      "q": "Dalam percobaan reaksi $\\text{Na}_2\\text{S}_2\\text{O}_3$ dengan $\\text{HCl}$ menggunakan tanda silang ($\\times$) di bawah gelas beker, waktu ($t$) yang dicatat hingga tanda silang menghilang mencerminkan...",
      "options": [
        "Laju reaksi relatif berbanding terbalik dengan $t$ ($r \\propto 1/t$) karena kekeruhan endapan belerang terbentuk",
        "Laju reaksi berbanding lurus dengan $t$",
        "Besarnya kalor reaksi eksotermis",
        "Konstanta kesetimbangan reaksi"
      ],
      "ans": 0,
      "hint": "Semakin cepat reaksi berlangsung, semakin singkat waktu $t$ yang diperlukan agar endapan belerang menutupi tanda silang.",
      "steps": [
        "Reaksi menghasilkan koloid/endapan belerang ($\\text{S}$) yang mengeruhkan larutan; karena jumlah endapan yang dibutuhkan untuk menutupi tanda silang tetap, laju reaksi sebanding dengan $1/t$."
      ]
    },
    {
      "id": "pkim-s3-05",
      "session": 3,
      "topic": "Pergeseran Kesetimbangan FeSCN2+",
      "difficulty": "Lanjut",
      "q": "Pada sistem kesetimbangan $\\text{Fe}^{3+}(\\text{kuning}) + \\text{SCN}^-(\\text{bening}) \\rightleftharpoons [\\text{FeSCN}]^{2+}(\\text{merah darah})$, penambahan larutan $\\text{KSCN}$ berlebih menyebabkan warna larutan menjadi...",
      "options": [
        "Tidak berubah karena $\\text{K}^+$ menghambat reaksi",
        "Berubah menjadi biru tua",
        "Lebih merah pekat karena kesetimbangan bergeser ke kanan",
        "Lebih pucat karena kesetimbangan bergeser ke kiri"
      ],
      "ans": 2,
      "hint": "Terapkan Asas Le Chatelier ketika konsentrasi salah satu reaktan ($\\text{SCN}^-$) ditingkatkan.",
      "steps": [
        "Penambahan $\\text{KSCN}$ meningkatkan $[\\text{SCN}^-]$, sehingga sistem menggeser kesetimbangan ke kanan untuk mengurangi kelebihan reaktan dan membentuk lebih banyak kompleks $[\\text{FeSCN}]^{2+}$ berwarna merah pekat."
      ]
    },
    {
      "id": "pkim-s3-06",
      "session": 3,
      "topic": "Rekristalisasi",
      "difficulty": "Lanjut",
      "q": "Syarat utama pemilihan pelarut yang ideal dalam proses pemurnian padatan secara rekristalisasi adalah...",
      "options": [
        "Bereaksi kimia kuat membentuk senyawa baru dengan zat target",
        "Tidak pernah melarutkan zat target pada suhu berapa pun",
        "Melarutkan zat target dengan baik pada suhu panas, tetapi sangat sedikit melarutkannya pada suhu dingin",
        "Sangat mudah melarutkan zat target pada suhu dingin maupun panas"
      ],
      "ans": 2,
      "hint": "Tujuannya agar kristal murni keluar kembali secara maksimal saat larutan panas didinginkan.",
      "steps": [
        "Pelarut rekristalisasi ideal memiliki kurva kelarutan tajam terhadap suhu: melarutkan zat target saat panas dan mengkristalkannya kembali dengan rendemen tinggi saat didinginkan."
      ]
    },
    {
      "id": "pkim-s3-07",
      "session": 3,
      "topic": "Angka Penting Praktikum",
      "difficulty": "Lanjut",
      "q": "Jika hasil penimbangan massa zat adalah $2{,}50\\text{ g}$ dan volume pengukurannya $10{,}0\\text{ mL}$, penulisan kerapatan ($\\rho = m/V$) yang paling tepat mengikuti aturan angka penting adalah...",
      "options": [
        "$0{,}3\\text{ g/mL}$",
        "$0{,}250\\text{ g/mL}$",
        "$0{,}25\\text{ g/mL}$",
        "$0{,}2500\\text{ g/mL}$"
      ],
      "ans": 1,
      "hint": "Pada pembagian, jumlah angka penting hasil akhir mengikuti faktor dengan jumlah angka penting paling sedikit.",
      "steps": [
        "Baik $2{,}50$ maupun $10{,}0$ masing-masing memiliki 3 angka penting, sehingga hasil bagi $2{,}50 / 10{,}0$ ditulis dengan 3 angka penting, yaitu $0{,}250\\text{ g/mL}$."
      ]
    }
  ],
  "prakbio": [
    {
      "id": "pbio-s1-01",
      "session": 1,
      "topic": "Perbesaran Mikroskop",
      "difficulty": "Mudah",
      "q": "Jika pengamatan menggunakan lensa okuler $10\\times$ dan lensa objektif $40\\times$, maka perbesaran total bayangan yang diamati adalah...",
      "options": [
        "$100\\times$",
        "$4000\\times$",
        "$400\\times$",
        "$50\\times$"
      ],
      "ans": 2,
      "hint": "Perbesaran total adalah hasil kali perbesaran okuler dan objektif.",
      "steps": [
        "$M_{\\text{total}} = 10 \\times 40 = 400\\times$."
      ]
    },
    {
      "id": "pbio-s1-02",
      "session": 1,
      "topic": "Prosedur Fokus Mikroskop",
      "difficulty": "Mudah",
      "q": "Saat menggunakan lensa objektif perbesaran kuat ($40\\times$ atau $100\\times$), sekrup pengatur fokus yang aman digunakan agar kaca preparat tidak pecah adalah...",
      "options": [
        "Revolver lensa",
        "Diafragma kondensor",
        "Mikrometer (pemutar halus) secara perlahan",
        "Makrometer secara cepat"
      ],
      "ans": 2,
      "hint": "Jarak kerja lensa objektif perbesaran tinggi terhadap kaca penutup sangat sempit.",
      "steps": [
        "Mikrometer menggerakkan meja preparat dalam jarak sangat kecil sehingga aman menyetel ketajaman fokus pada objektif kuat tanpa menabrak kaca objek."
      ]
    },
    {
      "id": "pbio-s1-03",
      "session": 1,
      "topic": "Pengamatan Sel Bawang vs Epitel Pipi",
      "difficulty": "Mudah",
      "q": "Struktur kaku yang tampak jelas mengelilingi sel epidermis bawang merah (Allium cepa) namun tidak ditemukan pada sel epitel mukosa pipi manusia adalah...",
      "options": [
        "Nukleus",
        "Sitoplasma",
        "Dinding sel",
        "Membran plasma"
      ],
      "ans": 2,
      "hint": "Struktur ini tersusun dari selulosa dan memberi bentuk polihedral tetap pada sel tumbuhan.",
      "steps": [
        "Sel tumbuhan memiliki dinding sel selulosa yang kaku, sedangkan sel hewan (epitel pipi) hanya dibatasi oleh membran plasma yang lentur."
      ]
    },
    {
      "id": "pbio-s1-04",
      "session": 1,
      "topic": "Uji Amilum (Lugol)",
      "difficulty": "Mudah",
      "q": "Penetesan reagen Lugol (iodin) pada ekstrak kentang menghasilkan warna biru kehitaman. Hasil positif ini menunjukkan adanya kandungan...",
      "options": [
        "Protein",
        "Glukosa monosakarida",
        "Lipid",
        "Amilum (pati)"
      ],
      "ans": 3,
      "hint": "Kompleks iodin masuk ke dalam struktur heliks polisakarida cadangan tumbuhan.",
      "steps": [
        "Iodin bereaksi dengan amilosa dalam amilum membentuk kompleks berwarna biru kehitaman."
      ]
    },
    {
      "id": "pbio-s1-05",
      "session": 1,
      "topic": "Uji Protein (Biuret)",
      "difficulty": "Mudah",
      "q": "Reagen yang digunakan untuk mendeteksi keberadaan ikatan peptida (protein) yang ditandai dengan perubahan warna menjadi ungu adalah...",
      "options": [
        "Sudan III",
        "Benedict",
        "Biuret",
        "Metilen biru"
      ],
      "ans": 2,
      "hint": "Reagen ini mengandung ion $\\text{Cu}^{2+}$ dalam suasana basa.",
      "steps": [
        "Uji Biuret mendeteksi ikatan peptida pada protein melalui pembentukan kompleks $\\text{Cu}^{2+}$-peptida berwarna ungu."
      ]
    },
    {
      "id": "pbio-s1-06",
      "session": 1,
      "topic": "Percobaan Ingenhousz",
      "difficulty": "Mudah",
      "q": "Gelembung gas yang terkumpul di ujung tabung reaksi pada percobaan fotosintesis Hydrilla verticillata (Ingenhousz) di bawah cahaya matahari adalah gas...",
      "options": [
        "Karbon dioksida ($\\text{CO}_2$)",
        "Nitrogen ($\\text{N}_2$)",
        "Metana ($\\text{CH}_4$)",
        "Oksigen ($\\text{O}_2$)"
      ],
      "ans": 3,
      "hint": "Gas ini dapat menyalakan bara api lidi jika diuji.",
      "steps": [
        "Percobaan Ingenhousz membuktikan bahwa fotosintesis menghasilkan gas oksigen ($\\text{O}_2$) yang tampak sebagai gelembung dari potongan Hydrilla."
      ]
    },
    {
      "id": "pbio-s2-01",
      "session": 2,
      "topic": "Estimasi Ukuran Sel",
      "difficulty": "Menengah",
      "q": "Diameter lapang pandang mikroskop pada perbesaran $400\\times$ adalah $450\\,\\mu\\text{m}$. Jika tampak tepat $5$ sel epidermis berjajar lurus memenuhi diameter tersebut, perkiraan panjang 1 sel adalah...",
      "options": [
        "$75\\,\\mu\\text{m}$",
        "$90\\,\\mu\\text{m}$",
        "$45\\,\\mu\\text{m}$",
        "$112{,}5\\,\\mu\\text{m}$"
      ],
      "ans": 1,
      "hint": "Bagi diameter lapang pandang dengan jumlah sel yang melintang.",
      "steps": [
        "Panjang 1 sel $= \\frac{450\\,\\mu\\text{m}}{5} = 90\\,\\mu\\text{m}$."
      ]
    },
    {
      "id": "pbio-s2-02",
      "session": 2,
      "topic": "Pengamatan Plasmolisis",
      "difficulty": "Menengah",
      "q": "Ketika preparat epidermis daun Rhoeo discolor ditetesi larutan sukrosa $20\\%$ (hipertonik), pengamatan mikroskop menunjukkan...",
      "options": [
        "Membran plasma beserta sitoplasma ungu mengerut terlepas dari dinding sel",
        "Kloroplas bertambah jumlahnya secara instan",
        "Tidak terjadi pergerakan air sama sekali",
        "Sel membesar hingga dinding sel pecah"
      ],
      "ans": 0,
      "hint": "Fenomena terlepasnya protoplasma dari dinding sel akibat keluarnya air disebut plasmolisis.",
      "steps": [
        "Pada larutan sukrosa hipertonik, air keluar dari vakuola secara osmosis sehingga protoplasma (yang mengandung pigmen antosianin ungu) menyusut dan lepas dari dinding sel (plasmolisis)."
      ]
    },
    {
      "id": "pbio-s2-03",
      "session": 2,
      "topic": "Percobaan Enzim Katalase",
      "difficulty": "Menengah",
      "q": "Pada uji enzim katalase menggunakan ekstrak hati segar dan $\\text{H}_2\\text{O}_2$, tabung yang dipanaskan hingga $80^\\circ\\text{C}$ tidak menghasilkan gelembung gas karena...",
      "options": [
        "Oksigen tidak dapat larut sama sekali",
        "$\\text{H}_2\\text{O}_2$ berubah menjadi lemak",
        "Suhu tinggi mengubah katalase menjadi amilum",
        "Enzim katalase mengalami denaturasi sehingga sisi aktifnya rusak"
      ],
      "ans": 3,
      "hint": "Enzim merupakan protein yang struktur tersiernya sensitif terhadap suhu tinggi.",
      "steps": [
        "Pemanasan $80^\\circ\\text{C}$ memutus ikatan non-kovalen penstabil struktur 3D protein enzim katalase (denaturasi), sehingga enzim kehilangan aktivitas katalitiknya untuk memecah $\\text{H}_2\\text{O}_2$."
      ]
    },
    {
      "id": "pbio-s2-04",
      "session": 2,
      "topic": "Percobaan Sachs (Alkohol Panas)",
      "difficulty": "Menengah",
      "q": "Pada percobaan Sachs untuk menguji adanya amilum hasil fotosintesis pada daun, tujuan merebus daun di dalam alkohol panas (menggunakan penangas air) sebelum ditetesi iodin adalah...",
      "options": [
        "Mematikan mikroba tanah di akar",
        "Mengubah selulosa menjadi protein",
        "Melarutkan klorofil agar warna hijau hilang dan perubahan warna iodin tampak jelas",
        "Menambah kandungan glukosa pada daun"
      ],
      "ans": 2,
      "hint": "Klorofil larut dalam pelarut organik (etanol/alkohol), bukan dalam air.",
      "steps": [
        "Perebusan dalam alkohol panas melarutkan pigmen klorofil sehingga daun menjadi pucat; dengan demikian reaksi biru kehitaman saat ditetesi Lugol dapat diamati jelas."
      ]
    },
    {
      "id": "pbio-s2-05",
      "session": 2,
      "topic": "Respirometer Sederhana",
      "difficulty": "Menengah",
      "q": "Fungsi kristal $\\text{KOH}$ atau $\\text{NaOH}$ yang dibungkus kapas di dalam tabung respirometer saat mengukur laju respirasi serangga/kecambah adalah...",
      "options": [
        "Menghasilkan oksigen tambahan",
        "Menjaga kelembapan udara tetap nol",
        "Mematikan organisme uji",
        "Mengikat gas $\\text{CO}_2$ hasil respirasi agar pergeseran cairan eosin murni mencerminkan konsumsi $\\text{O}_2$"
      ],
      "ans": 3,
      "hint": "Tanpa pengikat $\\text{CO}_2$, volume $\\text{O}_2$ yang diserap akan tergantikan oleh $\\text{CO}_2$ yang dilepaskan.",
      "steps": [
        "$\\text{KOH}$ menyerap $\\text{CO}_2$ membentuk $\\text{K}_2\\text{CO}_3$, sehingga penurunan tekanan di dalam tabung hanya disebabkan oleh penyerapan $\\text{O}_2$ dan dapat dibaca dari pergeseran tetes eosin."
      ]
    },
    {
      "id": "pbio-s2-06",
      "session": 2,
      "topic": "Preparat Mitosis Akar Bawang",
      "difficulty": "Menengah",
      "q": "Alasan ujung akar bawang merah (Allium cepa) dipilih sebagai objek pengamatan mitosis di laboratorium adalah...",
      "options": [
        "Hanya mengalami pembelahan meiosis",
        "Mengandung jaringan meristem apikal yang sel-selnya aktif membelah dan kromosomnya berukuran besar",
        "Warnanya sudah merah tua tanpa pewarnaan",
        "Tidak memiliki dinding sel"
      ],
      "ans": 1,
      "hint": "Pembelahan mitosis paling banyak ditemukan di daerah pertumbuhan aktif (meristem).",
      "steps": [
        "Meristem apikal ujung akar bawang aktif melakukan mitosis, mudah ditumbuhkan, serta memiliki jumlah kromosom relatif sedikit ($2n=16$) dan berukuran besar sehingga mudah diamati."
      ]
    },
    {
      "id": "pbio-s2-07",
      "session": 2,
      "topic": "Metode Kuadrat Ekologi",
      "difficulty": "Menengah",
      "q": "Dalam praktikum ekologi menggunakan 4 plot kuadrat berukuran masing-masing $1\\text{ m} \\times 1\\text{ m}$, ditemukan total $36$ individu tumbuhan rumput teki. Kerapatan populasi rumput teki adalah...",
      "options": [
        "$18\\text{ individu/m}^2$",
        "$4\\text{ individu/m}^2$",
        "$9\\text{ individu/m}^2$",
        "$36\\text{ individu/m}^2$"
      ],
      "ans": 2,
      "hint": "Bagi total individu dengan total luas seluruh plot ($4 \\times 1\\text{ m}^2$).",
      "steps": [
        "Total luas sampling $= 4 \\times 1\\text{ m}^2 = 4\\text{ m}^2$. Kerapatan $D = \\frac{36}{4} = 9\\text{ individu/m}^2$."
      ]
    },
    {
      "id": "pbio-s3-01",
      "session": 3,
      "topic": "Analisis Persentase Perubahan Massa Osmosis",
      "difficulty": "Lanjut",
      "q": "Potongan kentang bermassa awal $4{,}0\\text{ g}$ direndam dalam larutan garam pekat selama 60 menit sehingga massa akhirnya turun menjadi $3{,}4\\text{ g}$. Persentase perubahan massa kentang dan interpretasinya adalah...",
      "options": [
        "$-17{,}6\\%$; larutan bersifat isotonik",
        "$+15\\%$; air masuk ke dalam sel kentang",
        "$-15\\%$; larutan bersifat hipotonik terhadap sel kentang",
        "$-15\\%$; larutan bersifat hipertonik terhadap sel kentang"
      ],
      "ans": 3,
      "hint": "Hitung $\\frac{m_{\\text{akhir}} - m_{\\text{awal}}}{m_{\\text{awal}}} \\times 100\\%$ dan tentukan arah aliran air.",
      "steps": [
        "Perubahan massa $= \\frac{3{,}4 - 4{,}0}{4{,}0} \\times 100\\% = -15\\%$. Penurunan massa membuktikan air keluar dari sel kentang ke larutan garam yang lebih hipertonik."
      ]
    },
    {
      "id": "pbio-s3-02",
      "session": 3,
      "topic": "Perhitungan Indeks Mitosis",
      "difficulty": "Lanjut",
      "q": "Dalam satu lapang pandang preparat ujung akar bawang teramati $120$ sel total, terdiri atas $102$ sel interfase, $8$ profase, $4$ metafase, $3$ anafase, dan $3$ telofase. Indeks mitosis jaringan tersebut adalah...",
      "options": [
        "$10\\%$",
        "$15\\%$",
        "$18\\%$",
        "$85\\%$"
      ],
      "ans": 1,
      "hint": "Jumlahkan hanya sel yang sedang berada pada fase mitosis (profase hingga telofase), lalu bagi dengan $120$.",
      "steps": [
        "Jumlah sel membelah $= 8 + 4 + 3 + 3 = 18$ sel. Indeks mitosis $= \\frac{18}{120} \\times 100\\% = 15\\%$."
      ]
    },
    {
      "id": "pbio-s3-03",
      "session": 3,
      "topic": "Interpretasi Uji Benedict",
      "difficulty": "Lanjut",
      "q": "Ekstrak larutan sukrosa murni diuji dengan reagen Benedict dan dipanaskan tetapi tetap berwarna biru (negatif). Namun, setelah dihidrolisis dengan sedikit $\\text{HCl}$ panas dan dinetralkan, uji Benedict berubah menjadi merah bata karena...",
      "options": [
        "Benedict hanya bereaksi pada suhu beku",
        "Asam klorida langsung berubah warna menjadi merah bata dengan Benedict",
        "Sukrosa berubah menjadi protein setelah dipanaskan",
        "Sukrosa merupakan gula non-reduksi; hidrolisis memecahnya menjadi glukosa dan fruktosa yang merupakan gula reduksi"
      ],
      "ans": 3,
      "hint": "Perhatikan ikatan glikosidik sukrosa yang mengikat kedua karbon anomeriknya.",
      "steps": [
        "Sukrosa tidak memiliki gugus aldehida/keton bebas sehingga negatif terhadap Benedict. Hidrolisis asam memutus ikatan glikosidik menghasilkan glukosa dan fruktosa yang mampu mereduksi $\\text{Cu}^{2+}$ menjadi endapan $\\text{Cu}_2\\text{O}$ merah bata."
      ]
    },
    {
      "id": "pbio-s3-04",
      "session": 3,
      "topic": "Variabel Percobaan Ingenhousz",
      "difficulty": "Lanjut",
      "q": "Pada percobaan Ingenhousz, penambahan sedikit natrium bikarbonat ($\\text{NaHCO}_3$) ke dalam air rendaman Hydrilla di bawah cahaya terang menyebabkan jumlah gelembung per menit meningkat tajam karena...",
      "options": [
        "$\\text{NaHCO}_3$ menyediakan sumber $\\text{CO}_2$ terlarut tambahan bagi siklus Calvin",
        "$\\text{NaHCO}_3$ memecah dinding sel daun",
        "$\\text{NaHCO}_3$ menaikkan suhu air hingga mendidih",
        "$\\text{NaHCO}_3$ bertindak sebagai pengganti cahaya matahari"
      ],
      "ans": 0,
      "hint": "Di dalam air, ion bikarbonat berada dalam kesetimbangan dengan $\\text{CO}_2$ terlarut.",
      "steps": [
        "$\\text{NaHCO}_3$ meningkatkan ketersediaan $\\text{CO}_2$ terlarut yang sebelumnya menjadi faktor pembatas, sehingga laju fotosintesis dan pelepasan $\\text{O}_2$ meningkat."
      ]
    },
    {
      "id": "pbio-s3-05",
      "session": 3,
      "topic": "Tahap Hidrolisis Preparat Squash",
      "difficulty": "Lanjut",
      "q": "Pada pembuatan preparat squash ujung akar bawang, perendaman singkat ujung akar dalam $\\text{HCl}$ $1\\text{ N}$ sebelum pewarnaan bertujuan untuk...",
      "options": [
        "Melarutkan DNA agar tidak mengganggu pengamatan",
        "Mempercepat pertumbuhan akar",
        "Mengubah warna kromosom menjadi hijau",
        "Melunakkan lamela tengah pektin antar dinding sel sehingga sel mudah menyebar satu lapis saat ditekan"
      ],
      "ans": 3,
      "hint": "Tanpa pelunakan lamela tengah, sel-sel akar akan menumpuk tebal dan sulit diamati kromosomnya.",
      "steps": [
        "Hidrolisis dengan $\\text{HCl}$ melunakkan lamela tengah (pektin) antar sel tumbuhan sehingga saat dilakukan squashing sel menyebar menjadi satu lapisan tipis (monolayer)."
      ]
    },
    {
      "id": "pbio-s3-06",
      "session": 3,
      "topic": "Sifat Bayangan Mikroskop",
      "difficulty": "Lanjut",
      "q": "Saat mengamati potongan huruf 'e' di bawah mikroskop cahaya, bayangan tampak terbalik dan bergeser ke kiri atas. Jika praktikan ingin menggeser bayangan ke tengah lapang pandang, kaca preparat harus digeser ke arah...",
      "options": [
        "Kanan atas",
        "Kiri atas",
        "Kanan bawah",
        "Kiri bawah"
      ],
      "ans": 1,
      "hint": "Bayangan mikroskop bersifat nyata, terbalik, dan berlawanan arah gerak dengan preparat.",
      "steps": [
        "Karena mikroskop membalik arah gerak (atas$\\leftrightarrow$bawah, kiri$\\leftrightarrow$kanan), untuk menggerakkan bayangan dari kiri atas menuju kanan bawah (tengah), preparat harus digeser ke kiri atas."
      ]
    },
    {
      "id": "pbio-s3-07",
      "session": 3,
      "topic": "Uji Chi-Square Genetika",
      "difficulty": "Lanjut",
      "q": "Dalam praktikum simulasi genetika Mendel, nilai $\\chi^2_{\\text{hitung}}$ diperoleh lebih kecil dari $\\chi^2_{\\text{tabel}}$ pada taraf signifikansi $\\alpha = 0{,}05$. Kesimpulan statistik yang tepat adalah...",
      "options": [
        "Kromosom mengalami mutasi total",
        "Hasil pengamatan menyimpang sangat signifikan dari rasio Mendel",
        "Tidak ada perbedaan signifikan; data percobaan sesuai dengan rasio hipotesis Mendel (H0 diterima)",
        "Percobaan gagal dan harus diulang karena $\\chi^2$ harus lebih besar"
      ],
      "ans": 2,
      "hint": "Semakin kecil nilai $\\chi^2_{\\text{hitung}}$, semakin dekat data observasi dengan nilai harapan teoretis.",
      "steps": [
        "Jika $\\chi^2_{\\text{hitung}} < \\chi^2_{\\text{tabel}}$, penyimpangan yang terjadi masih dalam batas wajar akibat faktor peluang, sehingga hipotesis nol (kesesuaian dengan hukum Mendel) diterima."
      ]
    }
  ],
  "dtd": [
    {
      "id": "dtd-s1-01",
      "session": 1,
      "topic": "Konversi Biner ke Desimal",
      "difficulty": "Mudah",
      "q": "Nilai desimal (basis 10) dari bilangan biner $110101_2$ adalah...",
      "options": [
        "$55$",
        "$51$",
        "$53$",
        "$45$"
      ],
      "ans": 2,
      "hint": "Jumlahkan bobot pangkat dua pada posisi yang bernilai $1$: $2^5 + 2^4 + 2^2 + 2^0$.",
      "steps": [
        "$110101_2 = 1(32) + 1(16) + 0(8) + 1(4) + 0(2) + 1(1) = 32 + 16 + 4 + 1 = 53_{10}$."
      ]
    },
    {
      "id": "dtd-s1-02",
      "session": 1,
      "topic": "Konversi Desimal ke Biner",
      "difficulty": "Mudah",
      "q": "Representasi biner (basis 2) dari bilangan desimal $45_{10}$ adalah...",
      "options": [
        "$101011_2$",
        "$101101_2$",
        "$100111_2$",
        "$110101_2$"
      ],
      "ans": 1,
      "hint": "Bagi 45 dengan 2 berulang kali lalu baca sisa pembagiannya dari bawah ke atas, atau uraikan $32 + 8 + 4 + 1$.",
      "steps": [
        "$45 = 32 + 8 + 4 + 1 = 1(2^5) + 0(2^4) + 1(2^3) + 1(2^2) + 0(2^1) + 1(2^0) = 101101_2$."
      ]
    },
    {
      "id": "dtd-s1-03",
      "session": 1,
      "topic": "Memori Komputer (RAM vs SSD)",
      "difficulty": "Mudah",
      "q": "Perbedaan utama antara RAM (Random Access Memory) dan SSD (Solid State Drive) pada komputer adalah...",
      "options": [
        "RAM bersifat non-volatile sedangkan SSD bersifat volatile",
        "SSD hanya bisa menyimpan file gambar",
        "Kapasitas RAM selalu lebih besar daripada SSD",
        "RAM bersifat volatile (data hilang saat listrik mati) dan jauh lebih cepat untuk proses aktif, sedangkan SSD bersifat non-volatile untuk penyimpanan permanen"
      ],
      "ans": 3,
      "hint": "Ingat apa yang terjadi pada program yang belum disimpan saat komputer mendadak mati lampu.",
      "steps": [
        "RAM menyimpan instruksi dan data program yang sedang dijalankan secara sementara (volatile) dengan akses sangat cepat, sedangkan SSD menyimpan data secara permanen (non-volatile)."
      ]
    },
    {
      "id": "dtd-s1-04",
      "session": 1,
      "topic": "Fungsi DNS",
      "difficulty": "Mudah",
      "q": "Fungsi utama DNS (Domain Name System) pada arsitektur internet adalah...",
      "options": [
        "Menerjemahkan nama domain yang mudah dibaca manusia (misal itera.ac.id) menjadi alamat IP numerik",
        "Menggantikan fungsi sistem operasi",
        "Mengenkripsi seluruh isi hard disk",
        "Mempercepat putaran kipas prosesor"
      ],
      "ans": 0,
      "hint": "DNS sering dianalogikan sebagai buku kontak telepon internet.",
      "steps": [
        "DNS memetakan nama domain manusiawi ke alamat IP (IPv4/IPv6) sehingga browser dapat menghubungi server tujuan yang tepat."
      ]
    },
    {
      "id": "dtd-s1-05",
      "session": 1,
      "topic": "Model Layanan Cloud Computing",
      "difficulty": "Mudah",
      "q": "Layanan seperti Google Docs, Gmail, dan Canva yang langsung dapat digunakan pengguna akhir melalui browser tanpa mengelola server maupun kode backend termasuk model cloud...",
      "options": [
        "SaaS (Software as a Service)",
        "On-Premise Hardware",
        "IaaS (Infrastructure as a Service)",
        "PaaS (Platform as a Service)"
      ],
      "ans": 0,
      "hint": "Pengguna hanya memakai aplikasi jadi (software) lewat internet.",
      "steps": [
        "SaaS menyediakan perangkat lunak siap pakai melalui internet, sementara penyedia cloud mengelola seluruh infrastruktur, platform, dan pemeliharaan aplikasinya."
      ]
    },
    {
      "id": "dtd-s1-06",
      "session": 1,
      "topic": "Keamanan Siber (Phishing)",
      "difficulty": "Mudah",
      "q": "Serangan siber yang menggunakan pesan email/WhatsApp palsu berkedok pihak resmi (seperti bank atau kampus) untuk menipu korban agar memasukkan kata sandi atau kode OTP disebut...",
      "options": [
        "Phishing",
        "Compiler error",
        "Overclocking",
        "Defragmentasi"
      ],
      "ans": 0,
      "hint": "Serangan rekayasa sosial ini 'memancing' informasi sensitif korban.",
      "steps": [
        "Phishing adalah teknik rekayasa sosial (social engineering) untuk mencuri kredensial login, OTP, atau data finansial dengan menyamar sebagai institusi tepercaya."
      ]
    },
    {
      "id": "dtd-s2-01",
      "session": 2,
      "topic": "Konversi Heksadesimal",
      "difficulty": "Menengah",
      "q": "Nilai desimal (basis 10) dari bilangan heksadesimal $\\text{2F}_{16}$ adalah...",
      "options": [
        "$51$",
        "$45$",
        "$31$",
        "$47$"
      ],
      "ans": 3,
      "hint": "Dalam heksadesimal, huruf $\\text{F} = 15$. Hitung $2 \\times 16^1 + 15 \\times 16^0$.",
      "steps": [
        "$\\text{2F}_{16} = (2 \\times 16) + 15 = 32 + 15 = 47_{10}$."
      ]
    },
    {
      "id": "dtd-s2-02",
      "session": 2,
      "topic": "Evaluasi Gerbang Logika",
      "difficulty": "Menengah",
      "q": "Diketahui ekspresi logika $Y = (A \\text{ AND } B) \\text{ OR } (\\text{NOT } C)$. Jika input $A = 1$, $B = 0$, dan $C = 0$, maka nilai output $Y$ adalah...",
      "options": [
        "Tidak terdefinisi",
        "$2$",
        "$1$",
        "$0$"
      ],
      "ans": 2,
      "hint": "Evaluasi bagian dalam kurung terlebih dahulu: $(1 \\text{ AND } 0)$ dan $(\\text{NOT } 0)$.",
      "steps": [
        "$1 \\text{ AND } 0 = 0$, sedangkan $\\text{NOT } 0 = 1$. Maka $Y = 0 \\text{ OR } 1 = 1$."
      ]
    },
    {
      "id": "dtd-s2-03",
      "session": 2,
      "topic": "Perhitungan Waktu Transfer Data",
      "difficulty": "Menengah",
      "q": "Waktu teoretis minimum untuk mengunduh file modul kuliah berukuran $100\\text{ MB}$ (megabyte) melalui koneksi internet berkecepatan stabil $80\\text{ Mbps}$ (megabit per detik) adalah...",
      "options": [
        "$8\\text{ detik}$",
        "$10\\text{ detik}$",
        "$1{,}25\\text{ detik}$",
        "$12{,}5\\text{ detik}$"
      ],
      "ans": 1,
      "hint": "Ingat $1\\text{ Byte} = 8\\text{ bit}$, sehingga $100\\text{ MB} = 800\\text{ Megabit}$.",
      "steps": [
        "Konversi ke megabit: $100\\text{ MB} \\times 8 = 800\\text{ Mbit}$. Waktu unduh $t = \\frac{800\\text{ Mbit}}{80\\text{ Mbps}} = 10\\text{ detik}$."
      ]
    },
    {
      "id": "dtd-s2-04",
      "session": 2,
      "topic": "Berpikir Komputasional",
      "difficulty": "Menengah",
      "q": "Saat merancang aplikasi web belajar, memecah sistem besar menjadi modul terpisah (Beranda, Bank Soal, Kuis, Kalkulator Nilai, Booking Privat) merupakan penerapan pilar computational thinking berupa...",
      "options": [
        "Dekomposisi (Decomposition)",
        "Overfitting",
        "Enkripsi (Encryption)",
        "Kompilasi"
      ],
      "ans": 0,
      "hint": "Pilar ini membagi masalah kompleks menjadi submasalah yang lebih kecil dan mudah dikelola.",
      "steps": [
        "Dekomposisi adalah proses memecah persoalan besar yang rumit menjadi bagian-bagian kecil yang dapat diselesaikan secara bertahap dan terstruktur."
      ]
    },
    {
      "id": "dtd-s2-05",
      "session": 2,
      "topic": "Trace Kode Python (Loop & Percabangan)",
      "difficulty": "Menengah",
      "q": "Perhatikan potongan kode Python berikut: `total = 0` diikuti `for i in range(1, 6):` lalu `if i % 2 == 1: total += i`. Nilai akhir variabel `total` setelah perulangan selesai adalah...",
      "options": [
        "$15$",
        "$12$",
        "$9$",
        "$6$"
      ],
      "ans": 2,
      "hint": "`range(1, 6)` menghasilkan angka $1, 2, 3, 4, 5$, dan `i % 2 == 1` menyeleksi bilangan ganjil.",
      "steps": [
        "Bilangan ganjil dalam `range(1, 6)` adalah $1, 3,$ dan $5$. Maka `total` $= 1 + 3 + 5 = 9$."
      ]
    },
    {
      "id": "dtd-s2-06",
      "session": 2,
      "topic": "Format Data JSON",
      "difficulty": "Menengah",
      "q": "Alasan utama format JSON (JavaScript Object Notation) sangat populer untuk pertukaran data antar aplikasi web dan API adalah...",
      "options": [
        "Ringan, berbasis teks terstruktur pasangan key-value, mudah dibaca manusia sekaligus mudah diparsing berbagai bahasa pemrograman",
        "Hanya dapat dibaca oleh bahasa pemrograman JavaScript",
        "Ukurannya jauh lebih besar daripada gambar mentah",
        "Selalu terenkripsi otomatis tanpa HTTPS"
      ],
      "ans": 0,
      "hint": "JSON menggunakan struktur objek `{ \"key\": \"value\" }` dan array `[...]` yang universal.",
      "steps": [
        "JSON bersifat lintas bahasa (language-independent), ringan, terstruktur jelas dengan pasangan key-value dan array, sehingga menjadi standar utama komunikasi data web modern."
      ]
    },
    {
      "id": "dtd-s2-07",
      "session": 2,
      "topic": "Supervised vs Unsupervised Learning",
      "difficulty": "Menengah",
      "q": "Melatih model Machine Learning menggunakan ribuan data nilai mahasiswa yang sudah memiliki label lulus/tidak lulus untuk memprediksi kelulusan mahasiswa baru termasuk kategori...",
      "options": [
        "Supervised Learning (Pembelajaran Terawasi)",
        "Clustering tanpa label",
        "Reinforcement Learning murni",
        "Unsupervised Learning (Pembelajaran Tak Terawasi)"
      ],
      "ans": 0,
      "hint": "Data latih sudah dilengkapi jawaban/label target yang benar.",
      "steps": [
        "Supervised learning melatih model menggunakan pasangan input dan label output yang telah diketahui (klasifikasi atau regresi) untuk memprediksi data baru."
      ]
    },
    {
      "id": "dtd-s3-01",
      "session": 3,
      "topic": "Subnetting IPv4 (/24)",
      "difficulty": "Lanjut",
      "q": "Sebuah jaringan lokal laboratorium menggunakan blok alamat IPv4 kelas C dengan prefix `/24` (subnet mask `255.255.255.0`). Jumlah maksimum alamat IP host yang dapat dipakai perangkat (dikurangi network address dan broadcast address) adalah...",
      "options": [
        "$255$",
        "$252$",
        "$256$",
        "$254$"
      ],
      "ans": 3,
      "hint": "Prefix `/24` menyisakan $32 - 24 = 8$ bit untuk host, sehingga jumlah usable host adalah $2^8 - 2$.",
      "steps": [
        "Total alamat $= 2^8 = 256$. Dikurangi 1 alamat jaringan (network ID) dan 1 alamat broadcast, sehingga tersedia $256 - 2 = 254$ alamat host aktif."
      ]
    },
    {
      "id": "dtd-s3-02",
      "session": 3,
      "topic": "Triad CIA Keamanan Informasi",
      "difficulty": "Lanjut",
      "q": "Sebuah situs web akademik diserang DDoS (Distributed Denial of Service) dengan jutaan permintaan palsu hingga server lumpuh dan mahasiswa tidak dapat mengakses portal nilai. Aspek keamanan informasi dalam Triad CIA yang paling langsung dilanggar adalah...",
      "options": [
        "Integrity (Keutuhan data)",
        "Confidentiality (Kerahasiaan)",
        "Authentication",
        "Availability (Ketersediaan layanan)"
      ],
      "ans": 3,
      "hint": "Data mungkin tidak dicuri atau diubah, tetapi sistem menjadi tidak dapat diakses oleh pengguna yang berhak.",
      "steps": [
        "Serangan DDoS membanjiri sumber daya server/jaringan sehingga mengganggu Availability (ketersediaan sistem bagi pengguna sah)."
      ]
    },
    {
      "id": "dtd-s3-03",
      "session": 3,
      "topic": "Overfitting pada Machine Learning",
      "difficulty": "Lanjut",
      "q": "Sebuah model AI memperoleh akurasi $99{,}5\\%$ pada data latih (training set), tetapi akurasinya anjlok menjadi $58\\%$ saat diuji pada data baru (test set). Fenomena ini dikenal sebagai...",
      "options": [
        "Underfitting",
        "Data normalization",
        "Overfitting",
        "Cloud scaling"
      ],
      "ans": 2,
      "hint": "Model terlalu 'menghafal' detail dan noise data latih sehingga gagal melakukan generalisasi.",
      "steps": [
        "Overfitting terjadi ketika model terlalu kompleks hingga menghafal pola spesifik dan noise pada data latih, sehingga performanya buruk saat menghadapi data baru."
      ]
    },
    {
      "id": "dtd-s3-04",
      "session": 3,
      "topic": "Protokol HTTPS & TLS",
      "difficulty": "Lanjut",
      "q": "Mengapa memasukkan kata sandi pada situs dengan protokol `https://` jauh lebih aman di jaringan Wi-Fi publik kampus dibandingkan situs `http://` biasa?",
      "options": [
        "Karena HTTPS memperbesar kapasitas penyimpanan browser",
        "Karena HTTPS menghapus semua virus di laptop secara otomatis",
        "Karena HTTPS tidak memerlukan alamat IP",
        "Karena HTTPS mengenkripsi jalur komunikasi antara browser dan server menggunakan TLS/SSL sehingga penyadap jaringan tidak dapat membaca data mentah"
      ],
      "ans": 3,
      "hint": "Huruf 'S' pada HTTPS berarti Secure menggunakan enkripsi TLS.",
      "steps": [
        "HTTPS mengenkripsi paket data selama transmisi (in transit) dan memverifikasi identitas server lewat sertifikat digital, mencegah serangan penyadapan (sniffing / Man-in-the-Middle)."
      ]
    },
    {
      "id": "dtd-s3-05",
      "session": 3,
      "topic": "Arsitektur Sistem IoT",
      "difficulty": "Lanjut",
      "q": "Pada sistem irigasi pintar berbasis IoT untuk pertanian Sumatera, urutan aliran data dan aksi yang paling logis adalah...",
      "options": [
        "Sensor kelembapan tanah $\\to$ Mikrokontroler & konektivitas jaringan $\\to$ Pemrosesan/Cloud $\\to$ Perintah ke aktuator katup/pompa air",
        "Database $\\to$ Printer $\\to$ Sensor suhu",
        "Aktuator pompa $\\to$ Cloud $\\to$ Sensor kelembapan tanah",
        "Browser pengguna $\\to$ Kabel listrik langsung ke tanaman tanpa sensor"
      ],
      "ans": 0,
      "hint": "IoT bekerja dari lapisan persepsi (sensor), jaringan, pemrosesan/analitik, hingga aksi fisik (aktuator).",
      "steps": [
        "Sensor membaca kondisi fisik (kelembapan tanah), mikrokontroler mengirim data ke pemroses/cloud untuk dievaluasi ambang batasnya, lalu mengirim sinyal balik untuk menggerakkan aktuator pompa air."
      ]
    },
    {
      "id": "dtd-s3-06",
      "session": 3,
      "topic": "Etika Penggunaan AI Generatif & Halusinasi",
      "difficulty": "Lanjut",
      "q": "Risiko utama ketika mahasiswa menyalin mentah-mentah jawaban AI generatif untuk laporan ilmiah tanpa verifikasi sumber primer disebut 'AI hallucination', yaitu kondisi ketika model...",
      "options": [
        "Menghapus file di Google Drive secara acak",
        "Mengubah tampilan layar menjadi hitam putih",
        "Menolak menjawab karena koneksi putus",
        "Menghasilkan informasi, rumus, atau sitasi referensi yang terdengar sangat meyakinkan tetapi faktanya salah atau fiktif"
      ],
      "ans": 3,
      "hint": "Model bahasa memprediksi probabilitas kata, bukan selalu memverifikasi kebenaran faktual dari database terverifikasi.",
      "steps": [
        "Halusinasi AI terjadi saat model mengarang fakta, angka, atau daftar pustaka yang tampak kredibel namun tidak benar; karenanya verifikasi silang terhadap referensi asli tetap wajib dilakukan."
      ]
    },
    {
      "id": "dtd-s3-07",
      "session": 3,
      "topic": "Keamanan Kredensial & API Key",
      "difficulty": "Lanjut",
      "q": "Jika seorang pengembang web pemula menuliskan API Key rahasia secara langsung di dalam kode frontend `index.html` lalu mengunggahnya ke repository GitHub publik, bahaya utama yang terjadi adalah...",
      "options": [
        "Siapa pun dapat melihat dan mencuri API Key tersebut lewat Inspect Element atau GitHub lalu menyalahgunakan kuota/tagihan akun pemiliknya",
        "Tampilan CSS halaman web menjadi rusak total",
        "Domain Cloudflare otomatis terhapus",
        "File HTML tidak bisa dibuka di Vercel"
      ],
      "ans": 0,
      "hint": "Semua kode frontend (`index.html`, JS klien) diunduh secara terbuka ke browser setiap pengunjung.",
      "steps": [
        "Kunci rahasia (API Key/Token) yang ditaruh di kode klien atau repo publik mudah dipindai bot dalam hitungan detik; kredensial sensitif wajib disimpan di server-side Environment Variables atau tidak dipakai sama sekali untuk web statis."
      ]
    }
  ],
  "tbs": [
    {
      "id": "tbs-s1-01",
      "session": 1,
      "topic": "Definisi Pembangunan Berkelanjutan",
      "difficulty": "Mudah",
      "q": "Menurut Laporan Brundtland (1987), inti dari konsep pembangunan berkelanjutan (sustainable development) adalah...",
      "options": [
        "Memenuhi kebutuhan generasi sekarang tanpa mengorbankan kemampuan generasi mendatang memenuhi kebutuhannya",
        "Memaksimalkan eksploitasi sumber daya alam secepat mungkin untuk pertumbuhan PDB",
        "Menghentikan seluruh aktivitas industri modern",
        "Memusatkan pembangunan hanya pada sektor perkotaan"
      ],
      "ans": 0,
      "hint": "Kata kuncinya adalah keadilan antargenerasi (intergenerational equity).",
      "steps": [
        "Laporan Brundtland mendefinisikan pembangunan berkelanjutan sebagai pembangunan yang memenuhi kebutuhan masa kini tanpa mengorbankan hak dan kemampuan generasi masa depan."
      ]
    },
    {
      "id": "tbs-s1-02",
      "session": 1,
      "topic": "Triple Bottom Line",
      "difficulty": "Mudah",
      "q": "Tiga pilar utama yang harus berjalan seimbang dalam kerangka Triple Bottom Line pembangunan berkelanjutan adalah...",
      "options": [
        "Politik, Militer, dan Budaya",
        "Pertanian, Pertambangan, dan Perdagangan",
        "Ekonomi (Profit), Sosial (People), dan Lingkungan (Planet)",
        "Teknologi, Industri, dan Finansial"
      ],
      "ans": 2,
      "hint": "Dikenal dengan akronim 3P.",
      "steps": [
        "Triple Bottom Line menekankan keseimbangan antara keberlanjutan ekonomi (Profit), kesejahteraan sosial (People), dan kelestarian lingkungan (Planet)."
      ]
    },
    {
      "id": "tbs-s1-03",
      "session": 1,
      "topic": "Tatanan Geologis Sumatera",
      "difficulty": "Mudah",
      "q": "Patahan aktif besar yang membentang sepanjang tulang punggung Pegunungan Bukit Barisan dari Aceh hingga Teluk Semangko di Lampung disebut...",
      "options": [
        "Sesar Palu-Koro",
        "Sesar Besar Sumatera (Sesar Semangko)",
        "Sesar Sorong",
        "Sesar Lembang"
      ],
      "ans": 1,
      "hint": "Namanya juga merujuk pada teluk di bagian selatan Provinsi Lampung.",
      "steps": [
        "Sesar Besar Sumatera (Great Sumatran Fault / Sesar Semangko) adalah sesar geser aktif sepanjang ~1.900 km yang membelah Pulau Sumatera dari utara ke selatan."
      ]
    },
    {
      "id": "tbs-s1-04",
      "session": 1,
      "topic": "Potensi Energi Panas Bumi Sumatera",
      "difficulty": "Mudah",
      "q": "Alasan geologis utama Pulau Sumatera memiliki cadangan energi panas bumi (geotermal) terbesar di Indonesia (seperti di Ulubelu dan Sarulla) adalah...",
      "options": [
        "Ketinggian pasang surut laut yang ekstrem",
        "Curah hujan yang sangat rendah sepanjang tahun",
        "Keberadaan jalur gunung api aktif Pegunungan Bukit Barisan akibat subduksi Lempeng Indo-Australia",
        "Luasnya kawasan padang pasir di pesisir timur"
      ],
      "ans": 2,
      "hint": "Sumber panas geotermal erat kaitannya dengan aktivitas magmatik di sepanjang busur vulkanik.",
      "steps": [
        "Subduksi Lempeng Indo-Australia di bawah Lempeng Eurasia membentuk busur vulkanik Bukit Barisan yang menyimpan sistem hidrotermal bersuhu tinggi untuk PLTP."
      ]
    },
    {
      "id": "tbs-s1-05",
      "session": 1,
      "topic": "Keanekaragaman Hayati Sumatera",
      "difficulty": "Mudah",
      "q": "Berikut ini yang merupakan kelompok satwa kunci endemik/terancam punah khas hutan hujan tropis Sumatera yang perlu dikonservasi adalah...",
      "options": [
        "Harimau Sumatera, Badak Sumatera, Gajah Sumatera, dan Orangutan Sumatera",
        "Cenderawasih, Kanguru Pohon, dan Kasuari",
        "Banteng Jawa, Jalak Bali, dan Rusa Timor",
        "Komodo, Anoa, dan Maleo"
      ],
      "ans": 0,
      "hint": "Keempat megafauna ini dikenal sebagai 'Big Four' konservasi Sumatera (misalnya di TN Way Kambas, TN Kerinci Seblat, dan TN Gunung Leuser).",
      "steps": [
        "Pulau Sumatera adalah satu-satunya tempat di dunia yang secara alami dihuni oleh harimau, badak, gajah, dan orangutan secara bersamaan."
      ]
    },
    {
      "id": "tbs-s1-06",
      "session": 1,
      "topic": "Ekonomi Sirkular",
      "difficulty": "Mudah",
      "q": "Perbedaan mendasar antara model ekonomi sirkular dengan ekonomi linear ('ambil-buat-buang') adalah...",
      "options": [
        "Ekonomi sirkular merancang produk dan proses agar limbah diminimalkan serta material terus dipakai ulang, diperbaiki, atau didaur ulang",
        "Ekonomi sirkular melarang penggunaan teknologi digital",
        "Ekonomi sirkular mendorong konsumsi barang sekali pakai sebanyak-banyaknya",
        "Ekonomi sirkular hanya berlaku untuk produk logam"
      ],
      "ans": 0,
      "hint": "Fokus ekonomi sirkular adalah menutup siklus material (closed-loop).",
      "steps": [
        "Ekonomi sirkular menjaga nilai produk dan bahan baku selama mungkin dalam siklus ekonomi melalui pengurangan limbah, guna ulang, perbaikan, remanufaktur, dan daur ulang."
      ]
    },
    {
      "id": "tbs-s2-01",
      "session": 2,
      "topic": "Restorasi Lahan Gambut 3R",
      "difficulty": "Menengah",
      "q": "Dalam pendekatan 3R restorasi lahan gambut di pesisir timur Sumatera (Riau, Jambi, Sumsel), langkah pembangunan sekat kanal (canal blocking) termasuk dalam tahap...",
      "options": [
        "Rewetting (pembasahan kembali gambut)",
        "Revegetation (penanaman kembali)",
        "Relocation (relokasi penduduk)",
        "Revitalization (revitalisasi mata pencaharian)"
      ],
      "ans": 0,
      "hint": "Sekat kanal menahan air agar muka air tanah gambut tidak turun dan kering.",
      "steps": [
        "Sekat kanal berfungsi memperlambat drainase sehingga gambut tetap basah (rewetting), mencegah oksidasi karbon dan kebakaran lahan gambut (karhutla)."
      ]
    },
    {
      "id": "tbs-s2-02",
      "session": 2,
      "topic": "Pemanfaatan Limbah Sawit (POME)",
      "difficulty": "Menengah",
      "q": "Limbah cair pabrik kelapa sawit (POME — Palm Oil Mill Effluent) yang melimpah di Sumatera dapat diolah secara berkelanjutan melalui digester anaerobik untuk menghasilkan...",
      "options": [
        "Gas metana (biogas) sebagai bahan bakar pembangkit listrik",
        "Batu bara muda",
        "Air raksa murni",
        "Gas klorofluorokarbon (CFC)"
      ],
      "ans": 0,
      "hint": "Penguraian bahan organik berkadar COD tinggi tanpa oksigen menghasilkan biogas.",
      "steps": [
        "Digesti anaerobik POME menangkap gas metana ($\\text{CH}_4$) yang sebelumnya mencemari atmosfer (gas rumah kaca kuat) menjadi biogas untuk pembangkit listrik maupun panas proses pabrik."
      ]
    },
    {
      "id": "tbs-s2-03",
      "session": 2,
      "topic": "Tujuan Pembangunan Berkelanjutan (SDGs)",
      "difficulty": "Menengah",
      "q": "Pengembangan pembangkit listrik tenaga surya (PLTS) atap kampus dan pemanfaatan biomassa pertanian di Sumatera secara langsung mendukung pencapaian SDG nomor...",
      "options": [
        "SDG 4 (Pendidikan Berkualitas)",
        "SDG 7 (Energi Bersih dan Terjangkau)",
        "SDG 14 (Ekosistem Lautan)",
        "SDG 16 (Perdamaian dan Keadilan)"
      ],
      "ans": 1,
      "hint": "Targetnya adalah meningkatkan pangsa energi terbarukan dan efisiensi energi.",
      "steps": [
        "SDG 7 (Affordable and Clean Energy) berfokus pada akses energi modern yang terjangkau, andal, berkelanjutan, dan berasal dari sumber terbarukan."
      ]
    },
    {
      "id": "tbs-s2-04",
      "session": 2,
      "topic": "Mitigasi Bencana Pesisir Barat Sumatera",
      "difficulty": "Menengah",
      "q": "Perbedaan utama antara mitigasi struktural dan non-struktural dalam pengurangan risiko gempa bumi dan tsunami di pesisir barat Sumatera adalah...",
      "options": [
        "Keduanya tidak memiliki perbedaan operasional",
        "Mitigasi struktural hanya dilakukan setelah bencana terjadi",
        "Mitigasi struktural berupa rekayasa fisik (bangunan tahan gempa, shelter tsunami), sedangkan non-struktural berupa tata ruang, edukasi, dan sistem peringatan dini",
        "Mitigasi non-struktural hanya membangun tanggul beton"
      ],
      "ans": 2,
      "hint": "Struktural berkaitan dengan konstruksi fisik; non-struktural berkaitan dengan kebijakan, regulasi, dan kapasitas manusia.",
      "steps": [
        "Mitigasi struktural mengurangi dampak melalui prasarana fisik (kode bangunan tahan gempa, jalur evakuasi, vegetasi pantai), sedangkan non-struktural mencakup RTRW berbasis risiko, simulasi evakuasi, dan early warning system."
      ]
    },
    {
      "id": "tbs-s2-05",
      "session": 2,
      "topic": "Kolaborasi Pentahelix",
      "difficulty": "Menengah",
      "q": "Dalam kerangka kolaborasi Pentahelix untuk membangun desa wisata ekologis atau transisi energi di Sumatera, lima aktor yang saling bersinergi adalah...",
      "options": [
        "Bank, Pabrik, Pelabuhan, Bandara, dan Jalan Tol",
        "Akademisi, Bisnis/Swasta, Komunitas, Pemerintah, dan Media",
        "Mahasiswa, Dosen, Rektor, Alumni, dan Orang Tua",
        "Pemerintah Pusat, Provinsi, Kabupaten, Kecamatan, dan Desa"
      ],
      "ans": 1,
      "hint": "Sering disingkat ABCGM.",
      "steps": [
        "Model Pentahelix menggabungkan Academician (riset/inovasi), Business (modal/skalabilitas), Community (partisipasi lokal), Government (regulasi), dan Media (diseminasi/transparansi)."
      ]
    },
    {
      "id": "tbs-s2-06",
      "session": 2,
      "topic": "Estimasi Energi PLTS",
      "difficulty": "Menengah",
      "q": "Sebuah sistem PLTS atap di Lampung berkapasitas $5\\text{ kWp}$ menerima rata-rata Peak Sun Hours (PSH) sebesar $4{,}5\\text{ jam/hari}$ dengan Performance Ratio (PR) sebesar $0{,}8$. Estimasi energi listrik yang dihasilkan per hari adalah...",
      "options": [
        "$22{,}5\\text{ kWh}$",
        "$14{,}0\\text{ kWh}$",
        "$28{,}0\\text{ kWh}$",
        "$18{,}0\\text{ kWh}$"
      ],
      "ans": 3,
      "hint": "Kalikan kapasitas puncak ($\\text{kWp}$), lama penyinaran efektif (PSH), dan faktor efisiensi (PR).",
      "steps": [
        "$E_{\\text{harian}} = 5\\text{ kWp} \\times 4{,}5\\text{ jam} \\times 0{,}8 = 18{,}0\\text{ kWh/hari}$."
      ]
    },
    {
      "id": "tbs-s2-07",
      "session": 2,
      "topic": "Perhitungan Reduksi Emisi Karbon",
      "difficulty": "Menengah",
      "q": "Jika faktor emisi jaringan listrik sebesar $0{,}85\\text{ kg CO}_2/\\text{kWh}$, maka penghematan konsumsi listrik sebesar $1.000\\text{ kWh}$ per bulan di sebuah gedung kampus menurunkan emisi karbon sebesar...",
      "options": [
        "$1.850\\text{ kg CO}_2/\\text{bulan}$",
        "$85\\text{ kg CO}_2/\\text{bulan}$",
        "$425\\text{ kg CO}_2/\\text{bulan}$",
        "$850\\text{ kg CO}_2/\\text{bulan}$"
      ],
      "ans": 3,
      "hint": "Kalikan jumlah $\\text{kWh}$ yang dihemat dengan faktor emisi per $\\text{kWh}$.",
      "steps": [
        "Reduksi emisi $= 1.000\\text{ kWh} \\times 0{,}85\\text{ kg CO}_2/\\text{kWh} = 850\\text{ kg CO}_2/\\text{bulan}$."
      ]
    },
    {
      "id": "tbs-s3-01",
      "session": 3,
      "topic": "Paludikultur pada Lahan Gambut",
      "difficulty": "Lanjut",
      "q": "Mengapa budidaya paludikultur (seperti sagu, jelutung, atau purun) dinilai jauh lebih berkelanjutan di lahan gambut Sumatera dibandingkan perkebunan monokultur yang memerlukan pengeringan kanal dalam?",
      "options": [
        "Karena paludikultur mengubah tanah gambut menjadi tanah vulkanik dalam 1 tahun",
        "Karena paludikultur beradaptasi dengan kondisi gambut basah tanpa drainase, sehingga menjaga stok karbon, mencegah subsiden, dan tetap memberi nilai ekonomi lokal",
        "Karena paludikultur tidak membutuhkan sinar matahari",
        "Karena paludikultur memaksa muka air gambut turun hingga kering total"
      ],
      "ans": 1,
      "hint": "Gambut yang dikeringkan mengalami oksidasi mikroba cepat, penurunan muka tanah (subsiden), dan sangat rawan terbakar.",
      "steps": [
        "Paludikultur memanfaatkan spesies ramah gambut basah sehingga tidak memerlukan drainase; hasilnya emisi karbon dan risiko karhutla ditekan sambil tetap menghidupkan ekonomi warga."
      ]
    },
    {
      "id": "tbs-s3-02",
      "session": 3,
      "topic": "Intermitensi & Sistem Hibrida EBT",
      "difficulty": "Lanjut",
      "q": "Suatu desa pesisir di Sumatera ingin mengganti genset diesel 24 jam dengan energi terbarukan. Kendala utama jika hanya mengandalkan PLTS tanpa penyimpanan energi adalah sifat intermitensi matahari. Solusi teknis paling tepat adalah...",
      "options": [
        "Menerapkan sistem hibrida PLTS + baterai (BESS) atau memadukannya dengan pembangkit beban dasar lokal seperti mikrohidro/biogas",
        "Mematikan listrik desa setiap malam dan saat mendung",
        "Memasang panel surya menghadap ke bawah tanah",
        "Mengganti seluruh kabel dengan kayu"
      ],
      "ans": 0,
      "hint": "Keseimbangan suplai-beban pada sistem EBT membutuhkan penyimpanan energi atau sumber pembangkit yang dapat diatur (dispatchable).",
      "steps": [
        "Integrasi penyimpanan energi (baterai) dan/atau sumber dispatchable seperti mikrohidro atau biogas mengatasi fluktuasi radiasi surya sehingga keandalan pasokan listrik 24 jam terjaga."
      ]
    },
    {
      "id": "tbs-s3-03",
      "session": 3,
      "topic": "Konflik Satwa–Manusia & Koridor Ekologis",
      "difficulty": "Lanjut",
      "q": "Fragmentasi hutan akibat pembukaan jalan dan perkebunan di Sumatera sering memicu konflik antara gajah/harimau dengan pemukiman warga. Strategi penataan ruang yang paling berkelanjutan untuk menurunkan konflik tersebut adalah...",
      "options": [
        "Menutup seluruh akses transportasi antarprovinsi",
        "Membangun koridor satwa (wildlife corridor) yang menghubungkan petak habitat serta zona penyangga berbasis agroforestri yang tidak disukai satwa perusak tanaman",
        "Menebang seluruh hutan yang tersisa di sekitar desa",
        "Memindahkan seluruh satwa liar ke kebun binatang kota"
      ],
      "ans": 1,
      "hint": "Satwa membutuhkan jalur jelajah terhubung untuk mencari makan dan mempertahankan keragaman genetik.",
      "steps": [
        "Koridor ekologis memulihkan konektivitas habitat yang terfragmentasi, sementara zona penyangga dengan komoditas tepat mengurangi perjumpaan negatif antara satwa liar dan lahan warga."
      ]
    },
    {
      "id": "tbs-s3-04",
      "session": 3,
      "topic": "Sertifikasi & Ketelusuran Komoditas",
      "difficulty": "Lanjut",
      "q": "Dalam mendorong transformasi perkebunan kelapa sawit rakyat Sumatera menuju pasar global yang menerapkan regulasi bebas deforestasi (seperti EUDR), langkah strategis yang paling krusial adalah...",
      "options": [
        "Memperluas lahan dengan membakar hutan lindung baru",
        "Menurunkan kualitas minyak sawit mentah",
        "Melakukan pemetaan poligon geospasial kebun, ketelusuran rantai pasok (traceability), serta peremajaan (replanting) untuk menaikkan produktivitas tanpa ekspansi lahan",
        "Menghapus seluruh data asal tandan buah segar"
      ],
      "ans": 2,
      "hint": "Intensifikasi (menaikkan hasil per hektare) dan data lokasi terverifikasi menjawab isu deforestasi sekaligus meningkatkan pendapatan petani.",
      "steps": [
        "Pemetaan poligon dan ketelusuran memastikan komoditas legal dan bebas deforestasi, sementara replanting bibit unggul meningkatkan produktivitas tanpa perlu membuka hutan baru."
      ]
    },
    {
      "id": "tbs-s3-05",
      "session": 3,
      "topic": "Kearifan Lokal Konservasi Sumatera",
      "difficulty": "Lanjut",
      "q": "Tradisi 'Lubuk Larangan' di Sumatera Barat, Jambi, dan Riau yang melarang penangkapan ikan di segmen sungai tertentu selama periode waktu disepakati adat merupakan bukti bahwa...",
      "options": [
        "Aturan adat selalu bertentangan dengan sains ekologi",
        "Sungai di Sumatera tidak memiliki populasi ikan",
        "Kearifan lokal berperan efektif sebagai tata kelola konservasi berbasis komunitas untuk menjaga regenerasi ekosistem sungai dan ketahanan pangan",
        "Masyarakat lokal menolak seluruh pemanfaatan sumber daya perairan"
      ],
      "ans": 2,
      "hint": "Masa larangan memberi waktu ikan berkembang biak sebelum panen bersama secara terkendali.",
      "steps": [
        "Lubuk Larangan secara ekologis berfungsi sebagai zona perlindungan sementara (temporal no-take zone) yang menjaga stok ikan, kualitas air, sekaligus kohesi sosial-ekonomi warga."
      ]
    },
    {
      "id": "tbs-s3-06",
      "session": 3,
      "topic": "Banjir Bandang & Pengelolaan DAS Hulu–Hilir",
      "difficulty": "Lanjut",
      "q": "Sebuah kota pesisir di Sumatera sering mengalami banjir bandang meski saluran drainase kotanya sudah diperbesar. Analisis sistemik paling tepat dari perspektif Daerah Aliran Sungai (DAS) adalah...",
      "options": [
        "Air sungai tidak mengikuti hukum gravitasi",
        "Hujan hanya terjadi di wilayah hilir kota",
        "Solusinya cukup dengan menutup seluruh permukaan kota memakai aspal",
        "Terjadi alih fungsi lahan hutan di wilayah hulu Bukit Barisan yang menurunkan daya resap tanah dan meningkatkan debit limpasan permukaan secara drastis"
      ],
      "ans": 3,
      "hint": "DAS adalah satu kesatuan hidrologis dari hulu (daerah tangkapan) hingga hilir (muara).",
      "steps": [
        "Kerusakan tutupan vegetasi di hulu DAS menurunkan kapasitas infiltrasi tanah sehingga air hujan langsung menjadi limpasan cepat (flash flood) membawa sedimen ke hilir; solusinya harus terpadu hulu–hilir."
      ]
    },
    {
      "id": "tbs-s3-07",
      "session": 3,
      "topic": "Hierarki Pengelolaan Sampah",
      "difficulty": "Lanjut",
      "q": "Berdasarkan piramida hierarki pengelolaan sampah berkelanjutan, urutan prioritas tindakan dari yang paling diutamakan hingga pilihan terakhir adalah...",
      "options": [
        "Penimbunan TPA $\\to$ Pembakaran $\\to$ Daur ulang $\\to$ Pengurangan di sumber",
        "Pencegahan/Pengurangan di sumber (Reduce) $\\to$ Guna ulang (Reuse) $\\to$ Daur ulang/Kompos (Recycle) $\\to$ Pemulihan energi $\\to$ Pemrosesan akhir (Landfill)",
        "Pembuatan TPA baru seluas mungkin tanpa pemilahan",
        "Pembakaran terbuka $\\to$ Pembuangan ke sungai $\\to$ Pengomposan"
      ],
      "ans": 1,
      "hint": "Sampah terbaik adalah sampah yang sejak awal tidak pernah timbul.",
      "steps": [
        "Hierarki pengelolaan sampah memprioritaskan pencegahan dan pengurangan di sumber terlebih dahulu sebelum guna ulang, daur ulang, pemulihan energi, dan menempatkan penimbunan akhir (sanitary landfill) sebagai opsi terakhir."
      ]
    }
  ],
  "azaz": [
    {
      "id": "app-s1-01",
      "session": 1,
      "topic": "Perbedaan Perencanaan & Perancangan",
      "difficulty": "Mudah",
      "q": "Perbedaan mendasar antara perencanaan (planning) dan perancangan (design) dalam konteks lingkungan binaan adalah...",
      "options": [
        "Perencanaan hanya menggambar perspektif 3D sedangkan perancangan membuat undang-undang",
        "Keduanya merupakan istilah yang dilarang digabungkan",
        "Perancangan selalu dilakukan sebelum analisis kebutuhan",
        "Perencanaan berfokus pada kebijakan, arah, tahapan, dan alokasi sumber daya makro, sedangkan perancangan menerjemahkannya ke bentuk fisik, ruang, dan detail teknis"
      ],
      "ans": 3,
      "hint": "Planning menjawab 'apa, mengapa, kapan, dan di mana' secara strategis; design menjawab 'bagaimana wujud bentuk dan fungsinya'.",
      "steps": [
        "Perencanaan menetapkan tujuan, kebijakan, dan kerangka sistem (makro/strategis), sedangkan perancangan mewujudkan gagasan tersebut ke dalam konfigurasi bentuk, material, dan ruang konkret."
      ]
    },
    {
      "id": "app-s1-02",
      "session": 1,
      "topic": "Elemen Dasar Desain",
      "difficulty": "Mudah",
      "q": "Dalam teori elemen dasar tata rupa (Francis D.K. Ching), sebuah titik yang bergerak memanjang membentuk garis, garis yang bergerak melebar membentuk bidang, dan bidang yang digerakkan ke arah tegak lurusnya membentuk...",
      "options": [
        "Warna",
        "Volume (ruang 3 dimensi)",
        "Bayangan semu",
        "Tekstur"
      ],
      "ans": 1,
      "hint": "Urutannya naik dari 0D $\\to$ 1D $\\to$ 2D $\\to$ 3D.",
      "steps": [
        "Evolusi elemen primer bentuk bergerak dari titik (0D) $\\to$ garis (1D) $\\to$ bidang (2D) $\\to$ volume/ruang (3D)."
      ]
    },
    {
      "id": "app-s1-03",
      "session": 1,
      "topic": "Prinsip Komposisi (Irama)",
      "difficulty": "Mudah",
      "q": "Pengulangan elemen kolom, jendela, atau kisi-kisi fasad bangunan secara teratur sehingga memandu arah pandangan mata pengamat disebut prinsip...",
      "options": [
        "Kontras ekstrem",
        "Fragmentasi",
        "Disproporsi",
        "Irama (Rhythm)"
      ],
      "ans": 3,
      "hint": "Seperti ketukan dalam musik, prinsip ini lahir dari pengulangan pola yang terukur.",
      "steps": [
        "Irama (rhythm) tercipta melalui pengulangan teratur atau progresif atas bentuk, jarak, atau elemen arsitektural yang menciptakan alur visual."
      ]
    },
    {
      "id": "app-s1-04",
      "session": 1,
      "topic": "Tahapan Design Thinking",
      "difficulty": "Mudah",
      "q": "Urutan lima tahapan standar dalam metodologi Design Thinking yang benar adalah...",
      "options": [
        "Prototype $\\to$ Test $\\to$ Ideate $\\to$ Define $\\to$ Empathize",
        "Empathize $\\to$ Define $\\to$ Ideate $\\to$ Prototype $\\to$ Test",
        "Test $\\to$ Empathize $\\to$ Prototype $\\to$ Define $\\to$ Ideate",
        "Define $\\to$ Ideate $\\to$ Empathize $\\to$ Test $\\to$ Prototype"
      ],
      "ans": 1,
      "hint": "Proses selalu diawali dengan memahami pengalaman serta kebutuhan pengguna secara mendalam.",
      "steps": [
        "Design Thinking dimulai dari Empathize (memahami pengguna), Define (merumuskan inti masalah), Ideate (menggali ide solusi), Prototype (membuat purwarupa), lalu Test (menguji ke pengguna)."
      ]
    },
    {
      "id": "app-s1-05",
      "session": 1,
      "topic": "Antropometri & Ergonomi",
      "difficulty": "Mudah",
      "q": "Ilmu pengukuran dimensi fisik tubuh manusia (tinggi badan, jangkauan tangan, tinggi duduk) yang dijadikan dasar penentuan ukuran furnitur dan ruang disebut...",
      "options": [
        "Antropometri",
        "Geometri fraktal",
        "Topografi",
        "Kartografi"
      ],
      "ans": 0,
      "hint": "Berasal dari kata Yunani anthropos (manusia) dan metron (ukuran).",
      "steps": [
        "Antropometri menyediakan data ukuran tubuh manusia (statis maupun dinamis) agar perancangan ruang dan produk memenuhi prinsip ergonomi."
      ]
    },
    {
      "id": "app-s1-06",
      "session": 1,
      "topic": "Bubble Diagram",
      "difficulty": "Mudah",
      "q": "Fungsi utama penyusunan Bubble Diagram pada tahap awal perancangan arsitektur/ruang adalah...",
      "options": [
        "Membuat gambar kerja detail sambungan atap",
        "Memetakan zonasi, hirarki publik-privat, serta tingkat kedekatan hubungan antar ruang sebelum menggambar denah presisi",
        "Menentukan merek cat dinding",
        "Menghitung struktur tulangan beton bertulang"
      ],
      "ans": 1,
      "hint": "Diagram gelembung menggambarkan ruang sebagai lingkaran dan kedekatan hubungan sebagai garis penghubung.",
      "steps": [
        "Bubble diagram memvisualisasikan organisasi fungsional, kedekatan antar ruang (adjacency), dan alur sirkulasi secara konseptual sebelum masuk ke gambar denah terukur."
      ]
    },
    {
      "id": "app-s2-01",
      "session": 2,
      "topic": "Perhitungan Skala Gambar",
      "difficulty": "Menengah",
      "q": "Pada gambar denah ruang kuliah berskala $1:200$, panjang salah satu dinding terukur $6\\text{ cm}$ di atas kertas. Panjang dinding sebenarnya di lapangan adalah...",
      "options": [
        "$12\\text{ m}$",
        "$6\\text{ m}$",
        "$120\\text{ m}$",
        "$3\\text{ m}$"
      ],
      "ans": 0,
      "hint": "Kalikan $6\\text{ cm}$ dengan $200$, lalu konversikan sentimeter ke meter ($1\\text{ m} = 100\\text{ cm}$).",
      "steps": [
        "Panjang sebenarnya $= 6\\text{ cm} \\times 200 = 1.200\\text{ cm} = 12\\text{ m}$."
      ]
    },
    {
      "id": "app-s2-02",
      "session": 2,
      "topic": "Aksesibilitas (Kemiringan Ram)",
      "difficulty": "Menengah",
      "q": "Sesuai prinsip Universal Design untuk akses kursi roda dengan kelandaian maksimum $1:12$, jika terdapat perbedaan elevasi lantai setinggi $0{,}6\\text{ m}$, panjang horizontal minimum bidang miring (ram) yang harus disediakan adalah...",
      "options": [
        "$12{,}0\\text{ m}$",
        "$3{,}6\\text{ m}$",
        "$7{,}2\\text{ m}$",
        "$6{,}0\\text{ m}$"
      ],
      "ans": 2,
      "hint": "Rasio $1:12$ berarti setiap kenaikan $1$ satuan tinggi membutuhkan minimal $12$ satuan panjang datar.",
      "steps": [
        "Panjang horizontal minimum $= 0{,}6\\text{ m} \\times 12 = 7{,}2\\text{ m}$."
      ]
    },
    {
      "id": "app-s2-03",
      "session": 2,
      "topic": "Keseimbangan Simetris vs Asimetris",
      "difficulty": "Menengah",
      "q": "Sebuah fasad bangunan tidak identik antara sisi kiri dan kanan, tetapi massa besar berwarna netral di sisi kiri diimbangi oleh elemen lebih kecil bertekstur kuat dan berwarna aksen di sisi kanan sehingga tetap terasa stabil. Jenis keseimbangan ini adalah...",
      "options": [
        "Ketidakseimbangan total",
        "Keseimbangan radial",
        "Keseimbangan simetris (bilateral)",
        "Keseimbangan asimetris (informal)"
      ],
      "ans": 3,
      "hint": "Keseimbangan tetap tercapai lewat kesetaraan bobot visual, bukan cerminan bentuk identik.",
      "steps": [
        "Keseimbangan asimetris menyetarakan bobot visual melalui kombinasi ukuran, warna, tekstur, dan posisi yang berbeda namun harmonis."
      ]
    },
    {
      "id": "app-s2-04",
      "session": 2,
      "topic": "Analisis Tapak Iklim Tropis",
      "difficulty": "Menengah",
      "q": "Pada perancangan bangunan di Indonesia (iklim tropis lembap), orientasi bukaan kaca besar sebaiknya dihindari menghadap langsung ke arah...",
      "options": [
        "Arah datangnya angin sepoi-sepoi",
        "Timur dan Barat tanpa peneduh (shading), terutama Barat yang menerima radiasi panas sore tinggi",
        "Arah taman teduh di utara",
        "Utara dan Selatan"
      ],
      "ans": 1,
      "hint": "Lintasan semu matahari bergerak dari Timur ke Barat dengan sudut rendah yang menyilaukan dan memanaskan ruang.",
      "steps": [
        "Sisi Barat dan Timur menerima paparan radiasi matahari langsung bersudut rendah; orientasi memanjang Utara–Selatan dan penggunaan shading/overstek meminimalkan beban panas bangunan."
      ]
    },
    {
      "id": "app-s2-05",
      "session": 2,
      "topic": "Penghawaan Alami (Cross Ventilation)",
      "difficulty": "Menengah",
      "q": "Strategi pasif untuk mengalirkan udara sejuk secara alami melintasi ruang kelas di iklim tropis lembap tanpa bergantung penuh pada AC dilakukan dengan...",
      "options": [
        "Menutup rapat seluruh jendela di semua sisi",
        "Menurunkan ketinggian plafon hingga di bawah 2 meter",
        "Mengecat seluruh ruang dengan warna hitam pekat",
        "Menempatkan bukaan masuk (inlet) dan keluar (outlet) pada dua sisi dinding berlawanan atau berdekatan untuk menciptakan ventilasi silang (cross ventilation)"
      ],
      "ans": 3,
      "hint": "Udara mengalir karena perbedaan tekanan antara sisi angin datang (windward) dan sisi bayangan angin (leeward).",
      "steps": [
        "Ventilasi silang (cross ventilation) memanfaatkan perbedaan tekanan udara antar sisi bangunan sehingga udara panas terdorong keluar dan tergantikan udara segar."
      ]
    },
    {
      "id": "app-s2-06",
      "session": 2,
      "topic": "Perhitungan KDB dan KLB",
      "difficulty": "Menengah",
      "q": "Sebidang lahan seluas $500\\text{ m}^2$ memiliki ketentuan KDB (Koefisien Dasar Bangunan) maksimum $60\\%$ dan KLB (Koefisien Lantai Bangunan) maksimum $1{,}8$. Luas maksimum lantai dasar dan luas total seluruh lantai bangunan yang diizinkan berturut-turut adalah...",
      "options": [
        "$300\\text{ m}^2$ dan $900\\text{ m}^2$",
        "$300\\text{ m}^2$ dan $600\\text{ m}^2$",
        "$400\\text{ m}^2$ dan $900\\text{ m}^2$",
        "$250\\text{ m}^2$ dan $750\\text{ m}^2$"
      ],
      "ans": 0,
      "hint": "Lantai dasar maks $= \\text{KDB} \\times L_{\\text{lahan}}$; total lantai maks $= \\text{KLB} \\times L_{\\text{lahan}}$.",
      "steps": [
        "Luas lantai dasar maks $= 60\\% \\times 500 = 300\\text{ m}^2$. Total luas lantai maks $= 1{,}8 \\times 500 = 900\\text{ m}^2$ (misalnya dapat dibangun 3 lantai masing-masing $300\\text{ m}^2$)."
      ]
    },
    {
      "id": "app-s2-07",
      "session": 2,
      "topic": "Jenis Gambar Proyeksi",
      "difficulty": "Menengah",
      "q": "Gambar proyeksi ortogonal yang memotong bangunan secara vertikal untuk memperlihatkan hubungan ketinggian antar lantai, struktur plafon, dan kemiringan atap disebut...",
      "options": [
        "Tampak (Elevation)",
        "Situasi (Site Plan)",
        "Denah (Plan)",
        "Potongan (Section)"
      ],
      "ans": 3,
      "hint": "Bayangkan bangunan 'dibelah' secara tegak lurus terhadap lantai.",
      "steps": [
        "Gambar potongan (section) menampilkan irisan vertikal bangunan sehingga elevasi lantai, tinggi ruang, fondasi, dan konstruksi atap terlihat jelas."
      ]
    },
    {
      "id": "app-s3-01",
      "session": 3,
      "topic": "Evaluasi Universal Design",
      "difficulty": "Lanjut",
      "q": "Pintu geser otomatis pada lobi perpustakaan kampus tidak hanya membantu pengguna kursi roda, tetapi juga memudahkan orang tua dengan kereta bayi dan mahasiswa yang membawa tumpukan buku. Sifat rancangan ini mencerminkan prinsip Universal Design berupa...",
      "options": [
        "Equitable Use (penggunaan yang setara dan adil bagi beragam kemampuan pengguna tanpa stigmatisasi)",
        "Penghapusan seluruh standar keselamatan",
        "Pemborosan dimensi ruang",
        "Desain eksklusif khusus kelompok tertentu saja"
      ],
      "ans": 0,
      "hint": "Universal Design merancang satu solusi inklusif yang bermanfaat bagi semua orang sekaligus.",
      "steps": [
        "Equitable Use memastikan desain dapat digunakan dengan nyaman dan setara oleh orang dengan berbagai kondisi fisik tanpa memisahkan atau mendiskriminasi kelompok tertentu."
      ]
    },
    {
      "id": "app-s3-02",
      "session": 3,
      "topic": "Iterasi Design Thinking",
      "difficulty": "Lanjut",
      "q": "Saat tahap Test purwarupa aplikasi penunjuk jalan kampus, mayoritas mahasiswa baru bingung membaca ikon peta yang dibuat tim perancang. Langkah paling tepat sesuai karakter iteratif Design Thinking adalah...",
      "options": [
        "Memaksa mahasiswa membaca buku manual setebal 50 halaman",
        "Kembali ke tahap Empathize/Define/Ideate untuk menggali penyebab kebingungan lalu merevisi purwarupa sebelum diuji ulang",
        "Menghapus fitur peta sepenuhnya tanpa mengganti solusinya",
        "Langsung merilis aplikasi tanpa perubahan karena jadwal padat"
      ],
      "ans": 1,
      "hint": "Design Thinking bukan garis lurus satu arah; umpan balik uji coba dipakai untuk menyempurnakan definisi masalah dan desain.",
      "steps": [
        "Kegagalan kecil pada tahap Test justru bernilai tinggi karena mengungkap asumsi keliru sejak dini, mendorong iterasi cepat menuju solusi yang benar-benar dipahami pengguna."
      ]
    },
    {
      "id": "app-s3-03",
      "session": 3,
      "topic": "Fungsi GSB dan KDH",
      "difficulty": "Lanjut",
      "q": "Selain KDB dan KLB, peraturan tata bangunan menetapkan GSB (Garis Sempadan Bangunan) dan KDH (Koefisien Daerah Hijau). Kombinasi keduanya di kawasan perkotaan berfungsi krusial untuk...",
      "options": [
        "Mempersempit trotoar pejalan kaki",
        "Menghambat pembangunan rumah tinggal warga",
        "Mengurangi nilai estetika koridor jalan",
        "Menjamin jarak aman terhadap jalan, ruang resapan air hujan, sirkulasi udara mikro, serta keamanan evakuasi kebakaran"
      ],
      "ans": 3,
      "hint": "GSB mengatur jarak mundur bangunan dari jalan, sementara KDH mewajibkan proporsi lahan terbuka hijau tak tertutup beton.",
      "steps": [
        "GSB menjaga jarak aman lalu lintas, pencahayaan, dan mitigasi kebakaran, sedangkan KDH memastikan infiltrasi air hujan ke tanah guna mencegah genangan dan efek pulau panas perkotaan."
      ]
    },
    {
      "id": "app-s3-04",
      "session": 3,
      "topic": "Respons Kontur Tapak",
      "difficulty": "Lanjut",
      "q": "Sebuah tapak perancangan gedung asrama berada di lahan berkontur miring. Dibandingkan meratakan seluruh bukit secara ekstrem (cut and fill masif), strategi perancangan tapak yang lebih ekologis dan hemat biaya adalah...",
      "options": [
        "Menghilangkan seluruh saluran drainase lereng",
        "Membangun dinding penahan tanpa menghitung beban tanah",
        "Menggunakan sistem bangunan bertingkat mengikuti kontur (split-level / terasering) atau struktur panggung sehingga aliran air permukaan dan kestabilan lereng terjaga",
        "Menimbun seluruh lembah dengan sampah plastik"
      ],
      "ans": 2,
      "hint": "Prinsip desain kontekstual adalah bekerja bersama kondisi alami tapak, bukan melawannya secara ekstrem.",
      "steps": [
        "Desain split-level atau panggung meminimalkan gangguan tanah, mengurangi risiko longsor, menekan biaya galian-timbunan, serta mempertahankan pola drainase alami tapak."
      ]
    },
    {
      "id": "app-s3-05",
      "session": 3,
      "topic": "Skala Manusia vs Skala Monumental",
      "difficulty": "Lanjut",
      "q": "Mengapa ruang konsultasi dosen atau ruang baca kecil idealnya dirancang dengan skala intim/manusiawi (plafon proporsional, pencahayaan hangat), sedangkan aula wisuda atau monumen sering memakai skala monumental?",
      "options": [
        "Karena skala ruang memengaruhi persepsi psikologis pengguna: skala intim memberi rasa nyaman dan akrab, sedangkan skala monumental membangun kesan agung dan kolektif",
        "Karena material atap ruang baca tidak bisa dipasang tinggi",
        "Karena aula wisuda tidak memerlukan akustik",
        "Karena skala tidak berdampak pada psikologi ruang"
      ],
      "ans": 0,
      "hint": "Perbandingan dimensi ruang terhadap ukuran tubuh manusia menciptakan suasana emosional yang berbeda.",
      "steps": [
        "Skala intim mendekati proporsi tubuh manusia untuk kenyamanan aktivitas personal, sedangkan skala monumental melampaui dimensi manusia untuk menghadirkan kesan kemegahan dan fungsi publik berskala besar."
      ]
    },
    {
      "id": "app-s3-06",
      "session": 3,
      "topic": "Organisasi Ruang Terpusat vs Linear",
      "difficulty": "Lanjut",
      "q": "Sebuah gedung laboratorium fakultas yang memiliki banyak ruang praktikum serupa di sisi kiri dan kanan koridor panjang agar mudah diperluas di masa depan paling cocok menerapkan pola organisasi ruang...",
      "options": [
        "Terpusat tertutup tanpa ekspansi",
        "Acak tanpa koridor",
        "Linear",
        "Bawah tanah penuh"
      ],
      "ans": 2,
      "hint": "Pola ini berupa deretan ruang berulang sepanjang satu sumbu sirkulasi yang fleksibel diperpanjang.",
      "steps": [
        "Organisasi ruang linear sangat efektif untuk rangkaian fungsi berulang (kelas/laboratorium), memudahkan orientasi sirkulasi, serta fleksibel untuk pengembangan tahap lanjut di ujung sumbu."
      ]
    },
    {
      "id": "app-s3-07",
      "session": 3,
      "topic": "Persentil Antropometri dalam Desain",
      "difficulty": "Lanjut",
      "q": "Dalam merancang tinggi ambang pintu (clearance) agar tidak membentur kepala hampir seluruh populasi pengguna, perancang idealnya menggunakan data antropometri tinggi badan pada...",
      "options": [
        "Persentil ke-5 (pengguna terpendek)",
        "Persentil ke-95 atau ke-99 (pengguna tertinggi) ditambah kelonggaran sepatu/gerak",
        "Persentil ke-50 (rata-rata tepat)",
        "Ukuran acak tanpa survei"
      ],
      "ans": 1,
      "hint": "Untuk ruang bebas (clearance), desain harus mengakomodasi ukuran tubuh terbesar; sebaliknya untuk jangkauan (reach), desain memakai persentil kecil.",
      "steps": [
        "Prinsip ergonomi 'design for extremes': dimensi ruang bebas (tinggi pintu, lebar koridor) dirancang mengikuti persentil tinggi (95th/99th) agar semua orang—termasuk yang paling tinggi—dapat melintas aman."
      ]
    }
  ],
  "pik": [
    {
      "id": "pik-s1-01",
      "session": 1,
      "topic": "Tipologi Wilayah (Fungsional)",
      "difficulty": "Mudah",
      "q": "Kawasan metropolitan yang terdiri atas kota inti dan kota-kota satelit di sekitarnya yang saling terhubung erat oleh arus komuter, logistik, dan layanan ekonomi disebut...",
      "options": [
        "Wilayah formal homogen",
        "Wilayah geologis statis",
        "Wilayah terisolasi",
        "Wilayah fungsional (nodal)"
      ],
      "ans": 3,
      "hint": "Wilayah ini didefinisikan oleh interaksi dan keterkaitan fungsional menuju satu atau beberapa pusat (node).",
      "steps": [
        "Wilayah fungsional (nodal) terbentuk oleh interaksi dan aliran barang, jasa, serta penduduk antara pusat pertumbuhan (inti) dan daerah belakangnya (hinterland)."
      ]
    },
    {
      "id": "pik-s1-02",
      "session": 1,
      "topic": "Proporsi RTH Perkotaan",
      "difficulty": "Mudah",
      "q": "Berdasarkan UU No. 26 Tahun 2007 tentang Penataan Ruang di Indonesia, proporsi Ruang Terbuka Hijau (RTH) pada wilayah kota paling sedikit adalah...",
      "options": [
        "$50\\%$ dari luas wilayah kota",
        "$10\\%$ dari luas wilayah kota",
        "$30\\%$ dari luas wilayah kota ($20\\%$ publik dan $10\\%$ privat)",
        "$20\\%$ dari luas wilayah kota"
      ],
      "ans": 2,
      "hint": "Terdiri dari porsi publik yang dikelola pemerintah dan porsi privat pada persil masyarakat/swasta.",
      "steps": [
        "UU Penataan Ruang mensyaratkan RTH wilayah kota minimal $30\\%$, dengan rincian minimal $20\\%$ RTH publik dan $10\\%$ RTH privat."
      ]
    },
    {
      "id": "pik-s1-03",
      "session": 1,
      "topic": "Klasifikasi Infrastruktur",
      "difficulty": "Mudah",
      "q": "Manakah kelompok berikut yang seluruhnya termasuk dalam infrastruktur fisik dasar (hard economic infrastructure)?",
      "options": [
        "Koperasi simpan pinjam, organisasi mahasiswa, dan komunitas seni",
        "Peraturan daerah, kurikulum sekolah, dan budaya gotong royong",
        "Kebijakan pajak, hukum adat, dan tarif bea cukai",
        "Jalan tol, pelabuhan, jaringan transmisi listrik, dan bendungan"
      ],
      "ans": 3,
      "hint": "Infrastruktur fisik keras berupa prasarana teknis yang menopang mobilitas, air, dan energi.",
      "steps": [
        "Jalan, pelabuhan, jaringan listrik, dan bendungan merupakan infrastruktur fisik ekonomi utama, sedangkan regulasi dan kelembagaan termasuk infrastruktur lunak (soft infrastructure)."
      ]
    },
    {
      "id": "pik-s1-04",
      "session": 1,
      "topic": "Siklus Hidup Infrastruktur",
      "difficulty": "Mudah",
      "q": "Tahapan dalam siklus hidup infrastruktur yang umumnya memakan rentang waktu terpanjang dan sangat menentukan umur layanan aset agar tidak cepat rusak adalah...",
      "options": [
        "Seremoni peresmian",
        "Survei pendahuluan 1 minggu",
        "Operasi dan Pemeliharaan (Operation & Maintenance)",
        "Tender lelang proyek"
      ],
      "ans": 2,
      "hint": "Setelah dibangun dalam 1–3 tahun, jalan atau jembatan dipakai selama puluhan tahun.",
      "steps": [
        "Fase Operasi dan Pemeliharaan (O&M) berlangsung sepanjang umur rencana aset (20–50 tahun); pemeliharaan preventif menjaga kinerja layanan dan mencegah biaya rehabilitasi besar."
      ]
    },
    {
      "id": "pik-s1-05",
      "session": 1,
      "topic": "Skema Pembiayaan KPBU (PPP)",
      "difficulty": "Mudah",
      "q": "Skema pembiayaan infrastruktur yang melibatkan pembagian peran, investasi, dan risiko antara pemerintah dan sektor swasta untuk menyediakan layanan publik disebut...",
      "options": [
        "Hibah darurat bencana",
        "KPBU (Kerjasama Pemerintah dengan Badan Usaha / Public-Private Partnership)",
        "Swadaya penuh tanpa regulasi",
        "Monopoli tanpa kontrak"
      ],
      "ans": 1,
      "hint": "Skema ini dimanfaatkan untuk menutup celah pendanaan (funding gap) APBN pada proyek besar seperti jalan tol dan SPAM.",
      "steps": [
        "KPBU (PPP) menggabungkan dukungan regulasi/lahan dari pemerintah dengan modal, teknologi, serta efisiensi manajemen badan usaha swasta dengan alokasi risiko yang terukur."
      ]
    },
    {
      "id": "pik-s1-06",
      "session": 1,
      "topic": "Infrastruktur Hijau",
      "difficulty": "Mudah",
      "q": "Contoh penerapan infrastruktur hijau (green infrastructure) untuk mengendalikan limpasan air hujan di kawasan perkotaan adalah...",
      "options": [
        "Peninggian dinding beton sungai tanpa daerah resapan",
        "Taman hujan (rain garden), sumur resapan, bioswale, dan perkerasan berpori (permeable pavement)",
        "Penimbunan danau retensi menjadi pusat perbelanjaan",
        "Pembetonan total seluruh halaman rumah"
      ],
      "ans": 1,
      "hint": "Infrastruktur hijau memanfaatkan proses alami vegetasi dan tanah untuk menyerap serta menyaring air hujan.",
      "steps": [
        "Rain garden, bioswale, sumur resapan, dan permeable pavement meniru siklus hidrologi alami untuk meresapkan air hujan dan mengurangi beban puncak saluran drainase."
      ]
    },
    {
      "id": "pik-s2-01",
      "session": 2,
      "topic": "Perhitungan Kepadatan Penduduk",
      "difficulty": "Menengah",
      "q": "Suatu kecamatan memiliki jumlah penduduk $120.000$ jiwa dengan luas wilayah $40\\text{ km}^2$. Kepadatan penduduk bruto kecamatan tersebut adalah...",
      "options": [
        "$2.000\\text{ jiwa/km}^2$",
        "$3.000\\text{ jiwa/km}^2$",
        "$4.000\\text{ jiwa/km}^2$",
        "$4.800\\text{ jiwa/km}^2$"
      ],
      "ans": 1,
      "hint": "Bagi jumlah penduduk dengan luas wilayah dalam $\\text{km}^2$.",
      "steps": [
        "Kepadatan penduduk $= \\frac{120.000\\text{ jiwa}}{40\\text{ km}^2} = 3.000\\text{ jiwa/km}^2$."
      ]
    },
    {
      "id": "pik-s2-02",
      "session": 2,
      "topic": "Kebutuhan Air Bersih Domestik",
      "difficulty": "Menengah",
      "q": "Suatu kota kecil berpenduduk $50.000$ jiwa direncanakan memiliki standar kebutuhan air bersih domestik sebesar $150\\text{ liter/orang/hari}$. Total kebutuhan air bersih domestik kota tersebut dalam $\\text{m}^3/\\text{hari}$ adalah...",
      "options": [
        "$750\\text{ m}^3/\\text{hari}$",
        "$75.000\\text{ m}^3/\\text{hari}$",
        "$7.500\\text{ m}^3/\\text{hari}$",
        "$5.000\\text{ m}^3/\\text{hari}$"
      ],
      "ans": 2,
      "hint": "Kalikan $50.000 \\times 150\\text{ L/hari}$, lalu konversi ke $\\text{m}^3$ ($1\\text{ m}^3 = 1.000\\text{ L}$).",
      "steps": [
        "Total kebutuhan $= 50.000 \\times 150 = 7.500.000\\text{ L/hari} = \\frac{7.500.000}{1.000} = 7.500\\text{ m}^3/\\text{hari}$."
      ]
    },
    {
      "id": "pik-s2-03",
      "session": 2,
      "topic": "Efisiensi Konektivitas Transportasi",
      "difficulty": "Menengah",
      "q": "Sebelum ada jalan tol, pengiriman logistik sejauh $240\\text{ km}$ antar dua kota di Sumatera ditempuh dengan kecepatan rata-rata $60\\text{ km/jam}$. Setelah jalan tol beroperasi, kecepatan rata-rata meningkat menjadi $80\\text{ km/jam}$. Persentase penghematan waktu tempuhnya adalah...",
      "options": [
        "$33{,}3\\%$",
        "$20\\%$",
        "$25\\%$",
        "$15\\%$"
      ],
      "ans": 2,
      "hint": "Hitung waktu tempuh sebelum ($t_1 = 240/60$) dan sesudah ($t_2 = 240/80$), lalu cari $\\frac{t_1 - t_2}{t_1} \\times 100\\%$.",
      "steps": [
        "Waktu awal $t_1 = 240/60 = 4\\text{ jam}$; waktu baru $t_2 = 240/80 = 3\\text{ jam}$. Penghematan waktu $= \\frac{4 - 3}{4} \\times 100\\% = 25\\%$ (hemat $1\\text{ jam}$)."
      ]
    },
    {
      "id": "pik-s2-04",
      "session": 2,
      "topic": "Hirarki Rencana Tata Ruang",
      "difficulty": "Menengah",
      "q": "Dokumen rencana tata ruang operasional yang disusun paling rinci (skala peta $1:5.000$) lengkap dengan peraturan zonasi sebagai dasar langsung penerbitan perizinan pemanfaatan ruang di tingkat kabupaten/kota adalah...",
      "options": [
        "RPJPN",
        "RTRWN (Rencana Tata Ruang Wilayah Nasional)",
        "RTRWP (Rencana Tata Ruang Wilayah Provinsi)",
        "RDTR (Rencana Detail Tata Ruang)"
      ],
      "ans": 3,
      "hint": "Dokumen ini menjadi acuan rinci per blok/persil bangunan di sistem OSS.",
      "steps": [
        "RDTR (skala $1:5.000$) menjabarkan RTRW Kabupaten/Kota secara operasional ke dalam zona peruntukan, KDB/KLB, dan aturan teknis perizinan pemanfaatan ruang."
      ]
    },
    {
      "id": "pik-s2-05",
      "session": 2,
      "topic": "Konsep TOD (Transit-Oriented Development)",
      "difficulty": "Menengah",
      "q": "Prinsip utama pengembangan kawasan berbasis TOD (Transit-Oriented Development) adalah...",
      "options": [
        "Membangun pusat perbelanjaan jauh di pinggiran kota yang hanya bisa diakses mobil pribadi",
        "Memisahkan zona permukiman dan tempat kerja sejauh mungkin",
        "Mengintegrasikan kawasan hunian, perkantoran, dan ruang publik berkepadatan tinggi dalam radius jalan kaki ($400\\text{–}800\\text{ m}$) dari simpul angkutan umum massal",
        "Menghapus seluruh trotoar demi memperlebar jalur kendaraan pribadi"
      ],
      "ans": 2,
      "hint": "TOD memadukan guna lahan campuran (mixed-use) dengan stasiun/halte transit massal dan fasilitas pejalan kaki.",
      "steps": [
        "TOD memusatkan aktivitas campuran berkepadatan memadai di sekitar simpul transportasi publik agar masyarakat mudah berpindah tanpa bergantung pada kendaraan pribadi."
      ]
    },
    {
      "id": "pik-s2-06",
      "session": 2,
      "topic": "Sistem Sanitasi Terpusat vs Setempat",
      "difficulty": "Menengah",
      "q": "Perbedaan antara sistem pengelolaan air limbah domestik terpusat (SPALD-T) dan setempat (SPALD-S) adalah...",
      "options": [
        "SPALD-S hanya digunakan di kawasan industri berat",
        "SPALD-T tidak memerlukan pengolahan limbah sebelum dibuang ke sungai",
        "SPALD-T mengalirkan air limbah dari banyak bangunan lewat jaringan pipa ke IPAL komunal/kota, sedangkan SPALD-S mengolah limbah langsung di lokasi sumber seperti tangki septik individu",
        "Keduanya dilarang di kawasan permukiman padat"
      ],
      "ans": 2,
      "hint": "Perhatikan istilah 'terpusat' (perpipaan ke satu IPAL) vs 'setempat' (diolah di lokasi masing-masing rumah).",
      "steps": [
        "SPALD-T sangat cocok untuk kawasan perkotaan padat agar pencemaran air tanah tercegah melalui jaringan perpipaan menuju IPAL, sedangkan SPALD-S memakai tangki septik standar yang disedot berkala ke IPLT."
      ]
    },
    {
      "id": "pik-s2-07",
      "session": 2,
      "topic": "Keterpaduan Antarmoda",
      "difficulty": "Menengah",
      "q": "Mengapa pembangunan Jalan Tol Trans Sumatera (JTTS) akan memberikan dampak ekonomi wilayah paling optimal jika diintegrasikan dengan pelabuhan laut, bandara, dan jalur kereta logistik?",
      "options": [
        "Karena setiap moda transportasi harus saling bersaing mematikan",
        "Karena biaya pemeliharaan jalan otomatis menjadi nol",
        "Karena keterpaduan antarmoda menurunkan biaya logistik total dan mempercepat konektivitas dari sentra produksi ke pasar domestik maupun ekspor",
        "Karena pelabuhan tidak lagi membutuhkan jalan akses"
      ],
      "ans": 2,
      "hint": "Rantai pasok logistik jarang hanya memakai satu moda dari hulu ke hilir.",
      "steps": [
        "Integrasi antarmoda (darat-rel-laut-udara) menghilangkan kemacetan simpul (bottleneck), memangkas biaya logistik, dan memperkuat daya saing komoditas wilayah."
      ]
    },
    {
      "id": "pik-s3-01",
      "session": 3,
      "topic": "Perhitungan Debit Limpasan Rasional",
      "difficulty": "Lanjut",
      "q": "Suatu sub-kawasan perkotaan seluas $A = 2\\text{ km}^2$ memiliki koefisien limpasan $C = 0{,}6$ dan intensitas hujan rencana $I = 50\\text{ mm/jam}$. Menggunakan metode rasional $Q = 0{,}278 \\cdot C \\cdot I \\cdot A$, debit banjir puncak rencana ($Q$) yang harus ditampung drainase adalah...",
      "options": [
        "$8{,}34\\text{ m}^3/\\text{s}$",
        "$27{,}80\\text{ m}^3/\\text{s}$",
        "$60{,}00\\text{ m}^3/\\text{s}$",
        "$16{,}68\\text{ m}^3/\\text{s}$"
      ],
      "ans": 3,
      "hint": "Substitusikan langsung nilai $C = 0{,}6$, $I = 50$, dan $A = 2$ ke $Q = 0{,}278 \\cdot C \\cdot I \\cdot A$.",
      "steps": [
        "$Q = 0{,}278 \\times 0{,}6 \\times 50 \\times 2 = 0{,}278 \\times 60 = 16{,}68\\text{ m}^3/\\text{s}$."
      ]
    },
    {
      "id": "pik-s3-02",
      "session": 3,
      "topic": "Dampak Urban Sprawl pada Koefisien Limpasan",
      "difficulty": "Lanjut",
      "q": "Ketika lahan kebun dan RTH di pinggiran kota berubah masif menjadi permukiman beraspal tanpa pengendalian tata ruang, nilai koefisien limpasan ($C$) meningkat dari $0{,}25$ menjadi $0{,}75$. Konsekuensi hidrologis langsungnya pada intensitas hujan yang sama adalah...",
      "options": [
        "Debit banjir berkurang separuhnya",
        "Tidak ada perubahan pada kapasitas saluran drainase",
        "Debit puncak limpasan permukaan meningkat menjadi $3$ kali lipat sehingga saluran drainase lama meluap",
        "Air tanah dangkal bertambah penuh $3$ kali lipat"
      ],
      "ans": 2,
      "hint": "Dalam rumus rasional $Q = 0{,}278 C I A$, debit $Q$ berbanding lurus dengan koefisien limpasan $C$.",
      "steps": [
        "Kenaikan $C$ dari $0{,}25$ menjadi $0{,}75$ (3 kali lipat) berarti porsi air hujan yang gagal meresap dan langsung mengalir di permukaan meningkat tiga kali lipat, memicu banjir perkotaan."
      ]
    },
    {
      "id": "pik-s3-03",
      "session": 3,
      "topic": "Fenomena Induced Demand Transportasi",
      "difficulty": "Lanjut",
      "q": "Di kota besar yang macet, pelebaran jalan raya semata tanpa perbaikan angkutan umum sering kali kembali macet dalam beberapa tahun. Fenomena ini dikenal sebagai 'induced demand', yang menunjukkan bahwa...",
      "options": [
        "Penambahan kapasitas jalan mendorong lebih banyak orang beralih ke kendaraan pribadi sehingga solusi jangka panjang harus memprioritaskan angkutan umum massal dan manajemen permintaan perjalanan",
        "Jalan yang lebih lebar selalu memperlambat mesin kendaraan",
        "Penduduk kota berhenti bekerja saat jalan dilebarkan",
        "Angkutan umum selalu lebih boros ruang jalan daripada mobil pribadi"
      ],
      "ans": 0,
      "hint": "Semakin mudah dan luas jalan bagi mobil pribadi, semakin banyak perjalanan baru dengan mobil pribadi yang terpicu.",
      "steps": [
        "Induced demand membuktikan bahwa mengatasi kemacetan secara berkelanjutan memerlukan perpindahan moda (modal shift) ke transportasi massal berkapasitas besar serta penataan ruang ringkas (compact city/TOD)."
      ]
    },
    {
      "id": "pik-s3-04",
      "session": 3,
      "topic": "Efek Backwash vs Spread Effect",
      "difficulty": "Lanjut",
      "q": "Pembangunan jalan penghubung cepat antara kota metropolitan dan desa tertinggal bisa menimbulkan 'backwash effect' apabila...",
      "options": [
        "Pendapatan petani desa meningkat karena kemudahan pemasaran produk olahan lokal",
        "Investasi industri pengolahan tumbuh merata di wilayah pinggiran",
        "Biaya distribusi pupuk ke desa menjadi lebih murah",
        "Tenaga kerja terampil, modal, dan bahan mentah justru tersedot keluar dari desa ke kota tanpa pengembangan nilai tambah dan kapasitas ekonomi lokal"
      ],
      "ans": 3,
      "hint": "Konsep Gunnar Myrdal: backwash adalah tersedotnya sumber daya pinggiran ke pusat, sedangkan spread effect adalah rembesan pertumbuhan ke pinggiran.",
      "steps": [
        "Infrastruktur transportasi saja tidak otomatis memeratakan ekonomi jika tidak disertai penguatan SDM, hilirisasi, dan UMKM lokal; tanpa itu sumber daya daerah pinggiran justru tersedot ke kota inti (backwash effect)."
      ]
    },
    {
      "id": "pik-s3-05",
      "session": 3,
      "topic": "Prinsip Infrastruktur Tangguh Bencana",
      "difficulty": "Lanjut",
      "q": "Dalam konsep infrastruktur tangguh bencana (resilient infrastructure), pendekatan 'redundancy' pada jaringan listrik atau jalan akses evakuasi berarti...",
      "options": [
        "Menyediakan jalur atau sumber alternatif cadangan sehingga jika satu segmen rusak akibat gempa/longsor, sistem vital wilayah tetap beroperasi",
        "Menghapus perawatan berkala pada jembatan tua",
        "Membangun infrastruktur tepat di atas jalur sesar aktif tanpa penguatan",
        "Membangun hanya satu jalur tunggal tanpa cadangan agar hemat biaya"
      ],
      "ans": 0,
      "hint": "Redundancy mencegah satu titik kegagalan (single point of failure) melumpuhkan seluruh wilayah.",
      "steps": [
        "Redundansi (misalnya jaringan listrik sistem ring/loop atau rute alternatif logistik) menjamin keberlanjutan layanan darurat dan mempercepat pemulihan pascabencana."
      ]
    },
    {
      "id": "pik-s3-06",
      "session": 3,
      "topic": "Pendekatan Hibrida Grey–Green Infrastructure",
      "difficulty": "Lanjut",
      "q": "Untuk melindungi kawasan pesisir rendah dari abrasi dan banjir rob akibat kenaikan muka air laut, pendekatan hibrida infrastruktur abu-abu dan hijau yang paling adaptif adalah...",
      "options": [
        "Mengganti seluruh hutan mangrove dengan dinding beton tipis tanpa fondasi",
        "Membiarkan kawasan permukiman tanpa perlindungan maupun relokasi",
        "Menyedot seluruh air laut dengan pompa rumah tangga",
        "Memadukan struktur pemecah gelombang/tanggul terukur (grey) dengan rehabilitasi sabuk hijau mangrove di depannya (green) untuk meredam energi gelombang sekaligus menyerap karbon"
      ],
      "ans": 3,
      "hint": "Kombinasi struktur teknik dan ekosistem alami memberi perlindungan ganda dan menekan biaya pemeliharaan jangka panjang.",
      "steps": [
        "Sabuk mangrove meredam energi gelombang secara alami dan memerangkap sedimen sehingga memperpanjang umur serta menurunkan biaya perawatan struktur pelindung pantai di belakangnya."
      ]
    },
    {
      "id": "pik-s3-07",
      "session": 3,
      "topic": "Analisis Biaya Siklus Hidup (Life-Cycle Cost)",
      "difficulty": "Lanjut",
      "q": "Saat memilih antara dua desain perkerasan jalan—Desain A murah di awal namun harus diperbaiki berat tiap 2 tahun, dan Desain B sedikit lebih mahal di awal tetapi awet 15 tahun dengan pemeliharaan ringan—metode evaluasi yang paling tepat bagi perencana infrastruktur adalah...",
      "options": [
        "Menghilangkan komponen biaya pemeliharaan dari anggaran",
        "Memilih Desain A semata-mata karena biaya konstruksi tahun pertama paling rendah",
        "Memilih berdasarkan warna aspal",
        "Menerapkan Life-Cycle Cost Analysis (LCCA) yang menghitung total biaya konstruksi, pemeliharaan, rehabilitasi, serta dampak gangguan pengguna sepanjang umur rencana"
      ],
      "ans": 3,
      "hint": "Biaya konstruksi awal sering kali hanya sebagian kecil dari total pengeluaran aset selama puluhan tahun.",
      "steps": [
        "LCCA membandingkan nilai sekarang (net present value) seluruh biaya dari pembangunan hingga pemeliharaan jangka panjang, sehingga keputusan investasi infrastruktur menjadi jauh lebih efisien secara fiskal dan layanan."
      ]
    }
  ]
};
