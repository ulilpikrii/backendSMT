import path from 'path';

export interface DummyUser {
  id: number;
  role: string;
  nama: string;
  email: string;
  password: string;
  no_hp: string | null;
  avatar_url: string | null;
  bio: string | null;
  asal_kampus: string | null;
  jurusan: string | null;
  nim: string | null;
  ktm_url: string | null;
  ktm_status: string;
  ktm_reject_reason: string | null;
  ktm_uploaded_at: string | null;
  is_verified: number;
  is_seller: number;
  balance: number;
  bank_name: string | null;
  bank_account_number: string | null;
  bank_account_name: string | null;
  account_status: string;
  last_seen_at: string | null;
  created_at: string;
  updated_at: string;
  universitas: string | null;
  ipk: string | null;
  keahlian: string | null;
  foto_url: string | null;
  status_verifikasi: string;
  catatan_verifikasi: string | null;
  last_active_at: string | null;
  reset_otp: string | null;
  reset_otp_expires: string | null;
}

export interface DummyCategory {
  id: number;
  nama: string;
  icon_url: string | null;
  created_at: string;
}

export interface DummyService {
  id: number;
  seller_id: number;
  category_id: number;
  judul: string;
  deskripsi: string;
  harga: number;
  nama_paket: string | null;
  waktu_pengerjaan: number;
  jumlah_revisi: number;
  banner_url: string | null;
  status: string;
  reject_reason: string | null;
  reviewed_by: number | null;
  reviewed_at: string | null;
  rating: number;
  review_count: number;
  jumlah_terjual: number;
  created_at: string;
  updated_at: string;
}

export interface DummyOrder {
  id: number;
  order_code: string;
  service_id: number;
  buyer_id: number;
  seller_id: number;
  catatan: string | null;
  result_note: string | null;
  result_file_url: string | null;
  total_harga: number;
  metode_pembayaran: string;
  status: string;
  created_at: string;
  updated_at: string;
  bukti_pembayaran_url: string | null;
  status_pembayaran: string;
}

export interface DummyReview {
  id: number;
  order_id: number;
  service_id: number;
  buyer_id: number;
  seller_id: number;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface DummyChatMessage {
  id: number;
  order_id: number | null;
  sender_id: number;
  receiver_id: number;
  message: string | null;
  file_url: string | null;
  file_name: string | null;
  file_size: string | null;
  is_read: number;
  created_at: string;
}

export interface DummyWithdrawal {
  id: number;
  nominal: number;
  biaya_admin: number;
  total_diterima: number;
  bank_name: string;
  bank_account_number: string;
  bank_account_name: string;
  status: string;
  reject_reason: string | null;
  processed_by: number | null;
  processed_at: string | null;
  created_at: string;
  updated_at: string;
  seller_id: number;
  amount: number;
  bank_or_ewallet: string;
  account_number: string;
  account_name: string;
}

export interface DummyPlatformSetting {
  setting_key: string;
  setting_value: string;
  updated_by: number | null;
  updated_at: string;
}

export interface DummyAdminActivityLog {
  id: number;
  admin_id: number;
  action: string;
  target_type: string;
  target_id: number;
  keterangan: string | null;
  created_at: string;
}

export interface DummyAiSearchLog {
  id: number;
  user_id: number | null;
  query_pencarian: string;
  respon_ai: string;
  created_at: string;
}

export interface UploadedMemoryFile {
  buffer: Buffer;
  contentType: string;
}

// Penyimpanan file upload di memori (pengganti fs.writeFileSync agar aman di Vercel Serverless)
export const memoryUploads = new Map<string, UploadedMemoryFile>();

const MIME_MAP: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
};

