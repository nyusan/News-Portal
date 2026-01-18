const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

export const fetchNews = async () => {
  const response = await fetch(`${API_BASE_URL}/news`);
  return response.json();
};

export const fetchArticle = async (id) => {
  const response = await fetch(`${API_BASE_URL}/news/${id}`);
  return response.json();
};