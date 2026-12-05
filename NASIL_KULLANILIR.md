# İlk Satışa Kadar Adım Adım Yol Haritası

Site hazır (`d:\Work\sosyal_medya_para_kazanma`). Bundan sonra ilk paranı kazanana kadar sırasıyla yapacağın 5 net adım:

---

## Adım 1: İlk Dijital Ürünü Paketle (Bugün)
- **AI Skill satıyorsan:** Skill klasörünü (`SKILL.md` + varsa scriptler) + 1 sayfalık *"Nasıl Kurulur?"* PDF'ini tek bir `.zip` dosyası yap.
- **Rehber satıyorsan:** Temiz bir `.pdf` çıktısı al.
- **Şablon / Minik Ürün satıyorsan:** `.zip` veya Notion kopyalama linkini içeren 1 sayfalık erişim `.pdf`'i hazırla.

*(İstersen ilk ürününü bana söyle — ZIP paketini ve "Nasıl Kurulur?" PDF'ini burada birlikte 10 dakikada hazırlayalım.)*

---

## Adım 2: Shopier'da Ürünü Aç & Otomatik Teslimatı Bağla (10 Dakika)
1. `shopier.com` üzerinden **bireysel** mağaza aç (vergi levhası istemez, aylık ücret 0 TL).
2. Shopier panelinde **Uygulamalar (App Store)** → **"Dijital Ürün Teslimatı"** uygulamasını ücretsiz aktif et.
3. **Ürün Ekle** → Başlık, fiyat, kısa açıklama gir → Dijital Ürün Teslimatı bölümüne `.zip` veya `.pdf` dosyanı yükle.
4. Oluşan **Shopier ürün linkini** kopyala (`https://www.shopier.com/XXXXXXXX`).

---

## Adım 3: Siteyi Güncelle & Ücretsiz Yayınla (5 Dakika)
1. `data/store.js` dosyasını aç:
   - `SITE_CONFIG` içinden Instagram/YouTube/X linklerini ve e-postanı yaz.
   - `PRODUCTS` içindeki ürünün `shopierUrl` alanına kopyaladığın Shopier linkini yapıştır (henüz satmadığın demo ürünlerde `active: false` yap).
2. **Ücretsiz Yayına Al:**
   - **En hızlı yol:** `app.netlify.com/drop` adresine gir, `d:\Work\sosyal_medya_para_kazanma` klasörünü sürükleyip bırak. 15 saniyede ücretsiz HTTPS siten yayında!
   - **Sürekli güncelleyeceksen:** Klasörü GitHub'a atıp **Vercel**'e bağla; `store.js`'yi her değiştirdiğinde site otomatik yenilenir. *(İleride kendi `.com` domainini ücretsiz bağlarsın.)*

---

## Adım 4: Instagram "Yoruma Yaz → DM'den Link Gitsin" Kurulumu (5 Dakika)
1. Instagram hesabının **Profesyonel Hesap** (İçerik Üretici) olduğundan emin ol.
2. **LinkDM** (`linkdm.com`, ayda 1.000 DM'e kadar ücretsiz) veya **CreatorFlow** hesabı açıp Instagram'ını resmi Meta ekranından bağla.
3. Yeni kural ekle:
   - **Tetikleyici (Keyword):** örn. `SKILL`, `REHBER` veya `PAKET`
   - **Yorum Yanıtı:** `"DM kutunu kontrol et! 🚀"`
   - **DM Mesajı:** `"Selam! Bahsettiğim paketi buradan inceleyip anında indirebilirsin 👇 https://seninsiten.com/?urun=ai-icerik-skill-paketi"`
   *(Linki sitendeki ürün kartının yanındaki zincir ikonuna basarak tek tıkla kopyalayabilirsin.)*

---

## Adım 5: İlk Satışlar Gelince Yasal / Vergi Adımı
- İlk 5–10 satışta piyasa ve talep doğrulandıktan sonra, **yeni işinde SSK (4/A) girişin başladıktan sonra** bir mali müşavire danış:
  - Dijital dosya/şablon satışı düzenli gelire dönerse (29 yaş altıysan Genç Girişimci avantajıyla) şahıs şirketi veya uygun kapsama göre 20/B planlaması yap.
