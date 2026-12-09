import { LinksProps, SocialMedia } from './types';
import { Twitter, Github, Linkedin } from 'lucide-react';
import { SiPeerlist } from 'react-icons/si';

export const DocsLink: LinksProps[] = [
  {
    name: 'Buttons',
    link: '/docs/buttons',
  },
  {
    name: 'Chat Box',
    link: '/docs/chat-box',
  },
  {
    name: 'Voice Card',
    link: '/docs/voice-card',
  },
  {
    name: 'Feature Card',
    link: '/docs/feature-card',
  },
  {
    name: 'Fade Reval',
    link: '/docs/fade-reval',
  },
  {
    name: 'Hover card',
    link: '/docs/hover-card',
  },
  {
    name: 'Post Card',
    link: '/docs/post-card',
  },
  {
    name: 'Product Card',
    link: '/docs/product-card',
  },
  {
    name: 'Text Reval',
    link: '/docs/text-reval',
  },
  {
    name: 'Animated Search Input',
    link: '/docs/search-input-box',
  },
].sort((a, b) => a.name.localeCompare(b.name));

export const Showcase: LinksProps[] = [
  {
    name: 'Aime Landing page ',
    link: '/docs/aime-landing-page',
  },
  {
    name: 'Enops Landing page ',
    link: '/docs/enops-landing-page',
  },
];

export const SocialLinks: SocialMedia[] = [
  {
    name: 'Twitter',
    link: 'https://x.com/isuzwal',
    icon: <Twitter className="size-4 " />,
  },
  {
    icon: <Github className="size-4 " />,
    name: 'Github',
    link: 'https://github.com/isuzwal',
  },
  {
    icon: <Linkedin className="size-4 " />,
    name: 'LinkedIn',
    link: 'https://www.linkedin.com/in/isuzwal-9719ba289/',
  },
  {
    icon: <SiPeerlist className="size-4" />,
    name: 'PeerList',
    link: 'https://peerlist.io/lufffy',
  },

  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          d="M18.857 3H5.143A2.145 2.145 0 0 0 3 5.143v13.714C3 20.04 3.961 21 5.143 21h13.714A2.145 2.145 0 0 0 21 18.857V5.143A2.145 2.145 0 0 0 18.857 3m-1.712 7.853a3.17 3.17 0 0 1-1.822-.371a3.2 3.2 0 0 1-1.16-1.066v4.944a3.654 3.654 0 1 1-3.654-3.654c.076 0 .15.007.225.011v1.801c-.075-.009-.148-.023-.225-.023a1.865 1.865 0 1 0 0 3.73c1.03 0 1.94-.811 1.94-1.841l.018-8.398h1.723a3.21 3.21 0 0 0 2.957 2.865v2.002"
        />
      </svg>
    ),
    name: 'TikTok',
    link: 'https://www.tiktok.com/@isuzwal',
  },
];
