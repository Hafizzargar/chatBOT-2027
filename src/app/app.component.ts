import { Component } from '@angular/core';
import { ChatComponent } from './chat.component';



@Component({
  selector: 'app-root',
  standalone: true, // AppComponent is standalone
  imports: [ChatComponent], // Add ChatComponent to imports
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'chatbox-openai';
}
