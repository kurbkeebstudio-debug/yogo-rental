# LOGS — YoGo-Rental

## [บันทึกเข้าหมวด: LOGS -> เพิ่มช่อง Google Maps Location (map_url) & ระบบบีบอัดรูปอัตโนมัติเป็น WebP ก่อนอัปโหลด]
- **เสร็จแล้ว:**
  1. เพิ่มคอลัมน์ `map_url` ใน `supabase/setup.sql`, `types.ts`, `/api/homes`, `/api/homes/[id]` และช่องกรอกลิงก์ Google Maps ในหน้า `/admin` + ปุ่มเปิดแผนที่ในหน้าแรกและหน้ารายละเอียดบ้าน `/homes/[id]` (รองรับ 4 ภาษา)
  2. เพิ่มฟังก์ชัน `compressImageFile` ใน `src/app/admin/page.tsx`: ย่อรูปกว้างสุด 1600px + แปลงเป็น WebP คุณภาพ 82% อัตโนมัติฝั่งเบราว์เซอร์ก่อนอัปโหลด (ลดขนาดไฟล์ ~80-95% แต่ภาพยังคมชัด + แสดงขนาดไฟล์ก่อน/หลัง)
- **ค้างอยู่:** ให้ผู้ใช้รัน `alter table homes add column if not exists map_url text default '';` บน Supabase และ `git push origin main`

## [บันทึกเข้าหมวด: LOGS -> สร้างโปรเจกต์ YoGo-Rental เต็มรูปแบบ (Next.js + Supabase + 4 ภาษา + Admin)]
- **เสร็จแล้ว:** สร้างโครงสร้างโปรเจกต์, API routes, หน้ารายการบ้าน, หน้ารายละเอียดบ้านพร้อมแกลเลอรี, หน้า Admin อัปโหลดหลายรูป + จัดการคำขอนัดชม, ไฟล์ `supabase/setup.sql`, และทดสอบ `npx next build` ผ่าน 100% (0 errors)
- **ค้างอยู่:** ให้ผู้ใช้รัน `supabase/setup.sql` บน Supabase, ใส่ค่า `.env.local` (หรือใน Vercel), และ Push ขึ้น GitHub repo ใหม่

