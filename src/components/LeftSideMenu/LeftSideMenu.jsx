import { Flex } from '@chakra-ui/react';

import propTypes from 'prop-types';

export default function LeftSideMenu({ children })
{
  return (
    <Flex
      direction="column"
      gap="1"
      justifyContent="flex-start"
      alignItems="start"
      minWidth="10vw"
      padding="10px"
      paddingRight="3%"
      borderRight="solid 1px black"
    >
      {children}
    </Flex>
  );
}

LeftSideMenu.propTypes = {
  children: propTypes.node.isRequired,
};
