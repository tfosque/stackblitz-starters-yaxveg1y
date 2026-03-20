import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { chatbubbleEllipsesOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

type ChatMessage = {
  id: number;
  sender: 'customer' | 'agent';
  text: string;
  createdAt: string;
};

@Component({
  selector: 'app-chat-box',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
})
export class ChatBoxComponent {
  isOpen = false;
  messageText = '';

  constructor(){
    addIcons({
      'chatbubble-ellipses-outline': chatbubbleEllipsesOutline,
    });
  }

  messages = signal<ChatMessage[]>([
    {
      id: 1,
      sender: 'agent',
      text: 'Hello, how can we help you today?',
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      sender: 'customer',
      text: 'I would like more information.',
      createdAt: new Date().toISOString(),
    },
  ]);

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    const text = this.messageText.trim();
    if (!text) return;

    this.messages.update((list) => [
      ...list,
      {
        id: Date.now(),
        sender: 'customer',
        text,
        createdAt: new Date().toISOString(),
      },
    ]);

    this.messageText = '';

    setTimeout(() => {
      this.messages.update((list) => [
        ...list,
        {
          id: Date.now() + 1,
          sender: 'agent',
          text: 'Thanks, we received your message.',
          createdAt: new Date().toISOString(),
        },
      ]);
    }, 700);
  }
}