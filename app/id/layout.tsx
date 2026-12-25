/** Marks everything under /id as Indonesian for browsers, screen readers and search engines. */
export default function IndonesianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div lang="id" className="flex flex-col flex-1">
            {children}
        </div>
    );
}
