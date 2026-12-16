import {
  withdrawals,
  orders,
  findUser,
  findService,
  nextId,
  DummyWithdrawal,
} from '../data/dummyDb';

export const WalletModel = {
  getAllWithdrawalsForAdmin: async () => {
    return [...withdrawals]
      .sort((a, b) => b.id - a.id)
      .map((w) => {
        const seller = findUser(w.seller_id);
        return {
          id: w.id,
          trx_code: `#WD-${String(w.id).padStart(4, '0')}`,
          seller_id: w.seller_id,
          nama_penjual: seller?.nama || null,
          email_penjual: seller?.email || null,
          amount: w.amount,
          bank_or_ewallet: w.bank_or_ewallet,
          account_number: w.account_number,
          account_name: w.account_name,
          description: `Pencairan Saldo ${w.bank_or_ewallet} (a.n ${w.account_name})`,
          status: w.status,
          created_at: w.created_at,
        };
      });
  },

  updateWithdrawalStatus: async (id: string, status: string) => {
    const wd = withdrawals.find((w) => w.id === Number(id));
    if (!wd) return false;
    wd.status = status;
    wd.updated_at = new Date().toISOString();
    return true;
  },

  getSellerWalletSummary: async (sellerId: string) => {
    const sid = Number(sellerId);

    const completedSellerOrders = orders.filter(
      (o) => o.seller_id === sid && o.status === 'selesai'
    );
    const pendingSellerOrders = orders.filter(
      (o) =>
        o.seller_id === sid &&
        ['menunggu', 'diproses', 'menunggu_review', 'revisi'].includes(o.status)
    );

    const totalEarned = completedSellerOrders.reduce(
      (sum, o) => sum + Number(o.total_harga || 0),
      0
    );
    const pendingBalance = pendingSellerOrders.reduce(
      (sum, o) => sum + Number(o.total_harga || 0),
      0
    );

    const totalWithdrawn = withdrawals
      .filter((w) => w.seller_id === sid && w.status !== 'ditolak')
      .reduce((sum, w) => sum + Number(w.amount || 0), 0);

    const availableBalance = Math.max(0, totalEarned - totalWithdrawn);

    const withdrawHistory = withdrawals
      .filter((w) => w.seller_id === sid)
      .sort((a, b) => b.id - a.id)
      .map((w) => ({
        id: w.id,
        reference_code: `WD-${String(w.id).padStart(5, '0')}`,
        title: `Penarikan ke ${w.bank_or_ewallet}`,
        counterpart_name: `${w.account_number} a.n. ${w.account_name}`,
        amount: w.amount,
        created_at: w.created_at,
        type: 'withdraw',
        status: w.status,
      }));

    const incomeHistory = [...completedSellerOrders]
      .sort((a, b) => b.id - a.id)
      .map((o) => {
        const srv = findService(o.service_id);
        const buyer = findUser(o.buyer_id);
        return {
          id: o.id,
          reference_code: `#ORD-${o.id}`,
          title: srv?.judul || 'Pesanan Jasa',
          counterpart_name: buyer?.nama || 'Pembeli',
          amount: o.total_harga,
          created_at: o.created_at,
          type: 'income',
          status: 'selesai',
        };
      });

    const transactions = [...incomeHistory, ...withdrawHistory].sort(
      (a, b) =>
        new Date(b.created_at || 0).getTime() -
        new Date(a.created_at || 0).getTime()
    );

    return {
      available_balance: availableBalance,
      pending_balance: pendingBalance,
      total_earned: totalEarned,
      total_withdrawn: totalWithdrawn,
      completed_orders: completedSellerOrders.length,
      active_orders: pendingSellerOrders.length,
      transactions,
    };
  },

  requestWithdraw: async (data: {
    seller_id: number;
    amount: number;
    bank_or_ewallet: string;
    account_number: string;
    account_name: string;
  }) => {
    const summary = await WalletModel.getSellerWalletSummary(
      String(data.seller_id)
    );
    if (data.amount <= 0) {
      throw new Error('Nominal penarikan harus lebih dari Rp 0');
    }
    if (data.amount > summary.available_balance) {
      throw new Error('Saldo tersedia tidak mencukupi untuk penarikan ini');
    }

    const now = new Date().toISOString();
    const newWd: DummyWithdrawal = {
      id: nextId.withdrawal(),
      nominal: data.amount,
      biaya_admin: 0,
      total_diterima: data.amount,
      bank_name: data.bank_or_ewallet,
      bank_account_number: data.account_number,
      bank_account_name: data.account_name,
      status: 'pending',
      reject_reason: null,
      processed_by: null,
      processed_at: null,
      created_at: now,
      updated_at: now,
      seller_id: data.seller_id,
      amount: data.amount,
      bank_or_ewallet: data.bank_or_ewallet,
      account_number: data.account_number,
      account_name: data.account_name,
    };
    withdrawals.push(newWd);
    return newWd;
  },
};
