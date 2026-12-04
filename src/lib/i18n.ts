import { AreaKey, Home, Lang } from "./types";

export const LANG_LABELS: Record<Lang, string> = {
  th: "ไทย",
  en: "EN",
  zh: "中文",
  ru: "RU",
};

export const AREAS: Record<AreaKey, Record<Lang, string>> = {
  pratumnak: {
    th: "เขาพระตำหนัก",
    en: "Pratumnak Hill",
    zh: "帕塔纳克山",
    ru: "Пратамнак",
  },
  jomtien: {
    th: "จอมเทียน",
    en: "Jomtien",
    zh: "中天海滩",
    ru: "Джомтьен",
  },
  wongamat: {
    th: "วงศ์อมาตย์",
    en: "Wongamat",
    zh: "黄艾买提",
    ru: "Вонгамат",
  },
  east: {
    th: "พัทยาตะวันออก",
    en: "East Pattaya",
    zh: "东芭堤雅",
    ru: "Восточная Паттайя",
  },
};

export const UI_TEXT: Record<
  Lang,
  {
    brandSub: string;
    heroTitle: string;
    heroDesc: string;
    heroCta: string;
    navHomes: string;
    navAreas: string;
    navSteps: string;
    navContact: string;
    navAdmin: string;
    homesTitle: string;
    filterAllAreas: string;
    filterAnyBed: string;
    filterBedPlus: string;
    filterAnyPrice: string;
    filterUnder50k: string;
    filterUnder100k: string;
    filterOver100k: string;
    searchPlaceholder: string;
    noResults: string;
    perMonth: string;
    bedLabel: string;
    bathLabel: string;
    sqmLabel: string;
    viewDetails: string;
    bookViewing: string;
    areasTitle: string;
    stepsTitle: string;
    steps: { title: string; desc: string }[];
    contactTitle: string;
    contactSub: string;
    chatWhatsapp: string;
    chatLine: string;
    scanQr: string;
    formName: string;
    formContact: string;
    formHome: string;
    formSelectHome: string;
    formDate: string;
    formMessage: string;
    formSubmit: string;
    formSubmitting: string;
    formSuccess: string;
    formError: string;
    backToList: string;
    galleryLabel: string;
    descriptionLabel: string;
  }
