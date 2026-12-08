import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { environment } from '@environments/environment';

@Injectable({ providedIn: 'root' })
export class KeycloakAuthService {
  private readonly keycloak = new Keycloak({
    url: environment.keycloakUrl,
    realm: environment.keycloakRealm,
    clientId: environment.keycloakClientId,
  });

  public async initialize(): Promise<void> {
    const authenticated = await this.keycloak.init({
      onLoad: 'login-required',
      pkceMethod: 'S256',
      checkLoginIframe: false,
    });
    if (!authenticated) {
      throw new Error('Keycloak authentication did not complete.');
    }
  }

  public async logout(): Promise<void> {
    await this.keycloak.logout({ redirectUri: window.location.origin });
  }

  public async fetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
    if (!this.keycloak.authenticated) {
      throw new Error('Keycloak authentication is required.');
    }

    await this.keycloak.updateToken(30);
    const token = this.keycloak.token;
    if (!token) {
      throw new Error('Keycloak did not provide an access token.');
    }

    const headers = new Headers(init.headers ?? (input instanceof Request ? input.headers : undefined));
    headers.set('Authorization', `Bearer ${token}`);
    return fetch(input, { ...init, headers });
  }

  public async fetchJson<T>(input: RequestInfo | URL, init: RequestInit = {}): Promise<T> {
    const response = await this.fetch(input, init);
    if (!response.ok) {
      throw new Error(`API request failed (${response.status}).`);
    }

    return response.json() as Promise<T>;
  }

  public async fetchNoContent(input: RequestInfo | URL, init: RequestInit = {}): Promise<void> {
    const response = await this.fetch(input, init);
    if (!response.ok) {
      throw new Error(`API request failed (${response.status}).`);
    }
  }
}
