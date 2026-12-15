'use client';

import {
  Blocks,
  BookOpen,
  FileText,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  TestTube2,
  User,
  UserPlus,
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface MainNavClientProps {
  user: {
    name: string
    email: string
  } | null
}

const PUBLIC_LINKS = [
  { href: '/#components-section', label: 'Exercises', testId: 'exercises', icon: Blocks },
  { href: '/qa', label: 'QA', testId: 'qa', icon: TestTube2 },
  { href: '/guide', label: 'Guide', testId: 'guide', icon: BookOpen },
  { href: '/api/docs', label: 'API Docs', testId: 'api-docs', icon: FileText },
];

const AUTH_LINKS = [
  { href: '/dashboard', label: 'Dashboard', testId: 'dashboard', icon: LayoutDashboard },
  { href: '/dashboard/profile', label: 'Profile', testId: 'profile', icon: User },
];

export function MainNavClient({ user }: MainNavClientProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme !== 'light' : true;
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex h-16 items-center px-4" data-testid="main-navigation">
      <Link
        href="/"
        className="mr-6 flex items-center gap-1 whitespace-nowrap"
        data-testid="app-logo-link"
      >
        <span
          className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-sky-700 via-sky-500 to-amber-600 dark:from-sky-300 dark:via-cyan-200 dark:to-amber-300"
          data-testid="app-logo-upex"
        >
          UPEX
        </span>
        <span
          className="text-2xl font-light italic text-foreground"
          data-testid="app-logo-obiwan"
        >
          Obi Wan
        </span>
      </Link>

      <nav
        className="hidden md:flex items-center space-x-5 text-sm font-medium ml-auto"
        aria-label="Primary"
        data-testid="nav-desktop"
      >
        {PUBLIC_LINKS.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground',
              pathname === link.href ? 'text-foreground font-semibold' : 'text-muted-foreground',
            )}
            data-testid={`nav-${link.testId}-link`}
          >
            <link.icon className="h-4 w-4 shrink-0" />
            <span>{link.label}</span>
          </Link>
        ))}

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          data-testid="theme-toggle-button"
        >
          {isDark
            ? <Sun className="h-4 w-4 text-amber-400" />
            : <Moon className="h-4 w-4 text-sky-700" />}
        </Button>

        {user
          ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full"
                    aria-label="Account menu"
                    data-testid="user-menu-button"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56" data-testid="user-menu-dropdown">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium" data-testid="user-name">
                        {user.name}
                      </p>
                      <p className="text-sm text-muted-foreground truncate" data-testid="user-email">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  {AUTH_LINKS.map(link => (
                    <DropdownMenuItem key={link.href} asChild>
                      <Link
                        href={link.href}
                        className="cursor-pointer"
                        data-testid={`nav-${link.testId}-link`}
                      >
                        <link.icon className="mr-2 h-4 w-4 shrink-0" />
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="cursor-pointer text-destructive focus:text-destructive"
                    onClick={() => {
                      void signOut({ callbackUrl: '/' });
                    }}
                    data-testid="nav-logout-button"
                  >
                    <LogOut className="mr-2 h-4 w-4 shrink-0" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )
          : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    'flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground',
                    pathname === '/login' ? 'text-foreground font-semibold' : 'text-muted-foreground',
                  )}
                  data-testid="nav-login-link"
                >
                  <LogIn className="h-4 w-4 shrink-0" />
                  <span>Login</span>
                </Link>
                <Button asChild size="sm" data-testid="nav-register-link">
                  <Link href="/register" className="flex items-center gap-1.5 whitespace-nowrap">
                    <UserPlus className="h-4 w-4 shrink-0" />
                    <span>Register</span>
                  </Link>
                </Button>
              </>
            )}
      </nav>

      <div className="flex items-center gap-1 ml-auto md:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          data-testid="mobile-theme-toggle-button"
        >
          {isDark
            ? <Sun className="h-5 w-5 text-amber-400" />
            : <Moon className="h-5 w-5 text-sky-700" />}
        </Button>
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle navigation menu"
              data-testid="mobile-menu-button"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" data-testid="mobile-menu-sheet">
            <SheetHeader>
              <SheetTitle className="text-left">Navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Browse UPEX Obi Wan exercises, QA guide, API documentation, and account actions.
              </SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-2 mt-6" aria-label="Mobile navigation">
              {PUBLIC_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors whitespace-nowrap',
                    pathname === link.href
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted',
                  )}
                  data-testid={`mobile-nav-${link.testId}-link`}
                >
                  <link.icon className="h-5 w-5 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              ))}

              <div className="border-t my-2" />

              {user
                ? (
                    <>
                      <div className="px-3 py-2">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                      </div>
                      {AUTH_LINKS.map(link => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={closeMobileMenu}
                          className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors whitespace-nowrap',
                            pathname === link.href
                              ? 'bg-primary text-primary-foreground'
                              : 'hover:bg-muted',
                          )}
                          data-testid={`mobile-nav-${link.testId}-link`}
                        >
                          <link.icon className="h-5 w-5 shrink-0" />
                          <span>{link.label}</span>
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          closeMobileMenu();
                          void signOut({ callbackUrl: '/' });
                        }}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors text-destructive hover:bg-destructive/10 whitespace-nowrap"
                        data-testid="mobile-nav-logout-button"
                      >
                        <LogOut className="h-5 w-5 shrink-0" />
                        <span>Log out</span>
                      </button>
                    </>
                  )
                : (
                    <>
                      <Link
                        href="/login"
                        onClick={closeMobileMenu}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors whitespace-nowrap',
                          pathname === '/login'
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted',
                        )}
                        data-testid="mobile-nav-login-link"
                      >
                        <LogIn className="h-5 w-5 shrink-0" />
                        <span>Login</span>
                      </Link>
                      <Link
                        href="/register"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-primary text-primary-foreground whitespace-nowrap"
                        data-testid="mobile-nav-register-link"
                      >
                        <UserPlus className="h-5 w-5 shrink-0" />
                        <span>Register</span>
                      </Link>
                    </>
                  )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
