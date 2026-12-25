import type { Metadata } from 'next';
import ProjectView from '@app/components/ProjectView';
import { projectMetadata, projectParams } from '@app/metadata';

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<'/id/project/[id]'>): Promise<Metadata> {
    return projectMetadata('id', (await params).id);
}

export default async function ProjectDetailPageId({ params }: PageProps<'/id/project/[id]'>) {
    return <ProjectView lang="id" id={(await params).id} />;
}
