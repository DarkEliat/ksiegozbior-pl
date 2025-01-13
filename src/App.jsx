import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

import { useAccessRestriction } from '@pages';

import LoadingPlaceholder from '@components/LoadingPlaceholder';
import Layout from '@components/Layout';

import './App.css';

const BasketPage = lazy(() => import('@pages/Basket'));
const BookPage = lazy(() => import('@pages/Book'));
const BookCategoriesPage = lazy(() => import('@pages/BookCategories'));
const ContactPage = lazy(() => import('@pages/Contact'));
const HomePage = lazy(() => import('@pages/Home'));
const LoginPage = lazy(() => import('@pages/Login'));
const LogoutPage = lazy(() => import('@pages/Logout'));
const RegisterPage = lazy(() => import('@pages/Register'));
const UserPanelPage = lazy(() => import('@pages/UserPanel'));

export default function App()
{
  useAccessRestriction();

  return (
    <Suspense fallback={<LoadingPlaceholder />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/basket" element={<BasketPage />} />
          <Route path="/book/:id" element={<BookPage />} />
          <Route path="/book-categories" element={<BookCategoriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/user-panel" element={<UserPanelPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
