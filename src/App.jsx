import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoadingPlaceholder from './components/LoadingPlaceholder';
import Layout from './components/Layout';

import './App.css';

const BasketPage = lazy(() => import('./components/pages/Basket'));
const BookPage = lazy(() => import('./components/pages/Book'));
const BookCategoriesPage = lazy(() => import('./components/pages/BookCategories'));
const ContactPage = lazy(() => import('./components/pages/Contact'));
const HomePage = lazy(() => import('./components/pages/Home'));
const LoginPage = lazy(() => import('./components/pages/Login'));
const RegisterPage = lazy(() => import('./components/pages/Register'));
const UserPanelPage = lazy(() => import('./components/pages/UserPanel'));

export default function App()
{
  return (
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
      }}
    >
      <Suspense fallback={<LoadingPlaceholder />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/basket" element={<BasketPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/book-categories" element={<BookCategoriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/user-panel" element={<UserPanelPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
