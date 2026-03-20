import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ChatBoxComponent } from '../../components/chat-box/chat-box.component';

export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, ChatBoxComponent],
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.scss'],
})
export class ContactsComponent {
  private readonly _contacts = signal<Contact[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      phone: '555-111-2222',
    },
    {
      id: '2',
      name: 'Mary Jones',
      email: 'mary@example.com',
      phone: '555-333-4444',
    },
  ]);

  private readonly _selectedContactId = signal<string | null>(null);
  private readonly _searchTerm = signal('');

  readonly contacts = this._contacts.asReadonly();
  readonly selectedContactId = this._selectedContactId.asReadonly();
  readonly searchTerm = this._searchTerm.asReadonly();

  readonly contactCount = computed(() => this._contacts().length);

  readonly selectedContact = computed(() => {
    const id = this._selectedContactId();
    if (!id) return null;
    return this._contacts().find((c) => c.id === id) ?? null;
  });

  readonly filteredContacts = computed(() => {
    const term = this._searchTerm().trim().toLowerCase();
    if (!term) return this._contacts();

    return this._contacts().filter(
      (contact) =>
        contact.name.toLowerCase().includes(term) ||
        contact.email.toLowerCase().includes(term) ||
        contact.phone.toLowerCase().includes(term)
    );
  });

  setSearchTerm(value: string) {
    this._searchTerm.set(value);
  }

  selectContact(id: string | null) {
    this._selectedContactId.set(id);
  }

  addContact(contact: Omit<Contact, 'id'>) {
    const newContact: Contact = {
      id: crypto.randomUUID(),
      ...contact,
    };

    this._contacts.update((list) => [...list, newContact]);
  }

  updateContact(id: string, changes: Partial<Omit<Contact, 'id'>>) {
    this._contacts.update((list) =>
      list.map((contact) =>
        contact.id === id ? { ...contact, ...changes } : contact
      )
    );
  }

  deleteContact(id: string) {
    this._contacts.update((list) =>
      list.filter((contact) => contact.id !== id)
    );

    if (this._selectedContactId() === id) {
      this._selectedContactId.set(null);
    }
  }
}
