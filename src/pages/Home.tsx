import { Award, Users, BookOpen, Trophy } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Qahramon bo`limi */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              27-maktabga xush kelibsiz
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              30 yildan ortiq tajribamiz bilan har bir o`quvchining kelajagini barpo etamiz, ertangi kun liderlarini tarbiyalaymiz va innovatsion ta`lim muhitini yaratamiz.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
              Maktabimiz haqida batafsil
            </button>
          </div>
        </div>
      </section>

      {/* Missiya va qadriyatlar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Bizning missiyamiz va qadriyatlarimiz</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Bizning maktabimiz har bir o`quvchini akademik, ijtimoiy va shaxsiy jihatdan rivojlanishi uchun qulay muhit yaratishga intilamiz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Maqsadimiz</h3>
              <p className="text-gray-600">Har doim yuqori natijalarga intilamiz.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hamjamiyat</h3>
              <p className="text-gray-600">Birgalikda kuchli munosabatlar o`rnatamiz va hamkorlikni rivojlantiramiz.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Yangilik</h3>
              <p className="text-gray-600">Yangi g`oyalar va ijodiy yondashuvlarni qadrlaymiz.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Trophy className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Yutuq</h3>
              <p className="text-gray-600">Har bir o`quvchining muvaffaqiyatini qadrlaymiz va rag`batlantiramiz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Maktab haqida statistikalar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">O`qiyotgan o`quvchilar</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Bitiruvchilar ko`rsatkichi</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
              <div className="text-gray-600">O`qituvchilar soni</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
              <div className="text-gray-600">Yillik tajriba</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tavsiya etilgan rasm bo`limi */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Ta`lim jarayoni.
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Zamonaviy infratuzilma va tajribali o`qituvchilarimiz talabalarimizga qiziqishlarini rivojlantirish, tanqidiy fikrlashni oshirish va kollejga tayyorlanishda yordam beradi.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Eng so`nggi uslubdagi sinfxonalar va laboratoriyalar</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Keng ko`lamli to`garaklar va mashg`ulotlar</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Har bir o`quvchiga alohida yondashuv</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Oliy ta`limga tayyorlov dasturlari</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Sinfxonada o`quvchilar darsda"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
