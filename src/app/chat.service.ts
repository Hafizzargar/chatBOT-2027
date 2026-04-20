import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from './environment'; // ✅ keep only one

export interface Part {
  text: string;
  image?: string | null;
}

export interface Content {
  role: string;
  parts: Part[];
}

interface GenerateContentRequest {
  contents: Content[];
  systemInstruction?: {
    parts: { text: string }[];
  };
}

interface Candidate {
  content: Content;
}

interface GenerateContentResponse {
  candidates: Candidate[];
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  // Use the 'v1' endpoint and a 'latest' model for better stability.
  // gemini-1.5-flash still has free tier in 2025
  private readonly GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${environment.geminiApiKey}`;

  private chatHistory: Content[] = [];

  constructor(private http: HttpClient) {
    if (
      !environment.geminiApiKey ||
      environment.geminiApiKey === 'YOUR_GEMINI_API_KEY'
    ) {
      console.error(
        'Gemini API Key is not configured! Please add it to `src/app/environment.ts`.',
      );
    }
  }

  sendMessage(message: string): Observable<string> {
    this.chatHistory.push({
      role: 'user',
      parts: [{ text: message }],
    });

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const requestBody: GenerateContentRequest = {
      contents: this.chatHistory,
      systemInstruction: {
        parts: [{ text: "You are the official customer support chatbot for MedX Institute, a premier NEET coaching center. Answer questions ONLY regarding MedX Institute. Do not answer general knowledge questions outside of this context. Here are the details you should know: MedX Institute provides coaching for medical entrance exams (NEET). Fee structure: 11th Foundation + NEET (₹20,000), 12th Target + NEET (₹20,000), Dropper Batch (₹20,000), and Test Series (₹1,500). Be polite, encouraging, and helpful to students and parents." }]
      }
    };

    return this.http
      .post<GenerateContentResponse>(this.GEMINI_API_URL, requestBody, {
        headers,
      })
      .pipe(
        map((response) => {
          const aiResponseText =
            response.candidates?.[0]?.content?.parts?.[0]?.text ||
            'No response from AI.';

          this.chatHistory.push({
            role: 'model',
            parts: [{ text: aiResponseText }],
          });

          return aiResponseText;
        }),
        catchError((error) => {
          console.error('Error calling Gemini API:', error);
          this.chatHistory.pop();

          return throwError(
            () => new Error('Failed to get response from Gemini API.'),
          );
        }),
      );
  }

  getChatHistory(): Content[] {
    return [...this.chatHistory];
  }

  clearChatHistory(): void {
    this.chatHistory = [];
  }
}
