export interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
  subjects: string[];
  bio: string;
  photo: string;
  email: string;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  achievements: string[];
  year: number;
  photo: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  featured: boolean;
  slug: string; 
  category: string;
}

export interface Classroom {
  id: number;
  name: string;
  gradeLevel: string;
  subject: string;
  description: string;
  image: string;
  capacity: number;
}

export interface MenuItem {
  name: string;
  path: string;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}