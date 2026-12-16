import {
  users,
  services,
  findUser,
  findCategory,
  findService,
  saveBase64ToMemory,
} from '../data/dummyDb';

export const UserModel = {
  findByEmail: async (email: string) => {
    const normalized = String(email || '').trim().toLowerCase();
    return users.find((u) => u.email.toLowerCase() === normalized) || null;
  },

  getAllUsersForAdmin: async () => {
    const mapped = [...users]
      .sort((a, b) => b.id - a.id)
      .map((u) => ({
        id: u.id,
        nama: u.nama,
        email: u.email,
        no_hp: u.no_hp || '',
        universitas: u.universitas || '',
        jurusan: u.jurusan || '',
        nim: u.nim || '',
        ipk: u.ipk || '',
        bio: u.bio || '',
        keahlian: u.keahlian || '',
        foto_url: u.foto_url || '',
        role: u.role || 'mahasiswa',
        ktm_url: u.ktm_url || '',
        status_verifikasi: u.status_verifikasi || 'pending',
        catatan_verifikasi: u.catatan_verifikasi || '',
        ktm_uploaded_at: u.ktm_uploaded_at,
        total_services: services.filter((s) => s.seller_id === u.id).length,
      }));

    const totalUsers = mapped.length;
    const verifiedUsers = mapped.filter(
      (u) => u.status_verifikasi === 'terverifikasi'
    ).length;
    const pendingKtmUsers = mapped.filter(
      (u) => u.status_verifikasi === 'pending'
    ).length;

    return {
      summary: {
        total_users: totalUsers,
        verified_users: verifiedUsers,
        pending_ktm_users: pendingKtmUsers,
      },
      users: mapped,
    };
  },

  getUserProfileById: async (userId: number) => {
    const user = findUser(userId);
    if (!user) return null;

    return {
      id: user.id,
      nama: user.nama || '',
      email: user.email || '',
      no_hp: user.no_hp || '',
      universitas: user.universitas || '',
      jurusan: user.jurusan || '',
      nim: user.nim || '',
      ipk: user.ipk || '',
      bio: user.bio || '',
      keahlian: user.keahlian || '',
      foto_url: user.foto_url || '',
      role: user.role || 'mahasiswa',
      ktm_url: user.ktm_url || '',
      status_verifikasi: user.status_verifikasi || 'pending',
      catatan_verifikasi: user.catatan_verifikasi || '',
      ktm_uploaded_at: user.ktm_uploaded_at || null,
    };
  },

  updateUserProfile: async (
    userId: number,
    payload: {
      nama?: string;
      email?: string;
      no_hp?: string;
      universitas?: string;
      jurusan?: string;
      nim?: string;
      ipk?: string;
      bio?: string;
      keahlian?: string;
      foto_base64?: string;
      ktm_base64?: string;
      role?: string;
      status_verifikasi?: string;
      catatan_verifikasi?: string;
    }
  ) => {
    const current = findUser(userId);
    if (!current) return null;

    current.nama = payload.nama?.trim() || current.nama;
    current.email = payload.email?.trim() || current.email;
    if (payload.no_hp !== undefined) current.no_hp = payload.no_hp.trim();
    if (payload.universitas !== undefined)
      current.universitas = payload.universitas.trim();
    if (payload.jurusan !== undefined)
      current.jurusan = payload.jurusan.trim();
    if (payload.nim !== undefined) current.nim = payload.nim.trim();
    if (payload.ipk !== undefined) current.ipk = payload.ipk.trim();
    if (payload.bio !== undefined) current.bio = payload.bio.trim();
    if (payload.keahlian !== undefined)
      current.keahlian = payload.keahlian.trim();
    if (payload.role !== undefined) current.role = payload.role.trim();

    const savedAvatarUrl = saveBase64ToMemory(
      'avatars',
      `avatar_${userId}`,
      payload.foto_base64
    );
    if (savedAvatarUrl) {
      current.foto_url = savedAvatarUrl;
    }

    const savedKtmUrl = saveBase64ToMemory(
      'ktm',
      `ktm_${userId}`,
      payload.ktm_base64
    );
    if (savedKtmUrl) {
      current.ktm_url = savedKtmUrl;
      current.ktm_uploaded_at = new Date().toISOString();
    }

    if (payload.status_verifikasi !== undefined) {
      current.status_verifikasi = payload.status_verifikasi.trim();
    } else if (savedKtmUrl) {
      current.status_verifikasi = 'pending';
    }

    if (payload.catatan_verifikasi !== undefined) {
      current.catatan_verifikasi = payload.catatan_verifikasi.trim();
    }

    current.updated_at = new Date().toISOString();

    return UserModel.getUserProfileById(userId);
  },

  verifyUserKtm: async (
    userId: number,
    payload: {
      status_verifikasi: string;
      catatan_verifikasi?: string;
      role?: string;
      nama?: string;
      universitas?: string;
      jurusan?: string;
      no_hp?: string;
    }
  ) => {
    return UserModel.updateUserProfile(userId, payload);
  },

  getPublicSellerProfile: async (sellerId: number) => {
    const user = findUser(sellerId);
    if (!user) return null;

    const sellerServices = services
      .filter((s) => s.seller_id === sellerId && s.status === 'aktif')
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .map((s) => ({
        id: s.id,
        seller_id: s.seller_id,
        category_id: s.category_id,
        judul: s.judul,
        deskripsi: s.deskripsi,
        harga: s.harga,
        nama_paket: s.nama_paket,
        waktu_pengerjaan: s.waktu_pengerjaan,
        jumlah_revisi: s.jumlah_revisi,
        rating: s.rating,
        review_count: s.review_count,
        banner_url: s.banner_url,
        status: s.status,
        nama_kategori: findCategory(s.category_id)?.nama || null,
      }));

    return {
      seller: {
        id: user.id,
        nama: user.nama || '-',
        email: user.email || '',
        universitas: user.universitas || '-',
        jurusan: user.jurusan || '-',
        nim: user.nim || '-',
        ipk: user.ipk || '-',
        bio: user.bio || '-',
        keahlian: user.keahlian || '',
        foto_url: user.foto_url || '',
        status_verifikasi: user.status_verifikasi || 'pending',
      },
      services: sellerServices,
    };
  },

  getPublicSellerProfileByServiceId: async (serviceId: string) => {
    const srv = findService(serviceId);
    if (!srv?.seller_id) return null;
    return UserModel.getPublicSellerProfile(Number(srv.seller_id));
  },
};
