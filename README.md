# Dünyada Neredeyim? — Profesyonelleştirilmiş 360° Konum Oyunu

Bu geliştirme `dev/konum-oyunu-profesyonel` dalında hazırlanmıştır. Ana dal (`main`) değiştirilmemiştir.

## Sekiz kaynak dosyanın tamamı

Kullanıcının sağladığı sekiz dosyanın tamamı bu dalda korunmaktadır:

| Kaynak dosya | GitHub konumu | Açıklama |
|---|---|---|
| `konum-oyunu.html` | [Aç](konum-oyunu.html) | Profesyonelleştirilmiş aktif sayfa |
| `konum-oyunu.js` | [Aç](konum-oyunu.js) | Profesyonelleştirilmiş aktif oyun mantığı |
| `konum-oyunu.css` | [Aç](konum-oyunu.css) | Profesyonelleştirilmiş aktif tasarım |
| `konum-verileri.js` | [Aç](konum-verileri.js) | Orijinal ülke/konum veri dosyası; değiştirilmedi |
| `konum-oyunu-360.js` | [Aç](konum-oyunu-360.js) | Önceki 360° sürümü; değiştirilmedi |
| `konum-oyunu-360-v2.js` | [Aç](konum-oyunu-360-v2.js) | Önceki 360° sürümü; değiştirilmedi |
| `konum-oyunu-360-v3.js` | [Aç](konum-oyunu-360-v3.js) | Önceki 360° sürümü; değiştirilmedi |
| `konum-oyunu-360-v4.js` | [Aç](konum-oyunu-360-v4.js) | Önceki 360° sürümü; değiştirilmedi |

Güncellenerek değiştirilen üç dosyanın yüklediğin ilk halleri ayrıca `archive/originals/` klasörüne konmuştur:
- `archive/originals/konum-oyunu.html`
- `archive/originals/konum-oyunu.js`
- `archive/originals/konum-oyunu.css`

Dört eski 360° JS dosyası ve `konum-verileri.js` kendi kök yollarında orijinal halleriyle korunmaktadır.

## Çalıştırma

1. Bu dalı test/önizleme ortamına al.
2. `konum-oyunu.html` dosyasını HTTPS üzerinden aç.
3. Harita için Leaflet, 360° görüntüleyici için Pannellum CDN'den yüklenir.
4. Panoramax'ta uygun 360° görüntü bulunamazsa aynı turun koordinatlarında Google Street View yedeği açılır.

Oyun küresel 16 şehir/bölge havuzundan 5 tur seçer. Her turun süresi 60 saniyedir. En yüksek puan tarayıcıda `localStorage` ile saklanır; depolama kapalıysa oyun çalışmaya devam eder.

## Yapılan iyileştirmeler

- Harici kütüphane yükleme hatalarına ve yedek görünüm davranışına karşı korumalar.
- Panoramax sorgularında 360° alan filtresi ve 12 saniyelik zaman aşımı.
- Koordinat, sekans sıralaması, görüntü kaynağı ve mevcut lisans bağlantısı desteği.
- Boş sonuç veya bozuk panorama durumunda tur kilitlenmeden Google Street View yedeği.
- Önceki turdan geç gelen yanıtların yeni turu bozmaması için istek belirteçleri.
- Mobil ekranlar, klavye kontrolleri, odak görünümü ve azaltılmış hareket tercihi.

## Yayınlama notu

Bu çalışma henüz `main` dalına birleştirilmemiştir. Ana sitede yayımlamak için değişiklikleri inceleyip bu dalı `main` ile birleştirmen gerekir. Panoramax, Google Maps, Esri ve CDN hizmetlerinin kullanılabilirliği dış servis durumuna bağlıdır; her şehirde 360° kapsama garanti edilmez.

## Kontrol notu

JavaScript sözdizim kontrolleri ve API/Street View yedeği için taklit yanıtlı duman testleri başarıyla tamamlandı. Gerçek tarayıcı testi bu çalışma ortamındaki Chromium başlatma sorunu nedeniyle tamamlanamadı; harici servislerin canlı uçtan uca kullanılabilirliği ayrıca doğrulanmadı.
