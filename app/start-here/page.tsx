import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen, Codepen, Compass, Cpu, Layers } from 'lucide-react';
import Link from 'next/link';

const choices = [
  {
    icon: Compass,
    title: 'Explore the Ecosystem',
    description: 'Dive into the SKALEverse. Discover innovative dApps, join vibrant communities, and experience the gas-free future of blockchain.',
    cta: 'Explore SKALE Portal',
    href: 'https://portal.skale.space/',
  },
  {
    icon: Codepen,
    title: 'Start Building',
    description: 'Ready to create? Access our comprehensive documentation, tutorials, and developer tools to start building your next-gen dApp on SKALE.',
    cta: 'Read the Docs',
    href: 'https://docs.skale.space/welcome/get-started',
  },
];

export default function StartHerePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="py-20 sm:py-32 text-center bg-muted/50" aria-labelledby="welcome-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 id="welcome-heading" className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              Welcome to SKALE
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl">
              Your journey into the gas-free, infinitely scalable blockchain network starts here. Choose your path and discover what's possible.
            </p>
          </div>
        </section>

        <section id="choose-your-path" className="py-20 sm:py-24" aria-labelledby="choose-path-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="choose-path-heading" className="sr-only">Choose Your Path</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" role="list" aria-label="Getting started options">
              {choices.map((option) => (
                <Card key={option.title} className="flex flex-col text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2" role="listitem">
                  <CardHeader className="items-center">
                     <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 text-primary" aria-hidden="true">
                        <option.icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col items-center">
                    <CardTitle className="text-2xl font-bold text-primary mb-4">{option.title}</CardTitle>
                    <p className="text-muted-foreground flex-grow">{option.description}</p>
                    <Button asChild className="w-full mt-6 transition-transform duration-300 hover:scale-105">
                      <Link href={option.href} target="_blank" rel="noopener noreferrer" aria-label={`${option.cta} (opens in new tab)`}>
                        {option.cta} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

