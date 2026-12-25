import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Locale, getDictionary, getPortfolio, localePath } from '@app/i18n';
import LanguageSwitcher from '@app/components/LanguageSwitcher';

export default function ProjectView({ lang, id }: { lang: Locale; id: string }) {
    const t = getDictionary(lang);
    const project = getPortfolio(lang).projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-zinc-800">
            <div className="flex items-start justify-between gap-4 mb-6 sm:mb-8">
                {/* Back Button */}
                <Link
                    href={localePath(lang)}
                    className="text-zinc-500 hover:text-blue-600 text-sm inline-flex items-center gap-1 font-medium transition"
                >
                    &larr; {t.backHome}
                </Link>
                <LanguageSwitcher lang={lang} path={`/project/${project.id}`} />
            </div>

            {/* Title Section */}
            <section className="mb-8 sm:mb-10">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 text-zinc-900 tracking-tight leading-tight break-words">
                    {project.id
                        .replace(/-/g, " ")
                        .replace(/\b\w/g, (char) => char.toUpperCase())}

                    <span className="text-zinc-300 font-normal mx-2 hidden sm:inline">
                        —
                    </span>

                    <span className="block sm:inline mt-1 sm:mt-0">
                        {project.title}
                    </span>
                </h1>

                <p className="text-zinc-600 text-base sm:text-lg text-justify leading-relaxed max-w-3xl">
                    {project.summary}
                </p>
            </section>

            {/* Live Demo */}
            {project.liveUrl && (
                <div className="mb-6">
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-[0.99] transition"
                    >
                        {t.liveDemo} &rarr;
                    </a>
                </div>
            )}

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
                {project.techStack.map((tech) => (
                    <span
                        key={tech}
                        className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 border border-blue-100 text-blue-700"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <div className="space-y-8 sm:space-y-10">

                {/* Description */}
                <section className="border-t border-zinc-200 pt-6">
                    <h2 className="text-lg sm:text-xl font-bold mb-4 text-zinc-900">
                        {t.description}
                    </h2>

                    <div className="space-y-4 text-zinc-600 leading-relaxed text-justify text-sm sm:text-base">
                        {project.description.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                {/* Key Features */}
                <section className="border-t border-zinc-200 pt-6">
                    <h2 className="text-lg sm:text-xl font-bold mb-4 text-zinc-900">
                        {t.keyFeatures}
                    </h2>

                    <dl className="grid gap-4 sm:grid-cols-2">
                        {project.keyFeatures.map((feature, index) => (
                            <div
                                key={index}
                                className="p-4 sm:p-5 rounded-xl bg-white border border-zinc-200 shadow-sm"
                            >
                                <dt className="font-bold text-zinc-900 mb-2 text-sm sm:text-base">
                                    {feature.title}
                                </dt>

                                <dd className="text-sm text-zinc-600 text-justify leading-relaxed">
                                    {feature.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* System Architecture */}
                {project.systemArchitecture && (
                    <section className="border-t border-zinc-200 pt-6">
                        <h2 className="text-lg sm:text-xl font-bold mb-4 text-zinc-900">
                            {t.systemArchitecture}
                        </h2>

                        <div className="p-3 sm:p-4 rounded-xl border border-zinc-200 bg-white shadow-sm text-center overflow-hidden">
                            <span className="text-zinc-400 text-[10px] sm:text-xs block mb-3 break-all font-mono">
                                {t.source} {project.systemArchitecture}
                            </span>

                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={project.systemArchitecture}
                                alt={`${project.title} ${t.systemArchitecture}`}
                                className="mx-auto rounded-lg border border-zinc-100 max-h-[500px] w-full object-contain bg-white"
                            />
                        </div>
                    </section>
                )}

                {/* Workflows */}
                {project.workflow && (
                    <section className="border-t border-zinc-200 pt-6">
                        <h2 className="text-lg sm:text-xl font-bold mb-4 text-zinc-900">
                            {t.workflows}
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <a
                                href={project.workflow.business}
                                target="_blank"
                                rel="noreferrer"
                                className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-blue-300 hover:shadow-sm active:scale-[0.99] transition block text-center group"
                            >
                                <span className="font-semibold text-blue-600 block mb-1 group-hover:text-blue-700 text-sm sm:text-base">
                                    {t.businessWorkflow} &rarr;
                                </span>

                                <span className="text-xs text-zinc-400 block break-all">
                                    {project.workflow.business}
                                </span>
                            </a>

                            <a
                                href={project.workflow.system}
                                target="_blank"
                                rel="noreferrer"
                                className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-blue-300 hover:shadow-sm active:scale-[0.99] transition block text-center group"
                            >
                                <span className="font-semibold text-blue-600 block mb-1 group-hover:text-blue-700 text-sm sm:text-base">
                                    {t.systemWorkflow} &rarr;
                                </span>

                                <span className="text-xs text-zinc-400 block break-all">
                                    {project.workflow.system}
                                </span>
                            </a>
                        </div>
                    </section>
                )}

                {/* Confidentiality Notice */}
                {project.note && (
                    <section className="p-4 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 text-sm leading-relaxed shadow-sm">
                        <div className="flex items-start gap-3">
                            <svg
                                className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                                />
                            </svg>

                            <div>
                                <span className="font-bold block text-amber-950 mb-1">
                                    {t.projectNote}
                                </span>

                                {project.note}
                            </div>
                        </div>
                    </section>
                )}

                {/* Screenshots */}
                {project.screenshots.length > 0 && (
                <section className="border-t border-zinc-200 pt-6">
                    <h2 className="text-lg sm:text-xl font-bold mb-4 text-zinc-900">
                        {t.screenshots}
                    </h2>

                    <div className="grid gap-4 sm:gap-6">
                        {project.screenshots.map((src, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm p-2"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={src}
                                    alt={`${project.title} ${t.screenshot} ${index + 1}`}
                                    className="w-full h-auto object-cover rounded-lg"
                                />
                            </div>
                        ))}
                    </div>
                </section>
                )}
            </div>
        </main>
    );
}