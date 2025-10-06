import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class OpenLibraryService {
  private readonly baseUrl = 'https://openlibrary.org';

  async searchBooks(query: string, limit = 20, offset = 0): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/search.json`, {
        params: {
          q: query,
          limit,
          offset,
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch books from Open Library API');
    }
  }
}
