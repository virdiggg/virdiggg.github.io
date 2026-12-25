import type { Metadata } from 'next';
import HomeView from '@app/components/HomeView';
import { homeMetadata } from '@app/metadata';

export const metadata: Metadata = homeMetadata('id');

export default function HomeId() {
    return <HomeView lang="id" />;
}
