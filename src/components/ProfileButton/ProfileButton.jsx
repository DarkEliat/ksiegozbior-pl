import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { IconButton } from '@chakra-ui/react';
import { BiSolidUser } from 'react-icons/bi';

import { auth } from '@config/firebase';

export default function ProfileButton()
{
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() =>
  {
    setIsAuthenticated(!!auth.currentUser);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.currentUser]);

  return (
    <Link to={isAuthenticated ? '/user-panel' : '/login'}>
      <IconButton colorPalette="black" borderColor="black" size="xl" variant="outline" aria-label="Profile Button">
        <BiSolidUser />
      </IconButton>
    </Link>
  );
}
