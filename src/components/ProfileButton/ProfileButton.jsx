import { Link } from 'react-router-dom';

import { IconButton } from '@chakra-ui/react';
import { BiSolidUser } from 'react-icons/bi';

export default function ProfileButton()
{
  return (
    <Link to="/user-panel">
      <IconButton colorPalette="teal" size="2xl" variant="outline" aria-label="Profile Button">
        <BiSolidUser />
      </IconButton>
    </Link>
  );
}
