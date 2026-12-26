export type ProjectCategory = 'all' | 'backend' | 'systems' | 'ai' | 'mobile';

export interface RepositoryRelease {
  name: string | null;
  tagName: string;
  url: string;
  publishedAt: string | null;
}

export interface RepositoryMetadata {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  topics: string[];
  language: string | null;
  stars: number;
  updatedAt: string;
  latestRelease: RepositoryRelease | null;
}

export interface MergedPullRequest {
  organization: string;
  repository: string;
  title: string;
  number: number;
  url: string;
}

export interface ProjectCaseStudy {
  problem: {
    summary: string;
    points: string[];
  };
  solution: {
    summary: string;
    points: string[];
    architecture?: string[];
  };
  impact: {
    summary: string;
    points: string[];
    metrics?: string[];
  };
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  /** Further categories the project also belongs to. */
  alsoIn?: Exclude<ProjectCategory, 'all'>[];
  tags: string[];
  githubUrl?: string;
  repositoryVisibility?: 'public' | 'private';
  liveUrl?: string;
  featured: boolean;
  metrics?: string;
  caseStudy?: ProjectCaseStudy;
  repositoryMetadata?: RepositoryMetadata;
}

export interface Milestone {
  id: string;
  title: string;
  competition: string;
  award: string;
  date: string;
  team: string;
  description: string;
  tags: string[];
  grant?: string;
  certificateUrl?: string;
  previewUrl?: string;
}

export type CertificationCategory = 'all' | 'competitions' | 'courses' | 'workshops';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: string;
  details?: string;
  certificateUrl?: string;
  previewUrl: string;
  verificationUrl?: string;
  category: 'competitions' | 'courses' | 'workshops';
}

export interface SkillGroup {
  category: string;
  level: 'Proven' | 'Working' | 'Learning';
  abilities: string[];
  proof: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  location: string;
  score?: string;
  scoreLabel?: string;
  badge?: string;
  details: string;
  logoUrl?: string;
  previewUrl?: string;
  subjects?: string[];
}


