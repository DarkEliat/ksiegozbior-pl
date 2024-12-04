import { Flex, Spacer } from '@chakra-ui/react';

import LeftSideMenuToggleButton from '../LeftSideMenuToggleButton';
import Logo from '../Logo';
import BasketButton from '../BasketButton';
import ProfileButton from '../ProfileButton';

export default function NavBar()
{
  return (
    <Flex
      as="nav"
      direction="row"
      justify="space-between"
      alignItems="center"
      alignContent="center"
      gap={1}
      maxHeight="10vh"
      padding="10px"
      backgroundColor="gray.300"
    >
      <LeftSideMenuToggleButton />
      <Logo />

      <Spacer />

      <BasketButton />
      <ProfileButton />
    </Flex>
  );
}
