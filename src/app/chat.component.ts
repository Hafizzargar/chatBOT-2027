import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, Content } from './chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
})
export class ChatComponent implements OnInit {
  userMessage: string = '';
  chatHistory: Content[] = [];
  isLoading: boolean = false;
  isFocused: boolean = false;
  isRecording: boolean = false;
  selectedImage: string | null = null;
  selectedImageFile: File | null = null;
  audioBlob: Blob | null = null;
  mediaRecorder: MediaRecorder | null = null;
  isOpen: boolean = false;

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  @ViewChild('fileInput') fileInput!: ElementRef;
  @ViewChild('chatBody') chatBody!: ElementRef;

  formatMessage(text: string): string {
  if (!text) return '';

  return text
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')   // bold
    .replace(/### (.*?)/g, '<h3>$1</h3>')     // headings
    .replace(/## (.*?)/g, '<h2>$1</h2>')
    .replace(/\n/g, '<br>');                 // line breaks
}
  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.chatHistory = this.chatService.getChatHistory();
  }

  // ✅ Send Suggestion
  sendSuggestion(text: string): void {
    this.userMessage = text;
    this.sendMessage();
  }

  // ✅ Get Time
  getTime(): string {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // ✅ Send Message
  sendMessage(): void {
    if (
      this.userMessage.trim() === '' && 
      !this.selectedImage
    ) return;

    const textToSend = this.userMessage;
    const imageToSend = this.selectedImage;

    // 1. Optimistically add the user's message to the local history for instant UI feedback.
    this.chatHistory.push({
      role: 'user',
      parts: [{
        text: textToSend,
        image: imageToSend,
      }],
    });

    // 2. Clear inputs, set loading state, and scroll down.
    this.isLoading = true;
    this.userMessage = '';
    this.selectedImage = null;
    this.selectedImageFile = null;
    this.scrollToBottom();

    // 3. Call the service to get the AI's response.
    // Note: The current service only sends text. Image data is not sent to the backend.
    this.chatService.sendMessage(
      textToSend
    ).subscribe({
      next: (aiResponse: any) => {
        // 4. The service's history is now the source of truth.
        //    Replace local history to include the AI's response.
        this.chatHistory = this.chatService.getChatHistory();
        this.isLoading = false;
        this.scrollToBottom();
      },
      error: (err: any) => {
        console.error('Error:', err);
        // 5. On error, sync with the service (which removed the failed message)
        //    and show a system error.
        this.chatHistory = this.chatService.getChatHistory();
        this.chatHistory.push({ role: 'system', parts: [{ text: 'Error: Could not get response.' }] });
        this.isLoading = false;
      }
    });
  }

  // ✅ Clear History
  clearHistory(): void {
    this.chatService.clearChatHistory();
    this.chatHistory = [];
    this.selectedImage = null;
  }

  // ✅ IMAGE UPLOAD
  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file!');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB!');
      return;
    }

    this.selectedImageFile = file;

    // Convert to base64 for preview
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.selectedImage = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.selectedImage = null;
    this.selectedImageFile = null;
    this.fileInput.nativeElement.value = '';
  }

  // ✅ VOICE RECORDING
  async startRecording(): Promise<void> {
    try {
      const stream = await navigator
      .mediaDevices.getUserMedia({ audio: true });
      
      this.mediaRecorder = new MediaRecorder(stream);
      this.isRecording = true;
      const chunks: BlobPart[] = [];

      this.mediaRecorder.ondataavailable = 
      (e) => {
        chunks.push(e.data);
      };

      this.mediaRecorder.onstop = () => {
        this.audioBlob = new Blob(
          chunks, 
          { type: 'audio/webm' }
        );
        this.transcribeAudio();
        stream.getTracks().forEach(
          track => track.stop()
        );
      };

      this.mediaRecorder.start();

      // Auto stop after 30 seconds
      setTimeout(() => {
        if (this.isRecording) {
          this.stopRecording();
        }
      }, 30000);

    } catch (err) {
      alert('Microphone access denied! Please allow microphone access.');
      console.error('Error:', err);
    }
  }

  stopRecording(): void {
    if (
      this.mediaRecorder && 
      this.isRecording
    ) {
      this.mediaRecorder.stop();
      this.isRecording = false;
    }
  }

  toggleRecording(): void {
    if (this.isRecording) {
      this.stopRecording();
    } else {
      this.startRecording();
    }
  }

  // ✅ SPEECH TO TEXT
  transcribeAudio(): void {
    const recognition = new (window as any)
    .webkitSpeechRecognition || 
    new (window as any).SpeechRecognition;
    
    if (recognition) {
      const speechRecognition = 
      new (window as any).webkitSpeechRecognition();
      speechRecognition.lang = 'en-US';
      speechRecognition.continuous = false;
      speechRecognition.interimResults = false;

      speechRecognition.onresult = 
      (event: any) => {
        const transcript = 
        event.results[0][0].transcript;
        this.userMessage = transcript;
      };

      speechRecognition.onerror = 
      (event: any) => {
        console.error('Speech error:', event);
      };

      speechRecognition.start();
    }
  }

  // ✅ DIRECT SPEECH INPUT
  startSpeechInput(): void {
    if (!(window as any).webkitSpeechRecognition 
    && !(window as any).SpeechRecognition) {
      alert('Speech recognition not supported in this browser! Please use Chrome.');
      return;
    }

    const SpeechRecognition = 
    (window as any).webkitSpeechRecognition || 
    (window as any).SpeechRecognition;
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    this.isRecording = true;

    recognition.onresult = (event: any) => {
      const transcript = 
      event.results[0][0].transcript;
      this.userMessage = transcript;
      this.isRecording = false;
    };

    recognition.onerror = (event: any) => {
      console.error('Speech error:', event);
      this.isRecording = false;
      alert('Could not recognize speech. Please try again!');
    };

    recognition.onend = () => {
      this.isRecording = false;
    };

    recognition.start();
  }

  // ✅ Scroll to bottom
  scrollToBottom(): void {
    setTimeout(() => {
      if (this.chatBody) {
        this.chatBody.nativeElement.scrollTop = 
        this.chatBody.nativeElement.scrollHeight;
      }
    }, 100);
  }
}