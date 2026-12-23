export interface StoryChapter {
  id: string;
  index: string;
  label: string;
  navLabel: string;
  theme: 'dark' | 'light';
  showInNav: boolean;
}

export const storyChapters: StoryChapter[] = [
  { id: 'intro', index: '01', label: 'Introduction', navLabel: 'Intro', theme: 'dark', showInNav: false },
  { id: 'mobiles', index: '02', label: 'New & Used Mobiles', navLabel: 'Mobiles', theme: 'light', showInNav: true },
  { id: 'perfumes', index: '03', label: 'Perfumes', navLabel: 'Perfumes', theme: 'dark', showInNav: true },
  { id: 'watches', index: '04', label: 'Watches', navLabel: 'Watches', theme: 'light', showInNav: true },
  { id: 'accessories', index: '05', label: 'Accessories', navLabel: 'Accessories', theme: 'dark', showInNav: true },
  { id: 'services', index: '06', label: 'Mobile Services', navLabel: 'Services', theme: 'light', showInNav: true },
  { id: 'contact', index: '07', label: 'Contact', navLabel: 'Contact', theme: 'dark', showInNav: true },
];
