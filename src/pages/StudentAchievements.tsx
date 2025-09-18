import React, { useState } from 'react';
import { Trophy, Search, Filter, Calendar } from 'lucide-react';
import { students } from '../data/mockData';

export default function StudentAchievements() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [filteredStudents, setFilteredStudents] = useState(students);

  const years = [...new Set(students.map(student => student.year))].sort((a, b) => b - a);

  const handleSearch = () => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(student =>
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.achievements.some(achievement =>
          achievement.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(student => student.year === parseInt(selectedYear));
    }

    setFilteredStudents(filtered);
  };

  React.useEffect(() => {
    handleSearch();
  }, [searchTerm, selectedYear]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">O`quvchilarimiz yutuqlari</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ajoyib ilmiy, sport va jamiyatdagi yutuqlari bilan faxrlanadigan iste'dodli o`quvchilarimizning yutuqlari.
          </p>
        </div>

        {/* Qidiruv va filtrlar */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="flex">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Talabalar yoki yutuqlar bo'yicha qidirish..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-r-lg transition-colors duration-200">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Barcha yillar</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Yutuqlar statistikasi */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">42</div>
            <div className="text-gray-600">Jami mukofotlar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{students.length}</div>
            <div className="text-gray-600">Ajoyib talabalar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Filter className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">15</div>
            <div className="text-gray-600">Ilmiy mukofotlar</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Trophy className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">8</div>
            <div className="text-gray-600">Sport chempionati g'oliblari</div>
          </div>
        </div>

        {/* Talabalar ro'yxati */}
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudents.map((student) => (
              <div key={student.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={student.photo}
                    alt={`${student.firstName} ${student.lastName}`}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {student.year} - kurs
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {student.firstName} {student.lastName}
                  </h3>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-700 mb-2">Yutuqlari:</h4>
                    <ul className="space-y-1">
                      {student.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start">
                          <Trophy className="h-4 w-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-lg text-gray-600">Qidiruv bo‘yicha talabalar topilmadi.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedYear('all');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 transition-colors"
            >
              Filtrlarni tozalash va barcha talabalarni ko‘rsatish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
