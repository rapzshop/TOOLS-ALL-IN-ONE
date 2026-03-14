import axios from 'axios';
import { API_CONFIG } from '../config';

export const telegramService = {
  async sendNotification(message: string) {
    const url = `https://api.telegram.org/bot${API_CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`;
    try {
      await axios.post(url, {
        chat_id: API_CONFIG.TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      });
    } catch (error) {
      console.error('Telegram notification failed:', error);
    }
  }
};
