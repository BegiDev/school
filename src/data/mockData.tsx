import type{ Teacher, Student, BlogPost, Classroom } from '../types';

export const teachers: Teacher[] = [
  {
    id: 1,
    firstName: "Gulnora",
    lastName: "Karimova",
    subjects: ["Matematika", "Fizika"],
    bio: "Gulnora Karimova 15 yildan ortiq matematika va fizika fanlarini o'qitib kelmoqda. U Toshkent Davlat Pedagogika Universitetini tugatgan va ko'plab o'quvchilarni olimpiadalarga tayyorlagan.",
    photo: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    email: "g.karimova@27maktab.uz"
  },
  {
    id: 2,
    firstName: "Bobur",
    lastName: "Rahmonov",
    subjects: ["O'zbek tili", "Adabiyot"],
    bio: "Bobur Rahmonov o'zbek tili va adabiyoti o'qituvchisi sifatida 12 yil faoliyat yuritmoqda. U o'quvchilarning ijodiy qobiliyatlarini rivojlantirishga katta e'tibor beradi.",
    photo: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    email: "b.rahmonov@27maktab.uz"
  },
  {
    id: 3,
    firstName: "Malika",
    lastName: "Toshmatova",
    subjects: ["Biologiya", "Kimyo"],
    bio: "Malika Toshmatova biologiya va kimyo fanlarini o'qituvchisi. U 10 yillik tajribaga ega va laboratoriya ishlarini tashkil etishda malakali mutaxassis.",
    photo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    email: "m.toshmatova@27maktab.uz"
  },
  {
    id: 4,
    firstName: "Jasur",
    lastName: "Abdullayev",
    subjects: ["Tarix", "Geografiya"],
    bio: "Jasur Abdullayev tarix va geografiya o'qituvchisi. U 18 yillik tajribaga ega va o'quvchilarni vatanparvarlik ruhida tarbiyalashga alohida e'tibor beradi.",
    photo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    email: "j.abdullayev@27maktab.uz"
  }
];

