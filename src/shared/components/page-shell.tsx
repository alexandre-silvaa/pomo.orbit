import { NavLink, Outlet } from 'react-router-dom';
import config from '@/shared/config/config';

const LINKS = [
  { to: '/', label: 'Timer' },
  { to: '/historico', label: 'Histórico' },
  { to: '/configuracoes', label: 'Configurações' },
];

export default function PageShell() {
  return (
    <div className='mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-6'>
      <header className='flex items-center justify-between'>
        <p className='text-lg font-semibold'>{config.APP_NAME}</p>
        <nav aria-label='Principal'>
          <ul className='flex gap-2'>
            {LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm ${isActive ? 'bg-surface-hover text-text' : 'text-text-muted hover:text-text'}`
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
