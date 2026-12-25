import type { Metadata } from 'next';
import { Locale, getDictionary, getPortfolio, localePath } from '@app/i18n';

const languages = (path = '/') => ({
    en: localePath('en', path),
    id: localePath('id', path),
    'x-default': localePath('en', path),
});

export function homeMetadata(lang: Locale): Metadata {
    const t = getDictionary(lang);
    return {
        title: t.metaTitle,
        description: t.metaDescription,
        alternates: { canonical: localePath(lang), languages: languages() },
    };
}

export function projectMetadata(lang: Locale, id: string): Metadata {
    const t = getDictionary(lang);
    const project = getPortfolio(lang).projects.find((p) => p.id === id);
    if (!project) return { title: t.metaTitle };
    const path = `/project/${id}`;
    return {
        title: `${project.title} | ${t.metaTitle}`,
        description: project.summary,
        alternates: { canonical: localePath(lang, path), languages: languages(path) },
    };
}

export const projectParams = () => getPortfolio('en').projects.map((p) => ({ id: p.id }));
