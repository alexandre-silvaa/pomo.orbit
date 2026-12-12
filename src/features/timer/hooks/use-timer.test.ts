import { act, renderHook } from '@testing-library/react';
import { DEFAULT_SETTINGS } from '@/features/settings';
import { useTimer } from './use-timer';

const MIN = 60_000;

describe('useTimer', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const setup = (settings = DEFAULT_SETTINGS) => {
    const onSessionComplete = vi.fn();
    const hook = renderHook(() => useTimer({ settings, onSessionComplete }));
    return { ...hook, onSessionComplete };
  };

  it('começa parado no foco com a duração configurada', () => {
    const { result } = setup();
    expect(result.current).toMatchObject({
      mode: 'focus',
      status: 'idle',
      timeLeftMs: 25 * MIN,
    });
  });

  it('desconta o tempo enquanto roda', () => {
    const { result } = setup();
    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(10_000));
    expect(result.current.status).toBe('running');
    expect(result.current.timeLeftMs).toBeLessThanOrEqual(25 * MIN - 10_000);
  });

  it('pausa e retoma sem perder o tempo restante', () => {
    const { result } = setup();
    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(60_000));
    act(() => result.current.toggle());
    const paused = result.current.timeLeftMs;
    expect(result.current.status).toBe('paused');

    act(() => vi.advanceTimersByTime(30_000));
    expect(result.current.timeLeftMs).toBe(paused);

    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(1_000));
    expect(result.current.timeLeftMs).toBeLessThan(paused);
  });

  it('ao terminar o foco registra a sessão e vai para a pausa curta', () => {
    const { result, onSessionComplete } = setup();
    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(25 * MIN + 500));

    expect(onSessionComplete).toHaveBeenCalledWith({ mode: 'focus', minutes: 25 });
    expect(result.current).toMatchObject({
      mode: 'short',
      status: 'idle',
      completedFocus: 1,
    });
  });

  it('inicia o próximo ciclo sozinho com autoStart', () => {
    const { result } = setup({ ...DEFAULT_SETTINGS, autoStart: true });
    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(25 * MIN + 500));
    expect(result.current).toMatchObject({ mode: 'short', status: 'running' });
  });

  it('vai para a pausa longa depois de N focos', () => {
    const { result } = setup({ ...DEFAULT_SETTINGS, cyclesBeforeLongBreak: 1 });
    act(() => result.current.toggle());
    act(() => vi.advanceTimersByTime(25 * MIN + 500));
    expect(result.current.mode).toBe('long');
  });

  it('reset volta a parar e selectMode troca o modo', () => {
    const { result } = setup();
    act(() => result.current.toggle());
    act(() => result.current.reset());
    expect(result.current.status).toBe('idle');

    act(() => result.current.selectMode('long'));
    expect(result.current).toMatchObject({ mode: 'long', timeLeftMs: 15 * MIN });
  });
});
