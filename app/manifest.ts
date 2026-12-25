import type { MetadataRoute } from 'next';
import { getDictionary } from '@app/i18n';

// Lets phones and desktop browsers install the portfolio as an app.
export default function manifest(): MetadataRoute.Manifest {
    const t = getDictionary('en');
    return {
        name: 'Portfolio Virdi Gunawan',
        short_name: 'Virdi',
        description: t.metaDescription,
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#fafafa',
        theme_color: '#18181b',
        icons: [192, 512, 1024].map((size) => ({
            src: `/icons/icon-${size}.png`,
            sizes: `${size}x${size}`,
            type: 'image/png',
        })),
    };
}
