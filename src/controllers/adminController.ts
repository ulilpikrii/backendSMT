import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import {
  users,
  orders,
  services,
  chatMessages,
  platformSettings,
  adminActivityLogs,
  aiSearchLogs,
  findUser,
  findService,
  findOrder,
  nextId,
} from '../data/dummyDb';

// 1. Statistik Dashboard
export const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const totalUsers = users.filter((u) => u.role === 'mahasiswa').length;
    const totalTransactions = orders.length;
    const pendingKtm = users.filter((u) => u.ktm_status === 'menunggu_verifikasi').length;

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalTransactions,
        pendingKtm,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Fitur Verifikasi KTM
export const verifyKtm = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { status, reject_reason } = req.body;

  try {
    const user = findUser(Array.isArray(id) ? id[0] : id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    if (status === 'disetujui') {
      user.ktm_status = 'disetujui';
      user.is_verified = 1;
      user.is_seller = 1;
      user.ktm_reject_reason = null;
      user.updated_at = new Date().toISOString();
      res.status(200).json({
        success: true,
        message: 'KTM disetujui. Akun ini sekarang adalah Penyedia Jasa.',
      });
    } else if (status === 'ditolak') {
      user.ktm_status = 'ditolak';
      user.ktm_reject_reason = reject_reason || null;
      user.is_verified = 0;
      user.is_seller = 0;
      user.updated_at = new Date().toISOString();
      res.status(200).json({
        success: true,
        message: 'KTM ditolak. Alasan telah dikirim ke pengguna.',
      });
    } else {
      res.status(400).json({ success: false, message: 'Status tidak valid.' });
    }
  } catch (error) {
    next(error);
  }
};

// 3. Fitur Verifikasi & Pemantauan Log AI
export const getAiLogs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = [...aiSearchLogs]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 50)
      .map((a) => {
        const u = a.user_id ? findUser(a.user_id) : null;
        return {
          id: a.id,
          query_pencarian: a.query_pencarian,
          respon_ai: a.respon_ai,
          created_at: a.created_at,
          nama: u?.nama || null,
          email: u?.email || null,
        };
      });

    res.status(200).json({
      success: true,
      data: logs,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Menarik Data Mahasiswa untuk User Management
export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mahasiswaUsers = users.filter((u) => u.role === 'mahasiswa');
    res.status(200).json({ success: true, data: mahasiswaUsers });
  } catch (error) {
    next(error);
  }
};

// 5. Mengambil Data Transaksi
export const getTransactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mappedOrders = [...orders]
      .sort((a, b) => b.id - a.id)
      .map((o) => {
        const buyer = findUser(o.buyer_id);
        const seller = findUser(o.seller_id);
        const srv = findService(o.service_id);
        return {
          ...o,
          buyer_name: buyer?.nama || null,
          seller_name: seller?.nama || null,
          service_title: srv?.judul || null,
          service_price: srv?.harga || null,
        };
      });
    res.status(200).json({ success: true, data: mappedOrders });
  } catch (error) {
    next(error);
  }
};

// 6. Mengambil Data Pengajuan Jasa untuk Moderasi
export const getPendingServices = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pending = services.filter((s) => s.status === 'ditinjau');
    res.status(200).json({ success: true, data: pending });
  } catch (error) {
    next(error);
  }
};

