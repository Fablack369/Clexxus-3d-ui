import { act, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useInViewport } from './useInViewport';

type Callback = (entries: { isIntersecting: boolean }[]) => void;
let trigger: Callback = () => {};

class MockObserver {
  constructor(cb: Callback) {
    trigger = cb;
  }
  observe() {}
  disconnect() {}
}

function Probe() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref);
  return <div ref={ref}>{String(inView)}</div>;
}

afterEach(() => vi.unstubAllGlobals());

describe('useInViewport', () => {
  it('reflete a interseção reportada pelo IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', MockObserver);
    render(<Probe />);
    expect(screen.getByText('false')).toBeInTheDocument();
    act(() => trigger([{ isIntersecting: true }]));
    expect(screen.getByText('true')).toBeInTheDocument();
    act(() => trigger([{ isIntersecting: false }]));
    expect(screen.getByText('false')).toBeInTheDocument();
  });
});
