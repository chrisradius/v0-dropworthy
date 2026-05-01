'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function NavigationMenu() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/join-league', label: 'Join a League' },
    { href: '/artist-analysis', label: 'Artist Analysis' },
    { href: '/', label: 'My Leagues' },
    { href: '/', label: 'Settings' },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="p-2 hover:bg-background/40 rounded-lg transition-colors">
          <Menu size={24} className="text-foreground" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 bg-background/95 backdrop-blur">
        <div className="mt-8 flex flex-col space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-lg text-foreground hover:bg-primary/20 hover:text-primary transition-colors font-semibold"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
