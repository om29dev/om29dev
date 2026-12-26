import React from 'react';
import { Download, Eye } from 'lucide-react';

const file = './Om-Bharambe-Resume.pdf';

export const Resume: React.FC = () => (
  <section id="resume" className="py-8 sm:py-10 scroll-mt-24 border-t border-slate-200/80 dark:border-slate-800/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 font-mono eyebrow">Résumé</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">One page, up to date</h2>
        <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">Projects, open-source work, achievements and skills in a single PDF.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={file} download className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 min-h-[44px]">
            <Download size={16} /> Download PDF
          </a>
          <a href={file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-h-[44px]">
            <Eye size={16} /> View
          </a>
        </div>
      </div>
      <a href={file} target="_blank" rel="noreferrer" aria-label="Open résumé PDF" className="block max-w-sm w-full justify-self-center rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl bg-white">
        <img src="./resume-preview.webp" alt="Preview of the résumé" width={794} height={1123} loading="lazy" className="w-full h-auto" />
      </a>
    </div>
  </section>
);