> = {
  th: {
    brandSub: "บ้านเช่าและพูลวิลล่า พัทยา",
    heroTitle: "บ้านเช่าและพูลวิลล่าคัดสรรในพัทยา",
    heroDesc: "รวมบ้านเดี่ยว พูลวิลล่า และเรสซิเดนซ์พร้อมอยู่ ทำเลสวย ดูแลตรงโดยทีมงาน YoGo",
    heroCta: "ดูบ้านทั้งหมด",
    navHomes: "บ้านให้เช่า",
    navAreas: "ทำเล",
    navSteps: "ขั้นตอนเช่า",
    navContact: "นัดชมบ้าน",
    navAdmin: "แอดมิน",
    homesTitle: "บ้านและวิลล่าให้เช่า",
    filterAllAreas: "ทุกทำเล",
    filterAnyBed: "ทุกห้องนอน",
    filterBedPlus: "ห้องนอนขึ้นไป",
    filterAnyPrice: "ทุกระดับราคา",
    filterUnder50k: "ไม่เกิน ฿50,000",
    filterUnder100k: "ไม่เกิน ฿100,000",
    filterOver100k: "มากกว่า ฿100,000",
    searchPlaceholder: "ค้นหาชื่อบ้านหรือทำเล...",
    noResults: "ไม่พบบ้านที่ตรงกับเงื่อนไขการค้นหา",
    perMonth: "/ เดือน",
    bedLabel: "ห้องนอน",
    bathLabel: "ห้องน้ำ",
    sqmLabel: "ตร.ม.",
    viewDetails: "ดูรายละเอียด",
    bookViewing: "นัดชมหลังนี้",
    areasTitle: "ทำเลยอดนิยมในพัทยา",
    stepsTitle: "เช่าง่ายใน 4 ขั้นตอน",
    steps: [
      { title: "1. เลือกบ้านที่ใช่", desc: "กรองตามทำเล งบประมาณ และจำนวนห้องนอนที่ต้องการ" },
      { title: "2. นัดวันเข้าชม", desc: "ส่งคำขอนัดชมผ่านหน้าเว็บ หรือแชท LINE / WhatsApp ทันที" },
      { title: "3. ชมบ้านจริง", desc: "ทีมงานพาชมบ้านและตรวจสอบรายละเอียดครบถ้วน" },
      { title: "4. ทำสัญญาเข้าอยู่", desc: "เอกสารชัดเจน โปร่งใส พร้อมเข้าอยู่ได้ทันที" },
    ],
    contactTitle: "สนใจนัดชมบ้าน",
    contactSub: "กรอกข้อมูลด้านล่างเพื่อให้ทีมงานติดต่อกลับ หรือแชทตรงผ่าน LINE / WhatsApp",
    chatWhatsapp: "แชทผ่าน WhatsApp",
    chatLine: "แชทผ่าน LINE",
    scanQr: "หรือสแกน QR ด้วยกล้อง WhatsApp",
    formName: "ชื่อของคุณ",
    formContact: "เบอร์โทร / LINE / WhatsApp",
    formHome: "บ้านที่สนใจ",
    formSelectHome: "-- เลือกบ้าน (ไม่บังคับ) --",
    formDate: "วันที่สะดวกเข้าชม",
    formMessage: "รายละเอียดเพิ่มเติม (ไม่บังคับ)",
    formSubmit: "ส่งคำขอนัดชมบ้าน",
    formSubmitting: "กำลังส่งข้อมูล...",
    formSuccess: "ส่งคำขอนัดชมเรียบร้อยแล้ว! ทีมงาน YoGo จะรีบติดต่อกลับครับ",
    formError: "ไม่สามารถส่งคำขอได้ กรุณาลองใหม่หรือทัก LINE / WhatsApp",
    backToList: "← กลับหน้ารายการบ้าน",
    galleryLabel: "แกลเลอรีรูปภาพ",
    descriptionLabel: "รายละเอียดบ้าน",
  },
  en: {
    brandSub: "Pattaya Homes & Pool Villas for Rent",
    heroTitle: "Curated Homes & Pool Villas in Pattaya",
    heroDesc: "Move-in ready villas, beach houses, and residences in prime Pattaya locations.",
    heroCta: "Explore Homes",
    navHomes: "Homes",
    navAreas: "Areas",
    navSteps: "How it works",
    navContact: "Contact",
    navAdmin: "Admin",
    homesTitle: "Homes & Villas for Rent",
    filterAllAreas: "All Areas",
    filterAnyBed: "Any Bedrooms",
    filterBedPlus: "+ Bedrooms",
    filterAnyPrice: "Any Budget",
    filterUnder50k: "Up to ฿50,000",
    filterUnder100k: "Up to ฿100,000",
    filterOver100k: "Over ฿100,000",
    searchPlaceholder: "Search home name or area...",
    noResults: "No homes match your current filters.",
    perMonth: "/ mo",
    bedLabel: "Beds",
    bathLabel: "Baths",
    sqmLabel: "sqm",
    viewDetails: "View Details",
    bookViewing: "Book Viewing",
    areasTitle: "Popular Pattaya Areas",
    stepsTitle: "Rent in 4 Simple Steps",
    steps: [
      { title: "1. Choose a Home", desc: "Filter by location, monthly budget, and bedrooms." },
      { title: "2. Request Viewing", desc: "Submit the form or message us on WhatsApp / LINE." },
      { title: "3. Tour in Person", desc: "Visit the property with our local YoGo team." },
      { title: "4. Move In", desc: "Clear rental contract and smooth handover." },
    ],
    contactTitle: "Arrange a Viewing",
    contactSub: "Leave your details below or reach us directly on WhatsApp or LINE.",
    chatWhatsapp: "Chat on WhatsApp",
    chatLine: "Chat on LINE",
    scanQr: "Or scan QR with WhatsApp camera",
    formName: "Your Name",
    formContact: "Phone / LINE / WhatsApp",
    formHome: "Interested Property",
    formSelectHome: "-- Select a home (optional) --",
    formDate: "Preferred Viewing Date",
    formMessage: "Additional Notes (optional)",
    formSubmit: "Send Viewing Request",
    formSubmitting: "Sending...",
    formSuccess: "Request sent! Our YoGo team will contact you shortly.",
    formError: "Could not submit request. Please try WhatsApp or LINE.",
    backToList: "← Back to all homes",
    galleryLabel: "Photo Gallery",
    descriptionLabel: "Property Details",
  },
  zh: {
    brandSub: "芭堤雅精选别墅与住宅出租",
    heroTitle: "芭堤雅精选泳池别墅与住宅",
    heroDesc: "拎包入住的高品质独栋别墅、海景房与家庭住宅，YoGo团队直连服务。",
    heroCta: "查看全部房源",
    navHomes: "房源",
    navAreas: "区域",
    navSteps: "租房流程",
    navContact: "预约看房",
    navAdmin: "管理后台",
    homesTitle: "精选出租房源",
    filterAllAreas: "全部区域",
    filterAnyBed: "不限卧室",
    filterBedPlus: "卧及以上",
    filterAnyPrice: "不限预算",
    filterUnder50k: "฿50,000 以下",
    filterUnder100k: "฿100,000 以下",
    filterOver100k: "฿100,000 以上",
    searchPlaceholder: "搜索房源名称或区域...",
    noResults: "没有找到符合条件的房源",
    perMonth: "/ 月",
    bedLabel: "卧",
    bathLabel: "卫",
    sqmLabel: "㎡",
    viewDetails: "查看详情",
    bookViewing: "预约看房",
    areasTitle: "芭堤雅热门区域",
    stepsTitle: "简单 4 步轻松租房",
    steps: [
      { title: "1. 挑选房源", desc: "按区域、月租预算与卧室数量筛选。" },
      { title: "2. 预约看房", desc: "在线提交预约或直接通过 WhatsApp / LINE 联系。" },
      { title: "3. 实地看房", desc: "YoGo 团队陪同看房并确认细节。" },
      { title: "4. 签约入住", desc: "合同清晰透明，快速办理入住。" },
    ],
    contactTitle: "预约看房",
    contactSub: "填写以下信息或直接通过 WhatsApp / LINE 联系我们。",
    chatWhatsapp: "WhatsApp 咨询",
    chatLine: "LINE 咨询",
    scanQr: "或使用 WhatsApp 扫描二维码",
    formName: "您的姓名",
    formContact: "电话 / LINE / WhatsApp",
    formHome: "意向房源",
    formSelectHome: "-- 选择房源（选填） --",
    formDate: "意向看房日期",
    formMessage: "备注信息（选填）",
    formSubmit: "提交看房预约",
    formSubmitting: "提交中...",
    formSuccess: "预约已提交！YoGo 团队将尽快与您联系。",
    formError: "提交失败，请重试或通过 WhatsApp / LINE 联系。",
    backToList: "← 返回房源列表",
    galleryLabel: "房源图集",
    descriptionLabel: "房源介绍",
  },
  ru: {
    brandSub: "Аренда домов и вилл в Паттайе",
    heroTitle: "Дома и виллы с бассейном в Паттайе",
    heroDesc: "Готовые к заселению виллы и резиденции в лучших районах Паттайи напрямую от YoGo.",
    heroCta: "Смотреть объекты",
    navHomes: "Дома",
    navAreas: "Районы",
    navSteps: "Как снять",
    navContact: "Контакты",
    navAdmin: "Админ",
    homesTitle: "Дома и виллы в аренду",
    filterAllAreas: "Все районы",
    filterAnyBed: "Любые спальни",
    filterBedPlus: "+ спален",
    filterAnyPrice: "Любой бюджет",
    filterUnder50k: "До ฿50,000",
    filterUnder100k: "До ฿100,000",
    filterOver100k: "От ฿100,000",
    searchPlaceholder: "Поиск по названию или району...",
    noResults: "Подходящих вариантов не найдено",
    perMonth: "/ мес",
    bedLabel: "Спальни",
    bathLabel: "Ванные",
    sqmLabel: "м²",
    viewDetails: "Подробнее",
    bookViewing: "Записаться",
    areasTitle: "Популярные районы Паттайи",
    stepsTitle: "Аренда за 4 простых шага",
    steps: [
      { title: "1. Выберите дом", desc: "Фильтруйте по району, бюджету и числу спален." },
      { title: "2. Заявка на просмотр", desc: "Оставьте заявку или напишите в WhatsApp / LINE." },
      { title: "3. Просмотр объекта", desc: "Показ дома вместе с командой YoGo." },
      { title: "4. Заселение", desc: "Прозрачный договор и передача ключей." },
    ],
    contactTitle: "Записаться на просмотр",
    contactSub: "Заполните форму ниже или напишите нам в WhatsApp / LINE.",
    chatWhatsapp: "Написать в WhatsApp",
    chatLine: "Написать в LINE",
    scanQr: "Или отсканируйте QR в WhatsApp",
    formName: "Ваше имя",
    formContact: "Телефон / LINE / WhatsApp",
    formHome: "Интересующий объект",
    formSelectHome: "-- Выберите дом (необязательно) --",
    formDate: "Удобная дата просмотра",
    formMessage: "Комментарий (необязательно)",
    formSubmit: "Отправить заявку",
    formSubmitting: "Отправка...",
    formSuccess: "Заявка отправлена! Команда YoGo скоро свяжется с вами.",
    formError: "Ошибка отправки. Пожалуйста, напишите в WhatsApp или LINE.",
    backToList: "← Ко всем объектам",
    galleryLabel: "Фотогалерея",
    descriptionLabel: "Описание объекта",
  },
};

