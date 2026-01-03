'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/56c4168d226657f27e101c0d2bb759ff.png',
  logoAlt: 'Webline Logo',
  homeHref: '#hero',
  homeText: 'Home',
  ctaText: 'Get Started',
  ctaHref: '#hero',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
    setIsOpen(false);
  };

  return (
    <section id="navigation">
      <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={() => handleNavClick(config.homeHref)}
                className="flex items-center transition-opacity hover:opacity-80"
                data-editable-href="homeHref"
                data-href={config.homeHref}
              >
                <Image
                  src={config.logoUrl}
                  alt={config.logoAlt}
                  width={120}
                  height={48}
                  className="h-8 md:h-10 lg:h-12 w-auto object-contain"
                  data-editable-src="logoUrl"
                  priority
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => handleNavClick(config.homeHref)}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                data-editable-href="homeHref"
                data-href={config.homeHref}
              >
                <span data-editable="homeText">{config.homeText}</span>
              </button>

              <Button
                onClick={handleCTAClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:text-primary hover:bg-accent"
                    aria-label="Open menu"
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-background border-border">
                  <div className="flex flex-col space-y-6 mt-8">
                    {/* Mobile Logo */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleNavClick(config.homeHref)}
                        className="flex items-center transition-opacity hover:opacity-80"
                        data-editable-href="homeHref"
                        data-href={config.homeHref}
                      >
                        <Image
                          src={config.logoUrl}
                          alt={config.logoAlt}
                          width={120}
                          height={48}
                          className="h-8 w-auto object-contain"
                          data-editable-src="logoUrl"
                        />
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="text-foreground hover:text-primary hover:bg-accent"
                        aria-label="Close menu"
                      >
                        <X className="h-6 w-6" />
                      </Button>
                    </div>

                    {/* Mobile Navigation Links */}
                    <div className="flex flex-col space-y-4">
                      <button
                        onClick={() => handleNavClick(config.homeHref)}
                        className="text-left text-lg font-medium text-foreground hover:text-primary transition-colors duration-200 py-2"
                        data-editable-href="homeHref"
                        data-href={config.homeHref}
                      >
                        <span data-editable="homeText">{config.homeText}</span>
                      </button>

                      <Button
                        onClick={handleCTAClick}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 w-full justify-start"
                        data-editable-href="ctaHref"
                        data-href={config.ctaHref}
                      >
                        <span data-editable="ctaText">{config.ctaText}</span>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
