import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CourseList from './components/CourseList';
import Quote from './components/Quote';
import SplineBackground from './components/SplineBackground';
import Footer from './components/Footer';
import { courses } from './data/courses';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const categories = ['All', ...new Set(courses.map(course => course.category))];

  const filteredCourses = useMemo(() => {
    let filtered = courses;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [searchTerm, selectedCategory]);

  return (
    <div className="app" id="top">
      <Navbar />
      <header className="app-header">
        <SplineBackground />
        <div className="header-content">
          <h1>Course Finder</h1>
          <p className="app-subtitle">Discover your next learning adventure</p>
          <Quote />
        </div>
      </header>
      
      <main className="main-content" id="main-content">
        <div className="search-section">
          <SearchBar onSearch={setSearchTerm} />
        </div>
        
        <div className="filters-section">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        <div className="results-header">
          <div className="results-count">
            {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
          </div>
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              ⊞
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              ☰
            </button>
          </div>
        </div>
        
        <CourseList courses={filteredCourses} viewMode={viewMode} />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;