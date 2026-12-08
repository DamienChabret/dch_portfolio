import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { EndpointConfig } from '../../configs/endpoints.config';

export interface ContactMessage {
  identity: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  public async send(message: ContactMessage): Promise<void> {
    const response = await fetch(environment.apiUrl + EndpointConfig.CONTACT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/problem+json' },
      body: JSON.stringify(message),
    });

    if (!response.ok) {
      throw new Error(`Contact submission failed (${response.status}).`);
    }
  }
}
