import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import StudentAchievements from './pages/StudentAchievements';
import Teachers from './pages/Teachers';
import Classrooms from './pages/Classrooms';
import Location from './pages/Location';

function App() {

  return (
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
          <Navigation />
          <main className="transition-all duration-300 ease-in-out">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/achievements" element={<StudentAchievements />} />
              <Route path="/teachers" element={<Teachers />} />
              <Route path="/classrooms" element={<Classrooms />} />
              <Route path="/location" element={<Location />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
  );
}

export default App;