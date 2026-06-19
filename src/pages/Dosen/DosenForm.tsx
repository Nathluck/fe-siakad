import { useEffect, useState } from 'react';
import { createDosen, getDosenByNidn, updateDosen } from '@/services/api';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import type { DosenType } from '@/types/Dosen';

// const initialForm: DosenType = {
//  nidn: '',
//  nama: '',
//  email: '',
//  noHp: '',
//  programStudi: '',
//};

export default function DosenForm() {
  const navigate = useNavigate();
  const { nidn } = useParams();
  const isEdit = !!nidn;

  const [form, setForm] = useState<DosenType>({
    nidn: '',
    nama: '',
    email: '',
    noHp: '',
    programStudi: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit && nidn) {
      getDosenByNidn(nidn).then((res) => {
        setForm(res.data);
      });
    }
  }, [isEdit, nidn]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    } as DosenType));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      setError('');
      if (isEdit && nidn) {
        await updateDosen(nidn, form);
      } else {
        await createDosen(form);
      }
      navigate('/dosen');
    } catch (err: unknown) {
      if (axios.isAxiosError<{ message?: string[] | string }>(err)) {
        const message = err.response?.data?.message;

        setError(
          Array.isArray(message)
            ? message[0] || 'Terjadi kesalahan'
            : message || 'Terjadi kesalahan'
        );
      } else {
        setError('Terjadi kesalahan');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white p-8 rounded shadow mt-6">
      <h1 className="text-2xl font-bold mb-6">
        {isEdit ? 'Edit Dosen' : 'Tambah Dosen'}
      </h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">NIDN</label>
          <input
            name="nidn"
            type="text"
            value={form.nidn}
            onChange={handleChange}
            required
            disabled={isEdit}
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Nama</label>
          <input
            name="nama"
            type="text"
            value={form.nama}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">No HP</label>
          <input
            name="noHp"
            type="text"
            value={form.noHp}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Program Studi</label>
          <input
            name="programStudi"
            type="text"
            value={form.programStudi}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <div className="md:col-span-2 flex justify-between mt-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded"
            disabled={loading}
          >
            {loading ? 'Menyimpan...' : 'Simpan'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dosen')}
            className="text-sm text-gray-500 hover:underline"
          >
            Batal / Kembali
          </button>
        </div>
      </form>
    </div>
  );
}
