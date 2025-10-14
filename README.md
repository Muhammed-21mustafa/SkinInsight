# 🧴 Cilt Analizi Uygulaması

React Native ve Expo kullanılarak geliştirilmiş, Google AI Studio (Gemini) entegrasyonlu akıllı cilt analizi uygulaması.

## 📱 Özellikler

### 🔍 Görsel Cilt Analizi
- **Akıllı Fotoğraf Analizi**: Google Gemini AI ile cilt görsel analizi
- **Detaylı Bulgular**: Parlama, cilt tonu, gözenekler, çizgiler gibi görsel belirtiler
- **Şiddet Seviyeleri**: Her bulgu için hafif, orta, şiddetli sınıflandırması
- **Cilt Tipi Tahmini**: Görsel belirtilere dayalı cilt tipi analizi

### 💡 Kişiselleştirilmiş Öneriler
- **Odaklanılacak Alanlar**: Öncelikli bakım bölgeleri
- **İçerik Önerileri**: Spesifik aktif maddeler ve amaçları
- **Bilimsel Temelli**: Dermatoloji prensiplerine dayalı öneriler

### 📤 Paylaşım ve Kullanım
- **Sonuç Paylaşımı**: Analiz sonuçlarını sosyal medyada paylaşma
- **Kaydırılabilir Arayüz**: Uzun analiz sonuçları için kaydırma desteği
- **Responsive Tasarım**: Tüm ekran boyutlarına uyumlu

## 🛠️ Teknolojiler

- **React Native**: Mobil uygulama geliştirme
- **Expo**: Geliştirme ve dağıtım platformu
- **Google AI Studio**: Gemini Pro Vision API entegrasyonu
- **Expo Image Picker**: Fotoğraf seçme ve çekme
- **React Native View Shot**: Sonuç ekranı görüntüleme
- **Expo Sharing**: Sonuç paylaşımı

## 📦 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- Android Studio (Android geliştirme için)
- Xcode (iOS geliştirme için)

### Adım Adım Kurulum

1. **Projeyi klonlayın**
```bash
git clone <repository-url>
cd cilt-analizi-app
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Google AI Studio API Anahtarı**
   - [Google AI Studio](https://aistudio.google.com/) hesabı oluşturun
   - API anahtarı alın
   - `config.js` dosyasındaki `GOOGLE_AI_STUDIO_API_KEY` değerini güncelleyin

4. **Uygulamayı başlatın**
```bash
npx expo start
```

## ⚙️ Konfigürasyon

### API Anahtarı Ayarlama
`config.js` dosyasını düzenleyin:

```javascript
// config.js
export const GOOGLE_AI_STUDIO_API_KEY = 'YOUR_API_KEY_HERE';
```

### Gerekli İzinler
Uygulama aşağıdaki izinleri gerektirir:
- **Kamera**: Fotoğraf çekme
- **Galeri**: Fotoğraf seçme
- **Depolama**: Geçici dosya kaydetme

## 🚀 Kullanım

### 1. Fotoğraf Yükleme
- **Kamera**: "Fotoğraf Çek" butonu ile yeni fotoğraf çekin
- **Galeri**: "Galeriden Yükle" butonu ile mevcut fotoğraf seçin

### 2. Analiz Süreci
- Fotoğraf yüklendikten sonra otomatik analiz başlar
- Google Gemini AI fotoğrafı analiz eder
- Analiz süreci 10-30 saniye sürebilir

### 3. Sonuçları İnceleme
- **Tahmini Cilt Tipi**: AI'nın cilt tipi tahmini
- **Görsel Analiz**: Detaylı bulgular ve şiddet seviyeleri
- **Odaklanılacak Alanlar**: Öncelikli bakım bölgeleri
- **İçerik Önerileri**: Spesifik aktif maddeler

### 4. Paylaşım
- "Sonucu Paylaş" butonu ile sonuçları sosyal medyada paylaşın
- "Yeni Analiz Yap" butonu ile yeni fotoğraf analizi yapın

## 📱 Desteklenen Platformlar

- ✅ **Android** (API 21+)
- ✅ **iOS** (iOS 11+)
- ✅ **Web** (Sınırlı özellikler)

## 🔧 Geliştirme

### Proje Yapısı
```
cilt-analizi-app/
├── App.js              # Ana uygulama bileşeni
├── config.js           # API anahtarları ve konfigürasyon
├── package.json        # Proje bağımlılıkları
├── app.json           # Expo konfigürasyonu
├── assets/            # Uygulama görselleri
└── README.md          # Bu dosya
```

### Önemli Fonksiyonlar

#### `analyzeImageWithGoogleAIStudio(imageUri)`
- Google Gemini API ile görsel analiz
- Base64 görüntü dönüştürme
- JSON formatında sonuç döndürme

#### `handleImage(uri)`
- Fotoğraf işleme ve analiz başlatma
- Loading state yönetimi
- Hata kontrolü

#### `shareResult()`
- Analiz sonucunu görüntü olarak paylaşma
- Expo Sharing entegrasyonu

## 🐛 Bilinen Sorunlar

- **API Limitleri**: Google AI Studio ücretsiz kullanım limitleri
- **İnternet Bağlantısı**: Analiz için aktif internet bağlantısı gerekli
- **Fotoğraf Kalitesi**: Düşük kaliteli fotoğraflar analiz doğruluğunu etkileyebilir

## 🔒 Gizlilik ve Güvenlik

- **Yerel İşleme**: Fotoğraflar cihazda işlenir
- **API Güvenliği**: Google AI Studio güvenli API kullanır
- **Veri Saklama**: Fotoğraflar geçici olarak saklanır
- **Tıbbi Uyarı**: Analiz sonuçları tıbbi teşhis değildir

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

Sorularınız için issue açabilir veya iletişime geçebilirsiniz.

## 🙏 Teşekkürler

- Google AI Studio ekibine Gemini API için
- Expo ekibine harika geliştirme platformu için
- React Native topluluğuna

---

**⚠️ Önemli Not**: Bu uygulama eğitim ve bilgilendirme amaçlıdır. Ciddi cilt sorunları için mutlaka bir dermatoloğa danışınız.
