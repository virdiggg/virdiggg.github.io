import Link from 'next/link';
import { Locale, getDictionary, getPortfolio, localePath } from '@app/i18n';
import LanguageSwitcher from '@app/components/LanguageSwitcher';

export default function HomeView({ lang }: { lang: Locale }) {
    const t = getDictionary(lang);
    const { techs, repos, projects, openSource } = getPortfolio(lang);

    const getRepoLabel = (url: string) => {
        if (url.includes('github.com')) return t.repoLabels.github;
        if (url.includes('linkedin.com')) return t.repoLabels.linkedin;
        if (url.includes('packagist.org')) return t.repoLabels.packagist;
        if (url.includes('github.io')) return t.repoLabels.githubio;
        if (url.includes('saweria.co')) return t.repoLabels.saweria;
        return t.repoLabels.other;
    };

    return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-zinc-800">
            {/* Header */}
            <div className="flex justify-end mb-4">
                <LanguageSwitcher lang={lang} />
            </div>
            <header className="mb-10 sm:mb-16 max-w-3xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-zinc-900">
                    Virdi Gunawan
                </h1>
                <p className="mt-4 text-base sm:text-xl text-zinc-600 font-medium">
                    {t.role}
                </p>

                {/* Tech Stacks */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-500">
                    <span className="font-semibold text-zinc-700">{t.coreStack}</span>
                    <div className="flex flex-wrap gap-2">
                        {techs.map((tech) => (
                            <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-md text-xs font-semibold border border-blue-100 bg-blue-50 text-blue-700"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Repos */}
                {repos && repos.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-500">
                        <span className="font-semibold text-zinc-700">{t.profiles}</span>
                        <div className="flex flex-wrap gap-4">
                            {repos.map((url) => (
                                <a
                                    key={url}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="break-all text-zinc-600 hover:text-blue-600 text-xs font-medium hover:shadow-md transition-all active:scale-[0.99] inline-flex items-center gap-1 underline decoration-zinc-300 hover:decoration-blue-600"
                                >
                                    {getRepoLabel(url)}
                                    <svg className="w-3 h-3 opacity-70" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            {/* Projects Section */}
            <section className="mb-10 sm:mb-16">
                <h2 className="text-2xl font-bold mb-6 border-b border-zinc-200 pb-2 text-zinc-900">{t.projects}</h2>
                <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    {projects.map((project) => (
                        <div 
                            key={project.id} 
                            className="p-5 sm:p-6 rounded-xl border border-zinc-200 bg-white shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200"
                        >
                            <h3 className="text-lg sm:text-xl font-bold mb-2 text-zinc-900 group-hover:text-blue-600 line-clamp-2">
                                {project.title}
                            </h3>
                            <p className="text-zinc-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                                {project.summary}
                            </p>

                            {/* Tech Stack Tags Proyek */}
                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.techStack.map((tech) => (
                                    <span 
                                        key={tech} 
                                        className="px-2 py-0.5 text-xs font-medium rounded bg-zinc-100 text-zinc-700 border border-zinc-200/60"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                                <Link 
                                    href={localePath(lang, `/project/${project.id}`)} 
                                    className="text-blue-600 text-sm font-semibold hover:text-blue-800 inline-flex items-center gap-1 group"
                                >
                                    {t.viewDetails} <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                                </Link>
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-zinc-600 text-sm font-semibold hover:text-blue-600 inline-flex items-center gap-1"
                                    >
                                        {t.liveDemo} &#8599;
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Open Source Section */}
            <section>
                <h2 className="text-2xl font-bold mb-6 border-b border-zinc-200 pb-2 text-zinc-900">{t.openSource}</h2>
                <div className="space-y-4">
                    {openSource.map((os) => (
                        <div key={os.id} className="p-5 sm:p-6 rounded-xl border border-zinc-200 bg-white shadow-sm">
                            <h3 className="text-lg font-bold mb-1 text-zinc-900">{os.title}</h3>
                            <p className="text-zinc-600 text-sm mb-4 leading-relaxed">{os.summary}</p>
                            <a
                                href={os.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 font-semibold hover:text-blue-800 inline-flex items-center gap-1"
                            >
                                {t.viewOnGithub} &rarr;
                            </a>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
