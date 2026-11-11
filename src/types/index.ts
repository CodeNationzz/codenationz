export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'ecommerce' | 'information-system' | 'business-solutions';
  categoryLabel: string;
  status: 'In Development' | 'Completed' | 'Capabilities & Examples';
  statusType: 'in-dev' | 'completed' | 'capabilities';
  description: string;
  context?: string;
  features: string[];
  technologies: string[];
  mockupType: 'ecommerce' | 'case-tracking' | 'business-dashboard';
  highlights: {
    label: string;
    value: string;
  }[];
  architectureNotes?: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  honeypot: string; // Anti-spam trap
}

export interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}
