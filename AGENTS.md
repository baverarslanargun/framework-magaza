# Framework dönem projesi

Bu çalışma ders içindir. Siteyi yayımlama, hedef mağazanın servislerine istek gönderme.
21 Aralık tarihli öğretim üyesi açıklaması ve öğrencinin seçimi doğrultusunda logo
ve ürün fotoğrafları için yerel Framework arşivini kullan. Kaynağı belirt.
Sayfaları ve etkileşimleri Vue ile yaz. Mağazanın HTML, CSS ve JS dosyalarını taşıma.
Arayüzü ve rotaları referanstaki gibi İngilizce yaz. README ve rapor Türkçe olsun.
Hata mesajı sorunu ve kullanıcının yapabileceği işlemi anlatsın.

## Kod

- Nuxt 3 ve Vue 3 kullan. Bileşenlerde `<script setup lang="ts">` kullan.
  Strict TypeScript açık kalır. Açık any kullanma. Form ve API tiplerini types/ altında tut.
- Bileşenler PascalCase, composable adları use ile başlayan camelCase, rotalar küçük harf ve düz tire ile yazılır.
- Atomlar bağımsızdır. Moleküller atomları birleştirir. Her iki katmanda props ve emits kullan.
  Bu katmanlara API, store, yönlendirme veya üst katman bileşeni ekleme.
- Organizmalar bir arayüz bölümünü yönetir. Layout yalnızca yerleşimi sağlar.
  Veriyi sayfa çeker. Yerel durumda ref ve computed, paylaşılan durumda Pinia kullan.
- Kısa işlevler yaz. Yorumda yalnızca koddan anlaşılmayan kararı veya varsayımı açıkla.
- Katalog yerel JSON ve Express üzerinden gelir. Kişisel veriler Firebase istemci
  eklentisinden geçer. Firestore belge sahibini kontrol eder. Ödeme, kargo ve stok
  simüle edilir. Gerçek ödeme bilgisi alma ve saklama.
- Kod keşfinde önce codebase-memory-mcp grafiğini kullan. Kabuk işlemlerinde FastSH
  run, run_batch ve session kullan. Başka kabuğa geçmeden önce kullanıcıya bildir.

## Git ve kontrol

- Ana dal main. Gerekli ek dallar feature/, fix/ veya docs/ ile başlar ve
  fast-forward ile birleştirilir.
- Tek işe odaklan. İlgili kontrolü çalıştır.
- Gizli değerler, kişisel veriler, bağımlılıklar ve derleme çıktıları Git'e girmez.
  Örnek ayarları .env.example dosyasında tut.
- Önemli ajan isteklerini, sonucu, denetimi ve fiilen yapılan düzeltmeleri AI-LOG.md
  içinde kaydet.
- Teslimde temiz kurulum, tipler, API, kullanıcı erişimi, üç ekran boyutu,
  klavye, alışveriş, build ve generate sonuçlarını doğrula.
