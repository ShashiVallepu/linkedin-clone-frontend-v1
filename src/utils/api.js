import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});;

// Add token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers['x-auth-token'] = token;
  }
  return req;
});

// Auth APIs
export const signup = (formData) => API.post('/auth/signup', formData);
export const login = (formData) => API.post('/auth/login', formData);
export const getMe = () => API.get('/auth/me');

// Post APIs
export const getPosts = () => API.get('/posts');
export const createPost = (postData) => API.post('/posts', postData);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const updatePost = (id, postData) => API.put(`/posts/${id}`, postData);
export const likePost = (id) => API.put(`/posts/like/${id}`);
export const commentPost = (id, commentData) => API.post(`/posts/comment/${id}`, commentData);