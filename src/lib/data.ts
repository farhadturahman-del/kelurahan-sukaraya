import { Megaphone, FileText, Wrench, Trash2, Lightbulb, FilePenLine } from "lucide-react";

export const announcements = [
  {
    icon: Megaphone,
    title: "Jadwal Baru Pelayanan Kantor Kelurahan",
    date: "20 Juli 2024",
    content: "Mulai 1 Agustus 2024, jam pelayanan kantor kelurahan akan diperpanjang hingga pukul 16:00 WIB setiap hari kerja.",
  },
  {
    icon: Megaphone,
    title: "Program Gotong Royong Lingkungan",
    date: "18 Juli 2024",
    content: "Diadakan kegiatan gotong royong serentak pada hari Minggu, 28 Juli 2024. Diharapkan partisipasi seluruh warga.",
  },
  {
    icon: Megaphone,
    title: "Vaksinasi COVID-19 Dosis Ke-4",
    date: "15 Juli 2024",
    content: "Pemberian vaksinasi booster kedua akan dilaksanakan di balai desa mulai tanggal 5 hingga 10 Agustus 2024.",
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
    title: "Formulir Kartu Keluarga",
    description: "Unduh dokumen untuk pendaftaran atau perubahan data Kartu Keluarga.",
    url: "/documents/form-kk.pdf",
  },
  {
    icon: FileText,
    title: "Surat Keterangan Usaha (SKU)",
    description: "Unduh formulir aplikasi untuk mendapatkan Surat Keterangan Usaha dari kelurahan.",
    url: "/documents/form-sku.pdf",
  },
   {
    icon: FileText,
    title: "Formulir Izin Mendirikan Bangunan (IMB)",
    description: "Unduh dokumen wajib untuk permohonan izin membangun atau merenovasi bangunan.",
    url: "/documents/form-imb.pdf",
  },
];


export const serviceTypes = [
  { value: "garbage-collection", label: "Pengangkutan Sampah", icon: Trash2 },
  { value: "street-repair", label: "Perbaikan Jalan", icon: Wrench },
  { value: "street-lighting", label: "Penerangan Jalan", icon: Lightbulb },
];