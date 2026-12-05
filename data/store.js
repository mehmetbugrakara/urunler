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
    shopierUrl: "https://www.shopier.com/", // <-- Shopier 'egitim' ürün linkini yapıştır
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
    shopierUrl: "https://www.shopier.com/", // <-- Shopier 'claude' ürün linkini yapıştır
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
    shopierUrl: "https://www.shopier.com/", // <-- Shopier 'yetenek' ürün linkini yapıştır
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
    subtitle: "YouTube ve sosyal medya içerik üretim sürecini yapay zeka ile sistemleştiren pratik akış.",
    description:
      "Fikir bulma, metin hazırlama, içerik paketleme ve yayın sürecinde saatler kaybetme. Kendi üretim iş akışından süzülen bu rehberle içeriklerini çok daha hızlı, tutarlı ve sürdürülebilir bir sisteme bağla.",
    price: 150,
    oldPrice: 350,
    currency: "₺",
    shopierUrl: "https://www.shopier.com/", // <-- Shopier 'otomasyon' ürün linkini yapıştır
    deliveryNote: "Ödeme sonrası anında rehber & iş akışı şablonu teslimatı",
    theme: "slate",
    stats: ["Adım Adım Akış", "İçerik Şablonları", "Anında Erişim"],
    highlights: [
      "YouTube ve kısa video (Reels/Shorts) için uçtan uca üretim iş akışı",
      "Yapay zeka destekli fikir, senaryo ve başlık üretim şablonları",
      "Tek içerikten birden fazla platforma çıktı alma stratejisi",
      "Haftalık düzenli üretim için sade kontrol listesi",
    ],
    forWho: [
      "YouTube, Instagram veya X için düzenli içerik üretmek isteyenler",
      "Tam zamanlı işinin yanında içerik üretimini hızlandırmak isteyenler",
      "Düşük bütçeyle hemen uygulanabilir bir otomasyon sistemi kurmak isteyenler",
    ],
  },
];
