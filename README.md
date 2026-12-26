# Framework mağazası

Web Programlama dönem projesi için [Framework](https://frame.work/fr/en) mağazasının İngilizce Fransa sürümünü seçtim. Aynı USB-C kartı hem tek başına satılıyor hem de bir bilgisayara eklenebiliyor. Bu iki yolun fiyatı, parça uyumluluğunu ve sepeti nasıl etkilediğini tek bir projede göstermek istedim.

Uygulama yerel bir ders çalışmasıdır. Gerçek sipariş vermez, kart bilgisi istemez. Arayüz İngilizcedir.

Projenin [iki sayfalık raporunu](output/pdf/rapor.pdf) depoya ekledim. Sunum videosunu ayrıca teslim edeceğim.

## Kurulum

Node.js 22.18 veya üzeri, npm ve Firestore emülatörü için Java 21 gerekir. Windows'taki temiz kurulumda Node.js 24.18.0, npm 11.16.0 ve Java 21 kullanıldı. İlk kurulumda npm paketlerini, Firebase CLI'ı ve emülatörü indirmek için internet gerekir.

Proje klasöründe bir kez `npm ci` çalıştırın. Ardından aynı klasörde iki terminal açın. İkisi de açık kalsın.

| Sıra | Komut | Ne çalışır? |
| --- | --- | --- |
| 1 | `npm run api` | Express kataloğu [3001 portunda](http://127.0.0.1:3001/api/health) açar. |
| 2 | `npm run local` | Firebase emülatörlerini başlatır, örnek hesabı hazırlar ve [mağazayı açar](http://localhost:3000). |

**Yerel giriş** için `demo@framework.test` ve `Framework123!` kullanın. Bunlar yalnızca `demo-framework` emülatöründe çalışan örnek değerlerdir. Yerel akışta `.env` oluşturmanız veya Google hesabıyla oturum açmanız gerekmez.

- `npm run local`, [örnek ayarları](.env.example) kullanır. Auth 9099, Firestore 8086 portunu dinler. [Örnek veri](scripts/demo.ts) bir adres ve `FW-1001` numaralı sipariş içerir.
- İkinci terminalde Ctrl+C ile durdurunca emülatördeki denemeler silinir. Sonraki açılışta örnek hesap yeniden kurulur. Tarayıcıdaki misafir sepeti ve ülke seçimi kalabilir.
- Ürünler yüklenmezse önce API bağlantısında `ok` değerini kontrol edin. Giriş çalışmazsa ikinci terminalde emülatörlerin başladığını ve `java -version` çıktısını kontrol edin. Parola sıfırlama bağlantısı emülatör terminalinde görünür.

## Mağazayı deneme

1. **Shop all** bölümünde `USB-C` arayın. Altı öneri ve tüm sonuçlarda 16 ürün görünür. **Quick view** ile Sage kartını açın. Lavender rengini seçip ikinci fotoğrafa bakın.
2. **View product details** ile ürün sayfasına geçin. Adedi ikiye çıkarıp **Add to bag** düğmesine basın. **View bag** ile sepete geçin ve adedi üç yapın. Fransa seçiliyken ara toplam 30 € olur.
3. **Checkout** ile ilerleyin. Giriş yapmadıysanız örnek hesapla giriş yapın. **Home** adresini kullanın. Hızlı kargoda toplam 49 €, standart kargoda 39 € olur.
4. **Demo card (declined)** seçeneğini işaretleyin, adresi ve tutarı onaylayın. **Place demo order** ile ret mesajını görün. Sepet korunur. **Demo card (approved)** ile tekrar deneyin. Oluşan sipariş numarasını **My account > Orders** bölümünde bulabilirsiniz.
5. [Laptop 13 Pro Intel DIY](http://localhost:3000/configure/laptop13pro?product=laptop13pro-diy-intel-ultra-3) ekranında **Compare** penceresini açın. **Ultra X7 358H** seçin. Bellek, disk, işletim sistemi ve adaptörde **None (bring your own)**, çerçevede **Black**, klavyede **French - Graphite** seçin. Toplam 1.909 € olur. İki USB-C kartı ekleyip ikisi için de **Plastic - Sage** seçince tutar 1.929 € olur.
6. [Laptop 16 teknik özelliklerinde](http://localhost:3000/laptop16?tab=specs&slug=laptop16-amd-ai300) **Configure now** ile hazır sürümü açın. **Base**, **Expansion Bay Shell**, **Three Piece Touchpad** ve **French (2nd Gen)** seçin. Altı USB-C kartını değiştirmeyin. Tutar 2.069 €, kapora 100 € olur. **Overkill** ile **RTX 5070 - 8GB** seçip aynı dokunmatik yüzeyi ve klavyeyi kullanırsanız tutar 4.229 € olur ve kapora kalkar.
7. [Laptop 13 Pro AMD](http://localhost:3000/configure/laptop13pro?product=laptop13pro-amd-ai300) hazır sürümünde **German - Graphite** seçin. Dört kartla 4.159 € tutar. **Edit configuration** ile klavyeyi değiştirip **Update Bag** düğmesine basın. Satır sayısı artmaz. İki ön sipariş ve bir stoktaki bilgisayarı birlikte denemek için 16 Base, 16 Overkill ve bu ürünü sepette tutun. Başka ürün yoksa toplam 10.457 €, kapora 200 €, kalan 10.257 € olur.
8. **Save** ile seçimleri hesaba kaydedin. [Kayıtlı yapılandırmalardan](http://localhost:3000/account/configurations) tekrar açın. Eski bir sepet kaydında fiyat veya teslim grubu değiştiyse satırı düzenleyip yeni koşulları kontrol edin. **Update Bag** ile onaylayana kadar eski kayıt korunur.

## Sayfalar ve render kararları

[Nuxt ayarları](nuxt.config.ts) normal sunucu çalışmasında hangi sayfaların ilk HTML'ini nerede oluşturacağını belirler. `pages/` altında 44 dosya var. Aşağıda her dinamik dosya bir kez sayıldı. Aynı şablondaki model ve ürünler ayrı birer sayfa dosyası sayılmadı.

| Rota | Mod | İçerik ve gerekçe |
| --- | --- | --- |
| `/` | SSR | Ana ürün ve duyurular ilk yanıtta görünür. |
| `/models` | SSR | Mevcut modelleri ve başlangıç fiyatlarını listeler. |
| `/[model]` | SSR | `/desktop`, `/laptop12`, `/laptop13`, `/laptop13pro`, `/laptop16` ve `/keyboard` için modele göre başlık, galeri ve teknik bilgiler değişir. |
| `/configure/[model]` | SSR | Seçilen sürüm, seçenekler ve başlangıç fiyatı doğrudan bağlantıda da yüklenir. |
| `/marketplace`, `/marketplace/[slug]` | SSR | Genel katalog ve kategori sonuçları filtrelere göre değişir. |
| `/search` | SSR | Paylaşılan sorgu açıldığında sonuçlar ilk HTML içinde gelir. |
| `/products/[slug]` | SSR | Ürün, görseller, varyantlar ve benzer ürünler ilk yanıtta yer alır. Kişisel değerlendirmeler girişten sonra yüklenir. |
| `/brands/[slug]`, `/campaigns/[slug]` | SSR | Markaya ve kampanyaya ait ürünler aynı listeyi kullanır. |
| `/blog`, `/blog/[slug]`, `/blog/category/[category]` | SSR | Yazının, konunun veya arşiv sayfasının kendi başlığı ve açıklaması vardır. |
| `/[...path]` | SSR | Eşleşmeyen adresler 404 döner. Genel hata görünümü `error.vue` dosyasındadır. |
| `/about`, `/sustainability`, `/framework-for-business` | SSG | Şirket, sürdürülebilirlik ve kurumsal kullanım bilgileri derlemede hazırlanır. |
| `/support`, `/contact-us`, `/guides`, `/linux` | SSG | Yardım, iletişim, rehberler ve Linux bilgileri seyrek değişir. Form ve açılır sorular tarayıcıda çalışır. |
| `/privacy`, `/returns`, `/terms`, `/terms-of-sale` | SSG | Gizlilik, iade, kullanım ve satış metinleri oturumdan bağımsızdır. |
| `/warranty`, `/your-europe-guarantee-rights`, `/accessibility-statement` | SSG | Garanti ve erişilebilirlik metinleri sabittir. |
| `/locale/edit` | SSR | Ülke ve dil formu ilk HTML ile gelir. Kayıtlı tercih tarayıcıda uygulanır. |
| `/login`, `/signup`, `/password/recover` | CSR | Giriş, kayıt ve parola formları Firebase kullanır. Eski `/sign-in`, `/sign-up` ve `/forgot-password` adresleri de çalışır. |
| `/account`, `/account/addresses`, `/account/favorites`, `/account/reviews` | CSR | Profil, adresler, favoriler ve yorumlar oturum sahibine aittir. |
| `/account/configurations` | CSR | Kullanıcının kayıtlı bilgisayarlarını getirir, düzenlemeyi veya kaldırmayı sağlar. |
| `/account/orders`, `/account/orders/[id]` | CSR | Kişisel sipariş listesi ve ayrıntıları giriş gerektirir. |
| `/cart` | CSR | Misafir sepeti tarayıcıda tutulur. Girişte hesap sepetiyle birleşir. |
| `/checkout/address`, `/checkout/shipping`, `/checkout/payment` | CSR | Adres, kargo ve ödeme kullanıcıya, sepete ve bir önceki adıma bağlıdır. |
| `/orders/[id]` | CSR | Yeni siparişin onayını yalnız sahibi görür. |

`/checkout` adresi `/checkout/address` sayfasına gider. `reference.global.ts` arşivdeki bölge önekini ve eski bağlantıları yerel yollara çevirir. `auth`, `guest`, `cart-not-empty` ve `checkout-step` sırasıyla oturumu, misafir sayfalarını, boş sepeti ve eksik teslimat adımlarını denetler.

Pencere ve panelleri ayrı sayfa olarak saymadım. Mobil menü, mini sepet, giriş, filtreler ve hızlı önizleme ortak arayüz durumunu kullanır. Adres düzenleme, model karşılaştırma ve parça yardımı ilgili bölümde açılır. Bildirimler `SiteFeedback` üzerinden gösterilir.

## Dizinler ve veri akışı

| Konum | Görevi |
| --- | --- |
| `pages/` ve `layouts/` | 44 sayfa, 5 yerleşim. `default`, `auth`, `configuration`, `checkout` ve `account` içeriği `slot` üzerinden alır. |
| `components/atoms/` | 21 küçük bileşen. Örneğin `PriceText` tutarı biçimlendirir. |
| `components/molecules/` | 34 bileşen. `ProductCard` ve `QuantitySelector` veriyi props ile alır, kullanıcı işlemini emit ile bildirir. |
| `components/organisms/` | 71 bölüm. `ProductGrid` kartları listeler, `MiniCart` ve `BagItems` aynı sepeti gösterir. |
| `stores/` | Pinia ile `catalog`, `cart`, `checkout`, `auth`, `favorites` ve `ui` durumları paylaşılır. |
| `composables/`, `middleware/` | 12 composable ve 6 rota denetimi. Örneğin `useProducts` katalog sorgusunu, `usePlaceOrder` siparişi yönetir. |
| `types/`, `utils/` | 78 dışa aktarılan tip ve arayüz. Fiyat, adres, stok ve uyumluluk hesapları ayrı fonksiyonlarda tutulur. |
| `server-api/`, `server-api/data/` | Express, sorgu işlevleri ve örnek JSON dosyaları. |
| `plugins/`, `services/` | İstemci eklentisi Firebase'i gerektiğinde yükler. Oturum ve belge işlemleri `services/firebase.ts` içindedir. |
| `assets/css/`, `public/`, `data/` | Ortak stiller, yerel medya, gezinme ve yardım içeriği. |
| `scripts/`, `tests/` | Örnek hesap, statik adres üretimi, HTML denetimi, Vitest ve emülatör testleri. |

### Express

[API](server-api/app.ts) 20 GET yolu sunar. Aşağıdaki yolların başına `/api` gelir. CORS için yerel adresler kabul edilir. Geçersiz filtre 400, bulunmayan kayıt 404, beklenmeyen sunucu hatası 500 döner.

| İş | Yollar |
| --- | --- |
| Durum ve tanıtım | `/health`, `/banners` |
| Kategori, marka ve kampanya | `/categories`, `/categories/:slug`, `/brands`, `/brands/:slug`, `/campaigns`, `/campaigns/:slug` |
| Model ve yapılandırma | `/models`, `/models/:slug`, `/configurations/:slug` |
| Liste, arama ve seçim | `/products`, `/search`, `/suggestions`, `/selection` |
| Ürün | `/products/:slug`, `/products/:slug/related`, `/products/:slug/variants` |
| Blog | `/blog`, `/blog/:slug` |

`/products` ve `/search` aynı [sorgu işlevini](server-api/query.ts) kullanır. Önce filtreleme, ardından sıralama ve sayfalama yapılır. Örnek olarak [ilk altı USB-C sonucu](http://127.0.0.1:3001/api/search?q=USB-C&sort=price-asc&page=1&limit=6) ve [Laptop 13 Pro ile uyumlu ürünler](http://127.0.0.1:3001/api/products?compatibility=laptop13pro&sort=title&page=1&limit=12) açılabilir.

`systems.json`, `parts.json` ve `keyboards.json` dosyalarında 579 ürün kodu var. Katalogda 12 kategori ve 11 marka bulunur. Genel listede 577 ürün görünür. İki eğitim sürümüne **For Business** sayfasından veya `EDU` aramasıyla ulaşılır. Bir ürün birden çok kategoride görünebildiği için kategori adetlerinin toplamı farklı olabilir.

### Firebase

E-posta ve parola girişini Firebase Authentication yapar. Google düğmesi Firebase oturum penceresini açar. Bulutta bu seçenek için Google sağlayıcısı etkin olmalı. Gerçek bir Google hesabıyla giriş denenmedi. [Firestore kuralları](firestore.rules) ile `users`, `carts`, `favorites`, `addresses`, `reviews` ve `orders` koleksiyonlarında belge adı oturumdaki kullanıcı kimliğiyle eşleştirilir. Bir kullanıcı başka birinin belgesini okuyamaz, yazamaz veya koleksiyonu listeleyemez. Kayıtlı yapılandırmalar kullanıcı belgesinde tutulur. `runTransaction` sepeti yeniden okuyup siparişi kaydeder ve sepeti boşaltır. Başka bir sekme aynı siparişi tamamladıysa ikinci kayıt engellenir.

Bulut bağlantısını denemek için kendi Firebase projenizde e-posta/parola girişini etkinleştirin. Firestore'un varsayılan veritabanına bu projenin kurallarını uygulayın. `.env.example` dosyasını `.env` olarak kopyalayın. `NUXT_PUBLIC_FIREBASE_MODE` değerini `cloud` yapın. `ID`, `APP` ve `KEY` son ekli alanlara web uygulamasının `projectId`, `appId` ve `apiKey` değerlerini girin. İkinci terminalde `npm run local` yerine `npm run dev` çalıştırın. Örnek emülatör hesabı bulutta oluşturulmaz. Tarayıcıya yönetici anahtarı veya servis hesabı vermeyin.

## Kontroller

| Komut | Beklenen sonuç |
| --- | --- |
| `npm run check` | Nuxt strict tip denetimi ve 17 dosyadaki 122 Vitest testi geçer. |
| `npm run test:firebase` | `npm run local` açıkken çalışır. Ayrı hesapla altı koleksiyonun sahipliğini ve sipariş kaydını sınar. |
| `npm run build` | Sunucu çıktısı ile 14 bilgi sayfasının HTML'i üretilir. `npm run preview` ile incelenebilir. |
| `npm run generate` | Statik çıktı oluşturulur. [Kontrol betiği](scripts/check-html.ts) 738 adreste başlık, açıklama, h1 ve Open Graph alanlarını, 18 bilgisayar adresinde yönlendirmeyi denetler. |

Derleme ve statik üretim sırasında API açık kalsın. `build` ve `generate` aynı `.output` klasörünü yeniler. Sunucu önizlemesi için en son `build` çalıştırın. `generate` çıktısı sunucu tarafındaki sorguların yerini tutmaz. Canlı filtreler için Express, hesap ve sipariş için Firebase gerekir.

Chrome'da 320, 390, 820, 1024, 1281 ve 1692 piksel genişliklerinde seçili ekranlar denendi. Klavyeyle öneri seçimi, Escape ile paneli kapatma, odak dönüşü, mobil filtre, yapılandırıcı ve ödeme adımları incelendi. Kontrol edilen üretim akışında konsol ve hidrasyon hatası görülmedi.

[59 satın alma senaryosunda](tests/fixtures/senaryolar.csv) telefon, masaüstü ve sepet düzenleme ekranlarındaki fiyatlar kayıtlı. [Fiyat testi](tests/observedPrices.test.ts) bu seçimleri tekrarlayıp tutarı, kaporayı ve teslim grubunu denetler. Tek başına çalıştırmak için `npm test -- tests/observedPrices.test.ts` komutunu kullanın.

Laptop 12, 13, 13 Pro ve 16 için 22 sekme ve 16 sürüm denendi. Telefon ve masaüstünde 17 ürün kartı açıldı. Kataloğa geri dönünce odak ve kaydırma konumu korundu.

## Kaynaklar ve sınırlar

- Hocamın 21 Aralık’taki açıklamasından sonra logo ve ürünlere ait medya dosyaları için [Framework mağazasının](https://frame.work/fr/en) yerel arşivini kullandım. Sayfalar ve etkileşimler Vue ile yazıldı. Uygulama hedef mağazanın API'lerini çağırmaz.
- Arşivde eksik olan iletişim resimleri, garanti bildirimi, Google simgesi, bayraklar, bazı donanım görselleri ve Factory Seconds kitinin ek fotoğrafları herkese açık sayfalardan Chrome ile alındı. Bazı ürün galerileri katalog görselini kullanır. Bazı uzun tanıtımlar kısaltıldı. Yasal metinler yerel arşive aittir. Blogda 133 yazının metinleri, yazı içi görseller ve bağlantılar bulunur. Haricî içerikler ve tablolar bağlantıyla açılır. Oturum gerektiren hesap ve ödeme ekranları ders akışına göre modellendi.
- Arşivden 672 bağlantı yerel sunucuda denendi. Aynı sayfaya yönlenen bağlantılar da bu sayıya dahildir. 669 bağlantı sayfa açtı. `8bitdo-ultimate-2c-wireless-controller`, `desktop-mainboard-amd-aimax400` ve `framework-computer-t-shirt` arşivde hata metni gösterir. Uygulama bu adreslerde HTTP 404 döner.
- Konum sayfasında 200 ülke ve bölge yer alır. Tercih bu tarayıcıda saklanır. Arayüz İngilizce kalır. Fransızca ve Almanca seçenekleri yalnızca konum formuna uygulanır. 144 para biriminde ders için sabit örnek kurlar kullanılır.
- Stok, fiyat farklarının bir kısmı, kur, kargo, depozito ve ödeme örnektir. Bülten ve iletişim formları ileti göndermez. Yorumlar kullanıcıya özeldir. Gerçek stok rezervasyonu yoktur. Hatırlatma formu adres göndermez. Ödeme ekranında yalnızca örnek kartlar seçilir.
- Canlı mağazadaki bazı değerler arşivden farklıydı. Fiyatlar Fransa için gözlem anını yansıtır. Eski Intel 13 ürün bağlantısı mağazada olduğu gibi 404 verir. Laptop 16'da işlemci değiştiğinde dokunmatik yüzeyi yeniden seçmek gerekebilir. Mağazada gözlenen 80 € mükerrer ücret burada uygulanmaz. Dış bağlantılar, doğrulama servisleri ve hesap işlemleri mağazadan farklı olabilir.
- [AGENTS.md](AGENTS.md) geliştirme kurallarını, [AI-LOG.md](AI-LOG.md) yapay zekâ desteğini ve yapılan düzeltmeleri açıklar. Site yayımlanmadı.
