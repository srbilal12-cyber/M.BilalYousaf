import React from 'react';
import { PORTFOLIO_DATA } from './portfolioData';

export const UpcomingProject = () => {
  const { upcomingProject } = PORTFOLIO_DATA;

  return (
    <section id="unibridge" className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-slate-800/80 scroll-mt-16">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>{upcomingProject.status}</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-slate-50 tracking-tight">{upcomingProject.title}</h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">{upcomingProject.description}</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 sm:p-6">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{upcomingProject.subtitle}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">The goal is to make it easier for students from different universities to connect, find teammates, exchange useful resources, and explore meaningful collaborations.</p>
        </div>
      </div>
    </section>
  );
};
