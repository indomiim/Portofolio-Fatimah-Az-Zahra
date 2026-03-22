export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  link?: string;
}

export interface Skill {
  id: string;
  title: string;
  category: 'Design' | 'Dev' | 'Other';
  skills: string[];
}
