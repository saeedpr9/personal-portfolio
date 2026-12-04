export interface GameMediaItem {
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export type GameFrameStyle = "comic" | "pixel";

export interface GameAtmosphere {
  frameStyle: GameFrameStyle;
  sectionBg: string;
  overlayClass: string;
  primaryAccent: string;
  secondaryAccent: string;
  accentTextOnPrimary: string;
  panelBg: string;
  borderColor: string;
  glowColor: string;
}

export interface GameWork {
  id: string;
  orderLabel: string;
  title: string;
  subtitleEn: string;
  genre: string;
  artStyle: string;
  platform: string;
  releaseStatus: string;
  hook: string;
  description: string;
  highlights: string[];
  screenshotAspect?: "landscape" | "portrait";
  keyArt: GameMediaItem;
  extraArtworks?: GameMediaItem[];
  screenshots: GameMediaItem[];
  atmosphere: GameAtmosphere;
}

export interface EducationItem {
  degree: string;
  subtitle: string;
}

export interface CreativePillar {
  number: string;
  title: string;
  description: string;
}

export interface CreatorProfile {
  name: string;
  roleTitle: string;
  heroHeadline: string;
  heroTagline: string;
  aboutHeading: string;
  aboutBio: string;
  education: EducationItem[];
  creativePillars: CreativePillar[];
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
}

/**
 * فایل داده مرکزی ویترین شخصی
 */
export const creatorProfile: CreatorProfile = {
  name: "سعید پورمحرم",
  roleTitle: "بازی‌ساز مستقل",
  heroHeadline: "ساخت دنیاهایِ پرکنتراست و تجربه‌هایِ ماندگار",
  heroTagline:
    "طراحی و کارگردانی بازی‌های مستقل با تکیه بر زبان سینما، طراحی صحنه و خلق اتمسفرهایِ یگانه.",
  aboutHeading: "از سینما و طراحی صحنه تا کارگردانی بازی",
  aboutBio:
    "از سینما و طراحی صحنه تا کارگردانی؛ به بازی‌سازی مثل خلق یک جهانِ نمایشی نگاه می‌کنم. دغدغه‌ام ساخت دنیاهایی است که پیش از آنکه قواعدشان را توضیح دهند، با نور، رنگ و اتمسفرشان بازیکن را درگیر کنند.",
  education: [
    { degree: "کارشناسی ارشد کارگردانی", subtitle: "دانشجوی ارشد" },
    { degree: "کارشناسی طراحی صحنه", subtitle: "فضاسازی و طراحی محیط" },
    { degree: "دیپلم سینما", subtitle: "زبان تصویر و روایت" },
  ],
  creativePillars: [
    {
      number: "۰۱",
      title: "کارگردانی فضا و نور",
      description:
        "پیش از تعریف هر قاعده، نورپردازی، کنتراست و حال‌وهوای صحنه را طوری می‌چینم که خودِ فضا بار دراماتیک تجربه را به دوش بکشد.",
    },
    {
      number: "۰۲",
      title: "هویت بصری مستقل برای هر جهان",
      description:
        "از کمیک‌استریپِ شبانه در «فانوس» تا پیکسل‌آرتِ قرون وسطایی در «راه قلعه»؛ هر اثر زبان تصویری، پالت رنگی و ضرباهنگ خاص خودش را دارد.",
    },
    {
      number: "۰۳",
      title: "ریتم، تنش و کنش در لحظه",
      description:
        "هر مرحله را مثل یک سکانس زنده کارگردانی می‌کنم تا تصمیم بازیکن، تنش محیط و حس خطر در یک نقطه به اوج برسند.",
    },
  ],
  email: "Saeed_pm@outlook.fr",
  linkedinUrl: "https://www.linkedin.com/in/saeed-pm-626164131/",
  linkedinLabel: "پروفایل لینکدین",
};

export const featuredGames: GameWork[] = [
  {
    id: "fanoos",
    orderLabel: "بازی ۰۱",
    title: "فانوس",
    subtitleEn: "FANOOS",
    genre: "معمایی / بقا در طوفان",
    artStyle: "گرافیک کمیک استریپ",
    platform: "موبایل",
    releaseStatus: "در حال توسعه",
    hook: "در دل شبی طوفانی، تنها پرتو فانوس دریاییِ شماست که کشتی‌ها را از صخره‌های مرگبار نجات می‌دهد.",
    description:
      "فانوس در وسط دریای متلاطم و زیر آسمانِ طوفانی شب جریان دارد. در نقش نگهبان فانوس دریایی، با چرخش هوشمندانه پرتو نور میان موج‌ها، کوسه‌ها و صخره‌ها، کشتی‌های سرگردان در شب را به اسکله امن می‌رسانید.",
    highlights: [
      "فضای شبانه پرتنش با کنتراست شدید نور کهربایی و سایه‌های مرکبی",
      "مکانیک هدایت هم‌زمان کشتی‌ها میان صخره‌های پنهان و خطرهای دریا",
      "سبک بصری کمیک‌استریپ با هاشورها و قاب‌بندی گرافیکی متمایز",
    ],
    screenshotAspect: "portrait",
    keyArt: {
      src: "/images/games/fanoos/key-art.jpg",
      alt: "کی‌آرت بازی فانوس — فانوس دریایی راه‌راه بر فراز صخره‌ها و قایق‌ها در شب",
      caption: "کی‌آرت اصلی بازی فانوس — پرتو نور فانوس بر فراز دریا و قایق‌ها",
    },
    extraArtworks: [
      {
        src: "/images/games/fanoos/art-3.jpg",
        alt: "تصویر هنری داخل برج فانوس — نگهبان در حال چرخاندن لنز طلایی فانوس",
        caption: "اتاق لنز فانوس — چرخش چرخ‌دنده‌های نور در شب",
      },
      {
        src: "/images/games/fanoos/art-2.jpg",
        alt: "تصویر هنری بازی فانوس — نمای هوایی از جزیره صخره‌ای و کشتی در مه شبانه",
        caption: "نمای هوایی فانوس در دل مه و موج‌ها",
      },
    ],
    screenshots: [
      {
        src: "/images/games/fanoos/shot-1.jpg",
        alt: "اسکرین‌شات گیم‌پلی بازی فانوس — حالت شب نامحدود",
        caption: "شب نامحدود — هدایت کشتی‌ها و حفاظت از جان‌ها",
      },
      {
        src: "/images/games/fanoos/shot-2.jpg",
        alt: "اسکرین‌شات گیم‌پلی بازی فانوس — شب سوم",
        caption: "شب سوم — کشف کشتی‌ها در پرتو نور",
      },
      {
        src: "/images/games/fanoos/shot-3.jpg",
        alt: "اسکرین‌شات گیم‌پلی بازی فانوس — شب هفتم زیر باران",
        caption: "شب هفتم — نجات کشتی‌ها در باران و میان کوسه‌ها",
      },
    ],
    atmosphere: {
      frameStyle: "comic",
      sectionBg: "linear-gradient(160deg, #030714 0%, #091838 52%, #02050e 100%)",
      overlayClass: "bg-comic-halftone",
      primaryAccent: "#ffd60a",
      secondaryAccent: "#00e5ff",
      accentTextOnPrimary: "#030714",
      panelBg: "rgba(6, 15, 36, 0.86)",
      borderColor: "#ffd60a",
      glowColor: "rgba(255, 214, 10, 0.24)",
    },
  },
  {
    id: "rahe-ghale",
    orderLabel: "بازی ۰۲",
    title: "راه قلعه",
    subtitleEn: "WAY TO THE CASTLE",
    genre: "اکشن فانتزی قرون وسطی",
    artStyle: "پیکسل‌آرت (Pixel Art)",
    platform: "موبایل",
    releaseStatus: "در حال توسعه",
    hook: "شوالیه آرتور شمشیر می‌کشد تا از میان اژدهایان و دیوها راهی به قلب قلعه بگشاید.",
    description:
      "راه قلعه یک بازی پیکسل‌آرت در دنیای فانتزی قرون وسطی است. در نقش شوالیه آرتور قدم به مسیرهای نفرین‌شده، شهرهای اشغال‌شده، جنگل‌ها و تالارهای تاریک می‌گذارید و با هیولاها، دیوها و اژدهایان می‌جنگید.",
    highlights: [
      "طراحی پیکسلی دست‌ساز با اتمسفر تاریک و پرهیجان قرون وسطایی",
      "مبارزات شوالیه آرتور با شمشیر و جادوی آتش در مراحل و فصل‌های متنوع",
      "پالت رنگی فانتزی و تاریک در تضاد با نور گرم فانوس و شعله‌ها",
    ],
    screenshotAspect: "portrait",
    keyArt: {
      src: "/images/games/rahe-ghale/art-3.jpg",
      alt: "کی‌آرت بازی راه قلعه — شوالیه آرتور با فانوس و شمشیر در برابر اژدها پیش از دروازه قلعه",
      caption: "کی‌آرت اصلی راه قلعه — رویارویی شوالیه آرتور با اژدها در دروازه قلعه",
    },
    extraArtworks: [
      {
        src: "/images/games/rahe-ghale/art-2.jpg",
        alt: "تصویر هنری راه قلعه — شوالیه آرتور بر پل مشعل‌دار در برابر نگهبانان قلعه",
        caption: "نبرد بر پل مشعل‌دار به‌سوی قلعه",
      },
      {
        src: "/images/games/rahe-ghale/key-art.jpg",
        alt: "تصویر هنری راه قلعه — شوالیه آرتور با فانوس در مسیر قلعه زیر آسمان گرگ‌ومیش",
        caption: "حرکت شوالیه آرتور با فانوس به‌سوی قلعه",
      },
    ],
    screenshots: [
      {
        src: "/images/games/rahe-ghale/shot-1.jpg",
        alt: "اسکرین‌شات گیم‌پلی راه قلعه — فصل ۰۲ مرحله ۱ شهر اشغال‌شده",
        caption: "فصل ۰۲، مرحله ۱ — شهر اشغال‌شده",
      },
      {
        src: "/images/games/rahe-ghale/shot-2.jpg",
        alt: "اسکرین‌شات گیم‌پلی راه قلعه — فصل ۰۲ مرحله ۶ قلب تاریکی",
        caption: "فصل ۰۲، مرحله ۶ — قلب تاریکی",
      },
      {
        src: "/images/games/rahe-ghale/shot-3.jpg",
        alt: "اسکرین‌شات گیم‌پلی راه قلعه — مرحله ۱ جنگل سبز",
        caption: "مرحله ۱ — جنگل سبز",
      },
    ],
    atmosphere: {
      frameStyle: "pixel",
      sectionBg: "linear-gradient(160deg, #110619 0%, #240b24 50%, #0b0410 100%)",
      overlayClass: "bg-pixel-grid",
      primaryAccent: "#ff2e54",
      secondaryAccent: "#f59e0b",
      accentTextOnPrimary: "#ffffff",
      panelBg: "rgba(22, 8, 28, 0.88)",
      borderColor: "#ff2e54",
      glowColor: "rgba(255, 46, 84, 0.25)",
    },
  },
];
