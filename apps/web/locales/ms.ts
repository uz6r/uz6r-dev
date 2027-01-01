// Bahasa Melayu, keyed by the exact English text. Anything missing here is shown in English.
// This file holds the menus, labels and messages. Articles stay in English, as on Medium.
import { msContent } from "@/locales/ms-content";

export const ms: Record<string, string> = {
    ...msContent,

    // Navigation
    Home: "Utama",
    Projects: "Projek",
    Athlete: "Atlet",
    Blog: "Blog",
    About: "Tentang",
    Resume: "Resume",
    Contact: "Hubungi",
    "Start here": "Mula di sini",
    "Courtsite and TracePace": "Courtsite dan TracePace",
    "Running and lifting": "Larian dan angkat berat",
    "Essays on work and training": "Esei tentang kerja dan latihan",
    "What I'm up to now": "Apa yang saya buat sekarang",
    "One page or full CV": "Satu halaman atau CV penuh",
    "Say hello": "Tegur saya",
    "Skip to content": "Terus ke kandungan",
    Menu: "Menu",
    Main: "Utama",
    "Open menu": "Buka menu",
    "Close menu": "Tutup menu",
    "Uzair Zahari, home": "Uzair Zahari, laman utama",
    "Dark mode": "Mod gelap",
    "Use light mode": "Guna mod cerah",
    "Use dark mode": "Guna mod gelap",
    "(opens in a new tab)": "(dibuka dalam tab baharu)",

    // Search
    Search: "Cari",
    "Go to page": "Pergi ke halaman",
    "Search pages…": "Cari halaman…",
    "No page found.": "Tiada halaman dijumpai.",
    Pages: "Halaman",

    // Home
    "Hi I'm Uzair": "Hai, saya Uzair",
    "I am a": "Saya seorang",
    "full stack developer": "pembangun full stack",
    "software engineer": "jurutera perisian",
    "backend engineer": "jurutera backend",
    marathoner: "pelari maraton",
    "distance runner": "pelari jarak jauh",
    "hybrid athlete": "atlet hibrid",
    cinephile: "peminat filem",
    "Pause animation": "Hentikan animasi",
    Experience: "Pengalaman",
    Skills: "Kemahiran",
    "View all posts": "Lihat semua artikel",
    Read: "Baca",
    "Read on Medium": "Baca di Medium",

    // Projects
    "Selected work and side projects.": "Kerja pilihan dan projek sampingan.",
    "Case study": "Kajian kes",
    "Side project": "Projek sampingan",
    "Read the case study": "Baca kajian kes",
    "Visit {{site}}": "Lawati {{site}}",
    "Momentum turned into modern art.": "Momentum yang menjadi seni moden.",
    "Race data visualizer that turns runs, rides, hikes and swims into minimalist, gallery-quality posters, from a .fit or .gpx file or straight from COROS. It also has a training pace calculator that adjusts for today's heat.":
        "Alat visualisasi data larian yang menukar larian, kayuhan, hiking dan renangan menjadi poster minimalis bertaraf galeri, daripada fail .fit atau .gpx atau terus dari COROS. Ada juga kalkulator pace latihan yang disesuaikan dengan haba hari ini.",

    // About
    Personal: "Peribadi",
    Languages: "Bahasa",
    Frontend: "Frontend",
    Backend: "Backend",
    Data: "Data",
    "Marathoner. TracePace turns .fit and .gpx run files into exportable posters.":
        "Pelari maraton. TracePace menukar fail larian .fit dan .gpx menjadi poster yang boleh dieksport.",
    "F1 fan, sim racer, cinephile — I believe the best engineers are never really off the clock.":
        "Peminat F1, pelumba simulator dan peminat filem. Saya percaya jurutera terbaik tidak pernah benar-benar lepas daripada kerja.",
    "Based in Petaling Jaya. Drop a message anytime.":
        "Menetap di Petaling Jaya. Hantar mesej bila-bila masa.",
    "I'm always happy to talk.": "Saya sentiasa gembira untuk berbual.",
    Now: "Sekarang",
    "Last updated {{date}}.": "Kemas kini terakhir: {{date}}.",
    "December 2026": "Disember 2026",
    Building: "Membina",
    "Going all in on AI": "Fokus sepenuhnya pada AI",
    "Also learning": "Turut dipelajari",
    "Fintech, plus systems design and distributed workflows.":
        "Fintech, serta reka bentuk sistem dan aliran kerja teragih.",
    Studying: "Mengkaji",
    "The training ideas of Marius Bakken, James Copeland, Bent Rønnestad and Eric Helms.":
        "Idea latihan Marius Bakken, James Copeland, Bent Rønnestad dan Eric Helms.",
    Training: "Latihan",
    "A 24-week hypertrophy and aerobic base block until June 2027, and working towards 25 parkruns.":
        "Blok hipertrofi dan asas aerobik selama 24 minggu hingga Jun 2027, sambil menuju 25 parkrun.",

    // Athlete, resume and case study headings
    "At a glance": "Sepintas lalu",
    "Personal bests": "Catatan terbaik peribadi",
    "Race and training timeline": "Garis masa perlumbaan dan latihan",
    "My story": "Kisah saya",
    "Training philosophy": "Falsafah latihan",
    "Community & content": "Komuniti & kandungan",
    Gear: "Peralatan",
    Education: "Pendidikan",
    "Resume, one page (PDF)": "Resume, satu halaman (PDF)",
    "Full CV (PDF)": "CV penuh (PDF)",

    // Blog
    "Essays and notes on software, sustainability, and the long game.":
        "Esei dan nota tentang perisian, kelestarian dan perjalanan jangka panjang.",

    // Contact
    "Send a message and I'll get back to you.": "Hantar mesej dan saya akan membalasnya.",
    Name: "Nama",
    "Your name": "Nama anda",
    Email: "E-mel",
    Message: "Mesej",
    "Your message": "Mesej anda",
    Send: "Hantar",
    Sending: "Sedang dihantar",
    "Name is required": "Sila isi nama",
    "Name is too long": "Nama terlalu panjang",
    "Email is required": "Sila isi e-mel",
    "Invalid email": "E-mel tidak sah",
    "Message is required": "Sila isi mesej",
    "Message is too long": "Mesej terlalu panjang",
    "Message sent successfully.": "Mesej berjaya dihantar.",
    "Your message could not be sent. Please try again in a moment.":
        "Mesej anda tidak dapat dihantar. Sila cuba sebentar lagi.",

    // Missing pages and errors
    "Page not found": "Halaman tidak dijumpai",
    "This page may have moved, or the link may be wrong. Here are two good places to start.":
        "Halaman ini mungkin telah dipindahkan, atau pautannya salah. Anda boleh mula dari sini.",
    "Go to the home page": "Pergi ke laman utama",
    "Read the blog": "Baca blog",
    "Something went wrong": "Ada sesuatu yang tidak kena",
    "Sorry, this page did not load properly. Trying again usually fixes it.":
        "Maaf, halaman ini tidak dimuatkan dengan betul. Biasanya cubaan semula akan berjaya.",
    "Try again": "Cuba lagi",

    // Add to Home Screen
    "Add to Home Screen": "Tambah ke Skrin Utama",
    "Open this site like an app": "Buka laman ini seperti aplikasi",
    Close: "Tutup",
    "Don’t show again": "Jangan tunjuk lagi",
    "Not now": "Bukan sekarang",

    // Headings and labels on the athlete, case study and article pages
    Strength: "Kekuatan",
    Research: "Penyelidikan",
    "Current block": "Blok semasa",
    "Best working sets, not 1-rep maxes": "Set kerja terbaik, bukan 1-rep max",
    Body: "Tubuh",
    "Known for": "Dikenali kerana",
    "What I took": "Apa yang saya ambil",
    "Earlier races": "Perlumbaan terdahulu",
    "What players needed": "Apa yang pemain perlukan",
    "What made it hard": "Apa yang menyukarkannya",
    "How I thought about it": "Cara saya memikirkannya",
    "How I own a product": "Cara saya memiliki produk",
    "The posters": "Poster",
    "What it does now": "Apa yang ada sekarang",
    "From file to poster": "Daripada fail kepada poster",
    "Built with": "Dibina dengan",
    "Try a sample run": "Cuba contoh larian",
    "Also on Medium": "Juga di Medium",

    // Dates, where they differ from English
    Mar: "Mac",
    May: "Mei",
    Aug: "Ogos",
    Oct: "Okt",
    Dec: "Dis",
    Present: "Kini",
};
