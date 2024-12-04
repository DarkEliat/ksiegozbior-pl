import { Flex, Heading } from '@chakra-ui/react';

export default function Footer()
{
  return (
    <Flex as="footer" flexGrow={1} direction="column" justifyContent="center">
      <Heading size="xl">Wszelkie prawa zastrzeżone!</Heading>
    </Flex>
  );
}
