import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/layout/MainLayout';
import Dashboard from './pages/Dashboard';

import MahasiswaLayout from '@/pages/Mahasiswa';
import MahasiswaList from '@/pages/Mahasiswa/MahasiswaList';
import MahasiswaForm from '@/pages/Mahasiswa/MahasiswaForm';

import MataKuliahLayout from '@/pages/matakuliah';
import MataKuliahList from '@/pages/matakuliah/MataKuliahList';
import MataKuliahForm from '@/pages/matakuliah/MataKuliahForm';

import DosenLayout from '@/pages/Dosen';
import DosenList from '@/pages/Dosen/DosenList';
import DosenForm from '@/pages/Dosen/DosenForm';


function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mahasiswa" element={<MahasiswaLayout />}>
            <Route index element={<MahasiswaList />} />
            <Route path="new" element={<MahasiswaForm />} />
          </Route>
          <Route path="/matakuliah" element={<MataKuliahLayout />}>
            <Route index element={<MataKuliahList />} />
            <Route path="new" element={<MataKuliahForm />} />
          </Route>
          <Route path="/dosen" element={<DosenLayout />}>
            <Route index element={<DosenList />} />
            <Route path="new" element={<DosenForm />} />
            <Route path="edit/:nidn" element={<DosenForm />} />
          </Route>
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
