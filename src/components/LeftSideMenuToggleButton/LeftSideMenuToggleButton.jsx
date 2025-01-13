import { useContext } from 'react';

import { IconButton } from '@chakra-ui/react';
import { VscThreeBars } from 'react-icons/vsc';

import { GlobalContext } from '@contexts/GlobalContext';

export default function LeftSideMenuToggleButton()
{
  const { menuVisible, setMenuVisible } = useContext(GlobalContext);

  return (
    <IconButton
      onClick={() => setMenuVisible(!menuVisible)}
      colorPalette="black"
      borderColor="black"
      size="xl"
      variant="outline"
      aria-label="Left Side Menu Button"
    >
      <VscThreeBars />
    </IconButton>
  );
}
