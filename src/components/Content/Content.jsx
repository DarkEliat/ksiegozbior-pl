import { Box } from '@chakra-ui/react';

import propTypes from 'prop-types';

export default function Content({ children })
{
  return (
    <Box as="main" flex={1} alignContent="center" alignItems="center">
      {children}
    </Box>
  );
}

Content.propTypes = {
  children: propTypes.node,
};
