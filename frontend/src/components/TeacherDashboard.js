import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const TeacherDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    duration: ''
  });
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/courses`);
      setCourses(response.data.filter(course => course.instructorId === user.id));
    } catch (error) {
      setError('Failed to fetch courses');
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/api/courses`, newCourse);
      setNewCourse({ title: '', description: '', duration: '' });
      setShowCreateForm(false);
      fetchCourses();
    } catch (error) {
      setError('Failed to create course');
      console.error('Error creating course:', error);
    }
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Teacher Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <section className="courses-section">
            <div className="section-header">
              <h2>My Courses</h2>
              <button 
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="create-course-button"
              >
                {showCreateForm ? 'Cancel' : 'Create New Course'}
              </button>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            {showCreateForm && (
              <div className="create-course-form">
                <h3>Create New Course</h3>
                <form onSubmit={handleCreateCourse}>
                  <div className="form-group">
                    <label>Course Title</label>
                    <input
                      type="text"
                      value={newCourse.title}
                      onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={newCourse.description}
                      onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input
                      type="text"
                      value={newCourse.duration}
                      onChange={(e) => setNewCourse({...newCourse, duration: e.target.value})}
                      placeholder="e.g., 8 weeks"
                      required
                    />
                  </div>
                  <button type="submit" className="submit-button">Create Course</button>
                </form>
              </div>
            )}
            
            {courses.length === 0 ? (
              <div className="no-courses">
                <p>You haven't created any courses yet.</p>
              </div>
            ) : (
              <div className="courses-grid">
                {courses.map(course => (
                  <div 
                    key={course.id} 
                    className="course-card"
                    onClick={() => handleCourseClick(course.id)}
                  >
                    <div className="course-image">
                      <img 
                        src={course.thumbnail || '/default-course.jpg'} 
                        alt={course.title}
                        onError={(e) => {
                          e.target.src = '/default-course.jpg';
                        }}
                      />
                    </div>
                    <div className="course-info">
                      <h3>{course.title}</h3>
                      <p className="course-description">{course.description}</p>
                      <div className="course-meta">
                        <span className="duration">{course.duration}</span>
                        <span className="students">{course.enrolledCount || 0} students</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
