import { Flex } from '@chakra-ui/react';

import propTypes from 'prop-types';

export default function Content({ children })
{
  return (
    <Flex as="main" flex={1} justifyContent="flex-start" alignItems="flex-start" padding="4vw" width="100%">
      {children}
    </Flex>
  );
}

Content.propTypes = {
  children: propTypes.node,
};
