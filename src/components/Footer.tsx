import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900  text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">27-maktab</span>
            </div>
            <p className="text-gray-300 mb-4">
              30 yildan ortiq tajribaga ega bo'lgan maktabimiz har bir o'quvchining salohiyatini 
              rivojlantirishga va qo'llab-quvvatlashga bag'ishlangan.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">Jizzax shahri, Ko'tarma mahallasi, 50-uy</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">(67) 225-12-34</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">info@27maktab.uz</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Tezkor havolalar</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors">Biz haqimizda</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-blue-400 transition-colors">Yangiliklar</Link></li>
              <li><Link to="/teachers" className="text-gray-300 hover:text-blue-400 transition-colors">O'qituvchilar</Link></li>
              <li><Link to="/achievements" className="text-gray-300 hover:text-blue-400 transition-colors">Yutuqlar</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">Aloqa</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resurslar</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Kutubxona</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Taqvim</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Qoidalar</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Maxfiylik siyosati</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Foydalanish shartlari</a></li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 27-maktab. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}