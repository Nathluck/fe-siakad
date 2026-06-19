import { Outlet, useNavigate } from 'react-router-dom';

export default function DosenLayout() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manajemen Dosen</h1>
        <button
          onClick={() => navigate('/dosen/new')}
          className="bg-indigo-600 text-white px-4 py-2 rounded shadow"
        >
          + Dosen Baru
        </button>
      </div>

      <Outlet />
    </div>
  );
}
