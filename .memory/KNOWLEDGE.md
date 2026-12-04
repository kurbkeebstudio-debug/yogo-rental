# KNOWLEDGE — YoGo-Rental

- **Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Supabase (`@supabase/supabase-js`)
- **ไฟล์สำคัญ:**
  - `supabase/setup.sql` — ตาราง `homes`, `inquiries`, RLS และ Storage bucket `home-images`
  - `src/lib/i18n.ts` — คำแปล 4 ภาษา (TH/EN/ZH/RU) และข้อมูลบ้านสำรอง
  - `src/components/HomePortal.tsx` — หน้าแรก + ตัวกรอง + ฟอร์มนัดชม + ปุ่ม LINE/WhatsApp
  - `src/app/homes/[id]/page.tsx` — หน้ารายละเอียดบ้าน + แกลเลอรี
  - `src/app/admin/page.tsx` — ระบบหลังบ้าน (ป้องกันด้วย `ADMIN_PASSWORD` + cookie)
  - `src/app/api/homes/*`, `src/app/api/inquiries`, `src/app/api/upload`, `src/app/api/admin/login`