export const students: Student[] = [
  {
    id: 1,
    firstName: "Aziza",
    lastName: "Normatova",
    achievements: ["Respublika matematika olimpiadasi g'olibi", "A'lo baholi o'quvchi", "Maktab prezidenti"],
    year: 2024,
    photo: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
  },
  {
    id: 2,
    firstName: "Sardor",
    lastName: "Yusupov",
    achievements: ["Viloyat fizika olimpiadasi chempioni", "Eng yaxshi o'quvchi", "Ilmiy loyiha g'olibi"],
    year: 2024,
    photo: "https://images.pexels.com/photos/3769714/pexels-photo-3769714.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
  },
  {
    id: 3,
    firstName: "Dilnoza",
    lastName: "Karimova",
    achievements: ["Adabiyot bo'yicha respublika tanlovida ishtirok", "Ijodiy yosh iste'dod", "Maktab gazetasi muharriri"],
    year: 2023,
    photo: "https://images.pexels.com/photos/3777553/pexels-photo-3777553.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
  },
  {
    id: 4,
    firstName: "Umid",
    lastName: "Tursunov",
    achievements: ["Sport bo'yicha viloyat chempioni", "A'lo baholi o'quvchi", "Jamoaviy sport o'yinlari yetakchisi"],
    year: 2023,
    photo: "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Bahorgi fan olimpiadalari natijalari",
    slug: "bahorgi-fan-olimpiadalari-natijalari",
    excerpt: "Bizning o'quvchilarimiz bahorgi fan olimpiadalarida ajoyib natijalar ko'rsatdilar. Barcha sinf darajalarida rekord ishtirok qayd etildi.",
    content: `
      <h2>Bahorgi fan olimpiadalari - katta muvaffaqiyat</h2>
      
      <p>2024-yil bahorgi fan olimpiadalari bizning maktab uchun juda muvaffaqiyatli o'tdi. 150 dan ortiq o'quvchi turli fanlar bo'yicha olimpiadalarda ishtirok etdi.</p>
      
      <h3>Asosiy natijalar:</h3>
      <ul>
        <li><strong>Matematika:</strong> 5 ta birinchi o'rin, 8 ta ikkinchi o'rin</li>
        <li><strong>Fizika:</strong> 3 ta birinchi o'rin, 6 ta ikkinchi o'rin</li>
        <li><strong>Kimyo:</strong> 4 ta birinchi o'rin, 5 ta ikkinchi o'rin</li>
        <li><strong>Biologiya:</strong> 2 ta birinchi o'rin, 7 ta ikkinchi o'rin</li>
      </ul>
      
      <p>Bu natijalar bizning o'qituvchilarimizning malakasi va o'quvchilarimizning tirishqoqligining yaqqol dalilidir. Keyingi oy respublika bosqichiga tayyorgarlik boshlanadi.</p>
      
      <h3>Alohida e'tirof</h3>
      <p>Matematika o'qituvchisi Gulnora Karimova va fizika o'qituvchisi Jasur Abdullayev o'quvchilarni tayyorlashdagi ajoyib ishi uchun maxsus e'tirof etildi.</p>
    `,
    author: "Maktab ma'muriyati",
    date: "2024-03-15",
    image: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    featured: true,
    category: "Yangiliklar"
  },
  {
    id: 2,
    title: "Yangi STEM laboratoriyasi ochildi",
    slug: "yangi-stem-laboratoriyasi-ochildi",
    excerpt: "Zamonaviy STEM laboratoriyamiz endi ochiq. O'quvchilar 3D printer, robotika va ilg'or mikroskoplar bilan ishlash imkoniyatiga ega.",
    content: `
      <h2>STEM laboratoriyasi - ta'limda yangi bosqich</h2>
      
      <p>Bizning maktabimizda zamonaviy STEM laboratoriyasi ochildi. Bu laboratoriya o'quvchilarimizga fan, texnologiya, muhandislik va matematika sohalarida amaliy tajriba olish imkoniyatini beradi.</p>
      
      <h3>Laboratoriya imkoniyatlari:</h3>
      <ul>
        <li>3D printerlar va 3D modellashtirish dasturlari</li>
        <li>Robotika to'plamlari va dasturlash muhitlari</li>
        <li>Zamonaviy mikroskoplar va laboratoriya asboblari</li>
        <li>Interaktiv doska va multimedia tizimlar</li>
        <li>Yuqori tezlikli internet ulanishi</li>
      </ul>
      
      <p>Laboratoriya barcha sinf o'quvchilari uchun ochiq bo'lib, maxsus darslar va qo'shimcha mashg'ulotlar tashkil etiladi.</p>
      
      <h3>Rejalar</h3>
      <p>Kelgusi oyda o'quvchilar uchun robotika to'garagi va 3D modellashtirish kurslari boshlanadi. Shuningdek, ota-onalar uchun ochiq darslar ham rejalashtirilgan.</p>
    `,
    author: "Gulnora Karimova",
    date: "2024-02-28",
    image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    featured: true,
    category: "Ta'lim"
  },
  {
    id: 3,
    title: "O'quvchilar ijodiy ko'rgazmasi",
    slug: "oquvchilar-ijodiy-korgazmasi",
    excerpt: "Yillik o'quvchilar ijodiy ko'rgazmasi ajoyib ijodkorlik va san'at asarlarini namoyish etdi.",
    content: `
      <h2>Ijodiy ko'rgazma - yoshlar iste'dodining bayram</h2>
      
      <p>O'tgan hafta o'tkazilgan yillik ijodiy ko'rgazma o'quvchilarimizning ajoyib iste'dodlarini ko'rsatdi. 200 dan ortiq asar namoyish etildi.</p>
      
      <h3>Ko'rgazma bo'limlari:</h3>
      <ul>
        <li>Tasviriy san'at - rasm va haykaltaroshlik</li>
        <li>Qo'l san'ati - to'qimachilik va kulolchilik</li>
        <li>Adabiy ijod - she'r va hikoyalar</li>
        <li>Musiqa - milliy va zamonaviy asarlar</li>
        <li>Raqslar - xalq va zamonaviy raqslar</li>
      </ul>
      
      <p>Ko'rgazmada ota-onalar, o'qituvchilar va mehmonlar ishtirok etdi. Eng yaxshi asarlar maxsus mukofotlar bilan taqdirlandi.</p>
    `,
    author: "Malika Toshmatova",
    date: "2024-02-10",
    image: "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    featured: false,
    category: "Madaniyat"
  },
  {
    id: 4,
    title: "Maktab elonlar - yangi o'quv yili",
    slug: "maktab-elonlar-2",
    excerpt: "2024-2025 o'quv yili uchun muhim e'lonlar va yangiliklar. Ro'yxatdan o'tish va tayyorgarlik haqida ma'lumotlar.",
    content: `
      <h2>2024-2025 o'quv yili - yangi imkoniyatlar</h2>
      
      <p>Hurmatli ota-onalar va o'quvchilar! Yangi o'quv yili yaqinlashmoqda va biz sizlarni muhim yangiliklar bilan tanishtirishni xohlaymiz.</p>
      
      <h3>Yangi o'quv yilidagi o'zgarishlar:</h3>
      <ul>
        <li>Yangi STEM laboratoriyasi barcha sinflar uchun</li>
        <li>Qo'shimcha ingliz tili darslari</li>
        <li>Robotika va dasturlash to'garaklari</li>
        <li>Yangilangan sport majmuasi</li>
        <li>Raqamli kutubxona tizimi</li>
      </ul>
      
      <h3>Ro'yxatdan o'tish:</h3>
      <p>1-sinf uchun ro'yxatdan o'tish 15-iyundan boshlanadi. Kerakli hujjatlar ro'yxati maktab saytida e'lon qilingan.</p>
      
      <h3>Tayyorgarlik kurslari:</h3>
      <p>Maktabga tayyorgarlik kurslari iyul oyida boshlanadi. Kurslar haftada 3 marta, ertalab soat 9:00 dan 11:00 gacha o'tkaziladi.</p>
      
      <p>Qo'shimcha ma'lumot uchun maktab ma'muriyati bilan bog'laning.</p>
    `,
    author: "Maktab ma'muriyati",
    date: "2024-01-20",
    image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    featured: false,
    category: "E'lonlar"
  },
  {
    id: 5,
    title: "Sport musobaqalari g'oliblari",
    slug: "sport-musobaqalari-goliblari",
    excerpt: "Viloyat miqyosidagi sport musobaqalarida maktabimiz o'quvchilari ajoyib natijalar ko'rsatdi.",
    content: `
      <h2>Sport musobaqalari - muvaffaqiyat va g'urur</h2>
      
      <p>Viloyat miqyosida o'tkazilgan sport musobaqalarida bizning o'quvchilarimiz ajoyib natijalar bilan qaytdi.</p>
      
      <h3>Natijalar:</h3>
      <ul>
        <li><strong>Futbol:</strong> O'g'il bolalar jamoasi - 1-o'rin</li>
        <li><strong>Voleybol:</strong> Qiz bolalar jamoasi - 2-o'rin</li>
        <li><strong>Basketbol:</strong> Aralash jamoa - 1-o'rin</li>
        <li><strong>Yengil atletika:</strong> 3 ta individual g'alaba</li>
      </ul>
      
      <p>Bu natijalar bizning jismoniy tarbiya o'qituvchilarimizning mehnat samaridir.</p>
    `,
    author: "Bobur Rahmonov",
    date: "2024-01-15",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    featured: false,
    category: "Sport"
  }
];

