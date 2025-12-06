import { Megaphone, FileText, Wrench, Trash2, Lightbulb, FilePenLine, Info } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Announcement = {
  icon: LucideIcon;
  title: string;
  date: string;
  shortContent: string;
  content: string;
};


export const announcements: Announcement[] = [
  {
    icon: Info,
    title: "Pembaruan Aplikasi Sukaraya Connect",
    date: "25 Juli 2024",
    shortContent: "Aplikasi Sukaraya Connect kini hadir dengan fitur dan antarmuka baru untuk kemudahan Anda.",
    content: "Dalam rangka meningkatkan kualitas layanan digital, kami telah meluncurkan versi terbaru dari aplikasi Sukaraya Connect.\n\nPembaruan ini meliputi:\n- Desain antarmuka yang lebih segar dan mudah digunakan.\n- Penambahan fitur formulir online untuk IMB, KK, dan SKU.\n- Peningkatan kecepatan dan keamanan aplikasi.\n\nSilakan jelajahi fitur-fitur baru dan berikan masukan Anda kepada kami untuk pengembangan selanjutnya.",
  },
  {
    icon: Megaphone,
    title: "Jadwal Baru Pelayanan Kantor Kelurahan",
    date: "20 Juli 2024",
    shortContent: "Jam pelayanan kantor kelurahan akan diperpanjang hingga pukul 16:00 WIB setiap hari kerja.",
    content: "Mulai 1 Agustus 2024, jam pelayanan kantor kelurahan akan diperpanjang hingga pukul 16:00 WIB setiap hari kerja. Keputusan ini diambil untuk memberikan lebih banyak waktu bagi warga yang membutuhkan layanan administrasi setelah jam kerja.\n\nJam Pelayanan Baru:\nSenin - Jumat: 08:00 - 16:00 WIB\n\nKami harap perubahan ini dapat meningkatkan kenyamanan dan aksesibilitas layanan bagi seluruh warga Kelurahan Sukaraya.",
  },
  {
    icon: Megaphone,
    title: "Program Gotong Royong Lingkungan",
    date: "18 Juli 2024",
    shortContent: "Diadakan kegiatan gotong royong serentak pada hari Minggu, 28 Juli 2024. Diharapkan partisipasi seluruh warga.",
    content: "Dalam rangka menjaga kebersihan dan keindahan lingkungan, Kantor Kelurahan Sukaraya akan mengadakan kegiatan gotong royong serentak.\n\nKegiatan akan dilaksanakan pada:\nHari/Tanggal: Minggu, 28 Juli 2024\nWaktu: 07:00 WIB - Selesai\nLokasi: Lingkungan RT masing-masing\n\nDiharapkan seluruh warga dapat berpartisipasi aktif dalam kegiatan ini. Peralatan kebersihan harap dibawa dari rumah masing-masing. Terima kasih atas perhatian dan kerjasamanya.",
  },
  {
    icon: Megaphone,
    title: "Vaksinasi COVID-19 Dosis Ke-4",
    date: "15 Juli 2024",
    shortContent: "Pemberian vaksinasi booster kedua akan dilaksanakan di balai desa mulai tanggal 5 hingga 10 Agustus 2024.",
    content: "Pemerintah kembali membuka program vaksinasi COVID-19 dosis keempat (booster kedua) untuk masyarakat umum usia 18 tahun ke atas. Pemberian vaksinasi akan dilaksanakan di balai kelurahan.\n\nJadwal:\nTanggal: 5 - 10 Agustus 2024\nWaktu: 08:00 - 12:00 WIB\nSyarat: Membawa KTP dan menunjukkan sertifikat vaksin dosis ketiga.\n\nMari bersama-sama kita tingkatkan imunitas untuk melindungi diri dan sesama.",
  },
];

export const documents = [
  {
    icon: FilePenLine,
    title: "Formulir Online Pengajuan KTP",
    description: "Isi formulir online untuk pengajuan Kartu Tanda Penduduk baru atau perpanjangan.",
    url: "/layanan/ktp",
  },
  {
    icon: FileText,
    title: "Formulir Online Kartu Keluarga",
    description: "Isi formulir untuk pendaftaran atau perubahan data Kartu Keluarga.",
    url: "/layanan/kk",
  },
  {
    icon: FileText,
    title: "Surat Keterangan Usaha (SKU)",
    description: "Isi formulir aplikasi untuk mendapatkan Surat Keterangan Usaha dari kelurahan.",
    url: "/layanan/sku",
  },
   {
    icon: FileText,
    title: "Formulir Izin Mendirikan Bangunan (IMB)",
    description: "Isi formulir untuk permohonan izin membangun atau merenovasi bangunan.",
    url: "/layanan/imb",
  },
];


export const serviceTypes = [
  { value: "garbage-collection", label: "Pengangkutan Sampah", icon: Trash2 },
  { value: "street-repair", label: "Perbaikan Jalan", icon: Wrench },
  { value: "street-lighting", label: "Penerangan Jalan", icon: Lightbulb },
];
