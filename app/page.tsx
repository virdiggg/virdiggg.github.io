import type { Metadata } from 'next';
import HomeView from '@app/components/HomeView';
import { homeMetadata } from '@app/metadata';

export const metadata: Metadata = homeMetadata('en');

export default function Home() {
    return <HomeView lang="en" />;
}
