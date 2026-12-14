Is zip mein 3 files hain (folder structure same hai).
1) Zip ko extract karo.
2) 3 files ko apne project folder (C:\Users\bapan\suti-saree-store) mein same jagah paste karke Replace karo:
   - app\shop\page.tsx
   - lib\category-seo.ts
   - next.config.js
3) Command Prompt mein, project folder ke andar:
   git status
   git add app/shop/page.tsx lib/category-seo.ts next.config.js
   git commit -m "SEO: category titles, noindex shop filter URLs, redirect vercel.app to www"
   git push
