import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    { title: 'Design System Hub', description: 'A reusable component library with consistent spacing, color, and typography.' },
    { title: 'Task Flow Dashboard', description: 'A productivity dashboard with routing, filtering, and polished interactions.' },
    { title: 'Portfolio Showcase', description: 'This Angular portfolio site, built for GitHub Pages deployment.' }
  ];
}
