import { Link } from 'react-router-dom';

import { Flex, Heading, Text } from '@chakra-ui/react';

export default function Footer()
{
  return (
    <Flex as="footer" flex={1} direction="column" justifyContent="center" minHeight="7vh" maxHeight="7vh">
      <Link to="/contact">
        <Text textStyle="xl">Kontakt</Text>
      </Link>
      <Heading size="xl">Wszelkie prawa zastrzeżone!</Heading>
    </Flex>
  );
}
