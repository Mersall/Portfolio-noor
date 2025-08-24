import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="w-full max-w-4xl text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-primary">
          Artfolio Interactive
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
          Welcome to your new portfolio. Built for artists and designers who want to tell a story.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="text-left">
            <CardHeader>
              <CardTitle className="font-headline">Your Portfolio</CardTitle>
              <CardDescription>View your public-facing portfolio. (Coming soon)</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" disabled>
                View Site <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
          <Card className="text-left">
            <CardHeader>
              <CardTitle className="font-headline">Admin CMS</CardTitle>
              <CardDescription>Manage your projects, settings, and content.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/admin">
                <Button>
                  Go to Admin <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        <p className="mt-16 text-sm text-muted-foreground">
          Powered by Firebase and Next.js. Designed for creatives.
        </p>
      </div>
    </main>
  );
}
