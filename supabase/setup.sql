-- วางทั้งไฟล์ใน Supabase > SQL Editor แล้วกด Run
-- รองรับ: 4 ภาษา (TH/EN/ZH/RU), แกลเลอรีหลายรูป (images text[]), คำขอนัดชม (inquiries), และ Storage bucket (home-images)

create table if not exists homes (
  id bigint generated always as identity primary key,
  name_th text not null,
  name_en text not null,
  name_zh text default '',
  name_ru text default '',
  desc_th text default '',
  desc_en text default '',
  desc_zh text default '',
  desc_ru text default '',
  area text not null check (area in ('pratumnak','jomtien','east','wongamat')),
  bed int not null default 3,
  bath int not null default 3,
  sqm int not null default 200,
  price int not null, -- บาท/เดือน
  image text not null default '/img/villa.jpg',
  images text[] not null default '{}',
  map_url text default '',
  position text default 'center',
  sort int default 0,
  is_active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists inquiries (
  id bigint generated always as identity primary key,
  name text not null,
  contact text not null,
  home_id bigint references homes(id) on delete set null,
  home_name text,
  viewing_date date,
  message text default '',
  lang text default 'th',
  status text not null default 'new', -- new | contacted | done
  created_at timestamptz default now()
);

alter table homes enable row level security;
alter table inquiries enable row level security;

-- ให้สิทธิ์ role ของ Supabase เข้าถึงตารางและ sequence
grant usage on schema public to anon, authenticated, service_role;
grant select on table homes to anon, authenticated;
grant insert on table inquiries to anon, authenticated;
grant all on table homes, inquiries to service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;

-- ทุกคนดูบ้านที่เปิดแสดงได้ (แก้ไขผ่าน API Admin ที่ใช้ Service Role Key เท่านั้น)
drop policy if exists "public read homes" on homes;
create policy "public read homes" on homes for select using (is_active);

-- ทุกคนส่งคำขอนัดชมได้ แต่ไม่สามารถอ่านข้อมูลลูกค้าคนอื่นได้
drop policy if exists "public insert inquiries" on inquiries;
create policy "public insert inquiries" on inquiries for insert
  with check (length(name) < 200 and length(contact) < 200);

-- สร้าง Storage Bucket สำหรับอัปโหลดรูปบ้านหลายรูป
insert into storage.buckets (id, name, public)
values ('home-images', 'home-images', true)
on conflict (id) do nothing;

drop policy if exists "public read home-images" on storage.objects;
create policy "public read home-images" on storage.objects
  for select using (bucket_id = 'home-images');

-- ข้อมูลบ้านตัวอย่างเริ่มต้น 6 หลัง
insert into homes (name_th, name_en, name_zh, name_ru, desc_th, desc_en, desc_zh, desc_ru, area, bed, bath, sqm, price, image, images, position, sort)
select * from (values
  ('วิลล่าสระอินฟินิตี้', 'Infinity Pool Villa', '无边泳池别墅', 'Вилла с инфинити-бассейном',
   'พูลวิลล่าหรูบนเขาพระตำหนัก สระว่ายน้ำส่วนตัววิวสวย ใกล้หาดและร้านอาหาร',
   'Luxury private pool villa on Pratumnak Hill, minutes from the beach and dining.',
   '帕塔纳克山豪华私人泳池别墅，靠近海滩和餐厅。',
   'Роскошная вилла с частным бассейном на холме Пратамнак, рядом с пляжем.',
   'pratumnak', 4, 5, 450, 150000, '/img/villa.jpg', array['/img/villa.jpg','/img/living.jpg'], 'center', 1),
  ('บ้านริมหาดสไตล์โมเดิร์น', 'Modern Beach House', '现代海滨住宅', 'Современный дом у пляжа',
   'บ้านเดี่ยวสไตล์โมเดิร์นโซนจอมเทียน เดินไปทะเลได้ เฟอร์นิเจอร์ครบพร้อมเข้าอยู่',
   'Modern standalone home in Jomtien, walking distance to the beach, fully furnished.',
   '中天海滩现代独栋住宅，步行可达海滩，家具齐全。',
   'Современный дом в Джомтьене, в пешей доступности от пляжа, с мебелью.',
   'jomtien', 3, 3, 280, 85000, '/img/villa.jpg', array['/img/villa.jpg','/img/living.jpg'], 'right', 2),
  ('เรสซิเดนซ์เพดานสูง', 'Double-Height Residence', '挑高客厅公馆', 'Резиденция с высокими потолками',
   'เรสซิเดนซ์หรูโซนวงศ์อมาตย์ เพดานสูงโปร่ง เงียบสงบ เป็นส่วนตัวสูง',
   'Elegant double-height living residence in Wongamat, quiet and private neighborhood.',
   '黄艾买提区挑高客厅公馆，安静私密。',
   'Элегантная резиденция в Вонгамате с высокими потолками и тихой атмосферой.',
   'wongamat', 3, 4, 320, 110000, '/img/living.jpg', array['/img/living.jpg','/img/villa.jpg'], 'center', 3),
  ('บ้านครอบครัวพร้อมสระ', 'Family Pool Home', '家庭泳池住宅', 'Семейный дом с бассейном',
   'บ้านครอบครัวโซนพัทยาตะวันออก ใกล้โรงเรียนนานาชาติและสนามกอล์ฟ สระส่วนตัว',
   'Spacious family pool home in East Pattaya near international schools and golf.',
   '东芭堤雅家庭泳池住宅，靠近国际学校和高尔夫球场。',
   'Просторный семейный дом в Восточной Паттайе рядом с международными школами.',
   'east', 3, 2, 220, 45000, '/img/villa.jpg', array['/img/villa.jpg','/img/living.jpg'], 'left', 4),
  ('แกรนด์วิลล่า', 'Grand Villa', '奢华大别墅', 'Гранд Вилла',
   'วิลล่าขนาดใหญ่ 5 ห้องนอน พื้นที่ใช้สอยกว้างขวาง เหมาะสำหรับครอบครัวใหญ่',
   'Expansive 5-bedroom grand villa with generous living areas and private pool.',
   '5卧宽敞奢华大别墅，适合大家庭居住。',
   'Просторная вилла с 5 спальнями и большим бассейном для большой семьи.',
   'east', 5, 6, 600, 190000, '/img/living.jpg', array['/img/living.jpg','/img/villa.jpg'], 'right', 5),
  ('ทาวน์โฮมใกล้ทะเล', 'Townhome near the Sea', '近海联排别墅', 'Таунхаус у моря',
   'ทาวน์โฮมรีโนเวทใหม่โซนจอมเทียน เดินทางสะดวก ใกล้ตลาดและชายหาด',
   'Newly renovated townhome near Jomtien Beach, convenient access to markets and sea.',
   '中天海滩附近全新翻修联排别墅，交通便利。',
   'Обновленный таунхаус рядом с пляжем Джомтьен, удобное расположение.',
   'jomtien', 2, 2, 140, 35000, '/img/living.jpg', array['/img/living.jpg','/img/villa.jpg'], 'left', 6)
) as v(name_th, name_en, name_zh, name_ru, desc_th, desc_en, desc_zh, desc_ru, area, bed, bath, sqm, price, image, images, position, sort)
where not exists (select 1 from homes limit 1);
