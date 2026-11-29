/*
 * Contoh data material untuk prototipe ReEvent.
 * Sesuai requirement analysis: data statis / localStorage, bukan data sungguhan.
 * Nama pemilik dan kontak bersifat placeholder.
 */

const materials = [
  {
    id: 1,
    name: "Backdrop 3x4 m",
    category: "Backdrop & Signage",
    model: "Rent",
    condition: "Baik",
    location: "Jakarta Selatan",
    owner: "Panitia Event A",
    contact: "owner@reevent.id",
    description: "Backdrop kain 3x4 meter, sudah digunakan satu kali acara, tanpa noda permanen. Termasuk rangka dan penyangga.",
  },
  {
    id: 2,
    name: "Booth Display",
    category: "Booth & Display",
    model: "Reuse",
    condition: "Baik",
    location: "Bandung",
    owner: "Vendor Pameran B",
    contact: "owner@reevent.id",
    description: "Booth modular 3x3 meter dengan panel fabric. Dapat dibongkar pasang kembali untuk kegiatan lain.",
  },
  {
    id: 3,
    name: "Meja & Kursi Set",
    category: "Furniture",
    model: "Free",
    condition: "Cukup",
    location: "Depok",
    owner: "Panitia Kampus C",
    contact: "owner@reevent.id",
    description: "Satu set meja dan empat kursi lipat. Tersedia untuk diambil gratis oleh panitia acara berikutnya.",
  },
  {
    id: 4,
    name: "Dekorasi Lampu",
    category: "Decoration",
    model: "Rent",
    condition: "Baik",
    location: "Jakarta Pusat",
    owner: "Event Organizer D",
    contact: "owner@reevent.id",
    description: "Rangkaian lampu dekorasi dan string light, lengkap dengan kabel dan adaptor.",
  },
  {
    id: 5,
    name: "Sound System",
    category: "Technical Equipment",
    model: "Reuse",
    condition: "Baik",
    location: "Tangerang",
    owner: "Komunitas E",
    contact: "owner@reevent.id",
    description: "Speaker aktif dan mikrofon nirkabel. Digunakan kembali berdasarkan kesepakatan dengan pemilik.",
  },
  {
    id: 6,
    name: "Event Supplies Kit",
    category: "Event Supplies",
    model: "Free",
    condition: "Baik",
    location: "Bekasi",
    owner: "Relawan F",
    contact: "owner@reevent.id",
    description: "Perlengkapan pendukung acara: name tag, lanyard, dan kartu undangan yang belum terpakai.",
  },
  {
    id: 7,
    name: "Signage A Board",
    category: "Backdrop & Signage",
    model: "Reuse",
    condition: "Cukup",
    location: "Jakarta Barat",
    owner: "Panitia G",
    contact: "owner@reevent.id",
    description: "Papan signage A-frame dua sisi, cocok untuk arah pengunjung di area exhibition.",
  },
  {
    id: 8,
    name: "Sofa Modular",
    category: "Furniture",
    model: "Rent",
    condition: "Baik",
    location: "Jakarta Selatan",
    owner: "Vendor H",
    contact: "owner@reevent.id",
    description: "Sofa modular delapan unit untuk area lounge. Disewakan per hari acara.",
  },
];

// Ekspos ke global agar bisa dipakai oleh js/main.js pada halaman lain.
window.MATERIALS = materials;
