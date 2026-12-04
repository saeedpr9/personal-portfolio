# ویترین شخصی بازی‌ساز مستقل

لندینگ تک‌صفحه‌ای (RTL) برای معرفی هویت شخصی و نمایش دو بازی منتشرنشده‌ی **فانوس** و **راه قلعه** با فضای بصری اختصاصی هر بازی، ساخته‌شده با **Next.js (App Router)**، **Tailwind CSS** و فونت **آراد (Arad)** اثر محمد درویشی.

## اسناد طراحی و دامنه

- [GLOSSARY.md](./GLOSSARY.md) — واژگان و مرزهای دامنه پروژه
- [docs/adr/0001-use-nextjs-app-router.md](./docs/adr/0001-use-nextjs-app-router.md) — تصمیم معماری انتخاب Next.js App Router

## شخصی‌سازی و جایگزینی محتوا

1. **متن‌ها، بیوگرافی، پیشینه هنری و اطلاعات تماس**: فایل [`src/data/portfolio.ts`](./src/data/portfolio.ts) را ویرایش کنید (`creatorProfile` و `featuredGames`).
2. **تصاویر بازی‌ها**: فایل‌های واقعی خود را (نسبت `16:9`، پیشنهادی `1920×1080`) جایگزین کنید و مسیرشان را در `src/data/portfolio.ts` به‌روزرسانی نمایید:
   - بازی اول (`فانوس`): `public/images/games/fanoos/`
   - بازی دوم (`راه قلعه`): `public/images/games/rahe-ghale/`

## اجرای محلی

```bash
npm install
npm run dev
```

سپس در مرورگر آدرس `http://localhost:3000` را باز کنید.
