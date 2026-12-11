import { Link } from 'react-router';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

export function NotFoundPage() {
    return (
        <section className="space-y-4 rounded-2xl bg-white px-4 py-16 text-center">
            <h1 className="font-heading text-4xl text-enamel-deep">This page isn&apos;t on the menu</h1>
            <p className="text-muted-foreground">It may not be ready yet, or the address is wrong.</p>
            <Link to="/" className={cn(buttonVariants(), 'h-10 rounded-full px-5')}>
                Back to recipes
            </Link>
        </section>
    );
}
