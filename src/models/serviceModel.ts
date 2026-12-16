import {
  services,
  orders,
  findUser,
  findCategory,
  findService,
  nextId,
  DummyService,
} from '../data/dummyDb';

export interface CreateServiceInput {
  seller_id: number;
  category_id: number;
  judul: string;
  deskripsi: string;
  harga: number;
  nama_paket: string;
  waktu_pengerjaan: number;
  jumlah_revisi: number;
  banner_url?: string | null;
  status?: string;
}

export interface UpdateServiceInput {
  category_id?: number;
  judul?: string;
  deskripsi?: string;
  harga?: number;
  nama_paket?: string;
  waktu_pengerjaan?: number;
  jumlah_revisi?: number;
  banner_url?: string | null;
  status?: string;
}

export const ServiceModel = {
  getPendingServices: async () => {
    return services
      .filter((s) => s.status === 'ditinjau')
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .map((s) => {
        const seller = findUser(s.seller_id);
        const cat = findCategory(s.category_id);
        return {
          ...s,
          nama_kategori: cat?.nama || null,
          nama_penjual: seller?.nama || 'Penjual',
          universitas_penjual: seller?.universitas || null,
          jurusan_penjual: seller?.jurusan || null,
          foto_penjual: seller?.foto_url || null,
        };
      });
  },

  getModerationSummary: async () => {
    return {
      total_aktif: services.filter((s) => s.status === 'aktif').length,
      total_ditinjau: services.filter((s) => s.status === 'ditinjau').length,
      total_ditolak: services.filter((s) => s.status === 'ditolak').length,
    };
  },

  getAllActiveServices: async () => {
    return services
      .filter((s) => s.status === 'aktif')
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .map((s) => {
        const seller = findUser(s.seller_id);
        const cat = findCategory(s.category_id);
        return {
          id: s.id,
          category_id: s.category_id,
          judul: s.judul,
          harga: s.harga,
          rating: s.rating,
          review_count: s.review_count,
          banner_url: s.banner_url,
          nama_kategori: cat?.nama || null,
          nama_penjual: seller?.nama || 'Penjual',
          jurusan_penjual: seller?.jurusan || null,
          foto_penjual: seller?.foto_url || null,
          is_seller_online: seller?.last_active_at ? 1 : 0,
        };
      });
  },

  getServicesBySellerId: async (sellerId: number) => {
    return services
      .filter((s) => s.seller_id === sellerId)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .map((s) => {
        const seller = findUser(s.seller_id);
        const cat = findCategory(s.category_id);
        const salesCount = orders.filter(
          (o) => o.service_id === s.id && o.status === 'selesai'
        ).length;
        return {
          ...s,
          nama_kategori: cat?.nama || null,
          nama_penjual: seller?.nama || 'Penjual',
          jurusan_penjual: seller?.jurusan || null,
          sales_count: salesCount,
        };
      });
  },

  getServiceById: async (id: string) => {
    const s = findService(id);
    if (!s) return null;
    const seller = findUser(s.seller_id);
    const cat = findCategory(s.category_id);
    return {
      ...s,
      nama_kategori: cat?.nama || null,
      nama_penjual: seller?.nama || 'Penjual',
      jurusan_penjual: seller?.jurusan || null,
      foto_penjual: seller?.foto_url || null,
    };
  },

  createService: async (data: CreateServiceInput) => {
    const now = new Date().toISOString();
    const newItem: DummyService = {
      id: nextId.service(),
      seller_id: data.seller_id,
      category_id: data.category_id,
      judul: data.judul,
      deskripsi: data.deskripsi,
      harga: data.harga,
      nama_paket: data.nama_paket,
      waktu_pengerjaan: data.waktu_pengerjaan,
      jumlah_revisi: data.jumlah_revisi,
      banner_url: data.banner_url || null,
      status: data.status || 'aktif',
      reject_reason: null,
      reviewed_by: null,
      reviewed_at: null,
      rating: 0,
      review_count: 0,
      jumlah_terjual: 0,
      created_at: now,
      updated_at: now,
    };
    services.push(newItem);
    return newItem.id;
  },

  updateService: async (id: string, data: UpdateServiceInput) => {
    const existing = findService(id);
    if (!existing) return null;

    if (data.category_id !== undefined)
      existing.category_id = Number(data.category_id);
    if (data.judul !== undefined) existing.judul = data.judul;
    if (data.deskripsi !== undefined) existing.deskripsi = data.deskripsi;
    if (data.harga !== undefined) existing.harga = Number(data.harga);
    if (data.nama_paket !== undefined) existing.nama_paket = data.nama_paket;
    if (data.waktu_pengerjaan !== undefined)
      existing.waktu_pengerjaan = Number(data.waktu_pengerjaan);
    if (data.jumlah_revisi !== undefined)
      existing.jumlah_revisi = Number(data.jumlah_revisi);
    if (data.banner_url !== undefined) existing.banner_url = data.banner_url;
    if (data.status !== undefined) existing.status = data.status;
    existing.updated_at = new Date().toISOString();

    return ServiceModel.getServiceById(id);
  },

  updateServiceStatus: async (id: string, status: string) => {
    const existing = findService(id);
    if (!existing) return false;
    existing.status = status;
    existing.updated_at = new Date().toISOString();
    return true;
  },

  deleteService: async (id: string) => {
    const idx = services.findIndex((s) => s.id === Number(id));
    if (idx === -1) return false;

    const hasOrders = orders.some((o) => o.service_id === Number(id));
    if (hasOrders) {
      throw new Error('HAS_ORDERS');
    }

    services.splice(idx, 1);
    return true;
  },
};
