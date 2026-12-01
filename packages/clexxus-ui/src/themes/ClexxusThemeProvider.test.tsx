import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ClexxusThemeProvider } from './ClexxusThemeProvider';
import { createTheme } from './createTheme';
import { useClexxusTheme } from './useClexxusTheme';

function mockMatchMedia(matches: Record<string, boolean>) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: matches[query] ?? false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

function Probe() {
  const { scheme, reducedMotion, motionScale, hasProvider, setTheme } = useClexxusTheme();
  return (
    <div>
      <span data-testid="scheme">{scheme}</span>
      <span data-testid="reduced">{String(reducedMotion)}</span>
      <span data-testid="scale">{motionScale}</span>
      <span data-testid="has">{String(hasProvider)}</span>
      <button onClick={() => setTheme('light')}>light</button>
    </div>
  );
}

const root = (container: HTMLElement) => container.querySelector<HTMLElement>('[data-cx-root]')!;

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute('data-cx-theme');
});

describe('ClexxusThemeProvider', () => {
  it('funciona sem provider (tema dark padrão)', () => {
    render(<Probe />);
    expect(screen.getByTestId('scheme')).toHaveTextContent('dark');
    expect(screen.getByTestId('has')).toHaveTextContent('false');
  });

  it('resolve "system" pela preferência do sistema', () => {
    mockMatchMedia({ '(prefers-color-scheme: dark)': false });
    const { container } = render(
      <ClexxusThemeProvider defaultTheme="system">
        <Probe />
      </ClexxusThemeProvider>,
    );
    expect(screen.getByTestId('scheme')).toHaveTextContent('light');
    expect(root(container)).toHaveAttribute('data-cx-theme', 'light');
  });

  it('troca o tema no modo não controlado', () => {
    const { container } = render(
      <ClexxusThemeProvider defaultTheme="dark">
        <Probe />
      </ClexxusThemeProvider>,
    );
    act(() => screen.getByText('light').click());
    expect(root(container)).toHaveAttribute('data-cx-theme', 'light');
  });

  it('no modo controlado apenas notifica', () => {
    const onThemeChange = vi.fn();
    const { container } = render(
      <ClexxusThemeProvider theme="dark" onThemeChange={onThemeChange}>
        <Probe />
      </ClexxusThemeProvider>,
    );
    act(() => screen.getByText('light').click());
    expect(onThemeChange).toHaveBeenCalledWith('light');
    expect(root(container)).toHaveAttribute('data-cx-theme', 'dark');
  });

  it('aplica variáveis inline para temas customizados', () => {
    const brand = createTheme({ name: 'brand', colors: { accent: '#ff5c8a' } });
    const { container } = render(<ClexxusThemeProvider theme={brand}>x</ClexxusThemeProvider>);
    expect(root(container).style.getPropertyValue('--cx-accent')).toBe('#ff5c8a');
  });

  it('respeita movimento reduzido do sistema e a velocidade', () => {
    mockMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    const { container, rerender } = render(
      <ClexxusThemeProvider theme="dark">
        <Probe />
      </ClexxusThemeProvider>,
    );
    expect(screen.getByTestId('reduced')).toHaveTextContent('true');
    expect(root(container).style.getPropertyValue('--cx-motion-scale')).toBe('0');

    rerender(
      <ClexxusThemeProvider theme="dark" reducedMotion="never" speed={0.5}>
        <Probe />
      </ClexxusThemeProvider>,
    );
    expect(screen.getByTestId('scale')).toHaveTextContent('0.5');
  });

  it('scope="document" aplica o tema no <html> e limpa ao desmontar', () => {
    const { unmount } = render(
      <ClexxusThemeProvider theme="light" scope="document">
        <Probe />
      </ClexxusThemeProvider>,
    );
    expect(document.documentElement).toHaveAttribute('data-cx-theme', 'light');
    unmount();
    expect(document.documentElement).not.toHaveAttribute('data-cx-theme');
  });
});
