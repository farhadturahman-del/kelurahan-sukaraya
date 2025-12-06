'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LandmarkIcon } from '@/components/icons';
import { Menu, Bot } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#announcements', label: 'Announcements' },
  { href: '/#services', label: 'Services' },
  { href: '/#documents', label: 'Documents' },
  { href: '/faq', label: 'FAQ Chatbot', isButton: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <LandmarkIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              Sukaraya Connect
            </span>
          </Link>
          <nav className="hidden gap-6 text-sm md:flex">
            {navLinks.map((link) =>
              !link.isButton ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-medium text-foreground/60 transition-colors hover:text-foreground/80"
                >
                  {link.label}
                </Link>
              ) : null
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:flex">
             <Button asChild>
                <Link href="/faq">
                    <Bot className="mr-2 h-4 w-4" />
                    FAQ Chatbot
                </Link>
            </Button>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open main menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full">
                <div className="flex items-center border-b pb-2">
                   <Link href="/" className="flex items-center space-x-2">
                     <LandmarkIcon className="h-6 w-6 text-primary" />
                     <span className="font-bold font-headline">Sukaraya</span>
                   </Link>
                </div>
                <nav className="mt-4 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-lg font-medium text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
