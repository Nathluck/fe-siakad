import { useEffect, useState } from 'react';
import { getMatakuliah } from '@/services/api';
import type { MataKuliahType } from '@/types/matakuliah';

export default function MataKuliahList() {
  const [data, setData] = useState<MataKuliahType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    getMatakuliah()
      .then((res) => {
        const responseData = res.data;

        // PERBAIKAN 1: Cek struktur response backend
        if (Array.isArray(responseData)) {
          setData(responseData);
        } else if (Array.isArray(responseData.data)) {
          setData(responseData.data);
        } else {
          console.error("Format data mata kuliah tidak dikenali:", responseData);
          setData([]);
        }
      })
      .catch((err) => {
        console.error(err);
        alert('Gagal mengambil data mata kuliah');
      });
  }, []);

  // PERBAIKAN 2: Gunakan safe array sebelum di-slice
  const safeData = Array.isArray(data) ? data : [];

  const totalPages = Math.ceil(safeData.length / itemsPerPage);
  const pageData = safeData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full">
      <div className="overflow-x-auto rounded-lg shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3 border">Kode</th>
              <th className="px-4 py-3 border">Nama</th>
              <th className="px-4 py-3 border">SKS</th>
              <th className="px-4 py-3 border">Semester</th>
              <th className="px-4 py-3 border">Jurusan</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {/* PERBAIKAN 3: Ditambahkan optional chaining (?.) */}
            {pageData?.map((mtk) => (
              <tr key={mtk.kode} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{mtk.kode}</td>
                <td className="px-4 py-2 border">{mtk.nama}</td>
                <td className="px-4 py-2 border text-center">{mtk.sks}</td>
                <td className="px-4 py-2 border text-center">{mtk.semester}</td>
                <td className="px-4 py-2 border">{mtk.jurusan}</td>
              </tr>
            ))}
            {pageData?.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Tidak ada data mata kuliah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded ${
              currentPage === i + 1
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-800 border'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
