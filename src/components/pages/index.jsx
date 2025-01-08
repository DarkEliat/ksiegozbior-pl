import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { auth } from '@config/firebase';

export function usePageTracking()
{
  const [previousPage, setPreviousPage] = useState(null);
  const [currentPage, setCurrentPage] = useState(null);
  const location = useLocation();

  useEffect(() =>
  {
    if (currentPage !== location.pathname)
    {
      setPreviousPage(currentPage);
      setCurrentPage(location.pathname);
    }
  }, [currentPage, location.pathname]);

  return {
    previousPage,
    currentPage,
  };
}

export function useAccessRestriction()
{
  const { previousPage, currentPage } = usePageTracking();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() =>
  {
    const unsubscribe = auth.onAuthStateChanged(user =>
    {
      const isAuthenticated = !!user;

      if (!isAuthenticated && currentPage === '/user-panel') navigate(`/`);
      else if (isAuthenticated && (currentPage === '/login' || currentPage === '/register')) navigate('/');
    });

    return () => unsubscribe();
  }, [previousPage, currentPage, navigate, location.pathname]);

  return null;
}
