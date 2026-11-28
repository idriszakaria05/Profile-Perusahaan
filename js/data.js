/* =====================================================================
   DATA SITUS. Ubah isi di bawah ini; semua halaman akan ikut berubah.
   Letakkan file gambar/video di folder assets, lalu tulis path-nya di sini.
   Jika file belum ada, halaman menampilkan kotak penanda berisi path-nya.

   Teks produk dan sertifikat punya dua bahasa: "id" (Indonesia) dan
   "en" (Inggris). Jika "en" tidak diisi, teks "id" dipakai sebagai cadangan.
   ===================================================================== */
window.SITE = {
  nama: "PT. Simpel Global Persada",
  judul: { id: "Solusi Teknologi dan Elektronika", en: "Technology and Electronics Solutions" },
  deskripsi: {
    id: "Perusahaan perdagangan dan solusi teknologi: perangkat IoT, otomasi industri, modul elektronika, dan produk ajar.",
    en: "A trading and technology solutions company: IoT devices, industrial automation, electronic modules, and teaching kits."
  },

  email: "simpelglobalpersada@gmail.com",
  telepon: "+62 8xx-xxxx-xxxx",
  jam: { id: "Senin sampai Jumat, 08.00 sampai 17.00 WIB", en: "Monday to Friday, 08.00 to 17.00 (WIB / GMT+7)" },
  alamat: "Perumahan Citra Gading Blok A1 No.10, Jumputrejo, Sukodono, Sidoarjo, Jawa timur, Indonesia 61258",

  // Peta: isi salah satu.
  // 1) Cara termudah: biarkan koordinat kosong ("" / null), peta akan memakai teks "alamat" di atas.
  //    Ini cukup akurat untuk alamat yang jelas, tapi kalau peta yang muncul kurang tepat,
  //    pakai cara 2.
  // 2) Cara paling akurat: buka lokasi di Google Maps, klik kanan titiknya, pilih koordinat
  //    yang muncul (format: -7.xxxxx, 112.xxxxx), lalu isi di bawah ini.
  petaLat: "",
  petaLng: "",
  // Tombol "Buka di Google Maps" mengarah ke sini. Ganti dengan link "Bagikan" dari Google Maps
  // untuk hasil paling akurat (buka lokasi di Google Maps > Bagikan > Salin tautan).
  petaUrl: "https://maps.app.goo.gl/K6uDbHG7RjGJxhN76",

  // Logo: PNG/SVG berlatar transparan, tinggi sekitar 80 px sudah cukup.
  logo: "assets/logo/logo.png",

  // Foto profil perusahaan (kantor, workshop, tim). Tambah atau hapus baris sesuka Anda.
  fotoPerusahaan: [
    "assets/foto-perusahaan/kantor.jpg",
    "assets/foto-perusahaan/workshop.jpg",
    "assets/foto-perusahaan/tim.jpg"
  ],

  // Produk. "video" boleh dikosongkan. Tambah produk dengan menyalin satu blok { ... }.
  produk: [
    { nama: { id: "Perangkat IoT dan telemetri", en: "IoT and telemetry devices" },
      tag: { id: "Sensor, LoRa, WiFi, dasbor", en: "Sensors, LoRa, WiFi, dashboard" },
      deskripsi: { id: "Node sensor, gateway, dan penerima data nirkabel untuk memantau kondisi lapangan secara jarak jauh.",
                   en: "Sensor nodes, gateways, and wireless receivers for monitoring field conditions remotely." },
      foto: "assets/produk/foto/iot.jpg", video: "assets/produk/video/iot.mp4" },
    { nama: { id: "Panel dan otomasi industri", en: "Industrial panels and automation" },
      tag: { id: "PLC, HMI, panel kendali", en: "PLC, HMI, control panels" },
      deskripsi: { id: "Panel kendali, antarmuka operator, dan pemantauan mesin berbasis PLC maupun mikrokontroler.",
                   en: "Control panels, operator interfaces, and machine monitoring based on PLCs or microcontrollers." },
      foto: "assets/produk/foto/panel.jpg", video: "" },
    { nama: { id: "Modul dan komponen elektronika", en: "Electronic modules and components" },
      tag: { id: "Modul, PCB, komponen", en: "Modules, PCBs, components" },
      deskripsi: { id: "Papan kendali, modul komunikasi, catu daya, dan komponen yang dipilih sesuai kebutuhan proyek.",
                   en: "Control boards, communication modules, power supplies, and components selected for each project." },
      foto: "assets/produk/foto/modul.jpg", video: "" },
    { nama: { id: "Produk ajar dan pelatihan", en: "Teaching and training kits" },
      tag: { id: "Trainer kit, modul praktik", en: "Trainer kits, practical modules" },
      deskripsi: { id: "Trainer kit dan paket belajar untuk sekolah kejuruan dan perguruan tinggi, lengkap dengan modul praktik.",
                   en: "Trainer kits and learning packages for vocational schools and universities, complete with hands-on modules." },
      foto: "assets/produk/foto/trainer-kit.jpg", video: "" }
  ],

  // Sertifikat dan legalitas. File boleh gambar (jpg/png/webp) atau PDF.
  sertifikat: [
    { nama: { id: "Akta Pendirian", en: "Deed of Establishment" }, penerbit: "Kemenkumham", file: "assets/sertifikat/akta.jpg" },
    { nama: { id: "NIB", en: "Business ID Number (NIB)" }, penerbit: "OSS RI", file: "assets/sertifikat/nib.jpg" },
    { nama: { id: "Sertifikat [Nama]", en: "Certificate [Name]" }, penerbit: "[Penerbit]", file: "assets/sertifikat/sertifikat-1.pdf" }
  ]
};
