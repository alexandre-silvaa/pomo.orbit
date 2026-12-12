import { NavLink, Outlet } from 'react-router-dom';
import config from '@/shared/config/config';

const LINKS = [
  { to: '/', label: 'Timer' },
  { to: '/historico', label: 'Histórico' },
  { to: '/configuracoes', label: 'Configurações' },
];

export default function PageShell() {
  return (
    <div className='mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-6'>
      <header className='flex flex-col items-center gap-3 sm:flex-row sm:justify-between'>
        <p className='text-lg font-semibold whitespace-nowrap'>
          {config.APP_NAME}
        </p>
        <nav aria-label='Principal'>
          <ul className='flex flex-wrap justify-center gap-1 sm:gap-2'>
            {LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-2 text-sm sm:px-4 ${isActive ? 'bg-surface-hover text-text' : 'text-text-muted hover:text-text'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className='flex flex-1 flex-col items-center justify-center py-8'>
        <Outlet />
      </main>
    </div>
  );
}
