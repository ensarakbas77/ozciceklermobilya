export interface HeroSlide {
  id: number;
  image: string;
  tag: string;
  title: string;
  description: string;
}

export interface FeaturePillar {
  number: string;
  title: string;
  description: string;
}

export interface ProductCategory {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  coverImage: string;
  coverAlt: string;
  shortDescription: string;
  detailTitle: string;
  detailDescription: string;
  highlights: string[];
  gallery: {
    src: string;
    alt: string;
  }[];
}

export const SITE_INFO = {
  name: "Özçiçekler Mobilya",
  tagline: "30 Yıllık Tecrübe ile Özel Mobilya Üretimi",
  address: "4 Temmuz, 1148. Sk. NO: 8, 41500 Karamürsel/Kocaeli",
  email: "ozciceklermobilya@gmail.com",
  phones: [
    {
      display: "0537 495 90 77",
      href: "tel:+905374959077",
      person: "Tahir Özçiçek",
    },
    {
      display: "0531 848 06 10",
      href: "tel:+905318480610",
      person: "Kerem Özçiçek",
    },
  ],
  socials: {
    instagram: "https://www.instagram.com/ozciceklermobilya/",
    facebook:
      "https://www.facebook.com/people/%C3%96z%C3%A7i%C3%A7ekler-Mobilya/61550072339306/",
    sahibinden: "https://ozciceklermobilya.sahibinden.com/",
  },
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.1927219849613!2d29.620292!3d40.691753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cb17eeb0b6821b%3A0x31b3c6937f07ae09!2zw5Z6w6dpw6dla2xlciBNb2JpbHlh!5e0!3m2!1str!2str!4v1757247534310!5m2!1str!2str",
  serviceRegions: ["Kocaeli", "Yalova", "Bursa", "Sakarya", "İstanbul"],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/img/carousel-1.jpg",
    tag: "Karamürsel, Kocaeli",
    title: "30 Yıllık Tecrübe ile Özel Mobilya Üretimi",
    description:
      "Kocaeli’den başlayıp çevre illere uzanan güvenilir hizmetle evinize değer katıyoruz.",
  },
  {
    id: 2,
    image: "/img/carousel-2.jpg",
    tag: "El İşçiliği ve Modern Çizgiler",
    title: "Mobilyada Ustalık ve Kalitenin Adı",
    description:
      "Klasikten moderne, her zevke hitap eden özgün mobilya tasarımları.",
  },
  {
    id: 3,
    image: "/img/carousel-3.jpg",
    tag: "Ölçülerinize Özel Tasarım",
    title: "Dayanıklı ve Estetik Çözümler",
    description:
      "Uzun ömürlü, ölçülerinize özel tasarlanan mutfak dolaplarıyla hayalinizdeki yaşam alanını oluşturun.",
  },
];

