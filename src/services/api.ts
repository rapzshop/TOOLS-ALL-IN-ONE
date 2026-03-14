import axios from 'axios';
import { API_CONFIG } from '../config';

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  params: {
    apikey: API_CONFIG.API_KEY
  }
});

export const toolsService = {
  // AI Tools
  async chat(prompt: string) {
    const response = await api.get('/ai/chatai', { params: { query: prompt } });
    return response.data;
  },
  async imagine(prompt: string) {
    const response = await api.get('/ai/imagine', { params: { query: prompt } });
    return response.data;
  },
  async translate(text: string, to: string) {
    const response = await api.get('/ai/translate', { params: { text, to } });
    return response.data;
  },
  async summarize(text: string) {
    const response = await api.get('/ai/summarize', { params: { text } });
    return response.data;
  },
  async roast(text: string) {
    const response = await api.get('/ai/roast', { params: { query: text } });
    return response.data;
  },
  
  // Downloaders
  async tiktok(url: string) {
    const response = await api.get('/download/tiktok', { params: { url } });
    return response.data;
  },
  async instagram(url: string) {
    const response = await api.get('/download/instagram', { params: { url } });
    return response.data;
  },
  async youtube(url: string, type: 'mp3' | 'mp4') {
    const endpoint = type === 'mp3' ? '/download/ytmp3' : '/download/ytmp4';
    const response = await api.get(endpoint, { params: { url } });
    return response.data;
  },
  
  // Search
  async searchWeb(query: string) {
    const response = await api.get('/search/web', { params: { query } });
    return response.data;
  },
  async searchYoutube(query: string) {
    const response = await api.get('/search/youtube', { params: { query } });
    return response.data;
  },

  // Generic call for other tools
  async callTool(category: string, tool: string, params: any) {
    const response = await api.get(`/${category}/${tool}`, { params });
    return response.data;
  }
};