export const classrooms: Classroom[] = [
  {
    id: 1,
    name: "Matematika laboratoriyasi",
    gradeLevel: "9-11 sinflar",
    subject: "Matematika",
    description: "Zamonaviy matematika laboratoriyasi interaktiv doskalar, grafik kalkulyatorlar va hamkorlikda o'rganish joylari bilan jihozlangan.",
    image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    capacity: 30
  },
  {
    id: 2,
    name: "Fan kashfiyot xonasi",
    gradeLevel: "6-8 sinflar",
    subject: "Fan",
    description: "Innovatsion fan sinfi amaliy tajriba stansiyalari va zamonaviy laboratoriya asboblari bilan jihozlangan.",
    image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    capacity: 25
  },
  {
    id: 3,
    name: "Ijodiy san'at studiyasi",
    gradeLevel: "Barcha sinflar",
    subject: "San'at",
    description: "Yorqin va keng san'at studiyasi tabiiy yorug'lik, molbertlar, kulolchilik g'ildiraklari va raqamli san'at stansiyalari bilan.",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    capacity: 20
  },
  {
    id: 4,
    name: "Texnologiya markazi",
    gradeLevel: "6-12 sinflar",
    subject: "Informatika",
    description: "Zamonaviy kompyuter sinfi yuqori unumdor ish stansiyalari, 3D printerlar va robotika asboblari bilan.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    capacity: 28
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};