import React from 'react';
import { Brain, Layers, Smartphone, Cpu } from 'lucide-react';
import { ProjectCategory } from '../types';

type DisplayCategory = Exclude<ProjectCategory, 'all'>;

const categoryLabels: Record<DisplayCategory, string> = {
  backend: 'Backend & Full-Stack',
  systems: 'Systems & Cloud',
  ai: 'AI & Machine Learning',
  mobile: 'Mobile Development'
};

const categoryIcons = {
  backend: Layers,
  systems: Cpu,
  ai: Brain,
  mobile: Smartphone
};

interface ProjectCategoryBadgeProps {
  category: DisplayCategory;
  iconSize?: number;
}

export const ProjectCategoryBadge: React.FC<ProjectCategoryBadgeProps> = ({ category, iconSize = 13 }) => {
  const Icon = categoryIcons[category];

  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon size={iconSize} className="text-blue-500" />
      <span>{categoryLabels[category]}</span>
    </span>
  );
};
