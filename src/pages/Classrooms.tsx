import React, { useState } from 'react';
import { MapPin, Users, BookOpen, Monitor } from 'lucide-react';
import { classrooms } from '../data/mockData';

export default function Classrooms() {
  const [selectedClassroom, setSelectedClassroom] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Bizning O`quv Xonalarimiz</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Zamonaviy sinfxonalarimiz va maxsus o`quv muhitlarini o`rganing, ular ijodkorlik, 
            hamkorlik va akademik muvaffaqiyatga ilhom beradi.
          </p>
        </div>

        {/* Infratuzilma Statistikasi */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{classrooms.length}</div>
            <div className="text-gray-600">Sinfxonalar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">
              {classrooms.reduce((sum, room) => sum + room.capacity, 0)}
            </div>
            <div className="text-gray-600">Umumiy Sig`im</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">12</div>
            <div className="text-gray-600">Maxsus Laboratoriyalar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Monitor className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">100%</div>
            <div className="text-gray-600">Texnologiya bilan Jihozlangan</div>
          </div>
        </div>

        {/* Sinfxonalar Tarmog`i */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {classrooms.map((classroom) => (
            <div
              key={classroom.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
              onMouseEnter={() => setSelectedClassroom(classroom.id)}
              onMouseLeave={() => setSelectedClassroom(null)}
            >
              <div className="relative">
                <img
                  src={classroom.image}
                  alt={classroom.name}
                  className="w-full h-64 object-cover"
                />
                {selectedClassroom === classroom.id && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-all duration-300">
                    <div className="text-white text-center p-6">
                      <h4 className="text-lg font-semibold mb-2">Sinfxona Xususiyatlari</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Interaktiv Smart Board</li>
                        <li>• Hamkorlikdagi O`quv Joylari</li>
                        <li>• Yuqori Tezlikdagi Internet</li>
                        <li>• Iqlim Nazorati</li>
                        <li>• Tabiiy Yorug`lik</li>
                      </ul>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {classroom.gradeLevel}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{classroom.name}</h3>
                <div className="flex items-center mb-3">
                  <BookOpen className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-blue-600 font-medium">{classroom.subject}</span>
                </div>
                <p className="text-gray-600 mb-4">{classroom.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Sig`im: {classroom.capacity} talaba</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>Xona #{classroom.id}0{classroom.id}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Qo`shimcha Xususiyatlar Bo`limi */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Zamonaviy Infratuzilmalar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Monitor className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart Texnologiya</h3>
              <p className="text-gray-600">
                Har bir sinfxona interaktiv doskalar, planshetlar va yuqori tezlikdagi internet bilan jihozlangan.
              </p>
            </div>
            <div className="text-center">
              <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Moslashuvchan O`quv Muhiti</h3>
              <p className="text-gray-600">
                Modul mebellar va moslashtiriladigan joylar turli o`quv faoliyatlari va guruh hajmlari uchun qayta tashkil qilinishi mumkin.
              </p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hamkorlikdagi Dizayn</h3>
              <p className="text-gray-600">
                Ochiq tartibdagi joylar va kichik guruhlar uchun ajratilgan maydonlar hamkorlik, muhokama va tengdoshlar bilan o`rganishni rag`batlantiradi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
