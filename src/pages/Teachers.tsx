import React, { useState } from 'react';
import { Search, Mail, BookOpen, GraduationCap } from 'lucide-react';
import { teachers } from '../data/mockData';

export default function Teachers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [filteredTeachers, setFilteredTeachers] = useState(teachers);

  const subjects = [...new Set(teachers.flatMap(teacher => teacher.subjects))].sort();

  const handleSearch = () => {
    let filtered = teachers;

    if (searchTerm) {
      filtered = filtered.filter(teacher =>
        `${teacher.firstName} ${teacher.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.subjects.some(subject =>
          subject.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        teacher.bio.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSubject !== 'all') {
      filtered = filtered.filter(teacher =>
        teacher.subjects.includes(selectedSubject)
      );
    }

    setFilteredTeachers(filtered);
  };

  React.useEffect(() => {
    handleSearch();
  }, [searchTerm, selectedSubject]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Bizning O`qituvchilarimiz</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Bizning ajoyib pedagoglar jamoamiz bilan tanishing.
          </p>
        </div>

        {/* Qidiruv va Filtrlar */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="flex">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="O'qituvchilar yoki fanlar bo'yicha qidirish..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-r-lg transition-colors duration-200">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Barcha fanlar</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Statistikalar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <GraduationCap className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{teachers.length}</div>
            <div className="text-gray-600">O'qituvchilar soni</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{subjects.length}</div>
            <div className="text-gray-600">O'qitiladigan fanlar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Mail className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">15+</div>
            <div className="text-gray-600">O'rtacha ish tajribasi (yillar)</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <GraduationCap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">95%</div>
            <div className="text-gray-600">Ilmiy darajaga ega</div>
          </div>
        </div>

        {/* O'qituvchilar kartalari */}
        {filteredTeachers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachers.map((teacher) => (
              <div key={teacher.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={teacher.photo}
                    alt={`${teacher.firstName} ${teacher.lastName}`}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {teacher.firstName} {teacher.lastName}
                  </h3>
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {teacher.subjects.map((subject, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{teacher.bio}</p>
                  <div className="border-t pt-4">
                    <a
                      href={`mailto:${teacher.email}`}
                      className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      <span className="text-sm">{teacher.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-lg text-gray-600">Qidiruv bo'yicha o'qituvchilar topilmadi.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSubject('all');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 transition-colors"
            >
              Filtrlarni tozalash va barcha o'qituvchilarni ko'rsatish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
