import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Text } from '@chakra-ui/react';

import { auth } from '@config/firebase';
import { Button } from '@components/ui/button';
import { getUser, logoutUser } from '@db/users';

export default function UserPanel()
{
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() =>
  {
    async function fetchUser()
    {
      if (!auth.currentUser)
      {
        navigate('/login');
        return null;
      }

      const userData = await getUser(auth.currentUser.uid);
      setUser(userData);
    }
    fetchUser();
  }, [navigate]);

  return (
    <>
      <Heading size="4xl" alignSelf="flex-start">
        Panel użytkownika{' '}
        <Text as="span" fontStyle="italic">
          {user?.firstName} {user?.lastName}
        </Text>
      </Heading>
      <Button onClick={logoutUser}>Wyloguj</Button>
    </>
  );
}
