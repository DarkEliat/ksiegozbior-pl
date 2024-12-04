import { Link } from 'react-router-dom';

import { Box, Image } from '@chakra-ui/react';

export default function Logo()
{
  return (
    <Link to="/">
        <Image src="src/assets/LOGO.png" maxHeight={'50px'} />
    </Link>
  );
}
