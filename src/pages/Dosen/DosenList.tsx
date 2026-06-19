import { useEffect, useState } from 'react';
import { getDosen } from '@/services/api';
import type { DosenType } from '@/types/Dosen';

export default function DosenList() {
  const [data, setData] = useState<DosenType[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getDosen(search)
      .then((res) => {
        const responseData = res.data;

        // PERBAIKAN 1: Cek struktur response backend
        if (Array.isArray(responseData)) {
          setData(responseData);
        } else if (Array.isArray(responseData.data)) {
          setData(responseData.data);
        } else {
          console.error("Format data dosen tidak dikenali:", responseData);
          setData([]); // Amankan dengan mengosongkan state jika bukan array
        }
      })
      .catch((error) => {
        console.error(error);
        alert('Gagal mengambil data dosen');
      });
  }, [search]);

  // PERBAIKAN 2: Pastikan data selalu berupa array sebelum dieksekusi ke bawah
  const safeData = Array.isArray(data) ? data : [];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <input
          type="text"
          placeholder="Cari dosen..."
          className="border px-3 py-2 rounded w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto rounded-lg shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3 border">NIDN</th>
              <th className="px-4 py-3 border">Nama</th>
              <th className="px-4 py-3 border">Email</th>
              <th className="px-4 py-3 border">No HP</th>
              <th className="px-4 py-3 border">Program Studi</th>
            </tr>
          </thead>

          <tbody>
            {/* PERBAIKAN 3: Gunakan safeData dengan optional chaining */}
            {safeData?.map((dosen) => (
              <tr key={dosen.nidn} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{dosen.nidn}</td>
                <td className="px-4 py-2 border">{dosen.nama}</td>
                <td className="px-4 py-2 border">{dosen.email}</td>
                <td className="px-4 py-2 border">{dosen.noHp}</td>
                <td className="px-4 py-2 border">{dosen.programStudi}</td>
              </tr>
            ))}

            {safeData?.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Tidak ada data dosen
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
