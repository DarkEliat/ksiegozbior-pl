import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '@db/users';

export default function Logout()
{
  const navigate = useNavigate();

  useEffect(() =>
  {
    logoutUser();
    navigate('/');
  }, [navigate]);

  return null;
}
