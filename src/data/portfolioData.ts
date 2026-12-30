export interface ProjectArtwork {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  accent: 'blue' | 'gold';
  artworks: ProjectArtwork[];
}

export interface SkillCraftItem {
  index: string;
  title: string;
  description: string;
  focus: string;
}

export interface SocialProfile {
  id: string;
  name: string;
  subtitle: string;
  href: string;
  logo: string;
  accent: 'blue' | 'gold';
}

const withBase = (assetPath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
};

export const PORTFOLIO_ASSETS = {
  logo: withBase('assets/KGTstudio/KGT_Universal_be4dadc7.png'),
  portrait: withBase('assets/KGTstudio/d149c233-28e7-4ba8-a5e4-0911a6a123a9_56d4a750.png'),
  paidGamesPoster: withBase('assets/KGTstudio/paid-games-poster.png'),
  hubDarkBanner: withBase('assets/KGTstudio/d4331b87-1e59-42f6-b040-776695b74e7f_70723f22.png'),
  hubIslandsBanner: withBase('assets/KGTstudio/Webimage_53da1491.png'),
  toolsHubBanner: withBase('assets/KGTstudio/kgt-studio-tools.png'),
  dogeBanner: withBase('assets/KGTstudio/doge-banner_b280bc52.png'),
  gmailLogo: withBase('assets/KGTstudio/gmail-logo_6633d632.png'),
} as const;

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'x',
    name: 'X (Twitter)',
    subtitle: 'Announcements',
    href: 'https://x.com/KGT_Universal',
    logo: withBase('assets/KGTstudio/x-logo_500718ef.png'),
    accent: 'blue',
  },
  {
    id: 'discord',
    name: 'Discord',
    subtitle: 'Chat & Community',
    href: 'https://discord.com/users/1550119945474547754',
    logo: withBase('assets/KGTstudio/discord-logo_5122861c.png'),
    accent: 'blue',
  },
  {
    id: 'roblox',
    name: 'Roblox',
    subtitle: 'Player Profile',
    href: 'https://www.roblox.com/users/10792987174/profile',
    logo: withBase('assets/KGTstudio/roblox-logo_b9bf3f1a.png'),
    accent: 'gold',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    subtitle: 'Videos & Updates',
    href: 'https://youtube.com/@kgt_universal?si=UFBXh-uQahRtZdO_',
    logo: withBase('assets/KGTstudio/youtube-logo_c31c2b58.png'),
    accent: 'gold',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: 'Reels & Dev Posts',
    href: 'https://www.instagram.com/kgt_universal/',
    logo: withBase('assets/KGTstudio/instagram-logo_ab0a77fd.png'),
    accent: 'gold',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    subtitle: 'Community Page',
    href: 'https://www.facebook.com/profile.php?id=61595826980835',
    logo: withBase('assets/KGTstudio/facebook-logo_aec2da39.png'),
    accent: 'blue',
  },
];

export const PORTFOLIO_LINKS = {
  paidGames: 'https://kgt-universal-official.github.io/KGT-BROWSER-GAMES/',
  toolsHub: 'https://kgt-universal-official.github.io/Tools-Hub/',
  gamingHub: 'https://kgt-universal-official.github.io/KGTGames/',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.kgtuniversal.dogeclicker2',
  email: 'onlinenoob100@gmail.com',
} as const;

export const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Vision', href: '#vision', id: 'vision' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const HERO_FACTS = [
  { value: '100+', label: 'Instant Browser Games' },
  { value: '100%', label: 'Solo Design & Code' },
  { value: 'Ratangarh', label: 'Churu, Rajasthan, India' },
] as const;

