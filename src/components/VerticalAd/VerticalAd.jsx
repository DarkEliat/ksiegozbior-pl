import { Link } from 'react-router-dom';
import { Box, Image } from '@chakra-ui/react';

export default function VerticalAd()
{
  return (
    <Box alignSelf="center" width="120px" height="600px" border="solid 1px black">
      <Link to="https://www.youtube.com/watch?v=BBJa32lCaaY" target="_blank">
        <Image src="/img/verticalAds/verticalAd__V3.webp" />
      </Link>
    </Box>
  );
}
