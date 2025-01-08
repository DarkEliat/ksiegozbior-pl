import { useContext } from 'react';

import { IconButton } from '@chakra-ui/react';
import { VscThreeBars } from 'react-icons/vsc';

import { GlobalContext } from '@components/GlobalContext';

export default function LeftSideMenuToggleButton()
{
  const { menuVisible, setMenuVisible } = useContext(GlobalContext);

  return (
    <IconButton
      colorPalette="teal"
      size="2xl"
      variant="outline"
      onClick={() => setMenuVisible(!menuVisible)}
      aria-label="Left Side Menu Button"
    >
      <VscThreeBars />
    </IconButton>
  );
}
