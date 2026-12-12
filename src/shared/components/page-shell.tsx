import type { ReactNode } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import config from '@/shared/config/config';

type INavItem = {
  readonly to: string;
  readonly label: string;
  readonly icon: ReactNode;
};

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'size-6',
} as const;

const NAV_ITEMS: readonly INavItem[] = [
  {
    to: '/',
    label: 'Timer',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx='12' cy='13' r='8' />
        <path d='M12 9v4l2.5 2' />
        <path d='M9.5 2.5h5' />
      </svg>
    ),
  },
  {
    to: '/historico',
    label: 'Histórico',
    icon: (
      <svg {...ICON_PROPS}>
        <path d='M12 3c.6 5.4 3.6 8.4 9 9-5.4.6-8.4 3.6-9 9-.6-5.4-3.6-8.4-9-9 5.4-.6 8.4-3.6 9-9Z' />
      </svg>
    ),
  },
  {
    to: '/configuracoes',
    label: 'Configurações',
    icon: (
      <svg {...ICON_PROPS}>
        <path d='M4 7h9M17 7h3M4 17h3M11 17h9' />
        <circle cx='15' cy='7' r='2' />
        <circle cx='9' cy='17' r='2' />
      </svg>
    ),
  },
];

export default function PageShell() {
  return (
    <div className='mx-auto flex min-h-dvh w-full max-w-4xl flex-col px-5'>
      <header className='flex items-center justify-between py-5'>
        <p className='flex items-center gap-2.5 font-display text-xl font-bold whitespace-nowrap'>
          <img src='/favicon.svg' alt='' className='size-8' />
          {config.APP_NAME}
        </p>
        <nav aria-label='Principal' className='hidden sm:block'>
          <ul className='flex gap-6'>
            {NAV_ITEMS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `border-b-2 py-1 text-sm transition-colors ${isActive ? 'border-atmosphere text-text' : 'border-transparent text-text-muted hover:text-text'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className='flex flex-1 flex-col items-center justify-center pt-2 pb-28 sm:pb-10'>
        <Outlet />
      </main>

      <nav
        aria-label='Principal'
        className='fixed inset-x-0 bottom-0 border-t border-border bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden'
      >
        <ul className='mx-auto flex max-w-md justify-around'>
          {NAV_ITEMS.map(({ to, label, icon }) => (
            <li key={to} className='flex-1'>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 py-3 text-xs transition-colors ${isActive ? 'text-atmosphere' : 'text-text-muted'}`
                }
              >
                {icon}
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
