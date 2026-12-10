/**
 * ============================================================
 * MAĞAZA & ÜRÜN YÖNETİM DOSYASI — Mehmet Buğra Kara
 * ============================================================
 * Yeni ürün eklemek, fiyat değiştirmek veya Shopier linkini
 * güncellemek için SADECE bu dosyayı düzenlemen yeterli.
 *
 * Aktif DM Otomasyon Linklerin:
 *   - "egitim"    -> https://seninsiten.com/?urun=egitim
 *   - "yetenek"   -> https://seninsiten.com/?urun=yetenek
 *   - "claude"    -> https://seninsiten.com/?urun=claude
 *   - "otomasyon" -> https://seninsiten.com/?urun=otomasyon
 *   - "asistan"   -> https://seninsiten.com/?urun=asistan
 */

window.SITE_CONFIG = {
  brandName: "Mehmet Buğra Kara",
  brandDot: ".",
  fullName: "Mehmet Buğra Kara",
  roleBadge: "Veri Bilimi & AI Ürünleri — Lansman İndirimi Aktif",
  heroTitleStart: "Veri bilimi ve",
  heroTitleItalic: "AI iş akışlarını",
  heroTitleEnd: "hızlandıran pratik ürünler.",
  heroSubtitle:
    "Uzun teoriler yok. Doğrudan indirip projelerinde kullanabileceğin kapsamlı rehberler, tak-çalıştır AI skill paketleri ve uygulamalı otomasyon şablonları.",
  primaryCta: "Ürünleri Keşfet",
  secondaryCta: "Nasıl Çalışır?",
  contactEmail: "iletisim@mehmetbugrakara.com",
  socials: [
    { label: "GitHub", url: "https://github.com/mehmetbugrakara" },
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "YouTube", url: "https://youtube.com/" },
  ],
  trustItems: [
    {
      title: "Anında Dijital Teslimat",
      desc: "Ödeme onaylandığı saniye indirme bağlantısı ekranına ve e-postana düşer.",
    },
    {
      title: "Shopier Güvenli Ödeme",
      desc: "256-bit SSL korumalı ödeme altyapısı, banka/kredi kartı ve taksit desteği.",
    },
    {
      title: "Kur & Kullan Formatı",
      desc: "Gerçek projelerden çıkmış, doğrudan uygulanabilir AI skill'leri ve kapsamlı PDF rehberler.",
    },
  ],
  faqs: [
    {
      q: "Satın aldıktan sonra dosyalara nasıl erişeceğim?",
      a: "Shopier üzerinden ödemeni tamamladığın anda ekranda indirme düğmesi açılır ve aynı bağlantı otomatik olarak e-posta adresine gönderilir.",
    },
    {
      q: "AI Skill paketlerini kurmak için ileri düzey kod bilmem gerekir mi?",
      a: "Hayır. Her paketin içinde adım adım kurulum rehberi ve ilgili klasöre doğrudan kopyalayacağın hazır dosyalar bulunur.",
    },
    {
      q: "Kredi kartına taksit seçeneği var mı?",
      a: "Evet. Shopier ödeme ekranında bankana göre kredi kartına taksit veya tek çekim (Troy dahil tüm kartlar) seçeneklerini kullanabilirsin.",
    },
    {
      q: "Ödeme sonrası bir sorun yaşarsam kime ulaşabilirim?",
      a: "Sipariş numaranla birlikte Instagram DM üzerinden doğrudan bana ulaşabilirsin, aynı gün dönüş yapıyorum.",
    },
  ],
};

/**
 * ÜRÜN LİSTESİ
 * - active: false yaparsan ürün silinmeden vitrinden gizlenir.
 * - id: URL linkinde kullanılır (?urun=id).
 * - shopierUrl: Shopier ürün sayfanın tam linkini buraya yapıştır.
 */