export const ABOUT_HIGHLIGHTS = [
  'Ratangarh, Churu, Rajasthan',
  '100% Solo Design & Code',
  'Indie Creator',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'paid-games-for-free',
    kicker: 'Browser Gaming · PC & Console Titles',
    title: 'Paid games for free',
    description:
      'Play a wide lineup of paid-style PC and console titles directly in your browser for free with zero installs, instant launches, and cross-device access.',
    highlights: [
      'Wide PC & Console-Style Lineup',
      'Zero Installs & Instant Launches',
      'Cross-Device Browser Access',
    ],
    ctaLabel: 'Play Paid Games Free',
    ctaHref: PORTFOLIO_LINKS.paidGames,
    accent: 'gold',
    artworks: [
      {
        id: 'paid-games-poster',
        label: 'Showcase Poster',
        src: PORTFOLIO_ASSETS.paidGamesPoster,
        alt: 'KGT PC Browser Games — Paid games for free poster featuring GTA 5 and FIFA 19',
      },
    ],
  },
  {
    id: 'kgt-studio-tools',
    kicker: 'Web App · Free Online Tools',
    title: 'KGT Studio Tools',
    description:
      'Everyday online tools in one fast, privacy-first place. Use 38+ free image, PDF, business, study, and utility tools directly in your browser with zero uploads and no account required.',
    highlights: [
      '38+ Free Image, PDF, Business & Study Tools',
      '100% On-Device & Privacy-First Processing',
      'Works Offline with No Sign-Up Required',
    ],
    ctaLabel: 'Open KGT Studio Tools',
    ctaHref: PORTFOLIO_LINKS.toolsHub,
    accent: 'blue',
    artworks: [
      {
        id: 'kgt-studio-tools-banner',
        label: 'Tools Banner',
        src: PORTFOLIO_ASSETS.toolsHubBanner,
        alt: 'KGT Studio Tools — Everyday online tools in one fast, privacy-first place',
      },
    ],
  },
  {
    id: 'kgt-gaming-hub',
    kicker: 'Web Platform · 100+ Free Games',
    title: 'KGT Universal — Official Gaming Hub',
    description:
      'A massive browser-based gaming portal featuring 100+ free games with zero downloads required. Play full PC-style experiences—including Real GTA 5 in your browser for free with unlimited playtime—anytime, anywhere.',
    highlights: [
      '100+ Instant Browser Games',
      'Real GTA 5 Free & Unlimited',
      'No Downloads Needed',
    ],
    ctaLabel: 'Launch Gaming Hub',
    ctaHref: PORTFOLIO_LINKS.gamingHub,
    accent: 'blue',
    artworks: [
      {
        id: 'portal-world',
        label: 'Portal World',
        src: PORTFOLIO_ASSETS.hubIslandsBanner,
        alt: 'KGT Universal Official Gaming Hub floating islands portal artwork',
      },
      {
        id: 'hub-banner',
        label: 'Hub Header',
        src: PORTFOLIO_ASSETS.hubDarkBanner,
        alt: 'KGT Universal Official Gaming Hub dark gold mountain banner',
      },
    ],
  },
  {
    id: 'doge-clicker-2',
    kicker: 'Android Game · Google Play',
    title: 'Doge Clicker 2',
    description:
      'An addictive, fast-paced arcade clicker game built from the ground up. Tap to earn coins, unlock unique futuristic skins, upgrade your power, and climb the ranks in this fun indie mobile experience.',
    highlights: [
      'Tap & Earn Progression',
      'Unlockable Skins',
      'Built Solo by KGT Universal',
    ],
    ctaLabel: 'Get it on Google Play',
    ctaHref: PORTFOLIO_LINKS.googlePlay,
    accent: 'gold',
    artworks: [
      {
        id: 'doge-main',
        label: 'Store Banner',
        src: PORTFOLIO_ASSETS.dogeBanner,
        alt: 'Doge Clicker 2 arcade mobile game banner powered by KGT Universal',
      },
    ],
  },
];

export const SKILLS_CRAFT: SkillCraftItem[] = [
  {
    index: '01',
    title: 'Solo Game Development',
    description:
      'End-to-end game mechanics, progression loops, UI/UX design, and performance optimization for mobile and web.',
    focus: 'Mechanics · Progression · Tuning',
  },
  {
    index: '02',
    title: 'Web & Portal Engineering',
    description:
      'Fast, responsive browser gaming hubs built for instant access across PC and mobile devices.',
    focus: 'Zero-Install · Responsive · Fast Load',
  },
  {
    index: '03',
    title: 'Brand & Visual Identity',
    description:
      'Custom logos, promotional artwork, store assets, and cohesive digital experiences under KGT Universal.',
    focus: 'Art Direction · Assets · Identity',
  },
];
