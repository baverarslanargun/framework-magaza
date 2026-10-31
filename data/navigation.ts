import type { MenuGroup, NavLink } from '~/types/navigation'

export const shopLinks: NavLink[] = [
  { title: 'Tüm ürünler', to: '/magaza', image: '/menu/shop-0.png' },
  { title: 'Outlet', to: '/kampanya/outlet', image: '/menu/shop-1.webp' },
  { title: 'Framework Laptop', to: '/kategori/laptop', image: '/menu/shop-2.png' },
  { title: 'Framework Desktop', to: '/kategori/desktop', image: '/menu/shop-3.jpg' },
  { title: 'Anakartlar', to: '/kategori/anakartlar', image: '/menu/shop-4.png' },
  { title: 'Aksesuarlar', to: '/kategori/aksesuarlar', image: '/menu/shop-0.png' },
  { title: 'Genişletme kartları', to: '/kategori/kartlar', image: '/menu/shop-6.png' },
  { title: 'Bellek ve depolama', to: '/kategori/bellek', image: '/menu/shop-7.png' },
  { title: 'Klavyeler', to: '/kategori/klavyeler', image: '/menu/shop-8.png' },
  { title: 'Yedek parçalar', to: '/kategori/parcalar', image: '/menu/shop-9.png' },
  { title: 'Kişiselleştirme', to: '/kategori/kisisellestirme', image: '/menu/shop-10.png' },
  { title: 'Aletler', to: '/kategori/aletler', image: '/menu/shop-11.png' },
  { title: 'Yazılım', to: '/kategori/yazilim', image: '/menu/shop-12.png' },
  { title: 'Koleksiyon', to: '/kategori/koleksiyon', image: '/menu/shop-0.png' },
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
  { title: 'Klavye', models: [{ slug: 'keyboard', name: 'Kablosuz dokunmatik klavye' }] },
  { title: 'Mağaza', links: shopLinks },
]

export const supportLinks = [
  { title: 'Yardım merkezi', to: '/yardim' },
  { title: 'Kurulum ve onarım kılavuzları', to: '/kilavuzlar' },
  { title: 'Framework’te Linux', to: '/linux' },
  { title: 'Destek talebi oluştur', to: '/iletisim' },
  { title: 'İade ve değişim', to: '/iade' },
  { title: 'Garanti', to: '/garanti' },
]

export const companyLinks = [
  { title: 'Hakkımızda', to: '/hakkimizda' },
  { title: 'Sürdürülebilirlik', to: '/surdurulebilirlik' },
  { title: 'Blog', to: '/blog' },
  { title: 'Bize ulaşın', to: '/iletisim' },
  { title: 'Erişilebilirlik', to: '/erisilebilirlik' },
  { title: 'Kurumsal', to: '/kurumsal' },
]
