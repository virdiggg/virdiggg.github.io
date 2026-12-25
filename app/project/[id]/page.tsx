import type { Metadata } from 'next';
import ProjectView from '@app/components/ProjectView';
import { projectMetadata, projectParams } from '@app/metadata';

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<'/project/[id]'>): Promise<Metadata> {
    return projectMetadata('en', (await params).id);
}

export default async function ProjectDetailPage({ params }: PageProps<'/project/[id]'>) {
    return <ProjectView lang="en" id={(await params).id} />;
}