export function saveBase64ToMemory(
  folder: string,
  prefix: string,
  base64Input?: string | null,
  originalName?: string | null
): string | null {
  if (!base64Input || typeof base64Input !== 'string') return null;

  const matches = base64Input.match(/^data:([^;]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) return null;

  const mimeType = matches[1].toLowerCase();
  const base64Data = matches[2];

  let ext = originalName
    ? path.extname(String(originalName)).replace('.', '').toLowerCase()
    : '';

  if (!ext) {
    if (mimeType.includes('/')) {
      const sub = mimeType.split('/')[1].split('+')[0];
      ext = sub === 'jpeg' ? 'jpg' : sub === 'octet-stream' ? 'bin' : sub;
    } else {
      ext = 'png';
    }
  }

  const fileName = `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}.${ext}`;
  const relativeUrl = folder
    ? `/uploads/${folder}/${fileName}`
    : `/uploads/${fileName}`;

  memoryUploads.set(relativeUrl, {
    buffer: Buffer.from(base64Data, 'base64'),
    contentType: MIME_MAP[ext] || mimeType || 'application/octet-stream',
  });

  return relativeUrl;
}

export const categories: DummyCategory[] = [
  { id: 1, nama: 'Coding', icon_url: null, created_at: '2026-11-11T11:52:20.000Z' },
  { id: 2, nama: 'Desain', icon_url: null, created_at: '2026-11-11T11:52:20.000Z' },
  { id: 3, nama: 'Tugas', icon_url: null, created_at: '2026-11-14T02:52:17.000Z' },
  { id: 4, nama: 'Ketik', icon_url: null, created_at: '2026-11-14T02:52:17.000Z' },
];

export const users: DummyUser[] = [
  {
    id: 1,
    role: 'admin',
    nama: 'ini admin',
    email: 'alfa@mahasiswa.com',
    password: '$2b$10$5.dyrr7Ve8RIRs3ZdqT4XOz4XuamTRXTnZ1o5W9xAu0nkJDeSF77S',
    no_hp: '08734567809987545',
    avatar_url: '/uploads/admin-1794986506524-download.jpg',
    bio: 'Saya menawarkan jasa pembuatan desain',
    asal_kampus: null,
    jurusan: 'D3 Teknologi Informasi',
    nim: '1234567890',
    ktm_url: '/uploads/ktm/ktm_1_1794969751124.jpg',
    ktm_status: 'belum_upload',
    ktm_reject_reason: null,
    ktm_uploaded_at: '2026-11-18T09:42:31.000Z',
    is_verified: 0,
    is_seller: 0,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-10-15T11:23:10.000Z',
    updated_at: '2026-11-18T07:21:46.000Z',
    universitas: 'Universitas Brawijaya',
    ipk: '4.00',
    keahlian: 'Desain, Poster',
    foto_url: '/uploads/avatars/avatar_1_1794903607685.jpg',
    status_verifikasi: 'pending',
    catatan_verifikasi: '',
    last_active_at: null,
    reset_otp: null,
    reset_otp_expires: null,
  },
  {
    id: 2,
    role: 'mahasiswa',
    nama: 'Sasmita',
    email: 'sasmita@mahasiswa.com',
    password: '$2b$10$nKtajB4.yVFxypS5zTmAVO83DIRYyyszJdiIcQCx/6Yey3aqyef5q',
    no_hp: null,
    avatar_url: null,
    bio: null,
    asal_kampus: null,
    jurusan: null,
    nim: null,
    ktm_url: null,
    ktm_status: 'disetujui',
    ktm_reject_reason: null,
    ktm_uploaded_at: null,
    is_verified: 1,
    is_seller: 1,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-10-22T03:52:44.000Z',
    updated_at: '2026-11-18T08:00:38.000Z',
    universitas: null,
    ipk: null,
    keahlian: null,
    foto_url: null,
    status_verifikasi: 'pending',
    catatan_verifikasi: null,
    last_active_at: null,
    reset_otp: null,
    reset_otp_expires: null,
  },
  {
    id: 3,
    role: 'mahasiswa',
    nama: 'cekakun',
    email: 'cekakun@mahasiswa.com',
    password: '$2b$10$7ywAgQvyN2XsIN3dg85kXOfz7r30ZP2Y5aUwWYY6AG2VrWS5y1gcq',
    no_hp: '0897546898679',
    avatar_url: null,
    bio: 'Jasa apa saja yang penting menghasilkan uang',
    asal_kampus: null,
    jurusan: 'Fakultas Vokasi',
    nim: '2737508302749284',
    ktm_url: '/uploads/ktm/ktm_3_1796636891639.png',
    ktm_status: 'disetujui',
    ktm_reject_reason: null,
    ktm_uploaded_at: '2026-12-07T16:48:11.000Z',
    is_verified: 1,
    is_seller: 1,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-11-18T07:58:01.000Z',
    updated_at: '2026-12-12T11:00:39.000Z',
    universitas: 'Universitas Brawijaya',
    ipk: '4.00',
    keahlian: 'Coding, Desain, Penulisan, Skripsi',
    foto_url: '',
    status_verifikasi: 'pending',
    catatan_verifikasi: '',
    last_active_at: null,
    reset_otp: null,
    reset_otp_expires: null,
  },
  {
    id: 4,
    role: 'mahasiswa',
    nama: 'wahyu',
    email: 'wahyutest@gmail.com',
    password: '$2b$10$leBmSBsABILZMyxYZ70Q3.4PexzlONohEh40obRHFDVoM/s0oTjMC',
    no_hp: '2039308247',
    avatar_url: null,
    bio: 'wahyuuu',
    asal_kampus: null,
    jurusan: 'vokasi',
    nim: '21-032989738647',
    ktm_url: '/uploads/ktm/ktm_4_1795062837754.jpg',
    ktm_status: 'belum_upload',
    ktm_reject_reason: null,
    ktm_uploaded_at: '2026-11-19T11:33:57.000Z',
    is_verified: 0,
    is_seller: 0,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-11-19T04:22:22.000Z',
    updated_at: '2026-11-19T04:33:57.000Z',
    universitas: 'universitas negerimalang',
    ipk: '3.00',
    keahlian: 'Coding',
    foto_url: '',
    status_verifikasi: 'pending',
    catatan_verifikasi: '',
    last_active_at: null,
    reset_otp: null,
    reset_otp_expires: null,
  },
  {
    id: 5,
    role: 'mahasiswa',
    nama: 'cekakun2',
    email: 'cekakun2@mahasiswa.com',
    password: '$2b$10$DKoNtqxveERPiL8pF83Yc.sbA67U9RpmWA8E8s1t/4Jw6kp6NGV7y',
    no_hp: null,
    avatar_url: null,
    bio: null,
    asal_kampus: null,
    jurusan: null,
    nim: null,
    ktm_url: null,
    ktm_status: 'belum_upload',
    ktm_reject_reason: null,
    ktm_uploaded_at: null,
    is_verified: 0,
    is_seller: 0,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-11-19T05:21:44.000Z',
    updated_at: '2026-12-11T10:00:40.000Z',
    universitas: null,
    ipk: null,
    keahlian: null,
    foto_url: null,
    status_verifikasi: 'pending',
    catatan_verifikasi: null,
    last_active_at: null,
    reset_otp: null,
    reset_otp_expires: null,
  },
  {
    id: 6,
    role: 'mahasiswa',
    nama: 'Jillsya',
    email: 'jillsya@gmail.com',
    password: '$2b$10$uiMO2pArTZbVgek5as47I.j3pilgAfToK3XRTKog7UYXf/PEpLFH2',
    no_hp: '081234567890',
    avatar_url: null,
    bio: 'Menawarkan jasa di semua tugas',
    asal_kampus: null,
    jurusan: 'Vokasi',
    nim: '253140701111030',
    ktm_url: '/uploads/ktm/ktm_6_1796713578936.png',
    ktm_status: 'belum_upload',
    ktm_reject_reason: null,
    ktm_uploaded_at: '2026-12-08T14:06:18.000Z',
    is_verified: 0,
    is_seller: 0,
    balance: 0,
    bank_name: null,
    bank_account_number: null,
    bank_account_name: null,
    account_status: 'aktif',
    last_seen_at: null,
    created_at: '2026-12-08T07:02:44.000Z',
    updated_at: '2026-12-13T09:58:13.000Z',
    universitas: 'Universitas Brawijaya',
    ipk: '4.00',
    keahlian: 'Desain, Penulisan, Tutor',
    foto_url: '/uploads/avatars/avatar_6_1796713578931.jpg',
    status_verifikasi: 'pending',
    catatan_verifikasi: '',
    last_active_at: '2026-12-13T16:58:13.000Z',
    reset_otp: '6332',
    reset_otp_expires: '2026-12-12T20:30:03.000Z',
  },
];

export const services: DummyService[] = [
  {
    id: 7,
    seller_id: 3,
    category_id: 3,
    judul: 'jasa joki tugas',
    deskripsi: 'Menyediakan jasa tugas semua pelajaran\n\nYang termasuk dalam paket:\n• garansi',
    harga: 50000,
    nama_paket: 'paket faster',
    waktu_pengerjaan: 2,
    jumlah_revisi: 2,
    banner_url: '/uploads/service-1794626316354.jpg',
    status: 'aktif',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 5.0,
    review_count: 3,
    jumlah_terjual: 0,
    created_at: '2026-11-18T07:59:42.000Z',
    updated_at: '2026-12-11T12:20:42.000Z',
  },
  {
    id: 9,
    seller_id: 3,
    category_id: 1,
    judul: 'Front End',
    deskripsi: 'gatau\n\nYang termasuk dalam paket:\n• gatau',
    harga: 100000,
    nama_paket: 'Paket Coding',
    waktu_pengerjaan: 4,
    jumlah_revisi: 2,
    banner_url: '/uploads/service-1795008751612.jpg',
    status: 'aktif',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 0.0,
    review_count: 0,
    jumlah_terjual: 0,
    created_at: '2026-11-18T13:32:31.000Z',
    updated_at: '2026-11-18T13:52:48.000Z',
  },
  {
    id: 13,
    seller_id: 6,
    category_id: 3,
    judul: 'Jasa semua Tugas',
    deskripsi:
      'Saya menyediakan jasa semua tugas yang unggul di semua bidang\n\nYang termasuk dalam paket:\n• Garansi jika tugas kurang sesuai ekspetasi anda',
    harga: 30000,
    nama_paket: 'Faster Nugass',
    waktu_pengerjaan: 2,
    jumlah_revisi: 2,
    banner_url: '/uploads/service-1794911261629.jpg',
    status: 'aktif',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 0.0,
    review_count: 0,
    jumlah_terjual: 0,
    created_at: '2026-12-08T07:21:39.000Z',
    updated_at: '2026-12-08T07:22:29.000Z',
  },
  {
    id: 14,
    seller_id: 6,
    category_id: 2,
    judul: 'Jasa Desain Poster',
    deskripsi:
      'Saya menyediakan jasa desain poster sesuai keinginan anda kami tidak pakai AI kami murni dari ide yang anda sampaikan\n\nYang termasuk dalam paket:\n• File Resolusi Tinggi\n• Garansi kalo kurang cocok sama desain',
    harga: 75000,
    nama_paket: 'Posterfass',
    waktu_pengerjaan: 4,
    jumlah_revisi: 3,
    banner_url: '/uploads/service-1794911935251.jpg',
    status: 'aktif',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 0.0,
    review_count: 0,
    jumlah_terjual: 0,
    created_at: '2026-12-08T07:40:24.000Z',
    updated_at: '2026-12-08T07:40:39.000Z',
  },
  {
    id: 15,
    seller_id: 5,
    category_id: 4,
    judul: 'Jasa ketik laporan',
    deskripsi:
      'Saya menawarkan jasa ketik untuk tugas, bagi anda yang malas.\n\nYang termasuk dalam paket:\n• Garansi pengerjaan',
    harga: 20000,
    nama_paket: 'KetikFast',
    waktu_pengerjaan: 2,
    jumlah_revisi: 2,
    banner_url: '/uploads/service-1794988782876.jpg',
    status: 'aktif',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 0.0,
    review_count: 0,
    jumlah_terjual: 0,
    created_at: '2026-12-10T15:00:35.000Z',
    updated_at: '2026-12-10T15:01:29.000Z',
  },
  {
    id: 16,
    seller_id: 3,
    category_id: 1,
    judul: 'jasa coding',
    deskripsi:
      'kami menyediakan jasa coding web maupun aplikasi mobile\n\nYang termasuk dalam paket:\n• garansi jika ada kendala di codingan',
    harga: 100000,
    nama_paket: 'codingfast',
    waktu_pengerjaan: 4,
    jumlah_revisi: 3,
    banner_url: '/uploads/service-1794998753656.jpg',
    status: 'ditinjau',
    reject_reason: null,
    reviewed_by: null,
    reviewed_at: null,
    rating: 0.0,
    review_count: 0,
    jumlah_terjual: 0,
    created_at: '2026-12-11T12:22:16.000Z',
    updated_at: '2026-12-11T12:22:16.000Z',
  },
];

export const orders: DummyOrder[] = [
  { id: 1, order_code: 'ORD-1794641373341', service_id: 4, buyer_id: 1, seller_id: 1, catatan: 'saya mau poster lucu dengan tema kucing', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-14T07:29:33.000Z', updated_at: '2026-11-14T07:51:59.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 2, order_code: 'ORD-1794663180723', service_id: 4, buyer_id: 1, seller_id: 1, catatan: 'mau desain poster buat usaha makanan', result_note: 'ini hasilnya kak dapat garansi jika kurang sesuai', result_file_url: '/uploads/result-1794665222087.jpg', total_harga: 35000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-14T13:33:00.000Z', updated_at: '2026-11-14T14:08:19.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 3, order_code: 'ORD-1794748349820', service_id: 4, buyer_id: 1, seller_id: 1, catatan: 'fgfigwsi', result_note: 'fjevg', result_file_url: '/uploads/result-1794751403816.jpg', total_harga: 35000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-15T13:12:29.000Z', updated_at: '2026-11-15T14:03:58.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 4, order_code: 'ORD-1794824545718', service_id: 4, buyer_id: 1, seller_id: 1, catatan: 'hyfyg', result_note: 'guyfgyu', result_file_url: '/uploads/result-1794824578762.jpg', total_harga: 35000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-16T10:22:25.000Z', updated_at: '2026-11-16T10:23:30.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 5, order_code: 'ORD-1795014074384', service_id: 8, buyer_id: 3, seller_id: 3, catatan: 'buatin tugas', result_note: 'mm', result_file_url: '/uploads/result-1795014215833.jpeg', total_harga: 10000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-18T15:01:14.000Z', updated_at: '2026-11-18T15:03:52.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 6, order_code: 'ORD-1795064382454', service_id: 10, buyer_id: 4, seller_id: 4, catatan: 'sasmita', result_note: 'catatan', result_file_url: '/uploads/result-1795064583550.jpg', total_harga: 35000, metode_pembayaran: 'QRIS', status: 'selesai', created_at: '2026-11-19T04:59:42.000Z', updated_at: '2026-11-19T05:03:23.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 7, order_code: 'ORD-1795064845427', service_id: 8, buyer_id: 4, seller_id: 3, catatan: 'ddhg', result_note: null, result_file_url: null, total_harga: 10000, metode_pembayaran: 'QRIS', status: 'menunggu_konfirmasi', created_at: '2026-11-19T05:07:25.000Z', updated_at: '2026-11-19T05:07:25.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 8, order_code: 'ORD-1795064928563', service_id: 8, buyer_id: 4, seller_id: 3, catatan: 'ahsw', result_note: null, result_file_url: null, total_harga: 10000, metode_pembayaran: 'QRIS', status: 'menunggu_konfirmasi', created_at: '2026-11-19T05:08:48.000Z', updated_at: '2026-11-19T05:08:48.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 9, order_code: 'ORD-1795065739472', service_id: 9, buyer_id: 5, seller_id: 3, catatan: 'aesrdghj', result_note: null, result_file_url: null, total_harga: 105000, metode_pembayaran: 'QRIS', status: 'menunggu_konfirmasi', created_at: '2026-11-19T05:22:19.000Z', updated_at: '2026-11-19T05:22:19.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 10, order_code: 'ORD-1795575004053', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'sasmita', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'QRIS', status: 'menunggu_konfirmasi', created_at: '2026-11-25T02:50:04.000Z', updated_at: '2026-11-25T02:50:04.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 11, order_code: 'ORD-1795575902693', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'sasmita', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T03:05:02.000Z', updated_at: '2026-11-25T03:05:02.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 12, order_code: 'ORD-1795575937539', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'sasmita', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T03:05:37.000Z', updated_at: '2026-11-25T03:05:37.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 13, order_code: 'ORD-1795575953429', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'sasmita', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T03:05:53.000Z', updated_at: '2026-11-25T03:05:53.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 14, order_code: 'ORD-1795576359336', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'asdfghj', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T03:12:39.000Z', updated_at: '2026-11-25T03:12:39.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 15, order_code: 'ORD-1795576568880', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'aqwsedrgyjk', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T03:16:08.000Z', updated_at: '2026-11-25T03:16:08.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 16, order_code: 'ORD-1795583361011', service_id: 10, buyer_id: 3, seller_id: 4, catatan: 'sdfghj', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T05:09:21.000Z', updated_at: '2026-11-25T05:09:21.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 17, order_code: 'ORD-1795584200665', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qqq', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T05:23:20.000Z', updated_at: '2026-11-25T05:23:20.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 18, order_code: 'ORD-1795584321259', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qqq', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T05:25:21.000Z', updated_at: '2026-11-25T05:25:21.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 19, order_code: 'ORD-1795604622508', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qqq', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T11:03:42.000Z', updated_at: '2026-11-25T11:03:42.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 20, order_code: 'ORD-1795604747495', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qqq', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T11:05:48.000Z', updated_at: '2026-11-26T04:16:57.000Z', bukti_pembayaran_url: null, status_pembayaran: 'lunas' },
  { id: 21, order_code: 'ORD-1795605077944', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qwertyuio', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T11:11:17.000Z', updated_at: '2026-11-26T04:14:55.000Z', bukti_pembayaran_url: null, status_pembayaran: 'lunas' },
  { id: 22, order_code: 'ORD-1795605760170', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'qwertyuiop', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-25T11:22:40.000Z', updated_at: '2026-11-25T11:40:24.000Z', bukti_pembayaran_url: '/uploads/payment-proof-22-1795605855035.png', status_pembayaran: 'lunas' },
  { id: 23, order_code: 'ORD-1795667236695', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'dsdre', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'diproses', created_at: '2026-11-26T04:27:16.000Z', updated_at: '2026-11-26T04:28:59.000Z', bukti_pembayaran_url: '/uploads/payment-proof-23-1795667266870.png', status_pembayaran: 'lunas' },
  { id: 24, order_code: 'ORD-1795670627861', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'bhubgyg', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-26T05:23:47.000Z', updated_at: '2026-11-26T05:25:18.000Z', bukti_pembayaran_url: '/uploads/payment-proof-24-1795670665680.png', status_pembayaran: 'lunas' },
  { id: 25, order_code: 'ORD-1795670868464', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'denjheguyfg', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-26T05:27:48.000Z', updated_at: '2026-11-26T05:28:43.000Z', bukti_pembayaran_url: '/uploads/payment-proof-25-1795670923307.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 26, order_code: 'ORD-1795684253478', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'saya butuh bantuan buat tugas saya tentang menganalisis salah satu kasus psikologis', result_note: 'QWERTYUIO', result_file_url: '/uploads/result-1796569767307.png', total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'selesai', created_at: '2026-11-26T09:10:53.000Z', updated_at: '2026-12-06T15:09:57.000Z', bukti_pembayaran_url: '/uploads/payment-proof-26-1795684292175.jpg', status_pembayaran: 'menunggu_verifikasi' },
  { id: 27, order_code: 'ORD-1795684530803', service_id: 7, buyer_id: 5, seller_id: 3, catatan: 'tugas ini tentang menganalisis kasus psikologis yang ada di indonesia', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-26T09:15:30.000Z', updated_at: '2026-11-26T09:18:53.000Z', bukti_pembayaran_url: '/uploads/payment-proof-27-1795684548654.jpg', status_pembayaran: 'lunas' },
  { id: 28, order_code: 'ORD-1795685369817', service_id: 7, buyer_id: 5, seller_id: 3, catatan: 'qwertyuiop', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-11-26T09:29:29.000Z', updated_at: '2026-11-26T09:31:54.000Z', bukti_pembayaran_url: '/uploads/payment-proof-28-1795685393441.jpeg', status_pembayaran: 'lunas' },
  { id: 29, order_code: 'ORD-1796573229576', service_id: 7, buyer_id: 5, seller_id: 3, catatan: '12345678', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-06T16:07:09.000Z', updated_at: '2026-12-06T16:08:17.000Z', bukti_pembayaran_url: '/uploads/payment-proof-29-1796573297744.jpeg', status_pembayaran: 'menunggu_verifikasi' },
  { id: 30, order_code: 'ORD-1796636046348', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'nbn', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-07T09:34:06.000Z', updated_at: '2026-12-07T09:37:00.000Z', bukti_pembayaran_url: '/uploads/payment-proof-30-1796636076385.png', status_pembayaran: 'lunas' },
  { id: 31, order_code: 'ORD-1796718916042', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'Tugas saya membuat laporan tentang study kasus yang ada dilingkungan kampus tentang pembulyan yang kadang masdfih dianggap remeh oleh pemerintah', result_note: 'ini ya kak tugasnya', result_file_url: '/uploads/result-1796720432746.pdf', total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'selesai', created_at: '2026-12-08T08:35:16.000Z', updated_at: '2026-12-08T09:02:13.000Z', bukti_pembayaran_url: '/uploads/payment-proof-31-1796719478768.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 32, order_code: 'ORD-1796722019998', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: '', result_file_url: '/uploads/result-1796722834864.pdf', total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'selesai', created_at: '2026-12-08T09:27:00.000Z', updated_at: '2026-12-08T09:40:45.000Z', bukti_pembayaran_url: '/uploads/payment-proof-32-1796722081851.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 33, order_code: 'ORD-1796722889612', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-08T09:41:29.000Z', updated_at: '2026-12-08T09:41:48.000Z', bukti_pembayaran_url: '/uploads/payment-proof-33-1796722908588.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 34, order_code: 'ORD-1796990762436', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'tugas saya disuruh membuat laporan tentang tumbuhan mangga', result_note: 'ini ya kak laporannya', result_file_url: '/uploads/result-1796990867645.pdf', total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'selesai', created_at: '2026-12-11T12:06:02.000Z', updated_at: '2026-12-11T12:08:12.000Z', bukti_pembayaran_url: '/uploads/payment-proof-34-1796990788512.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 35, order_code: 'ORD-1796991140788', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'tugas saya disuruh buat laporan perundungan di lingkungan kampus', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-11T12:12:20.000Z', updated_at: '2026-12-11T12:12:40.000Z', bukti_pembayaran_url: '/uploads/payment-proof-35-1796991160560.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 36, order_code: 'ORD-1796991512468', service_id: 7, buyer_id: 3, seller_id: 3, catatan: 'tugas saya ini disuruh buat laporan tentang perundungan di lingkungan kampus', result_note: 'ini ya kak laporannya', result_file_url: '/uploads/result-1796991590959.pdf', total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'selesai', created_at: '2026-12-11T12:18:32.000Z', updated_at: '2026-12-11T12:20:19.000Z', bukti_pembayaran_url: '/uploads/payment-proof-36-1796991530636.png', status_pembayaran: 'menunggu_verifikasi' },
  { id: 37, order_code: 'ORD-1797139459710', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:24:19.000Z', updated_at: '2026-12-13T05:24:19.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 38, order_code: 'ORD-1797140386992', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:39:46.000Z', updated_at: '2026-12-13T05:39:46.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 39, order_code: 'ORD-1797140869461', service_id: 15, buyer_id: 6, seller_id: 5, catatan: 'p', result_note: null, result_file_url: null, total_harga: 25000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:47:49.000Z', updated_at: '2026-12-13T05:47:49.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 40, order_code: 'ORD-1797140947778', service_id: 14, buyer_id: 6, seller_id: 6, catatan: 'p', result_note: null, result_file_url: null, total_harga: 80000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:49:07.000Z', updated_at: '2026-12-13T05:49:07.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 41, order_code: 'ORD-1797141030627', service_id: 13, buyer_id: 6, seller_id: 6, catatan: 'p', result_note: null, result_file_url: null, total_harga: 35000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:50:30.000Z', updated_at: '2026-12-13T05:50:30.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 42, order_code: 'ORD-1797141053300', service_id: 9, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: null, result_file_url: null, total_harga: 105000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:50:53.000Z', updated_at: '2026-12-13T05:50:53.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 43, order_code: 'ORD-1797141075835', service_id: 7, buyer_id: 6, seller_id: 3, catatan: 'p', result_note: null, result_file_url: null, total_harga: 55000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T05:51:15.000Z', updated_at: '2026-12-13T05:51:15.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 44, order_code: 'ORD-1797150615004', service_id: 14, buyer_id: 6, seller_id: 6, catatan: 'j', result_note: null, result_file_url: null, total_harga: 80000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T08:30:15.000Z', updated_at: '2026-12-13T08:30:15.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
  { id: 45, order_code: 'ORD-1797150913779', service_id: 14, buyer_id: 6, seller_id: 6, catatan: 'p', result_note: null, result_file_url: null, total_harga: 80000, metode_pembayaran: 'Midtrans', status: 'menunggu_konfirmasi', created_at: '2026-12-13T08:35:13.000Z', updated_at: '2026-12-13T08:35:13.000Z', bukti_pembayaran_url: null, status_pembayaran: 'belum_bayar' },
];

export const reviews: DummyReview[] = [
  { id: 1, order_id: 3, service_id: 4, buyer_id: 1, seller_id: 1, rating: 5, comment: 'jos', created_at: '2026-11-16T08:57:09.000Z' },
  { id: 2, order_id: 5, service_id: 8, buyer_id: 3, seller_id: 3, rating: 4, comment: 'b aja', created_at: '2026-11-18T15:04:07.000Z' },
  { id: 3, order_id: 6, service_id: 10, buyer_id: 4, seller_id: 4, rating: 5, comment: '', created_at: '2026-11-19T05:03:30.000Z' },
  { id: 4, order_id: 31, service_id: 7, buyer_id: 6, seller_id: 3, rating: 5, comment: 'Sangat rekomen buat yang malas ngerjain tugas', created_at: '2026-12-08T09:03:19.000Z' },
  { id: 5, order_id: 34, service_id: 7, buyer_id: 3, seller_id: 3, rating: 5, comment: 'bagus banget', created_at: '2026-12-11T12:08:36.000Z' },
  { id: 6, order_id: 36, service_id: 7, buyer_id: 3, seller_id: 3, rating: 5, comment: 'rekomen buat yang malas ngerjain tugas', created_at: '2026-12-11T12:20:42.000Z' },
];

export const chatMessages: DummyChatMessage[] = [
  { id: 8, order_id: 29, sender_id: 5, receiver_id: 3, message: 'kak ini bisa dipercepat', file_url: '/uploads/chat-1796573356097.png', file_name: 'Cuplikan layar 2026-09-03 164030.png', file_size: '119.4 KB', is_read: 1, created_at: '2026-12-06T16:09:16.000Z' },
  { id: 10, order_id: 29, sender_id: 3, receiver_id: 5, message: 'bisa banget kak', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-06T16:52:01.000Z' },
  { id: 11, order_id: 29, sender_id: 5, receiver_id: 3, message: 'oke kak', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-06T17:00:24.000Z' },
  { id: 18, order_id: 31, sender_id: 6, receiver_id: 3, message: 'ka ini bisa diselesaikan dalam 1 hari ga', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T08:51:15.000Z' },
  { id: 19, order_id: 31, sender_id: 3, receiver_id: 6, message: 'bisa ka kami usahakan sebisa kami ya', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T08:51:54.000Z' },
  { id: 20, order_id: 31, sender_id: 3, receiver_id: 6, message: 'mohon ditunggu ya ka', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T08:52:21.000Z' },
  { id: 21, order_id: 31, sender_id: 6, receiver_id: 3, message: 'baik ka', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T08:52:32.000Z' },
  { id: 22, order_id: 31, sender_id: 6, receiver_id: 3, message: 'oke kak makasih', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T09:01:35.000Z' },
  { id: 23, order_id: 31, sender_id: 3, receiver_id: 6, message: 'iya kak sama sama', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T09:02:04.000Z' },
  { id: 24, order_id: 32, sender_id: 6, receiver_id: 3, message: 'p', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T09:39:09.000Z' },
  { id: 25, order_id: 32, sender_id: 3, receiver_id: 6, message: 'p', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-08T09:39:39.000Z' },
  { id: 26, order_id: 34, sender_id: 3, receiver_id: 3, message: 'ini jenis mangganya satu varietas atau semua', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-11T12:07:19.000Z' },
  { id: 27, order_id: 36, sender_id: 3, receiver_id: 3, message: 'kak bisa dipercepat', file_url: null, file_name: null, file_size: null, is_read: 1, created_at: '2026-12-11T12:19:16.000Z' },
];

export const withdrawals: DummyWithdrawal[] = [
  { id: 2, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'berhasil', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-16T10:42:34.000Z', updated_at: '2026-11-16T10:42:34.000Z', seller_id: 1, amount: 50000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 5, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'berhasil', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-16T10:56:41.000Z', updated_at: '2026-11-16T10:56:41.000Z', seller_id: 1, amount: 50000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 6, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'pending', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-17T11:03:07.000Z', updated_at: '2026-11-17T11:03:07.000Z', seller_id: 1, amount: 25000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 7, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'pending', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-18T07:28:29.000Z', updated_at: '2026-11-18T07:28:29.000Z', seller_id: 1, amount: 15000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 8, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'pending', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-18T15:05:17.000Z', updated_at: '2026-11-18T15:05:17.000Z', seller_id: 3, amount: 10000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 9, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'pending', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-11-19T05:05:47.000Z', updated_at: '2026-11-19T05:05:47.000Z', seller_id: 4, amount: 35000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
  { id: 10, nominal: 0, biaya_admin: 0, total_diterima: 0, bank_name: '', bank_account_number: '', bank_account_name: '', status: 'pending', reject_reason: null, processed_by: null, processed_at: null, created_at: '2026-12-11T12:22:43.000Z', updated_at: '2026-12-11T12:22:43.000Z', seller_id: 3, amount: 100000, bank_or_ewallet: 'Bank Central Asia (BCA)', account_number: '781299019901', account_name: 'Mahasiswa' },
];

export const platformSettings: DummyPlatformSetting[] = [
  { setting_key: 'auto_confirm_hours', setting_value: '48', updated_by: null, updated_at: '2026-10-15T05:08:58.000Z' },
  { setting_key: 'min_withdrawal', setting_value: '50000', updated_by: null, updated_at: '2026-10-15T05:08:58.000Z' },
  { setting_key: 'platform_fee_percent', setting_value: '14', updated_by: null, updated_at: '2026-11-18T07:00:01.000Z' },
  { setting_key: 'withdrawal_admin_fee', setting_value: '2500', updated_by: null, updated_at: '2026-10-15T05:08:58.000Z' },
];

export const adminActivityLogs: DummyAdminActivityLog[] = [
  { id: 1, admin_id: 1, action: 'UPDATE_PROFILE', target_type: 'users', target_id: 1, keterangan: 'Memperbarui profil / password akun Super Admin.', created_at: '2026-11-18T06:59:45.000Z' },
  { id: 2, admin_id: 1, action: 'UPDATE_SETTINGS', target_type: 'platform_settings', target_id: 1, keterangan: 'Memperbarui pengaturan platform (Fee: 14%, Min Pencairan: Rp 50000)', created_at: '2026-11-18T07:00:01.000Z' },
  { id: 3, admin_id: 1, action: 'UPDATE_PROFILE', target_type: 'users', target_id: 1, keterangan: 'Memperbarui profil / password akun Super Admin.', created_at: '2026-11-18T07:06:02.000Z' },
  { id: 4, admin_id: 1, action: 'UPDATE_PROFILE', target_type: 'users', target_id: 1, keterangan: 'Memperbarui profil / password akun Super Admin.', created_at: '2026-11-18T07:07:30.000Z' },
  { id: 5, admin_id: 1, action: 'UPDATE_AVATAR', target_type: 'users', target_id: 1, keterangan: 'Mengunggah foto profil baru admin.', created_at: '2026-11-18T07:21:46.000Z' },
  { id: 6, admin_id: 1, action: 'UPDATE_PROFILE', target_type: 'users', target_id: 1, keterangan: 'Memperbarui profil / password akun Super Admin.', created_at: '2026-11-18T07:21:49.000Z' },
  { id: 7, admin_id: 1, action: 'UPDATE_SETTINGS', target_type: 'platform_settings', target_id: 1, keterangan: 'Memperbarui pengaturan platform (Fee: 14%, Min Pencairan: Rp 50000)', created_at: '2026-11-18T07:22:13.000Z' },
];

export const aiSearchLogs: DummyAiSearchLog[] = [];

export const nextId = {
  user: () => Math.max(0, ...users.map((u) => u.id)) + 1,
  service: () => Math.max(0, ...services.map((s) => s.id)) + 1,
  order: () => Math.max(0, ...orders.map((o) => o.id)) + 1,
  review: () => Math.max(0, ...reviews.map((r) => r.id)) + 1,
  chat: () => Math.max(0, ...chatMessages.map((c) => c.id)) + 1,
  withdrawal: () => Math.max(0, ...withdrawals.map((w) => w.id)) + 1,
  adminLog: () => Math.max(0, ...adminActivityLogs.map((l) => l.id)) + 1,
  aiLog: () => Math.max(0, ...aiSearchLogs.map((l) => l.id)) + 1,
};

export const findUser = (id: number | string) =>
  users.find((u) => u.id === Number(id)) || null;

export const findCategory = (id: number | string) =>
  categories.find((c) => c.id === Number(id)) || null;

export const findService = (id: number | string) =>
  services.find((s) => s.id === Number(id)) || null;

export const findOrder = (id: number | string) =>
  orders.find((o) => o.id === Number(id)) || null;
