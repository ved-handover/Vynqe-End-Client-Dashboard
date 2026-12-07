import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import Toast from '@/components/ui/Toast.jsx';

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
      Loading…
    </div>
  );
}

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-surface-bg">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-8 py-7">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <Toast />
    </div>
  );
}
