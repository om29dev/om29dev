import React from 'react';
import { Code2, Monitor, Server, Cpu, Brain, Wrench } from 'lucide-react';
import { skillGroups, siteContent } from '../data/portfolioData';

const levels = { Learning: 1, Working: 2, Proven: 3 };

export const Skills: React.FC = () => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Open Source':
        return <Code2 size={16} className="text-blue-500" />;
      case 'Frontend & Mobile':
        return <Monitor size={16} className="text-indigo-500" />;
      case 'Backend & Cloud':
        return <Server size={16} className="text-cyan-500" />;
      case 'AI & Edge Vision':
        return <Brain size={16} className="text-purple-500" />;
      case 'IoT & Embedded':
        return <Cpu size={16} className="text-emerald-500" />;
      case 'Tools & DevOps':
        return <Wrench size={16} className="text-amber-500" />;
      default:
        return <Code2 size={16} className="text-blue-500" />;
    }
  };

  return (
    <section id="skills" className="py-8 sm:py-10 lg:py-10 scroll-mt-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 font-mono eyebrow">
              {siteContent.sections.skills.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {siteContent.sections.skills.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
            {siteContent.sections.skills.description}
          </p>
        </div>

        {/* Skills Grid: 1 col on mobile, 2 col on tablet, 3 col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col"
            >
              <div className="win-bar" aria-hidden="true">
                <i /><i /><i />
                <span>skills/{group.category.toLowerCase().replace(/[^a-z]+/g, '-')}.yml</span>
              </div>
              <div className="flex items-center flex-wrap gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                  {getIcon(group.category)}
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {group.category}
                </h3>
                <span className="ml-auto flex items-center gap-1" title={`Level: ${group.level}`}>
                  {[1, 2, 3].map((step) => (
                    <span key={step} aria-hidden="true" className={`h-1.5 w-4 rounded-full ${step <= levels[group.level] ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
                  ))}
                  <span className="ml-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">{group.level}</span>
                </span>
              </div>

              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {group.abilities.map((ability) => <li key={ability}>{ability}</li>)}
              </ul>
              <p className="my-4 border-l-2 border-blue-500 pl-3 text-xs text-slate-500 dark:text-slate-400">{group.proof}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/60 dark:border-slate-700/60 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