// 7. Mengambil Profil Admin, Pengaturan Platform & Log Aktivitas Admin
export const getSettingsAndLogs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const adminUser = users.find((u) => u.role === 'admin') || null;
    const admin = adminUser
      ? {
          id: adminUser.id,
          nama: adminUser.nama,
          email: adminUser.email,
          no_hp: adminUser.no_hp,
          avatar_url: adminUser.avatar_url,
          role: adminUser.role,
        }
      : null;

    const logs = [...adminActivityLogs]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10);

    res.status(200).json({
      success: true,
      data: {
        admin,
        settings: platformSettings,
        logs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 8. Menyimpan Pengaturan Platform
export const updatePlatformSettings = async (req: Request, res: Response, next: NextFunction) => {
  const { platform_fee, min_withdrawal } = req.body;
  try {
    const now = new Date().toISOString();
    if (platform_fee !== undefined) {
      const item = platformSettings.find((s) => s.setting_key === 'platform_fee_percent');
      if (item) {
        item.setting_value = String(platform_fee);
        item.updated_at = now;
      }
    }
    if (min_withdrawal !== undefined) {
      const item = platformSettings.find((s) => s.setting_key === 'min_withdrawal');
      if (item) {
        item.setting_value = String(min_withdrawal);
        item.updated_at = now;
      }
    }

    adminActivityLogs.push({
      id: nextId.adminLog(),
      admin_id: 1,
      action: 'UPDATE_SETTINGS',
      target_type: 'platform_settings',
      target_id: 1,
      keterangan: `Memperbarui pengaturan platform (Fee: ${platform_fee}%, Min Pencairan: Rp ${min_withdrawal})`,
      created_at: now,
    });

    res.status(200).json({ success: true, message: 'Pengaturan platform berhasil disimpan!' });
  } catch (error) {
    next(error);
  }
};

// 9. Edit Profil & Ubah Password Admin
export const updateAdminProfile = async (req: Request, res: Response, next: NextFunction) => {
  const { nama, email, no_hp, avatar_url, new_password } = req.body;
  const adminId = 1;

  try {
    const admin = findUser(adminId);
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin tidak ditemukan.' });
    }

    if (new_password && new_password.trim() !== '') {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
      if (!passwordRegex.test(new_password)) {
        res.status(400).json({
          success: false,
          message:
            'Password baru harus minimal 8 karakter serta mengandung kombinasi huruf kapital, huruf kecil, angka, dan simbol!',
        });
        return;
      }
      admin.password = await bcrypt.hash(new_password, 10);
    }

    if (nama !== undefined) admin.nama = nama;
    if (email !== undefined) admin.email = email;
    admin.no_hp = no_hp || null;
    if (avatar_url) admin.avatar_url = avatar_url;
    admin.updated_at = new Date().toISOString();

    adminActivityLogs.push({
      id: nextId.adminLog(),
      admin_id: adminId,
      action: 'UPDATE_PROFILE',
      target_type: 'users',
      target_id: adminId,
      keterangan: 'Memperbarui profil / password akun Super Admin.',
      created_at: new Date().toISOString(),
    });

    res.status(200).json({ success: true, message: 'Profil admin berhasil diperbarui!' });
  } catch (error) {
    console.error('Detail Error Update Profile:', error);
    next(error);
  }
};

// 10. Upload Foto Profil Admin
export const uploadAdminAvatar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File foto tidak ditemukan.' });
    }

    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    const admin = users.find((u) => u.role === 'admin');
    if (admin) {
      admin.avatar_url = base64Image;
      admin.updated_at = new Date().toISOString();
    }

    adminActivityLogs.push({
      id: nextId.adminLog(),
      admin_id: 1,
      action: 'UPDATE_AVATAR',
      target_type: 'users',
      target_id: 1,
      keterangan: 'Mengunggah foto profil baru admin.',
      created_at: new Date().toISOString(),
    });

    res.status(200).json({
      success: true,
      url: base64Image,
      message: 'Foto profil berhasil diunggah!',
    });
  } catch (error) {
    console.error('Detail Error Upload Avatar:', error);
    next(error);
  }
};

// Mengambil SEMUA Data Jasa untuk Dashboard & Moderasi Jasa
export const getAllServicesAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mapped = [...services]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .map((s) => ({
        ...s,
        seller_name: findUser(s.seller_id)?.nama || null,
      }));
    res.status(200).json({ success: true, data: mapped });
  } catch (error) {
    next(error);
  }
};

// 11. Eksekusi Setujui / Tolak Jasa
export const moderateService = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const srv = findService(Array.isArray(id) ? id[0] : id);
    if (srv) {
      srv.status = status;
      srv.updated_at = new Date().toISOString();
    }
    res.status(200).json({ success: true, message: 'Status jasa diperbarui' });
  } catch (error) {
    next(error);
  }
};

// Verifikasi Bukti Pembayaran
export const verifyTransactionPayment = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const order = findOrder(Array.isArray(id) ? id[0] : id);
    if (status === 'lunas') {
      if (order) {
        order.status_pembayaran = 'lunas';
        order.status = 'menunggu_konfirmasi';
        order.updated_at = new Date().toISOString();
      }
      res.status(200).json({
        success: true,
        message: 'Pembayaran diverifikasi lunas dan diteruskan ke penjual.',
      });
    } else if (status === 'ditolak') {
      if (order) {
        order.status_pembayaran = 'ditolak';
        order.updated_at = new Date().toISOString();
      }
      res.status(200).json({
        success: true,
        message: 'Bukti pembayaran ditolak.',
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Status tidak valid. Gunakan 'lunas' atau 'ditolak'.",
      });
    }
  } catch (error) {
    next(error);
  }
};

// Ambil Log Percakapan Pembeli & Penjual berdasarkan ID Transaksi
export const getTransactionChatLogs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = Number(req.params.id);
    if (!orderId) {
      return res.status(400).json({ success: false, message: 'ID transaksi tidak valid' });
    }

    const order = findOrder(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    }

    const buyer = findUser(order.buyer_id);
    const seller = findUser(order.seller_id);

    const messages = chatMessages
      .filter(
        (m) =>
          m.order_id === orderId ||
          (m.sender_id === order.buyer_id && m.receiver_id === order.seller_id) ||
          (m.sender_id === order.seller_id && m.receiver_id === order.buyer_id)
      )
      .sort((a, b) => {
        const timeDiff = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        return timeDiff !== 0 ? timeDiff : a.id - b.id;
      })
      .map((m) => ({
        id: m.id,
        order_id: m.order_id,
        sender_id: m.sender_id,
        receiver_id: m.receiver_id,
        message: m.message,
        file_url: m.file_url,
        file_name: m.file_name,
        created_at: m.created_at,
        sender_name: findUser(m.sender_id)?.nama || null,
      }));

    return res.status(200).json({
      success: true,
      order: {
        id: order.id,
        buyer_id: order.buyer_id,
        seller_id: order.seller_id,
        buyer_name: buyer?.nama || null,
        seller_name: seller?.nama || null,
      },
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};
