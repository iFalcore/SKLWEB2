import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const stakingOptions = [
  {
    title: 'Stake via a Validator',
    description: 'The easiest way to stake your SKL is by delegating to a public validator. Choose a trusted validator and earn rewards with just a few clicks.',
    cta: 'Choose a Validator',
    href: 'https://sfuel.skale.space/station/calypso',
  },
  {
    title: 'Run Your Own Node',
    description: 'For advanced users, running your own SKALE node offers more control and potentially higher rewards. This requires technical expertise and a dedicated machine.',
    cta: 'Run a Node',
    href: 'https://docs.skale.space/node-operators/get-started',
  },
];

export default function StakePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="py-20 sm:py-32 text-center bg-muted/50" aria-labelledby="stake-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 id="stake-heading" className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              Stake Your SKL
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl">
              Help secure the SKALE network and earn rewards by staking your SKL tokens. Choose the method that works best for you.
            </p>
          </div>
        </section>

        <section id="staking-options" className="py-20 sm:py-24" aria-labelledby="staking-options-heading">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="staking-options-heading" className="sr-only">Staking Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" role="list" aria-label="Staking options">
              {stakingOptions.map((option) => (
                <Card key={option.title} className="flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300" role="listitem">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-primary">{option.title}</CardTitle>
                    <CardDescription className="pt-2">{option.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end">
                    <Button asChild className="w-full transition-transform duration-300 hover:scale-105">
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

