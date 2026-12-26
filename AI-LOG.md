# Yapay zekâ kullanım günlüğü

Framework’ü seçtim ve projenin ilk çalışma taslağını hazırladım. Mağazanın yerel arşivini paylaştım. Benim için en önemli kısım, bir dizüstü bilgisayar seçip parçalarını değiştirdikten sonra aynı seçimleri sepette görebilmekti.

OpenAI Codex’ten taslağı ayrıntılandırmasını, Nuxt projesini kurmasını ve uygulama kodunu yazmasını istedim. Önizlemeleri inceledim, gördüğüm farkları bildirdim ve hangi işlemlerin tekrar denenmesini istediğimi belirttim. Kod düzeltmelerini ve otomatik testleri Codex’e yaptırdım. Aşağıda isteklerimi ve denemelerin sonuçlarını özetledim.

## 1. Sayfa planı

Kodlamadan önce ödevdeki sayfalarla mağazadaki alışveriş adımlarını karşılaştırmasını istedim. Codex, PDF’yi pypdf ile okuyup tarayıcıda model seçimini inceledi. Aynı modelin hazır ve DIY sürümleri farklı seçenekler sunuyordu. Bu yüzden planda model tanıtımı ile parça seçimini iki ayrı sayfa olarak ele aldık.

## 2. İlk önizleme

İlk tasarımın görünümü ve dili arşivdeki mağazadan uzaktı. Hocamın görsellerle ilgili açıklamasını ilettim ve yerel arşivdeki logo, fotoğraf ve ürün videolarını seçtim. Arayüzün İngilizce kalmasını istedim. Örneğin telefonda dört satıra taşan ana başlık bu değişiklikten sonra üç satıra indi.

## 3. Giriş, kayıt ve ülke seçimi

Giriş ve kayıt sayfalarıyla para birimi seçicisinin orijinal siteden farklı olduğunu fark ettim. Codex’ten açılır menüleri de karşılaştırmasını istedim. Ülke aramasını ayrı bir alana taşıdı. Ardından Chrome eklentisiyle boş formda odağın ilk hatalı alana geçtiğini kontrol etti ve Türkiye için TRY seçimini denedi.

## 4. Katalogdaki ürün sayısı

Kategorileri ve parça uyumluluğunu korumak istedim. Arşivde Laptop 12 kalemi hem Accessories hem de Parts bölümündeydi. Codex, Express kataloğunda aynı ürün koduna birden fazla kategori bağladı. Katalogda 579 ürün kodu var. Genel listede bunların 577’si görünüyor. Kalan iki eğitim sürümüne kurumsal sayfadan veya aramayla ulaşabiliyorum.

## 5. Filtreleme ve sayfalama

Aramada ve kategori sayfasında aynı filtrelerin çalışmasını istedim. Codex iki sayfayı [aynı Express sorgusuna](server-api/query.ts) bağladı. Sorgu önce filtreliyor, sonra sıralıyor ve en son istenen sayfayı döndürüyor. Fiyata göre sıralanan USB kartlarında ilk iki sayfada aynı ürün tekrarlanmadı.

## 6. Mobil düzen ve hareket

Telefon ve masaüstü görüntülerini ayrı ayrı karşılaştırmasını istedim. Chrome’da sayfa yenilenirken mobil menü düğmesi kısa süreliğine masaüstünde de görünüyordu. Codex ilgili CSS seçicisini düzeltti. Fotoğraf ve videolar yüklenirken sayfanın kaymaması için de görsel alanlarının boyutlarını önceden belirledi.

## 7. USB-C aramasına USB-A neden karıştı?

Mobil filtre ve arama denemesinde USB-C sonuçlarına USB-A kartları da girdi. İlk arama işlevi USB-C’yi kısa çizgiden ikiye bölüyordu. Tek başına kalan C harfi, Card kelimesiyle de eşleşiyordu. Codex bağlantı adını tek parça olarak arayacak şekilde sorguyu düzeltti. [API testi](tests/api.test.ts) artık genişletme kartları arasında dönen her ürünün başlığında USB-C geçtiğini kontrol ediyor.

## 8. Model seçimi ve geri dönüş

Bilgisayar satın alırken bazı adımların hâlâ mağazadaki gibi çalışmadığını gördüm. Satın alma adımlarını telefonda ve masaüstünde yeniden karşılaştırmasını istedim. İlk kontrolde Codex ürün adresini doğrudan açtığı için kataloğa dönüşte listenin kaydığını gözden kaçırmıştı. Düzeltmeden sonra 17 ürün kartını iki ekran boyutunda da denedi. Geri dönünce klavye odağı ve listenin konumu korundu.

