import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heading, Stack, Text } from '@chakra-ui/react';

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
    <Stack gap="4" align="flex-start">
      <Heading size="4xl">
        Panel użytkownika{' '}
        <Text as="span" fontStyle="italic">
          {user?.firstName} {user?.lastName}
        </Text>
      </Heading>
      <Button
        onClick={logoutUser}
        color="white"
        backgroundColor="gray.600"
        size="lg"
        variant="outline"
        padding="10px"
        aria-label="Buy this book!"
        _hover={{ backgroundColor: 'gray.500' }}
      >
        Wyloguj się!
      </Button>
    </Stack>
  );
}
