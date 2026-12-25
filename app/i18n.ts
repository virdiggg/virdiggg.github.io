import portfolioData from '@public/projects.json';
import idData from '@public/projects.id.json';
import { Project, OpenSource, FeatureItem } from '@app/interface/project';

export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];

/** Path prefix per locale: English keeps the original URLs, Indonesian lives under /id. */
export const localePath = (lang: Locale, path = '/') =>
    lang === 'en' ? path : path === '/' ? '/id' : `/id${path}`;

const dictionaries = {
    en: {
        metaTitle: 'Portfolio Virdi Gunawan',
        metaDescription: 'Applications crafted by me for my own portfolio',
        role: 'Backend Specialist & Systems Architect',
        coreStack: 'Core Stack:',
        profiles: 'Profiles:',
        projects: 'Projects',
        openSource: 'Open Source Contributions',
        viewDetails: 'View Details',
        liveDemo: 'Live Demo',
        viewOnGithub: 'View on GitHub',
        backHome: 'Back to Home',
        description: 'Description',
        keyFeatures: 'Key Features',
        systemArchitecture: 'System Architecture',
        workflows: 'Workflows',
        businessWorkflow: 'Business Workflow',
        systemWorkflow: 'System Workflow',
        projectNote: 'Project Note:',
        screenshots: 'Screenshots',
        screenshot: 'Screenshot',
        source: 'Source:',
        language: 'Language',
        repoLabels: {
            github: 'GitHub Profile',
            linkedin: 'LinkedIn Profile',
            packagist: 'Packagist (PHP)',
            githubio: 'GitHub.io',
            saweria: 'Support me on Saweria',
            other: 'Repository',
        },
    },
    id: {
        metaTitle: 'Portofolio Virdi Gunawan',
        metaDescription: 'Aplikasi yang saya buat untuk portofolio saya',
        role: 'Spesialis Backend & Arsitek Sistem',
        coreStack: 'Stack Utama:',
        profiles: 'Profil:',
        projects: 'Proyek',
        openSource: 'Kontribusi Open Source',
        viewDetails: 'Lihat Detail',
        liveDemo: 'Demo Langsung',
        viewOnGithub: 'Lihat di GitHub',
        backHome: 'Kembali ke Beranda',
        description: 'Deskripsi',
        keyFeatures: 'Fitur Utama',
        systemArchitecture: 'Arsitektur Sistem',
        workflows: 'Alur Kerja',
        businessWorkflow: 'Alur Bisnis',
        systemWorkflow: 'Alur Sistem',
        projectNote: 'Catatan Proyek:',
        screenshots: 'Screenshot',
        screenshot: 'Screenshot',
        source: 'Sumber:',
        language: 'Bahasa',
        repoLabels: {
            github: 'Profil GitHub',
            linkedin: 'Profil LinkedIn',
            packagist: 'Packagist (PHP)',
            githubio: 'GitHub.io',
            saweria: 'Dukung saya di Saweria',
            other: 'Repositori',
        },
    },
} satisfies Record<Locale, unknown>;

export type Dictionary = (typeof dictionaries)['en'];
export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

type ProjectText = Partial<Pick<Project, 'title' | 'summary' | 'description' | 'note'>> & {
    keyFeatures?: FeatureItem[];
};
const idProjects = idData.projects as Record<string, ProjectText>;
const idOpenSource = idData.openSource as Record<string, Partial<OpenSource>>;

/** Portfolio data in the requested language; missing translations fall back to English. */
export function getPortfolio(lang: Locale) {
    const projects = portfolioData.projects as Project[];
    const openSource = portfolioData.openSource as OpenSource[];
    return {
        techs: portfolioData.techs as string[],
        repos: portfolioData.repos as string[],
        projects: lang === 'en' ? projects : projects.map((p) => ({ ...p, ...idProjects[p.id] })),
        openSource: lang === 'en' ? openSource : openSource.map((o) => ({ ...o, ...idOpenSource[o.id] })),
    };
}
