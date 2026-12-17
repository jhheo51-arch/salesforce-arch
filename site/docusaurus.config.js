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
        {
          href: 'https://jaehyeokheo.com/',
          label: 'Personal site',
          html: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9m0-18C9.5 5.4 8 8.6 8 12s1.5 6.6 4 9"/></svg>',
          position: 'right',
          className: 'header-personal-site-link',
          'aria-label': 'Personal site',
          title: 'Personal site',
        },
        {
          href: 'https://github.com/jhheo51-arch',
          label: 'GitHub',
          html: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.418 2.865 8.166 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.027 1.595 1.027 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2z" clip-rule="evenodd"/></svg>',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub profile',
          title: 'GitHub profile',
        },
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