export function getHomeName(home: Home, lang: Lang): string {
  if (lang === "th") return home.name_th || home.name_en;
  if (lang === "zh") return home.name_zh || home.name_en || home.name_th;
  if (lang === "ru") return home.name_ru || home.name_en || home.name_th;
  return home.name_en || home.name_th;
}

export function getHomeDesc(home: Home, lang: Lang): string {
  if (lang === "th") return home.desc_th || home.desc_en || "";
  if (lang === "zh") return home.desc_zh || home.desc_en || home.desc_th || "";
  if (lang === "ru") return home.desc_ru || home.desc_en || home.desc_th || "";
  return home.desc_en || home.desc_th || "";
}

export const FALLBACK_HOMES: Home[] = [
  {
    id: 1,
    name_th: "วิลล่าสระอินฟินิตี้",
    name_en: "Infinity Pool Villa",
    name_zh: "无边泳池别墅",
    name_ru: "Вилла с инфинити-бассейном",
    desc_th: "พูลวิลล่าหรูบนเขาพระตำหนัก สระว่ายน้ำส่วนตัววิวสวย ใกล้หาดและร้านอาหาร",
    desc_en: "Luxury private pool villa on Pratumnak Hill, minutes from the beach and dining.",
    desc_zh: "帕塔纳克山豪华私人泳池别墅，靠近海滩和餐厅。",
    desc_ru: "Роскошная вилла с частным бассейном на холме Пратамнак, рядом с пляжем.",
    area: "pratumnak",
    bed: 4,
    bath: 5,
    sqm: 450,
    price: 150000,
    image: "/img/villa.jpg",
    images: ["/img/villa.jpg", "/img/living.jpg"],
    position: "center",
    sort: 1,
    is_active: true,
  },
  {
    id: 2,
    name_th: "บ้านริมหาดสไตล์โมเดิร์น",
    name_en: "Modern Beach House",
    name_zh: "现代海滨住宅",
    name_ru: "Современный дом у пляжа",
    desc_th: "บ้านเดี่ยวสไตล์โมเดิร์นโซนจอมเทียน เดินไปทะเลได้ เฟอร์นิเจอร์ครบพร้อมเข้าอยู่",
    desc_en: "Modern standalone home in Jomtien, walking distance to the beach, fully furnished.",
    desc_zh: "中天海滩现代独栋住宅，步行可达海滩，家具齐全。",
    desc_ru: "Современный дом в Джомтьене, в пешей доступности от пляжа, с мебелью.",
    area: "jomtien",
    bed: 3,
    bath: 3,
    sqm: 280,
    price: 85000,
    image: "/img/villa.jpg",
    images: ["/img/villa.jpg", "/img/living.jpg"],
    position: "right",
    sort: 2,
    is_active: true,
  },
  {
    id: 3,
    name_th: "เรสซิเดนซ์เพดานสูง",
    name_en: "Double-Height Residence",
    name_zh: "挑高客厅公馆",
    name_ru: "Резиденция с высокими потолками",
    desc_th: "เรสซิเดนซ์หรูโซนวงศ์อมาตย์ เพดานสูงโปร่ง เงียบสงบ เป็นส่วนตัวสูง",
    desc_en: "Elegant double-height living residence in Wongamat, quiet and private neighborhood.",
    desc_zh: "黄艾买提区挑高客厅公馆，安静私密。",
    desc_ru: "Элегантная резиденция в Вонгамате с высокими потолками и тихой атмосферой.",
    area: "wongamat",
    bed: 3,
    bath: 4,
    sqm: 320,
    price: 110000,
    image: "/img/living.jpg",
    images: ["/img/living.jpg", "/img/villa.jpg"],
    position: "center",
    sort: 3,
    is_active: true,
  },
  {
    id: 4,
    name_th: "บ้านครอบครัวพร้อมสระ",
    name_en: "Family Pool Home",
    name_zh: "家庭泳池住宅",
    name_ru: "Семейный дом с бассейном",
    desc_th: "บ้านครอบครัวโซนพัทยาตะวันออก ใกล้โรงเรียนนานาชาติและสนามกอล์ฟ สระส่วนตัว",
    desc_en: "Spacious family pool home in East Pattaya near international schools and golf.",
    desc_zh: "东芭堤雅家庭泳池住宅，靠近国际学校和高尔夫球场。",
    desc_ru: "Просторный семейный дом в Восточной Паттайе рядом с международными школами.",
    area: "east",
    bed: 3,
    bath: 2,
    sqm: 220,
    price: 45000,
    image: "/img/villa.jpg",
    images: ["/img/villa.jpg", "/img/living.jpg"],
    position: "left",
    sort: 4,
    is_active: true,
  },
  {
    id: 5,
    name_th: "แกรนด์วิลล่า",
    name_en: "Grand Villa",
    name_zh: "奢华大别墅",
    name_ru: "Гранд Вилла",
    desc_th: "วิลล่าขนาดใหญ่ 5 ห้องนอน พื้นที่ใช้สอยกว้างขวาง เหมาะสำหรับครอบครัวใหญ่",
    desc_en: "Expansive 5-bedroom grand villa with generous living areas and private pool.",
    desc_zh: "5卧宽敞奢华大别墅，适合大家庭居住。",
    desc_ru: "Просторная вилла с 5 спальнями и большим бассейном для большой семьи.",
    area: "east",
    bed: 5,
    bath: 6,
    sqm: 600,
    price: 190000,
    image: "/img/living.jpg",
    images: ["/img/living.jpg", "/img/villa.jpg"],
    position: "right",
    sort: 5,
    is_active: true,
  },
  {
    id: 6,
    name_th: "ทาวน์โฮมใกล้ทะเล",
    name_en: "Townhome near the Sea",
    name_zh: "近海联排别墅",
    name_ru: "Таунхаус у моря",
    desc_th: "ทาวน์โฮมรีโนเวทใหม่โซนจอมเทียน เดินทางสะดวก ใกล้ตลาดและชายหาด",
    desc_en: "Newly renovated townhome near Jomtien Beach, convenient access to markets and sea.",
    desc_zh: "中天海滩附近全新翻修联排别墅，交通便利。",
    desc_ru: "Обновленный таунхаус рядом с пляжем Джомтьен, удобное расположение.",
    area: "jomtien",
    bed: 2,
    bath: 2,
    sqm: 140,
    price: 35000,
    image: "/img/living.jpg",
    images: ["/img/living.jpg", "/img/villa.jpg"],
    position: "left",
    sort: 6,
    is_active: true,
  },
];
