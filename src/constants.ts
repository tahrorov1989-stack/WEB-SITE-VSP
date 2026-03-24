import { Service, PricePackage, Doctor, Review, NewsItem } from './types';

export const CLINIC_INFO = {
  name: "Samarqand Viloyat Stomatologiya Poliklinikasi",
  shortName: "Viloyat Stomatologiya",
  founded: 1979,
  address: "Samarqand shahri, Ozod Sharq ko'chasi, 10-uy",
  phone: "+998 66 234 93 86",
  email: "info@samstomat.uz",
  workingHours: "Dushanba - Shanba: 08:00 - 20:00",
  chiefPhysician: "Timur Valerevich Ahrorov",
  stats: {
    patientsPerDay: 400,
    simultaneousCapacity: 50,
    dentists: 50,
    researchers: 15
  }
};

export const SERVICES: Service[] = [
  {
    id: 'therapeutic',
    title: "Terapevtik stomatologiya",
    description: "Tishlarni davolash, plombalash va milk kasalliklarini bartaraf etish.",
    icon: 'Stethoscope',
    image: 'https://images.unsplash.com/photo-1629909608135-c0276723ca9a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'surgical',
    title: "Xirurgik stomatologiya",
    description: "Tishlarni og'riqsiz olish va murakkab jarrohlik amaliyotlari.",
    icon: 'Scissors',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'orthopedic',
    title: "Ortopedik stomatologiya",
    description: "Protezlash, tojlar (koronka) va tish qatorini tiklash.",
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'orthodontic',
    title: "Ortodontiya",
    description: "Tishlamni to'g'rilash va breketlar o'rnatish.",
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pediatric',
    title: "Bolalar stomatologiyasi",
    description: "Kichik yoshdagi bemorlar uchun maxsus yondashuv va davolash.",
    icon: 'Baby',
    image: 'https://images.unsplash.com/photo-1559832333-5d8275d519f4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'diagnostics',
    title: "Diagnostika",
    description: "Rentgen va zamonaviy tekshiruv usullari.",
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRICE_PACKAGES: PricePackage[] = [
  {
    id: 'caries-medium',
    title: "Kariesni davolash (O'rtacha)",
    description: "Kariesni to'liq bartaraf etish va plomba qo'yish.",
    included: ["Ko'rik", "Anesteziya", "Kavakni tayyorlash", "Dori vositalari", "Plomba", "Silliqlash"],
    price: "120,000 UZS dan",
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cleaning',
    title: "Professional tish tozalash",
    description: "Tish toshlarini ultratovush yordamida olib tashlash.",
    included: ["Ultratovushli tozalash", "Dog'larni ketkazish", "Silliqlash", "Shifokor maslahati"],
    price: "250,000 UZS dan",
    image: 'https://images.unsplash.com/photo-1593022356769-11f09a79a24a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'whitening',
    title: "Tishlarni oqartirish",
    description: "Tabassumga estetik ko'rinish berish.",
    included: ["Kosmetik oqartirish", "Himoya gelini surtish", "Natijani mustahkamlash"],
    price: "300,000 UZS dan",
    image: 'https://images.unsplash.com/photo-1560130803-aaadb4bc913e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'implant',
    title: "Dental implantatsiya",
    description: "Yo'qotilgan tishni implant yordamida tiklash.",
    included: ["Konsultatsiya", "Diagnostika", "O'rnatish operatsiyasi"],
    price: "1,500,000 UZS dan",
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: "Ahrorov Timur Valerevich",
    specialty: "Bosh shifokor, Ortoped-stomatolog",
    experience: "25 yil",
    academicStatus: "Oliy toifali shifokor",
    workingHours: "09:00 - 17:00",
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: "Saidov Jamshid",
    specialty: "Xirurg-stomatolog",
    experience: "15 yil",
    academicStatus: "Tibbiyot fanlari nomzodi",
    workingHours: "08:00 - 14:00",
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: "Karimova Malika",
    specialty: "Terapevt-stomatolog",
    experience: "10 yil",
    workingHours: "14:00 - 20:00",
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: "Azizbek T.",
    rating: 5,
    comment: "Juda yaxshi poliklinika. Shifokorlar professional, narxlar ham hamyonbop.",
    date: "2024-03-15"
  },
  {
    id: '2',
    name: "Nigora S.",
    rating: 5,
    comment: "Bolalar bo'limi ajoyib. Farzandim qo'rqmasdan tishini davolatdi.",
    date: "2024-03-10"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    title: "Yangi diagnostika uskunasi",
    excerpt: "Poliklinikamizga eng so'nggi rusumdagi 3D rentgen uskunasi keltirildi.",
    date: "2024-03-20",
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: "Profilaktika haftaligi",
    excerpt: "Maktab o'quvchilari uchun bepul ko'rik haftaligi e'lon qilindi.",
    date: "2024-03-18",
    image: 'https://images.unsplash.com/photo-1559832333-5d8275d519f4?auto=format&fit=crop&q=80&w=800'
  }
];
