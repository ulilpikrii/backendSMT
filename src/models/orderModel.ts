import {
  orders,
  reviews,
  findService,
  findUser,
  findOrder,
  nextId,
  DummyOrder,
} from '../data/dummyDb';

export interface CreateOrderInput {
  service_id: number;
  buyer_id: number;
  catatan?: string;
  total_harga: number;
  metode_pembayaran?: string;
}

export const OrderModel = {
  createOrder: async (data: CreateOrderInput) => {
    const srv = findService(data.service_id);
    if (!srv) {
      throw new Error('Jasa tidak ditemukan');
    }

    const sellerId = srv.seller_id;
    const orderCode = `ORD-${Date.now()}`;
    const now = new Date().toISOString();

    const newOrder: DummyOrder = {
      id: nextId.order(),
      order_code: orderCode,
      service_id: data.service_id,
      buyer_id: data.buyer_id,
      seller_id: sellerId,
      catatan: data.catatan || '',
      result_note: null,
      result_file_url: null,
      total_harga: data.total_harga,
      metode_pembayaran: data.metode_pembayaran || 'QRIS / Transfer',
      status: 'menunggu_konfirmasi',
      created_at: now,
      updated_at: now,
      bukti_pembayaran_url: null,
      status_pembayaran: 'belum_bayar',
    };

    orders.push(newOrder);

    return {
      id: newOrder.id,
      order_code: orderCode,
      seller_id: sellerId,
    };
  },

  savePaymentProof: async (orderId: string | number, proofUrl: string) => {
    const order = findOrder(orderId);
    if (!order) return false;
    order.bukti_pembayaran_url = proofUrl;
    order.status_pembayaran = 'menunggu_verifikasi';
    order.updated_at = new Date().toISOString();
    return true;
  },

  getOrdersByBuyer: async (buyerId: string) => {
    return orders
      .filter((o) => o.buyer_id === Number(buyerId))
      .map((o) => {
        const srv = findService(o.service_id);
        const seller = findUser(o.seller_id);
        if (!srv || !seller) return null;
        const rev = reviews.find((r) => r.order_id === o.id);
        return {
          ...o,
          judul_jasa: srv.judul,
          nama_paket: srv.nama_paket,
          waktu_pengerjaan: srv.waktu_pengerjaan,
          banner_url: srv.banner_url,
          nama_penjual: seller.nama,
          has_review: rev ? 1 : 0,
          review_rating: rev ? rev.rating : null,
        };
      })
      .filter(Boolean)
      .sort(
        (a: any, b: any) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  },

  getOrdersBySeller: async (sellerId: string) => {
    return orders
      .filter((o) => o.seller_id === Number(sellerId))
      .map((o) => {
        const srv = findService(o.service_id);
        const buyer = findUser(o.buyer_id);
        if (!srv || !buyer) return null;
        return {
          ...o,
          judul_jasa: srv.judul,
          nama_paket: srv.nama_paket,
          waktu_pengerjaan: srv.waktu_pengerjaan,
          nama_pembeli: buyer.nama,
          jurusan_pembeli: buyer.jurusan,
        };
      })
      .filter(Boolean)
      .sort(
        (a: any, b: any) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  },

  updateOrderStatus: async (id: string | number, status: string) => {
    const order = findOrder(id);
    if (!order) return false;
    order.status = status;
    order.updated_at = new Date().toISOString();
    return true;
  },

  deliverOrder: async (
    id: string | number,
    resultNote: string,
    resultFileUrl: string | null
  ) => {
    const order = findOrder(id);
    if (!order) return false;
    order.status = 'menunggu_review';
    order.result_note = resultNote;
    order.result_file_url = resultFileUrl;
    order.updated_at = new Date().toISOString();
    return true;
  },
};
