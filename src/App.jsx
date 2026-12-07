import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout.jsx';
import { ROUTES } from '@/routes/index.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {ROUTES.map(({ path, element: PageComponent }) => (
          <Route key={path} path={path} element={<PageComponent />} />
        ))}
      </Route>
    </Routes>
  );
}
