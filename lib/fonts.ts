import { Inter, Playfair_Display } from 'next/font/google';
import localFont from 'next/font/local';

// Custom fonts
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Armin Grotesk (from cloned site) - local font
const arminGrotesk = localFont({
  src: [
    {
      path: './ArminGrotesk-Normal.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: './ArminGrotesk-Normal.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-armin-grotesk',
});

const beatrice = localFont({
  src: [
    {
      path: './Beatrice-Light.woff',
      weight: '300',
      style: 'normal',
    },
    {
      path: './Beatrice-Light.woff2',
      weight: '300',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-beatrice',
});

export { playfair, inter, arminGrotesk, beatrice };