## 9. Fiyat ve kapora

Bir bilgisayarı sepete ekledikten sonra seçeneklerini değiştirince ne olduğunu da kontrol ettirdim. Codex dokuz sürümde 59 yapılandırma denedi. 44 örnekte ön sipariş kaporası vardı, 15 sistem stoktaydı. [Fiyat testi](tests/observedPrices.test.ts) aynı parçaları seçip hesaplanan tutarı mağazada, telefonda, masaüstünde ve sepeti düzenlerken kaydedilen fiyatlarla karşılaştırıyor. Bu örnekler bütün parça birleşimlerini kapsamıyor.

Canlı mağazanın misafir sepetinde deneme yapılmasına izin verdim. Codex eklediği altı yapılandırmayı denemeden sonra kaldırdı. Sepette önceden bulunan ürüne dokunmadı. Gerçek sipariş vermedik.

## 10. Sepette aynı parçadan kaç tane var?

Aynı USB-C kartını bilgisayarla birlikte ve ayrıca tek başına satın alabiliyorum. Stokta bir kart kalırsa iki sepet satırını ayrı ayrı kontrol etmek hatalı sonuç veriyor. Codex sipariş kontrolünü, aynı ürün koduna ait adetleri toplayacak şekilde değiştirdi. [Sipariş testinde](tests/order.test.ts) iki kart istenirken stok bire düştüğünde işlem durdu.

## 11. Firebase’de hesapların ayrılması

Örnek hesap ve sipariş için Firebase kullanımını onayladım. Codex, Authentication ile oturum açmayı ve Firestore’dan örnek siparişi okumayı bulutta denedi. [Emülatör testinde](tests/firebase.emulator.ts) ikinci hesapla ilk hesabın verilerine erişmeyi denedi. Firestore kuralları altı koleksiyonda da okuma ve değiştirme isteklerini reddetti.

## 12. Ödemeyi yeniden deneme

Ödemeyi gerçek kart bilgisi girmeden denemek istedim. Ödeme reddedildikten sonra başka bir kart seçilse de önceki hata mesajı ekranda kalıyordu. Codex uyarıyı güncel kart seçimine bağladı. [Form testinde](tests/forms.test.ts) de her alanı düzelttikçe ilgili uyarının kalktığını kontrol etti. Tarayıcıdaki denemede ödeme reddedilince sepet korundu. Ödeme onaylanınca Firestore siparişi kaydedip sepeti tek işlemde boşalttı.

## 13. Temiz kurulum ve statik sayfalar

Projenin başka bir bilgisayarda da kurulabilmesi için temiz kurulum ve üretim kontrollerini istedim. Windows’ta Nuxt aynı sayfanın farklı sorgularını tek önbellek dosyasına yazmaya çalışıyordu. Codex, Nuxt’ı statik üretim sırasında geçici verileri bellekte tutacak şekilde ayarladı. Üretilecek ürün adreslerini de katalogdan aldı. 24 Aralık’taki kontrolde kurulum, tip denetimi, 122 Vitest testi, Firebase emülatör testi, `build` ve `generate` geçti.

## 14. Rapor ve teslim dosyaları

İlk raporda hangi eksikleri fark ettiğim ve hangi testleri istediğim anlaşılmıyordu. Codex’ten raporu ve günlüğü bu örneklerle yeniden düzenlemesini istedim. Fiyat testinin kullandığı 59 senaryoyu projede tuttuk. Codex karşılaştırma dosyalarını depo dışında arşivledi ve sözlü savunmada kullanacağım kod rehberinin bağlantılarını güncelledi.

## 15. Özel GitHub deposu

Projeyi özel bir GitHub deposuna göndermeden önce video teslimini ve commit kurallarını kontrol etmesini istedim. Codex, yereldeki 4 dakika 28 saniyelik sunumun Git dışında kaldığını ve ana dalın `main` olduğunu doğruladı. Git geçmişini ve hazırlanan dosyaları yerel Firebase ayarları, gizli anahtar kalıpları ve GitHub dosya boyutu sınırı açısından taradı. Taramada bu kapsama giren dosya bulunmadı. GitHub deposunun özel erişimle açıldığını kontrol etti.

## Çalışma tarihleri

İlk deneme ayrı bir depoda kaldı. Bu depoda ilk sürümü 22 Aralık 2026’da, dizüstü bilgisayarlarla ilgili son karşılaştırmaları 24 Aralık’ta tamamladık.
