import { TestBed } from '@angular/core/testing';
import { KeycloakAuthService } from './keycloak-auth.service';

describe('KeycloakAuthService', () => {
  it('preserves request content headers while adding the bearer token', async () => {
    const service = TestBed.inject(KeycloakAuthService);
    const keycloak = service['keycloak'];
    keycloak.authenticated = true;
    keycloak.token = 'test-token';
    spyOn(keycloak, 'updateToken').and.resolveTo(true);
    const fetch = spyOn(window, 'fetch').and.resolveTo(new Response(null, { status: 204 }));
    const request = new Request('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: '{}',
    });

    await service.fetch(request);

    const headers = new Headers(fetch.calls.mostRecent().args[1]?.headers);
    expect(headers.get('Content-Type')).toBe('application/json');
    expect(headers.get('Accept')).toBe('application/json');
    expect(headers.get('Authorization')).toBe('Bearer test-token');
  });
});
