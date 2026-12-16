// Dummy mode: koneksi MySQL dinonaktifkan agar dapat berjalan di Vercel tanpa database.
const pool = {
  query: async () => {
    throw new Error('Database MySQL dinonaktifkan (menggunakan mode dummy in-memory).');
  },
};

export { pool };
export default pool;
