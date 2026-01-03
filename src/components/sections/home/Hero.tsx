'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Code, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Transform Your Digital Presence',
  subtitle:
    'Professional web solutions that deliver measurable business results through modern, scalable development.',
  description:
    'We streamline the process from concept to launch with transparent communication and expertise-driven solutions built for long-term success.',
  ctaText: 'Start Your Project',
  ctaHref: '/contact',
  secondaryCtaText: 'View Our Work',
  secondaryCtaHref: '/portfolio',
  features: [
    {
      title: 'Expert Development',
      description:
        'Results-driven solutions using cutting-edge technologies and proven methodologies.',
    },
    {
      title: 'Optimized Performance',
      description:
        'Scalable architecture designed to elevate your business and handle growth seamlessly.',
    },
    {
      title: 'Strategic Security',
      description:
        'Enterprise-grade protection with modern security practices built into every solution.',
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Logo */}
        <div className="flex justify-center mb-16">
          <Image
            src="https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/56c4168d226657f27e101c0d2bb759ff.png"
            alt="Webline Logo"
            width={180}
            height={60}
            className="h-12 md:h-16 lg:h-20 w-auto object-contain"
          />
        </div>

        {/* Main Hero Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={handlePrimaryCTA}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryCTA}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold transition-all duration-300"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    {idx === 0 && <Code className="h-8 w-8" />}
                    {idx === 1 && <Zap className="h-8 w-8" />}
                    {idx === 2 && <Shield className="h-8 w-8" />}
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-20 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
