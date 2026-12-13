# Felsefe Rafı — BSM447 Mobil Uygulama Geliştirme Dönem Ödevi

## Öğrenci ve Ödev Bilgileri
- **Ad Soyad:** `Belal Almasri` (`BELAL ALMASRI`)
- **Öğrenci No:** `B231210555`
- **GitHub Deposu:** https://github.com/bilal-52/bsm447-odev-B231210555
- **Konu ve Varyant:** `K05 · Kitap Rafı (Open Library)` — **Varyant c: Felsefe**
- **Ek Kural (Madde 6):** `#1 · Aşağı çekince yenileme` (`RefreshControl` ile Pull-to-Refresh)
- **Kalıcı Veri Yöntemi:** `@react-native-async-storage/async-storage` (`AsyncStorage`)
- **Kullanılan API:** `https://openlibrary.org/subjects/philosophy.json?limit=30`

---

## Uygulama Mimarisi ve Özellikler
- **Liste (`ListScreen.js`):** Open Library üzerinden 30 felsefe kitabını tek seferde çeker; büyük/küçük harfe duyarsız anlık arama, `RefreshControl` ile aşağı çekince yenileme, yükleniyor göstergesi ve hata durumunda `"Tekrar Dene"` düğmesi sunar.
- **Detay (`DetailScreen.js`):** Seçilen kitabı `route.params` ile alır; kapak görseli (yoksa yer tutucu), 1950 öncesi eserler için `"Klasik"` rozeti, ilk yayın yılı, baskı sayısı, ilk 5 konu etiketi ve `"Kaydet / Kaydedilenlerden Çıkar"` düğmesini gösterir.
- **Kaydedilenler (`SavedScreen.js`):** `AsyncStorage` ile kalıcı olarak saklanan kitapları listeler; uygulama kapatılıp açıldığında kayıtlar korunur.
- **Navigasyon (`AppNavigator.js`):** Alt sekmeler (`Bottom Tab Navigator`: `Liste`, `Kaydedilenler`) ve üst yığın (`Native Stack Navigator`: `Detay`).

---

## Ekran Görüntüleri (3 Ekran)

| Liste Ekranı | Detay Ekranı | Kaydedilenler Ekranı |
| :---: | :---: | :---: |
| ![Liste](screenshots/01_liste.jpg) | ![Detay](screenshots/02_detay.jpg) | ![Kaydedilenler](screenshots/03_kaydedilenler.jpg) |

---

## APK ve Ekran Kaydı Bağlantıları
- **APK İndirme Bağlantısı (EAS Build):** https://expo.dev/artifacts/eas/4EbbNwA-LmGq9ubjUYPsydn0KBQW6OjnoC_bTzE054U.apk
- **EAS Build Kayıt Sayfası:** https://expo.dev/accounts/bbb52/projects/bsm447-odev-b231210555/builds/ed632d22-f60e-4aaa-999b-d6ca83c5aa07
- **Ekran Kaydı Bağlantısı (En fazla 1 dakika, 3 ekran + kalıcılık testi):** https://drive.google.com/file/d/17JhfvydNpo7s6k7CuiHuF68Thd-SrWKF/view?usp=drive_link

---

## Kurulum ve Çalıştırma
```bash
npm install
npx expo start
```

Kontrol komutu:
```bash
npx expo-doctor
```
