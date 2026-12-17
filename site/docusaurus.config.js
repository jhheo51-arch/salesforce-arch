const prismThemes = require('prism-react-renderer').themes;

module.exports = {
  title: 'Jaehyeok Heo | Salesforce CRM & Platform',
  tagline: 'CRM 캠페인 운영과 Salesforce 플랫폼 실습을 문제 해결 근거로 정리합니다.',
  favicon: 'img/jh-mark.svg',
  url: 'https://jhheo51-arch.github.io',
  baseUrl: '/salesforce-arch/',
  organizationName: 'jhheo51-arch',
  projectName: 'salesforce-arch',
  deploymentBranch: 'gh-pages',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'ko', locales: ['ko'] },
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
      rel: 'stylesheet',
    },
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/jhheo51-arch/salesforce-arch/edit/master/site/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      },
    ],
  ],
  themeConfig: {
    image: 'img/jh-mark.svg',
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      title: 'Jaehyeok Heo',
      logo: { alt: 'JH monogram', src: 'img/jh-mark.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'salesforceSidebar', position: 'left', label: 'Salesforce Library' },
        { to: '/about', label: 'About', position: 'left' },
        { to: '/projects', label: 'Projects', position: 'left' },
        { to: '/certifications', label: '5x Certified', position: 'left' },
        { href: 'https://jaehyeokheo.com/', label: 'Personal site', position: 'right' },
        { href: 'https://github.com/jhheo51-arch', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'Explore', items: [
          { label: 'Salesforce Library', to: '/docs/intro' },
          { label: 'Projects', to: '/projects' },
          { label: '5x Certified', to: '/certifications' },
        ] },
        { title: 'Elsewhere', items: [
          { label: 'Personal site', href: 'https://jaehyeokheo.com/' },
          { label: 'GitHub', href: 'https://github.com/jhheo51-arch' },
        ] },
      ],
      copyright: 'Jaehyeok Heo · Salesforce CRM & Platform',
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  },
};