export const HOME_PILLARS: FeaturePillar[] = [
  {
    number: "01",
    title: "Zengin Malzeme Seçenekleri",
    description:
      "Gövde %100 MDF, kapaklar ise MDF, High Gloss, Akrilik, Membran veya Lake seçenekleriyle sunuluyor; böylece her mutfak zevke ve ihtiyaca uygun hale geliyor.",
  },
  {
    number: "02",
    title: "Modern ve Klasik Tasarımlar",
    description:
      "İster minimal modern çizgiler, ister klasik şıklık… Her müşterimizin tarzına uygun mutfaklar tasarlayarak evinize estetik ve fonksiyon katıyoruz.",
  },
  {
    number: "03",
    title: "Zamanında Teslimat & Satış Sonrası Destek",
    description:
      "Söz verdiğimiz zamanda teslimat yapıyor ve satış sonrası desteğimizle her aşamada yanınızda olarak güven ve memnuniyeti garanti ediyoruz.",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "mutfak",
    number: "01",
    name: "Mutfak",
    shortName: "Mutfak",
    coverImage: "/img/mutfak.jpg",
    coverAlt: "Mutfak Dolabı",
    shortDescription:
      "Mutfağınızda maksimum verimlilik ve estetiği bir araya getiren, dayanıklı ve kullanışlı tasarımlar.",
    detailTitle: "Modern ve Fonksiyonel Mutfak Çözümleri",
    detailDescription:
      "Hayalinizdeki mutfakları gerçeğe dönüştürüyoruz. Modern, fonksiyonel ve estetik mutfak tasarımlarımızla yaşam alanlarınıza değer katıyoruz. Size özel çözümlerimizle, her detayı düşünülmüş, kullanışlı ve şık mutfaklar yaratıyoruz.",
    highlights: [
      "Kişiye Özel Tasarım",
      "Yenilikçi Depolama Çözümleri",
      "Kaliteli Malzeme ve İşçilik",
      "Ücretsiz Keşif ve Projelendirme",
    ],
    gallery: [
      { src: "/img/mutfak_1.jpg", alt: "Mutfak Dolabı Çalışması 1" },
      { src: "/img/mutfak_2.jpg", alt: "Mutfak Dolabı Çalışması 2" },
      { src: "/img/mutfak_3.jpg", alt: "Mutfak Dolabı Çalışması 3" },
      { src: "/img/mutfak_4.jpg", alt: "Mutfak Dolabı Çalışması 4" },
      { src: "/img/mutfak_5.jpg", alt: "Mutfak Dolabı Çalışması 5" },
      { src: "/img/mutfak_6.jpg", alt: "Mutfak Dolabı Çalışması 6" },
    ],
  },
  {
    slug: "portmanto",
    number: "02",
    name: "Portmanto",
    shortName: "Portmanto",
    coverImage: "/img/portmanto.jpg",
    coverAlt: "Portmanto",
    shortDescription:
      "Evinizin girişini güzelleştiren, modern ve klasik tasarım seçenekleri ile her zevke uygun çözümler.",
    detailTitle: "Şık ve Kullanışlı Portmanto",
    detailDescription:
      "Evinizin girişine şıklık ve düzen katın. Fonksiyonel ve estetik portmanto modellerimizle, misafirlerinizi etkileyin ve eşyalarınızı kolayca organize edin. Her zevke ve alana uygun vestiyer çözümleri sunuyoruz.",
    highlights: [
      "Estetik ve Modern Tasarımlar",
      "Maksimum Alan Kullanımı",
      "Dayanıklı Malzemeler",
      "Aynalı ve Çekmeceli Modeller",
    ],
    gallery: [
      { src: "/img/portmanto_1.jpg", alt: "Portmanto Çalışması 1" },
      { src: "/img/portmanto_2.jpg", alt: "Portmanto Çalışması 2" },
      { src: "/img/portmanto_3.jpg", alt: "Portmanto Çalışması 3" },
      { src: "/img/portmanto_4.jpg", alt: "Portmanto Çalışması 4" },
      { src: "/img/portmanto_5.jpg", alt: "Portmanto Çalışması 5" },
      { src: "/img/portmanto_6.jpg", alt: "Portmanto Çalışması 6" },
    ],
  },
  {
    slug: "gardirop",
    number: "03",
    name: "Gardırop",
    shortName: "Gardırop",
    coverImage: "/img/gardirop.jpg",
    coverAlt: "Gardırop",
    shortDescription:
      "Şık ve fonksiyonel tasarımlarıyla eşyalarınızı düzenli bir şekilde saklamanızı sağlayan gardırop modelleri.",
    detailTitle: "Şık ve Fonksiyonel Gardırop Modelleri",
    detailDescription:
      "Yaşam alanlarınıza düzen ve estetik katacak, farklı ölçü ve tasarım seçenekleriyle her ihtiyaca uygun gardırop modelleri sunuyoruz. Hem modern hem de klasik çizgilerle odanıza uyum sağlayan çözümler üretiyoruz.",
    highlights: [
      "Geniş Depolama Alanları",
      "Fonksiyonel İç Düzenleme Çözümleri",
      "Kişiselleştirilebilir Tasarım Seçenekleri",
      "Modern ve Klasik Stil Alternatifleri",
    ],
    gallery: [
      { src: "/img/gardirop_1.jpg", alt: "Gardırop Çalışması 1" },
      { src: "/img/gardirop_2.jpg", alt: "Gardırop Çalışması 2" },
      { src: "/img/gardirop_3.jpg", alt: "Gardırop Çalışması 3" },
      { src: "/img/gardirop_4.jpg", alt: "Gardırop Çalışması 4" },
      { src: "/img/gardirop_5.jpg", alt: "Gardırop Çalışması 5" },
      { src: "/img/gardirop_6.jpg", alt: "Gardırop Çalışması 6" },
    ],
  },
  {
    slug: "oda-kapisi",
    number: "04",
    name: "Oda Kapısı",
    shortName: "Oda Kapısı",
    coverImage: "/img/kapi.jpg",
    coverAlt: "Oda Kapısı",
    shortDescription:
      "Modern ve klasik tasarımlarıyla mekânınıza uyum sağlayan, dayanıklı ve estetik oda kapısı çözümleri.",
    detailTitle: "Estetik ve Dayanıklı Oda Kapıları",
    detailDescription:
      "Modern ve klasik tasarım seçenekleriyle her zevke hitap eden, dayanıklı ve estetik oda kapıları sunuyoruz. Yaşam alanlarınıza hem şıklık hem de konfor katıyoruz.",
    highlights: [
      "Modern ve Klasik Tasarımlar",
      "Dayanıklı Malzeme Seçenekleri",
      "Ses ve Isı Yalıtımı",
      "Zengin Renk ve Model Çeşitleri",
    ],
    gallery: [
      { src: "/img/kapi_1.jpg", alt: "Oda Kapısı Çalışması 1" },
      { src: "/img/kapi_2.jpg", alt: "Oda Kapısı Çalışması 2" },
      { src: "/img/kapi_3.jpg", alt: "Oda Kapısı Çalışması 3" },
      { src: "/img/kapi_4.jpg", alt: "Oda Kapısı Çalışması 4" },
      { src: "/img/kapi_5.jpg", alt: "Oda Kapısı Çalışması 5" },
      { src: "/img/kapi_6.jpg", alt: "Oda Kapısı Çalışması 6" },
    ],
  },
  {
    slug: "banyo",
    number: "05",
    name: "Banyo Dolabı",
    shortName: "Banyo",
    coverImage: "/img/banyo.png",
    coverAlt: "Banyo Dolabı",
    shortDescription:
      "Dayanıklı malzeme ve şık görünüm bir arada. Banyonuza uygun özel tasarım çözümler.",
    detailTitle: "Modern ve Ferah Banyo Dolapları",
    detailDescription:
      "Banyonuza hem estetik hem de fonksiyonellik katacak modern banyo dolapları tasarlıyoruz. Suya ve neme dayanıklı malzemelerle ürettiğimiz dolaplarımız, banyonuzda düzeni sağlarken şıklığı da beraberinde getirir.",
    highlights: [
      "Suya Dayanıklı Malzemeler",
      "Fonksiyonel Depolama Alanları",
      "Kolay Temizlik ve Bakım",
      "Aydınlatmalı Modeller",
    ],
    gallery: [
      { src: "/img/banyo_1.jpg", alt: "Banyo Dolabı Çalışması 1" },
      { src: "/img/banyo_2.jpg", alt: "Banyo Dolabı Çalışması 2" },
      { src: "/img/banyo_3.jpg", alt: "Banyo Dolabı Çalışması 3" },
      { src: "/img/banyo_4.jpg", alt: "Banyo Dolabı Çalışması 4" },
      { src: "/img/banyo_5.jpg", alt: "Banyo Dolabı Çalışması 5" },
      { src: "/img/banyo_6.jpg", alt: "Banyo Dolabı Çalışması 6" },
    ],
  },
  {
    slug: "tv-unitesi",
    number: "06",
    name: "TV Ünitesi",
    shortName: "TV Ünitesi",
    coverImage: "/img/tv_unitesi.jpg",
    coverAlt: "TV Ünitesi",
    shortDescription:
      "Ev elektroniği ve dekoratif eşyalarınız için yeterli alan sağlayan, evinizin stiline uyumlu tasarımlar.",
    detailTitle: "Estetik ve Fonksiyonel TV Üniteleri",
    detailDescription:
      "Salonunuzun odak noktası olacak şık ve modern TV üniteleri ile tanışın. Kitaplıklı, raflı veya minimalist tasarımlarımızla hem televizyonunuzu estetik bir şekilde sergileyin hem de depolama ihtiyaçlarınızı karşılayın.",
    highlights: [
      "Modern ve Şık Tasarımlar",
      "Entegre Kablo Yönetimi",
      "Çok Amaçlı Depolama",
      "Farklı Malzeme Seçenekleri",
    ],
    gallery: [
      { src: "/img/tv_unitesi_1.jpg", alt: "TV Ünitesi Çalışması 1" },
      { src: "/img/tv_unitesi_2.jpg", alt: "TV Ünitesi Çalışması 2" },
      { src: "/img/tv_unitesi_3.jpg", alt: "TV Ünitesi Çalışması 3" },
      { src: "/img/tv_unitesi_4.jpg", alt: "TV Ünitesi Çalışması 4" },
      { src: "/img/tv_unitesi_5.jpg", alt: "TV Ünitesi Çalışması 5" },
      { src: "/img/tv_unitesi_6.jpg", alt: "TV Ünitesi Çalışması 6" },
    ],
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "Neden Özçiçekler Mobilya?",
  title: "Hakkımızda",
  paragraphs: [
    "Özçiçekler Mobilya olarak, 30 yılı aşkın süredir Kocaeli Karamürsel’de bulunan atölye ve mağazamızda mobilya üretimi yapıyoruz. Bugün ise yalnızca Kocaeli değil; Yalova, Bursa, Sakarya ve İstanbul başta olmak üzere çevre illerde de hizmet vermeye devam ediyoruz.",
    "Biz hazır mutfak dolabı satmıyoruz. Her müşterimizin ihtiyacına ve mutfağının ölçülerine özel, tamamen kişiye özel tasarlanmış mutfak dolapları üretiyoruz.",
    "Özçiçekler Mobilya olarak, mutfak dolaplarımızda %100 MDF gövde kullanıyoruz. Dayanıklılık, uzun ömür ve kaliteyi ön planda tutarak eviniz için estetik ve fonksiyonel çözümler sunuyoruz.",
  ],
  materialsTitle: "Malzeme Seçenekleri",
  materials: [
    {
      label: "Gövde",
      detail: "%100 1. Sınıf MDF",
    },
    {
      label: "Kapaklar",
      detail: "MDF, High Gloss, Akrilik, Membran veya Lake (isteğe göre)",
    },
    {
      label: "Ray Sistemleri",
      detail: "Yavaş kapanır tandem box raylar",
    },
    {
      label: "Menteşeler",
      detail: "Ayarlı, yavaş kapanır mekanizma",
    },
    {
      label: "Tezgâh Alternatifleri",
      detail: "Granit, Mermer, Kuvars, Porselen",
    },
  ],
  whyUsTitle: "Neden Özçiçekler Mobilya?",
  whyUs: [
    "Ölçünüze özel, tamamen kişiselleştirilmiş üretim",
    "Modern ve klasik tasarım seçenekleri",
    "Zamanında teslimat garantisi",
    "Satış sonrası destek hizmeti",
  ],
  contactNote:
    "Detaylı bilgi ve fiyat teklifi için bizimle iletişime geçebilirsiniz. Mutfağınıza özel fiyatlandırma almak isterseniz, WhatsApp, e-posta veya mesaj yoluyla bize ulaşabilirsiniz.",
};
