import React from 'react';
import ReactDOM from 'react-dom/client';

import { AppRoutes } from '../routes/AppRoutes';
import './styles/global.css';

import '../config/i18n';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <AppRoutes />
  </React.StrictMode>,
);
