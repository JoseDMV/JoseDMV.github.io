export const profile = {
  email: 'josedavid_maza@hotmail.com',
  copyrightYear: 2026,
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/JoseDMV', label: 'Visit my GitHub profile' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/david-maza-0a698a195/',
      label: 'Visit my LinkedIn profile',
    },
  ],
  resumes: [
    { title: 'English resume', description: 'PDF · English', url: 'resume-david-maza-en.pdf' },
    { title: 'Spanish resume', description: 'PDF · Spanish', url: 'resume-david-maza-es.pdf' },
  ],
} as const;