window.PRODUCTS = [
  {
    id: "egitim",
    active: true,
    featured: true,
    category: "Rehber & PDF",
    badge: "Amiral Paket",
    title: "Uçtan Uca Veri Bilimi Bootcamp Rehberi",
    subtitle: "Sıfırdan gerçek veri projelerine kapsamlı yol haritası + SHAP, Vanna SQL ve Model Drift bonusları.",
    description:
      "Dağınık kaynaklar arasında kaybolmadan veri bilimini sistemli şekilde öğrenmen ve portföy projeleri üretmen için hazırlanan ana çalışma rehberi. Temel Python/EDA adımlarından makine öğrenmesine, üstüne 3 ileri seviye uygulama rehberi (SHAP, Vanna SQL, Model Drift) tek pakette.",
    price: 400,
    oldPrice: 1000,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/mehmetbugrakara/53902039",
    deliveryNote: "Ödeme sonrası anında dijital paket (Bootcamp + 3 ileri bonus rehber)",
    theme: "cobalt",
    stats: ["Ana Bootcamp Rehberi", "+3 İleri Bonus", "Anında İndirme"],
    highlights: [
      "Sıfırdan ileri seviyeye haftalık yapılandırılmış veri bilimi çalışma planı",
      "Python, Pandas, EDA, özellik mühendisliği ve makine öğrenmesi uygulama akışları",
      "Bonus 1: SHAP ile Model Yorumlanabilirliği Rehberi",
      "Bonus 2 & 3: Vanna AI ile SQL Otomasyonu + Evidently Model Drift Rehberi",
    ],
    forWho: [
      "Veri bilimine nereden ve hangi sırayla başlayacağını netleştirmek isteyenler",
      "Teoriyi geçip gerçek veri setleriyle uçtan uca portföy projesi çıkarmak isteyenler",
      "Model drift, SHAP ve AI-SQL gibi sektörde aranan ileri pratikleri öğrenmek isteyenler",
    ],
  },
  {
    id: "claude",
    active: true,
    featured: true,
    category: "AI Skill",
    badge: "4'ü 1 Arada",
    title: "Claude Code & Prompt Mühendisliği Pro Paketi",
    subtitle: "Komut rehberi, en popüler AI skill'leri, Prompt Atlası ve token tasarruf kurulumu tek sette.",
    description:
      "Claude Code ve modern AI kodlama araçlarını yüzeysel değil, profesyonel seviyede kullanmak için gereken 4 temel kaynak bir arada. Günlük komutlar, hazır skill mimarisi, kapsamlı Prompt Atlası ve Caveman token optimizasyon kurulumuyla hızını ve verimini katla.",
    price: 280,
    oldPrice: 650,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/mehmetbugrakara/53902076",
    deliveryNote: "Ödeme sonrası anında 4'lü dijital rehber & kurulum paketi",
    theme: "amber",
    stats: ["4 Kaynak Bir Arada", "Prompt Atlası", "Token Tasarrufu"],
    highlights: [
      "Claude Code Hızlı Başvuru & İleri Komutlar Rehberi",
      "En Popüler Claude Code Skill'leri Kurulum & Kullanım Kılavuzu",
      "Prompt Atlası: Etkili prompt yazımı için kapsamlı sözlük ve kalıplar",
      "Caveman Kurulum Rehberi: Çıktı kalitesini bozmadan ciddi token tasarrufu",
    ],
    forWho: [
      "Claude Code, Cursor veya Antigravity ile her gün iş üreten geliştirici ve analistler",
      "Prompt kalitesini standartlaştırıp daha az tokenla daha net sonuç almak isteyenler",
      "Dağınık AI ipuçları yerine tek bir derli toplu başucu seti arayanlar",
    ],
  },
  {
    id: "yetenek",
    active: true,
    featured: true,
    category: "AI Skill",
    badge: "En Popüler",
    title: "Veri Bilimi AI Agent Skill Paketi",
    subtitle: "AI kodlama asistanlarını uzman bir veri bilimciye dönüştüren tak-çalıştır SKILL.md seti.",
    description:
      "Her analizde sıfırdan uzun prompt yazma. Veri temizleme, otomatik EDA, özellik mühendisliği, model kıyaslama ve raporlama için özel olarak hazırlanmış veri bilimi skill dosyalarını ajanına tek seferde ekle, dakikalar içinde standart ve temiz çıktı al.",
    price: 200,
    oldPrice: 500,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/mehmetbugrakara/53902122",
    deliveryNote: "Ödeme sonrası anında ZIP indirme + 2 dakikalık kurulum kılavuzu",
    theme: "emerald",
    stats: ["Hazır SKILL.md Seti", "Tak-Çalıştır ZIP", "Kurulum Rehberi"],
    highlights: [
      "Veri bilimi projelerine özel optimize edilmiş hazır AI skill dosyaları",
      "Otomatik keşifsel veri analizi (EDA) ve veri kalitesi kontrol akışları",
      "Model eğitimi, metrik karşılaştırma ve raporlama standartları",
      "Claude Code, Antigravity ve Cursor için adım adım kurulum rehberi",
    ],
    forWho: [
      "Veri analizi ve Python projelerinde AI ajanları aktif kullananlar",
      "Tekrarlayan veri temizleme ve raporlama işlerini hızlandırmak isteyenler",
      "Tutarlı, hatasız ve tekrarlanabilir veri bilimi çıktıları arayanlar",
    ],
  },
  {
    id: "otomasyon",
    active: true,
    featured: false,
    category: "Şablon & Araç",
    badge: "Hızlı Başlangıç",
    title: "AI ile İçerik Otomasyonu Rehberi",
    subtitle: "Veri çekmeden video render'a, YouTube Shorts ve Instagram Reels otomatik paylaşımından Yorum→DM botuna tam sistem.",
    description:
      "İçerik üretimini ve paylaşımını tek tek elle yapma. Skill pipeline ile veriden metne ve videoya giden üretim hattını, resmi API'lerle YouTube Shorts ve Instagram Reels otomatik paylaşım kuyruğunu (GitHub Actions / Google Drive) ve ücretsiz Yorum→DM botu mimarisini tek rehberde öğren.",
    price: 150,
    oldPrice: 350,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/mehmetbugrakara/53902287",
    deliveryNote: "Ödeme sonrası anında 8 aşamalı interaktif HTML + PDF rehber teslimatı",
    theme: "slate",
    stats: ["8 Aşamalı Sistem", "YT + IG Oto-Paylaşım", "Yorum→DM Botu"],
    highlights: [
      "Skill pipeline mimarisi: veri toplama, doğrulama, anlatım sesi kodlama ve video render katmanı",
      "YouTube Data API v3 + Instagram Login API ile bilgisayar kapalıyken otomatik video paylaşımı",
      "GitHub Actions + Google Drive kuyruğu ve çift paylaşım koruması (durum.json)",
      "Ücretsiz ManyChat alternatifi: Meta Webhook + Node.js ile Yorum→DM otomasyon mimarisi",
    ],
    forWho: [
      "YouTube, Instagram veya X için düzenli içerik üretmek isteyenler",
      "Tam zamanlı işinin yanında içerik üretimini hızlandırmak isteyenler",
      "Düşük bütçeyle hemen uygulanabilir bir otomasyon sistemi kurmak isteyenler",
    ],
  },
  {
    id: "asistan",
    active: true,
    featured: true,
    category: "AI Skill",
    badge: "Yeni Ürün",
    title: "AI İş Hatırlatıcı & Günlük Özet Skill Paketi",
    subtitle: "Outlook, Teams, Gmail ve toplantı transkriptlerinden sana paslanan işleri otomatik yakalayan AI asistanı.",
    description:
      "Günde onlarca mail, sohbet ve bildirim arasında kritik görevleri kaçırma. AI İş Hatırlatıcı skill'i bülten ve reklam gürültüsünü otomatik eler; sadece sana atanan, cevap bekleyen veya son tarihi olan işleri önceliklendirip her gün belirlediğin saatte önüne koyar.",
    price: 200,
    oldPrice: 500,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/mehmetbugrakara/54066848",
    deliveryNote: "Ödeme sonrası anında ZIP indirme (is-hatirlatici/SKILL.md + 2 dk Kurulum PDF'i)",
    theme: "violet",
    stats: ["8 Adım Kurulum", "Salt Okunur", "Tak-Çalıştır"],
    highlights: [
      "Outlook mail/takvim, Teams sohbet & toplantı transkriptleri, Gmail, Drive, GitHub PR ve AI ajanları taraması",
      "8 adımlı etkileşimli ilk kurulum: VIP kişiler, susturulacak kaynaklar, hassas konular ve günlük özet saati",
      "Akıllı sistem raporu filtresi: sadece hata/uyarı varsa bildirir",
      "Salt okunur %100 gizlilik: mail göndermez, silmez, veriler yalnızca kendi bilgisayarında kalır",
    ],
    forWho: [
      "Outlook, Teams ve Gmail yoğunluğunda kritik mailleri ve görevleri kaçırmak istemeyenler",
      "Toplantı transkriptlerinde kendisine atanan aksiyonları otomatik takip etmek isteyenler",
      "Kendi bilgisayarında güvenli ve salt okunur çalışan bir AI iş asistanı arayanlar",
    ],
  },
];
