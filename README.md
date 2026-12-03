# Sakin Kedi İstasyonu

Evde yalnız kalan kediler için biyoakustik sakinleştirme istasyonu. Tek bir kod tabanından iki uygulama çıkar:

- **Web uygulaması (PWA):** GitHub Pages'te yayınlanır, telefona "Ana ekrana ekle" ile kurulur, internet olmadan da açılır.
- **Android uygulaması (APK):** Aynı arayüz Capacitor ile paketlenir; arka planda çalmaya devam eder, zamanlama dokunmadan başlar.

## Klasör yapısı

```
www/                  Uygulamanın kendisi (index.html, yazı tipleri, simgeler, PWA dosyaları)
android/              Capacitor ile üretilmiş Android Studio projesi
assets/               Simge ve açılış ekranı kaynakları (1024 px)
capacitor.config.json Uygulama kimliği: com.sakinkedi.app
.github/workflows/    APK derleme ve GitHub Pages yayını
```

## İlk kurulum (bir kez)

1. GitHub'da yeni bir depo açın (ör. `sakin-kedi`) ve bu klasörü gönderin:
   ```bash
   git init && git add . && git commit -m "Sakin Kedi ilk sürüm"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADINIZ/sakin-kedi.git
   git push -u origin main
   ```
2. Depoda **Settings → Pages → Source: GitHub Actions** seçin.
3. **Actions** sekmesinde iki iş çalışır:
   - **Web (GitHub Pages):** Birkaç dakika sonra uygulama `https://KULLANICI_ADINIZ.github.io/sakin-kedi/` adresinde açılır.
   - **Android APK:** Bittiğinde işin sayfasında **Artifacts → sakin-kedi-apk** dosyasını indirin.

## APK'yı telefona kurma

1. İndirilen zip'in içindeki `sakin-kedi.apk` dosyasını telefona atın.
2. Dosyaya dokunun. "Bilinmeyen kaynaklardan yükleme" izni isterse verin.
3. İlk açılışta bildirim ve (Dinleme sekmesinde) mikrofon izni istenir.

Kalıcı bir indirme linki için sürüm etiketi gönderin; APK otomatik olarak **Releases** sayfasına eklenir:
```bash
git tag v1.0.0 && git push origin v1.0.0
```

## Android sürümünün web sürümünden farkları

| | Web (PWA) | Android |
|---|---|---|
| Zamanlama | Sayfa açıkken çalışır, açılışta bir kez dokunmak gerekir | Dokunmadan başlar, uygulama açılınca kendiliğinden etkinleşir |
| Arka plan | Tarayıcı sekmeyi durdurabilir | Ön plan hizmeti ("Sakin Kedi çalışıyor" bildirimi) sesi sürdürür |
| Ekran | Wake Lock destekleyen tarayıcılarda açık kalır | Uygulama açıkken ekran hiç kapanmaz |
| Mikrofon | Yalnızca https üzerinde | Uygulama izniyle |

## Yerelde deneme

```bash
npm install
npm run serve          # http://localhost:8080
```

Android Studio ile açmak için (Android SDK kurulu bilgisayarda):
```bash
npm run sync && npm run open
```

## Değişiklik yapınca

`www/index.html` dosyasını düzenleyip `main` dalına göndermeniz yeterli; hem web hem APK yeniden üretilir. Web sürümünde önbelleği yenilemek için `www/sw.js` içindeki `CACHE` adını artırın (ör. `sakin-kedi-v2`).

## Google Play için (ileride)

Workflow şimdilik **debug** imzalı APK üretir; elden kurmak için yeterlidir. Google Play'e yüklemek için bir imza anahtarı (keystore) oluşturup `assembleRelease` / `bundleRelease` adımı eklemek gerekir.

## Not

Sakin Kedi bir veteriner ürünü değildir. Profil, ayarlar ve olay kayıtları yalnızca cihazda tutulur; mikrofon sesi kaydedilmez.
