import Link from 'next/link'
import ThemeToggle from '@/components/shared/theme-toggle'

interface AuthLayoutProps {
    title: string
    subtitle: string
    children: React.ReactNode
    footer: {
        text: string
        linkText: string
        href: string
    }
}

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>
            <div className="w-full max-w-md space-y-6 rounded-lg border border-border bg-card p-8 shadow-sm">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">{title}</h1>
                    <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
                </div>

                {children}

                <p className="text-center text-sm text-muted-foreground">
                    {footer.text}{' '}
                    <Link href={footer.href} className="font-medium text-primary hover:underline">
                        {footer.linkText}
                    </Link>
                </p>
            </div>
        </div>
    )
}
