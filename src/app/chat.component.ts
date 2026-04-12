import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent implements OnInit {
  userMessage: string = '';
  chatHistory: any = [];
  isLoading: boolean = false;
  isFocused: boolean = false;        // ✅ add this

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.chatHistory = this.chatService.getChatHistory();
  }

  // ✅ add this method
  sendSuggestion(text: string): void {
    this.userMessage = text;
    this.sendMessage();
  }

  // ✅ add this method
  getTime(): string {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  sendMessage(): void {
    if (this.userMessage.trim() === '') return;

    const messageToSend = this.userMessage;
    this.userMessage = '';
    this.isLoading = true;

    this.chatHistory = this.chatService.getChatHistory();

    this.chatService.sendMessage(messageToSend).subscribe({
      next: (aiResponse: any) => {
        this.chatHistory = this.chatService.getChatHistory();
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error sending message:', err);
        this.chatHistory.push({
          role: 'system',
          parts: [{ text: 'Error: Could not get a response from the AI.' }]
        });
        this.isLoading = false;
      }
    });
  }

  clearHistory(): void {
    this.chatService.clearChatHistory();
    this.chatHistory = [];
  }
}