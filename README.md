# Dünyada Neredeyim? — Profesyonelleştirilmiş 360° Konum Oyunu

Bu geliştirme, `dev/konum-oyunu-profesyonel` dalında hazırlanmıştır. Ana dal (`main`) değiştirilmemiştir.

## Dosyalar

- `konum-oyunu.html` — oyun arayüzü ve erişilebilir sayfa yapısı
- `konum-oyunu.js` — oyun akışı, 360° panorama arama, tahmin haritası, puanlama ve yedek görünüm
- `konum-oyunu.css` — masaüstü/mobil tasarım ve erişilebilirlik stilleri

Üç dosya depo kök dizininde tutulur. HTML dosyası CSS ve JS dosyalarını aynı dizinden yükler.

## Çalıştırma

1. Bu dalı test veya önizleme ortamına al.
2. `konum-oyunu.html` dosyasını HTTPS üzerinden aç.
3. Harita için Leaflet, 360° görüntüleyici için Pannellum CDN'den yüklenir.
4. Panoramax'ta uygun 360° görüntü bulunamazsa aynı turun koordinatlarında Google Street View yedeği açılır.

Oyun her oturumda küresel 16 şehir/bölge havuzundan 5 tur seçer. Her turun süresi 60 saniyedir. En yüksek puan tarayıcıda `localStorage` ile saklanır; depolama kapalıysa oyun çalışmaya devam eder.

## Yapılan iyileştirmeler

- Harici kütüphanelerin yüklenememesi için hata ve yedek davranışları eklendi.
- Panoramax sorgularına 360° alan filtresi ve 12 saniyelik zaman aşımı eklendi.
- API sonucundan koordinat, sekans sıralaması, görüntü kaynağı ve mevcut lisans bağlantısı okunur.
- Boş sonuç veya bozuk panorama durumunda tur kilitlenmeden Google Street View yedeğine geçilir.
- Önceki turdan geç gelen yanıtların yeni turu bozmasını önlemek için istek belirteçleri kullanılır.
- Mobil ekranlar, klavye kontrolleri, odak görünümü ve azaltılmış hareket tercihi iyileştirildi.

## Yayınlama notu

Bu çalışma henüz `main` dalına birleştirilmemiştir. Ana sitede yayımlamak için değişiklikleri inceleyip bu dalı `main` ile birleştirmen gerekir. Panoramax, Google Maps, Esri ve CDN hizmetlerinin kullanılabilirliği çalışma anındaki dış servis durumuna bağlıdır; her şehirde 360° kapsama garanti edilmez.

## Kontrol notu

JavaScript sözdizim kontrolleri ve API/Street View yedeği için taklit yanıtlı duman testleri başarıyla tamamlandı. Gerçek tarayıcı testi bu çalışma ortamındaki Chromium başlatma sorunu nedeniyle tamamlanamadı; harici servislerin canlı uçtan uca kullanılabilirliği ayrıca doğrulanmadı.
