import { Link } from 'react-router-dom';

import { Image } from '@chakra-ui/react';

export default function Logo()
{
  return (
    <Link to="/">
      <Image src="/img/LOGO.png" maxHeight={'50px'} />
    </Link>
  );
}
