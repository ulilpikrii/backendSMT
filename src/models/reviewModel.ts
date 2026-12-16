import {
  reviews,
  findUser,
  findService,
  nextId,
  DummyReview,
} from '../data/dummyDb';

export const ReviewModel = {
  createReview: async (data: {
    order_id: number;
    service_id: number;
    buyer_id: number;
    seller_id: number;
    rating: number;
    comment?: string;
  }) => {
    const existing = reviews.find((r) => r.order_id === data.order_id);
    if (existing) {
      throw new Error('Pesanan ini sudah pernah diberi ulasan.');
    }

    const newReview: DummyReview = {
      id: nextId.review(),
      order_id: data.order_id,
      service_id: data.service_id,
      buyer_id: data.buyer_id,
      seller_id: data.seller_id,
      rating: data.rating,
      comment: data.comment || '',
      created_at: new Date().toISOString(),
    };
    reviews.push(newReview);

    const serviceReviews = reviews.filter(
      (r) => r.service_id === data.service_id
    );
    const totalReviews = serviceReviews.length;
    const avgRating =
      totalReviews > 0
        ? Math.round(
            (serviceReviews.reduce((sum, r) => sum + r.rating, 0) /
              totalReviews) *
              10
          ) / 10
        : data.rating;

    const srv = findService(data.service_id);
    if (srv) {
      srv.rating = avgRating;
      srv.review_count = totalReviews;
      srv.updated_at = new Date().toISOString();
    }

    const buyer = findUser(data.buyer_id);
    return {
      ...newReview,
      buyer_name: buyer?.nama || 'Pembeli',
      buyer_department: buyer?.jurusan || 'Mahasiswa',
    };
  },

  getByServiceId: async (serviceId: string) => {
    return reviews
      .filter((r) => r.service_id === Number(serviceId))
      .sort((a, b) => {
        const timeDiff =
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        return timeDiff !== 0 ? timeDiff : b.id - a.id;
      })
      .map((r) => {
        const buyer = findUser(r.buyer_id);
        return {
          ...r,
          buyer_name: buyer?.nama || 'Pembeli',
          buyer_department: buyer?.jurusan || 'Mahasiswa',
        };
      });
  },
};
