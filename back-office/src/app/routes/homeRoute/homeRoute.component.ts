import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoutesConfig } from 'app/configs/routes.config';

@Component({
  selector: 'app-home-route',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="mx-auto max-w-4xl p-6">
      <h1 class="text-2xl font-bold text-white">Administration du portfolio</h1>
      <p class="mt-2 text-slate-400">Gère les contenus publics et les actions globales depuis cette interface sécurisée.</p>
      <nav class="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Gestion du portfolio">
        @for (page of pages; track page.path) {
          <a [routerLink]="page.path"
            class="rounded-xl border border-slate-800 bg-slate-900 p-4 text-white transition hover:border-indigo-500">
            {{ page.label }}
          </a>
        }
      </nav>
    </main>
  `,
})
export class HomeRouteComponent {
  public readonly pages = [
    { path: RoutesConfig.PROJECTS, label: 'Projets' },
    { path: RoutesConfig.CAREERS, label: 'Expériences' },
    { path: RoutesConfig.DEGREES, label: 'Diplômes' },
    { path: RoutesConfig.SKILLS, label: 'Compétences' },
    { path: RoutesConfig.TOOLS, label: 'Outils' },
    { path: RoutesConfig.SETTINGS, label: 'Paramètres' },
  ];
}
