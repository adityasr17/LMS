const axios = require('axios');

class ExternalApiService {
  constructor() {
    this.baseURL = process.env.EXTERNAL_API_BASE_URL;
    this.apiKey = process.env.EXTERNAL_API_KEY;
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
  }

  async authenticateUser(username, password, role) {
    try {
      const response = await this.client.post('/auth/login', {
        username,
        password,
        role
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Authentication failed');
    }
  }

  async getUserProfile(userId) {
    try {
      const response = await this.client.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user profile');
    }
  }

  async getCourses(filters = {}) {
    try {
      const response = await this.client.get('/courses', { params: filters });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch courses');
    }
  }

  async getCourseById(courseId) {
    try {
      const response = await this.client.get(`/courses/${courseId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch course details');
    }
  }

  async getCourseMaterials(courseId) {
    try {
      const response = await this.client.get(`/courses/${courseId}/materials`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch course materials');
    }
  }

  async createCourse(courseData) {
    try {
      const response = await this.client.post('/courses', courseData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create course');
    }
  }

  async updateCourse(courseId, courseData) {
    try {
      const response = await this.client.put(`/courses/${courseId}`, courseData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update course');
    }
  }
}

module.exports = new ExternalApiService();
