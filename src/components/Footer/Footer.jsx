import { Flex, Heading } from '@chakra-ui/react';

export default function Footer()
{
  return (
    <Flex as="footer" flex={1} direction="column" justifyContent="center" minHeight="7vh" maxHeight="7vh">
      <Heading size="xl">Wszelkie prawa zastrzeżone!</Heading>
    </Flex>
  );
}
