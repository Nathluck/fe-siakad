import axios from 'axios';
import type { MahasiswaType } from '@/types/mahasiswa';
import type { MataKuliahType } from '@/types/matakuliah';
import type { DosenType } from '@/types/Dosen';

export type ApiListResponse<T> = T[] | { data: T[] };

// Ambil URL backend dari .env
export const api = axios.create({
  baseURL: import.meta.env.VITE_BE_SIAKAD_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ====================
// MAHASISWA ENDPOINT
// ====================

export const getMahasiswa = () =>
  api.get<ApiListResponse<MahasiswaType>>('/mahasiswa');

export const getMahasiswaByNim = (nim: string) =>
  api.get<MahasiswaType>(`/mahasiswa/${nim}`);

export const createMahasiswa = (data: MahasiswaType) =>
  api.post('/mahasiswa', data);

export const updateMahasiswa = (
  nim: string,
  data: MahasiswaType,
) => api.put(`/mahasiswa/${nim}`, data);

export const deleteMahasiswa = (nim: string) =>
  api.delete(`/mahasiswa/${nim}`);

// ====================
// MATA KULIAH ENDPOINT
// ====================

export const getMatakuliah = () =>
  api.get<ApiListResponse<MataKuliahType>>('/matakuliah');

export const getMatakuliahByKode = (kode: string) =>
  api.get<MataKuliahType>(`/matakuliah/${kode}`);

export const createMatakuliah = (data: MataKuliahType) =>
  api.post('/matakuliah', data);

export const updateMatakuliah = (
  kode: string,
  data: MataKuliahType,
) => api.put(`/matakuliah/${kode}`, data);

export const deleteMatakuliah = (kode: string) =>
  api.delete(`/matakuliah/${kode}`);

// ====================
// DOSEN ENDPOINT
// ====================

export const getDosen = (search = '') =>
  api.get<ApiListResponse<DosenType>>(`/dosen?search=${search}`);

export const getDosenByNidn = (nidn: string) =>
  api.get<DosenType>(`/dosen/${nidn}`);

export const createDosen = (data: DosenType) =>
  api.post('/dosen', data);

export const updateDosen = (
  nidn: string,
  data: DosenType,
) => api.put(`/dosen/${nidn}`, data);

export const deleteDosen = (nidn: string) =>
  api.delete(`/dosen/${nidn}`);
