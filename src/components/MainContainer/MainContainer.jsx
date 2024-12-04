import { Flex } from '@chakra-ui/react';

import propTypes from 'prop-types';

export default function MainContainer({ children })
{
  return (
    <Flex
      direction="row"
      flex={1}
      // justify="center"
      alignItems="stretch"
      // alignContent="center"
      // justifyContent="center"
      gap={1}
      height="100vh"
      backgroundColor="gray.200"
    >
      {children}
    </Flex>
  );
}

MainContainer.propTypes = {
  children: propTypes.node.isRequired,
};
