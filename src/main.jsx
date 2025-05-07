import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router';
import AuthProvider from './Contexts/AuthContext';
import './index.css';
import { router } from './Router/Router';
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from 'react-helmet-async';

export const metadata = {
  title: 'JobTrack | Find Your Dream Job',
  description: 'Explore top job opportunities and career tips with JobTrack.',
  keywords: ['jobs', 'career', 'JobTrack'],
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <HelmetProvider>
        <Toaster />
        <RouterProvider router={router} />
      </HelmetProvider>
    </AuthProvider>
  </React.StrictMode>
);
