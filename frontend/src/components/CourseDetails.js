import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const CourseDetails = () => {
  const [course, setCourse] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourseDetails();
    fetchCourseMaterials();
  }, [id]);

  const fetchCourseDetails = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/courses/${id}`);
      setCourse(response.data);
    } catch (error) {
      setError('Failed to fetch course details');
      console.error('Error fetching course:', error);
    }
  };

  const fetchCourseMaterials = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/courses/${id}/materials`);
      setMaterials(response.data);
    } catch (error) {
      setError('Failed to fetch course materials');
      console.error('Error fetching materials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToDashboard = () => {
    navigate(user.role === 'teacher' ? '/teacher-dashboard' : '/student-dashboard');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading course details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={handleBackToDashboard}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="course-details-container">
      <header className="course-header">
        <button onClick={handleBackToDashboard} className="back-button">
          ← Back to Dashboard
        </button>
        <div className="course-title-section">
          <h1>{course?.title}</h1>
          <p className="course-instructor">Instructor: {course?.instructor}</p>
        </div>
      </header>

      <main className="course-main">
        <div className="course-info">
          <div className="course-description">
            <h2>Course Description</h2>
            <p>{course?.description}</p>
          </div>
          
          <div className="course-meta-info">
            <div className="meta-item">
              <strong>Duration:</strong> {course?.duration}
            </div>
            <div className="meta-item">
              <strong>Level:</strong> {course?.level || 'Beginner'}
            </div>
            <div className="meta-item">
              <strong>Enrolled Students:</strong> {course?.enrolledCount || 0}
            </div>
          </div>
        </div>

        <div className="course-materials">
          <h2>Course Materials</h2>
          {materials.length === 0 ? (
            <p>No materials available for this course.</p>
          ) : (
            <div className="materials-list">
              {materials.map((material, index) => (
                <div key={material.id || index} className="material-item">
                  <div className="material-info">
                    <h3>{material.title}</h3>
                    <p>{material.description}</p>
                    <span className="material-type">{material.type}</span>
                  </div>
                  <div className="material-actions">
                    {material.downloadUrl && (
                      <a 
                        href={material.downloadUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="download-button"
                      >
                        Download
                      </a>
                    )}
                    {material.viewUrl && (
                      <a 
                        href={material.viewUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="view-button"
                      >
                        View
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CourseDetails;
