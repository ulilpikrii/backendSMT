import {
  users,
  orders,
  chatMessages,
  findUser,
  findService,
  nextId,
  DummyChatMessage,
} from '../data/dummyDb';

export const ChatModel = {
  getConversations: async (userId: string, role?: string) => {
    const uid = Number(userId);
    const currentUser = findUser(uid);
    if (currentUser) {
      currentUser.last_active_at = new Date().toISOString();
    }

    const isSeller = role === 'penjual' || role === 'seller';

    const counterpartIds = new Set<number>();
    for (const o of orders) {
      if (isSeller && o.seller_id === uid) counterpartIds.add(o.buyer_id);
      if (!isSeller && o.buyer_id === uid) counterpartIds.add(o.seller_id);
    }
    for (const m of chatMessages) {
      if (m.sender_id === uid) counterpartIds.add(m.receiver_id);
      if (m.receiver_id === uid) counterpartIds.add(m.sender_id);
    }

    const rows = Array.from(counterpartIds)
      .map((cid) => findUser(cid))
      .filter(Boolean)
      .map((u) => {
        const pairOrders = orders
          .filter(
            (o) =>
              (o.buyer_id === uid && o.seller_id === u!.id) ||
              (o.seller_id === uid && o.buyer_id === u!.id)
          )
          .sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          );
        const latestOrder = pairOrders[0] || null;
        const latestService = latestOrder
          ? findService(latestOrder.service_id)
          : null;

        const pairMessages = chatMessages
          .filter(
            (m) =>
              (m.sender_id === uid && m.receiver_id === u!.id) ||
              (m.sender_id === u!.id && m.receiver_id === uid)
          )
          .sort((a, b) => {
            const timeDiff =
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime();
            return timeDiff !== 0 ? timeDiff : b.id - a.id;
          });
        const latestMsg = pairMessages[0] || null;
        const lastMessage = latestMsg
          ? latestMsg.file_name && latestMsg.file_name.trim() !== ''
            ? `[File] ${latestMsg.file_name}`
            : latestMsg.message
          : null;

        const unreadCount = chatMessages.filter(
          (m) => m.sender_id === u!.id && m.receiver_id === uid && m.is_read === 0
        ).length;

        return {
          counterpart_id: u!.id,
          counterpart_name: u!.nama,
          counterpart_department: u!.jurusan,
          is_online: u!.last_active_at ? 1 : 0,
          latest_order_id: latestOrder ? latestOrder.id : null,
          latest_order_code: latestOrder ? latestOrder.order_code : null,
          latest_service_title: latestService ? latestService.judul : null,
          latest_order_total: latestOrder ? latestOrder.total_harga : null,
          latest_order_status: latestOrder ? latestOrder.status : null,
          last_message: lastMessage,
          last_message_at: latestMsg ? latestMsg.created_at : null,
          unread_count: unreadCount,
        };
      })
      .sort((a, b) => {
        const tA = a.last_message_at
          ? new Date(a.last_message_at).getTime()
          : Date.now();
        const tB = b.last_message_at
          ? new Date(b.last_message_at).getTime()
          : Date.now();
        return tB - tA;
      });

    return rows;
  },

  getMessagesBetween: async (userId: string, counterpartId: string) => {
    const uid = Number(userId);
    const cid = Number(counterpartId);

    const currentUser = findUser(uid);
    if (currentUser) {
      currentUser.last_active_at = new Date().toISOString();
    }

    for (const m of chatMessages) {
      if (m.sender_id === cid && m.receiver_id === uid && m.is_read === 0) {
        m.is_read = 1;
      }
    }

    return chatMessages
      .filter(
        (m) =>
          (m.sender_id === uid && m.receiver_id === cid) ||
          (m.sender_id === cid && m.receiver_id === uid)
      )
      .sort((a, b) => {
        const timeDiff =
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        return timeDiff !== 0 ? timeDiff : a.id - b.id;
      })
      .map((m) => ({
        ...m,
        sender_name: findUser(m.sender_id)?.nama || 'Pengguna',
      }));
  },

  sendMessage: async (data: any) => {
    const newMsg: DummyChatMessage = {
      id: nextId.chat(),
      order_id: data.order_id || null,
      sender_id: Number(data.sender_id),
      receiver_id: Number(data.receiver_id),
      message: data.message || '',
      file_url: data.file_url || null,
      file_name: data.file_name || null,
      file_size: data.file_size || null,
      is_read: 0,
      created_at: new Date().toISOString(),
    };
    chatMessages.push(newMsg);

    return {
      ...newMsg,
      sender_name: findUser(newMsg.sender_id)?.nama || 'Pengguna',
    };
  },
};
