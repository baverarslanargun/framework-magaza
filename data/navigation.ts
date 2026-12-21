import type { MenuGroup, ModelLink, ModelMenu, NavLink } from '~/types/navigation'

export const blogTopics: NavLink[] = ['All', 'News', 'Hardware', 'Environment', 'Reviews'].map(title => ({
  title, to: '/blog/category/' + title.toLowerCase(),
}))

export function modelMenu(model: ModelLink): ModelMenu {
  const overview = '/' + model.slug
  return {
    ...model, overview,
    links: [
      { title: 'Specs', to: overview + '?tab=specs' },
      { title: 'Shop parts', to: '/marketplace?compatibility=' + model.slug },
      { title: 'Downloads and guides', to: overview + '?tab=downloads-and-guides' },
    ],
    action: model.slug === 'keyboard'
      ? { title: 'Shop now', to: overview }
      : { title: 'Configure now', to: '/configure/' + model.slug },
  }
}

export const shopLinks: NavLink[] = [
  { title: 'View All', to: '/marketplace', image: '/menu/shop-0.png' },
  { title: 'Outlet', to: '/marketplace?campaign=outlet&status=available,coming-soon', image: '/menu/shop-1.webp' },
  { title: 'Framework Laptop', to: '/marketplace/laptops', image: '/menu/shop-2.png' },
  { title: 'Framework Desktop', to: '/marketplace/desktops', image: '/menu/shop-3.jpg' },
  { title: 'Mainboards', to: '/marketplace/mainboards', image: '/menu/shop-4.png' },
  { title: 'Accessories', to: '/marketplace/accessories', image: '/menu/shop-0.png' },
  { title: 'Expansion Cards', to: '/marketplace/expansion-cards', image: '/menu/shop-6.png' },
  { title: 'Memory & Storage', to: '/marketplace/memory-storage', image: '/menu/shop-7.png' },
  { title: 'Keyboards', to: '/marketplace/keyboards', image: '/menu/shop-8.png' },
  { title: 'Parts', to: '/marketplace/parts', image: '/menu/shop-9.png' },
  { title: 'Customization', to: '/marketplace/customization', image: '/menu/shop-10.png' },
  { title: 'Tools', to: '/marketplace/tools', image: '/menu/shop-11.png' },
  { title: 'Software', to: '/marketplace/software', image: '/menu/shop-12.png' },
  { title: 'Merch', to: '/marketplace/merch', image: '/menu/shop-0.png' },
]

export const productMenus: MenuGroup[] = [
  { title: 'Desktop', models: [{ slug: 'desktop', name: 'Desktop' }] },
  { title: 'Laptop 12', models: [{ slug: 'laptop12', name: 'Laptop 12' }] },
  {
    title: 'Laptop 13',
    models: [
      { slug: 'laptop13pro', name: 'Laptop 13 Pro' },
      { slug: 'laptop13', name: 'Laptop 13' },
    ],
  },
  { title: 'Laptop 16', models: [{ slug: 'laptop16', name: 'Laptop 16' }] },
  { title: 'Keyboard', models: [{ slug: 'keyboard', name: 'Wireless Touchpad Keyboard' }] },
  { title: 'Shop all', links: shopLinks },
]

export const supportLinks: NavLink[] = [
  { title: 'Framework Desktop', to: '/desktop-support' },
  { title: 'Framework Laptop 12', to: '/laptop12-support' },
  { title: 'Framework Laptop 13', to: '/laptop13-support' },
  { title: 'Framework Laptop 16', to: '/laptop16-support' },
  { title: 'Linux on the Framework Computer', to: '/linux' },
  { title: 'Community Forum', to: 'https://community.frame.work' },
  { title: 'Knowledge Base', to: 'https://knowledgebase.frame.work' },
  { title: 'Submit a support request', to: '/contact-us' },
]

export const aboutLinks: NavLink[] = [
  { title: 'About Framework', to: '/about' },
  { title: 'Sustainability', to: '/sustainability' },
  { title: 'Our Blog', to: '/blog' },
  { title: "We're Hiring", to: 'https://jobs.frame.work' },
]

export const companyLinks: NavLink[] = [
  { title: 'About Us', to: '/about' },
  ...aboutLinks.slice(1),
  { title: 'Contact Us', to: '/contact-us' },
  { title: 'Accessibility Statement', to: '/accessibility-statement' },
  { title: 'Your EU guarantee rights', to: '/your-europe-guarantee-rights' },
  { title: 'For Business', to: '/framework-for-business' },
]

export const information: MenuGroup[] = [
  { title: 'Support', links: supportLinks },
  { title: 'For Business' },
  { title: 'About', links: aboutLinks },
]
