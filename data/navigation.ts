import type { MenuGroup, NavLink } from '~/types/navigation'

export const shopLinks: NavLink[] = [
  { title: 'View all', to: '/marketplace', image: '/menu/shop-0.png' },
  { title: 'Outlet', to: '/campaigns/outlet', image: '/menu/shop-1.webp' },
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
  { title: 'Desktop', models: [{ slug: 'desktop', name: 'Framework Desktop' }] },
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

export const supportLinks = [
  { title: 'Support center', to: '/support' },
  { title: 'Setup and repair guides', to: '/guides' },
  { title: 'Linux on Framework', to: '/linux' },
  { title: 'Submit a support request', to: '/contact-us' },
  { title: 'Returns and exchanges', to: '/returns' },
  { title: 'Warranty', to: '/warranty' },
]

export const companyLinks = [
  { title: 'About', to: '/about' },
  { title: 'Sustainability', to: '/sustainability' },
  { title: 'Blog', to: '/blog' },
  { title: 'Contact us', to: '/contact-us' },
  { title: 'Accessibility', to: '/accessibility-statement' },
  { title: 'For Business', to: '/framework-for-business' },
]
