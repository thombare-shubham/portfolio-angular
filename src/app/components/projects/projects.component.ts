import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects = [
    {
      id: 1,
      company: 'Tata Institute of Fundamental Research (TIFR), Mumbai',
      role: 'Project Scientific Officer (C)',
      period: 'Jul 2024 - Present',
      subtitle: 'Java Full-Stack Developer',
      description: [
        'Led platform modernization upgrading Spring Boot microservices (3.2 → 4.1) and Angular (v18 → v22 on Node.js 24), alongside migrating legacy JSP researcher portals to a modern Angular/Spring Boot stack.',
        'Architected production secrets management with HashiCorp Vault (AppRole auth, automated token rotation, RBAC) and implemented RSA encryption modules for sensitive institutional data.',
        'Hardened API and identity security by integrating OAuth2/JWT authentication, multi-center RBAC, and Bucket4j rate-limiting, cutting unauthorized access attempts by 35%.',
        'Built an Angular + Spring Boot ticketing platform with Redis caching (25% faster resolution, 20% faster retrieval) and automated email workflows saving 10 hrs/week.',
        'Developed core accounting, pension, and payroll modules with custom financial reporting in JasperReports.'
      ],
      technologies: ['Java', 'Spring Boot', 'Angular', 'HashiCorp Vault', 'OAuth2/JWT', 'Oracle SQL', 'Docker', 'JasperReports'],
      image: '',
      icon: '/icons/java.svg'
    },
    {
      id: 2,
      company: 'Infosys Limited',
      role: 'Senior Systems Engineer (Promoted from Systems Engineer)',
      period: 'Sep 2021 - Jun 2024',
      subtitle: 'Java & Backend Engineer',
      description: [
        'Built Azure-authenticated Redis caching components for enterprise services, reducing data retrieval latency by 18% and boosting system responsiveness by 15%.',
        'Resolved IBM MQ message-loss bottlenecks via WebLogic/JMS tuning (+30% logging accuracy) and fixed telecom order-sync mismatches (-15% order errors).',
        'Led zero-downtime tech-refresh deployments, remediated critical CVEs via Log4j1 → Log4j2 migration, and automated ops tasks with shell scripts (-20% manual intervention).',
        'Optimized Magento e-commerce components for a US retail client, increasing site engagement by 10%.'
      ],
      technologies: ['Java', 'Spring Boot', 'Microservices', 'Redis', 'Microsoft Azure', 'IBM MQ', 'Oracle SQL', 'Log4j2'],
      image: '',
      icon: '/icons/java.svg'
    }
  ];
}
