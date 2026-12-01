import { getPermalink, getBlogPermalink } from './utils/permalinks';
import { BADENJKI_BUSINESS_PRIVACY_URL, BADENJKI_BUSINESS_URL } from './config/badenjki-business';

export const headerData = {
  links: [
    {
      text: 'الاستوديو',
      href: getPermalink('/'),
    },
    {
      text: 'خدماتنا',
      href: getPermalink('/services/custom-software-development'),
    },
    {
      text: 'بادنجكي الإداري',
      href: BADENJKI_BUSINESS_URL,
    },
    {
      text: 'المقالات',
      href: getBlogPermalink(),
    },
    {
      text: 'تواصل',
      href: getPermalink('/contact'),
    },
  ],
  actions: [
    {
      text: 'ابدأ مشروعًا',
      href: 'https://wa.me/+963954183399?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D9%88%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC%D9%83%D9%85',
      target: '_blank',
      icon: 'tabler:brand-whatsapp',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'استكشف',
      links: [
        { text: 'من نحن', href: getPermalink('/about') },
        { text: 'تطوير البرمجيات', href: getPermalink('/services/custom-software-development') },
        { text: 'بادنجكي الإداري', href: BADENJKI_BUSINESS_URL },
        { text: 'المقالات', href: getBlogPermalink() },
        { text: 'تواصل', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'الشروط', href: getPermalink('/terms') },
    { text: 'سياسة الخصوصية', href: getPermalink('/privacy') },
    { text: 'خصوصية بادنجكي الإداري', href: BADENJKI_BUSINESS_PRIVACY_URL },
  ],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/rabeh.tech.sy' },
  ],
  footNote: `
    شركة رابح للتقنية م م - س ت : 23888/2025
  `,
};
