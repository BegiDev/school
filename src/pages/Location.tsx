import { MapPin, Navigation, Clock } from 'lucide-react';

export default function Location() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Bizning Manzilimiz</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Bu sahifa orqali bizning manzilimizni osonlikcha topib olasiz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-96 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2963.6311800051303!2d67.83867887589184!3d40.119323971488974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b295148668af2d%3A0x53c03068b471e0f!2s27-sonli%20umumiy%20o&#39;rta%20ta&#39;lim%20maktabi!5e1!3m2!1sen!2s!4v1758214381166!5m2!1sen!2s" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" className='h-96 w-full'></iframe>

              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Jizzax shahar</h3>
                    <p className="text-gray-600">Jizzax shahri, Ko`tarma mahallasi, 50-uy</p>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors duration-200">
                    <Navigation className="h-4 w-4 mr-2" />
                    Yo`nalishni olish
                  </button>
                </div>
              </div>
            </div>

            {/* Kampus Xususiyatlari */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Kampus Xususiyatlari</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Asosiy Akademik Bino</h4>
                    <p className="text-gray-600 text-sm">Zamonaviy sinfxonalar va laboratoriyalar</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Sport Kompleksi</h4>
                    <p className="text-gray-600 text-sm">Sport zali, hovuz va ochiq sport maydonlari</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Kutubxona va Media Markaz</h4>
                    <p className="text-gray-600 text-sm">Zamonaviy kutubxona va raqamli resurslar</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">San`atlar Binosi</h4>
                    <p className="text-gray-600 text-sm">Musiqa xonalari, rassomlik studiyalari va teatr</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Talabalar Markazi</h4>
                    <p className="text-gray-600 text-sm">Kafeteriya, talabalar dam olish xonalari va yig`ilish xonalari</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Ma`muriy Ofislar</h4>
                    <p className="text-gray-600 text-sm">Direktor, maslahat xizmatlari va qo`llab-quvvatlash bo`limlari</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Aloqa va Transport */}
          <div className="space-y-8">
            {/* Aloqa Ma’lumotlari */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Bizning manzilimiz</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Manzil</h4>
                    <p className="text-gray-600 text-sm">
                      Jizzax shahar<br />
                      Ko`tarma mahallasi<br />
                      50-uy
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Maktab Ish Vaqtlari</h4>
                    <p className="text-gray-600 text-sm">
                      Dushanbadan jumagacha: 8:00 dan 15:30 gacha<br />
                      Ofis ish vaqti: 7:30 dan 16:00 gacha
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kampus Xavfsizligi */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Kampus Xavfsizligi</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Xavfsiz kirish joylari</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">24/7 xavfsizlik nazorati</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Favqulodda aloqa tizimi</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Yaxshi yoritilgan yo`laklar va avtoturargoh</span>
                </div>
              </div>
            </div>

            {/* Bizga Tashrif Buyuring */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Kampusimizga Tashrif Buyuring</h3>
              <p className="mb-4 text-blue-100">
                Sizni kampusimiz bo`ylab sayr qilishga taklif qilamiz! Bizning inshootlarimizni ko`ring
                va jamoamiz bilan tanishing.
              </p>
              <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
                Sayrga Ro`yxatdan O`tish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
