import Link from 'next/link';
import { Locale, locales, localePath, getDictionary } from '@app/i18n';

/** EN | ID links that point to the same page in the other language. */
export default function LanguageSwitcher({ lang, path = '/' }: { lang: Locale; path?: string }) {
    return (
        <nav aria-label={getDictionary(lang).language} className="flex items-center gap-1 text-xs font-semibold">
            {locales.map((l, i) => (
                <span key={l} className="flex items-center gap-1">
                    {i > 0 && <span className="text-zinc-300">|</span>}
                    {l === lang ? (
                        <span aria-current="true" className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                            {l.toUpperCase()}
                        </span>
                    ) : (
                        <Link
                            href={localePath(l, path)}
                            hrefLang={l}
                            lang={l}
                            className="px-1.5 py-0.5 rounded text-zinc-500 hover:text-blue-600"
                        >
                            {l.toUpperCase()}
                        </Link>
                    )}
                </span>
            ))}
        </nav>
    );
}
