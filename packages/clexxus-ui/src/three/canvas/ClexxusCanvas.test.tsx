import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as webgl from '../../utils/webgl';
import { ClexxusCanvas } from './ClexxusCanvas';

// A implementação real (R3F) não roda no jsdom; substituída por um marcador.
vi.mock('./CanvasImpl', () => ({
  default: ({ quality, frameloop }: { quality: string; frameloop: string }) => (
    <div data-testid="impl" data-quality={quality} data-frameloop={frameloop} />
  ),
}));

const mockWebGL = (supported: boolean) =>
  vi
    .spyOn(webgl, 'probeWebGL')
    .mockReturnValue({ supported, webgl2: supported, renderer: 'Test GPU' });

afterEach(() => vi.restoreAllMocks());

describe('ClexxusCanvas', () => {
  it('expõe a cena como imagem acessível', () => {
    mockWebGL(false);
    render(
      <ClexxusCanvas label="Esfera de vidro">
        <mesh />
      </ClexxusCanvas>,
    );
    expect(screen.getByRole('img', { name: 'Esfera de vidro' })).toBeInTheDocument();
  });

  it('sem WebGL mostra o fallback e não monta o 3D', () => {
    mockWebGL(false);
    render(
      <ClexxusCanvas label="x" fallback={<p>Versão estática</p>}>
        <mesh />
      </ClexxusCanvas>,
    );
    expect(screen.getByText('Versão estática')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('data-state', 'fallback');
    expect(screen.queryByTestId('impl')).not.toBeInTheDocument();
  });

  it('enabled={false} força o fallback', () => {
    mockWebGL(true);
    render(
      <ClexxusCanvas label="x" enabled={false} mount="immediate">
        <mesh />
      </ClexxusCanvas>,
    );
    expect(screen.getByRole('img')).toHaveAttribute('data-state', 'fallback');
    expect(screen.queryByTestId('impl')).not.toBeInTheDocument();
  });

  it('com WebGL monta a implementação sob demanda', async () => {
    mockWebGL(true);
    render(
      <ClexxusCanvas label="x" mount="immediate" quality="high">
        <mesh />
      </ClexxusCanvas>,
    );
    const impl = await screen.findByTestId('impl');
    expect(impl).toHaveAttribute('data-quality', 'high');
  });

  it('renderização sob demanda por padrão; contínua com animate', async () => {
    mockWebGL(true);
    const { rerender } = render(
      <ClexxusCanvas label="x" mount="immediate">
        <mesh />
      </ClexxusCanvas>,
    );
    expect(await screen.findByTestId('impl')).toHaveAttribute('data-frameloop', 'demand');
    rerender(
      <ClexxusCanvas label="x" mount="immediate" animate>
        <mesh />
      </ClexxusCanvas>,
    );
    expect(screen.getByTestId('impl')).toHaveAttribute('data-frameloop', 'always');
  });
});
