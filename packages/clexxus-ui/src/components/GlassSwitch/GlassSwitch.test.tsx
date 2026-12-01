import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassSwitch } from './GlassSwitch';

afterEach(() => vi.restoreAllMocks());

describe('GlassSwitch', () => {
  it('expõe role="switch" com nome vindo do label', () => {
    render(<GlassSwitch label="Wi-Fi" />);
    const sw = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(sw).toHaveAttribute('type', 'button');
  });

  it('não controlado: alterna ao clicar e notifica', async () => {
    const onCheckedChange = vi.fn();
    render(<GlassSwitch label="Wi-Fi" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole('switch');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(sw).toHaveAttribute('data-state', 'on');
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
  });

  it('respeita defaultChecked', () => {
    render(<GlassSwitch aria-label="x" defaultChecked />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('controlado: segue a prop checked', async () => {
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <GlassSwitch aria-label="x" checked={false} onCheckedChange={onCheckedChange} />,
    );
    const sw = screen.getByRole('switch');
    await userEvent.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(sw).toHaveAttribute('aria-checked', 'false');
    rerender(<GlassSwitch aria-label="x" checked onCheckedChange={onCheckedChange} />);
    expect(sw).toHaveAttribute('aria-checked', 'true');
  });

  it('funciona como componente controlado por estado do React', async () => {
    function Controlled() {
      const [on, setOn] = useState(false);
      return (
        <>
          <GlassSwitch aria-label="x" checked={on} onCheckedChange={setOn} />
          <span data-testid="state">{String(on)}</span>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('switch'));
    expect(screen.getByTestId('state')).toHaveTextContent('true');
  });

  it('alterna com teclado (Espaço e Enter)', async () => {
    render(<GlassSwitch aria-label="x" />);
    const sw = screen.getByRole('switch');
    sw.focus();
    await userEvent.keyboard(' ');
    expect(sw).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{Enter}');
    expect(sw).toHaveAttribute('aria-checked', 'false');
  });

  it('clicar no label alterna o switch', async () => {
    render(<GlassSwitch label="Notificações" />);
    await userEvent.click(screen.getByText('Notificações'));
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('associa a descrição via aria-describedby', () => {
    render(<GlassSwitch label="Backup" description="Diariamente às 3h" />);
    expect(screen.getByRole('switch')).toHaveAccessibleDescription('Diariamente às 3h');
  });

  it('desabilitado não alterna', async () => {
    const onCheckedChange = vi.fn();
    render(<GlassSwitch label="x" disabled onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole('switch');
    expect(sw).toBeDisabled();
    await userEvent.click(sw);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('onClick com preventDefault cancela a troca', async () => {
    render(<GlassSwitch aria-label="x" onClick={(e) => e.preventDefault()} />);
    const sw = screen.getByRole('switch');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'false');
  });

  it('envia o valor em formulários apenas quando ligado', async () => {
    const { container } = render(
      <form>
        <GlassSwitch aria-label="x" name="newsletter" value="sim" />
      </form>,
    );
    const form = container.querySelector('form')!;
    expect(new FormData(form).get('newsletter')).toBeNull();
    await userEvent.click(screen.getByRole('switch'));
    expect(new FormData(form).get('newsletter')).toBe('sim');
  });

  it('aplica material, tamanho, tom e dimensões', () => {
    render(<GlassSwitch aria-label="x" material="neumorphic" size="lg" tone="success" />);
    const sw = screen.getByRole('switch');
    expect(sw).toHaveAttribute('data-cx-material', 'neumorphic');
    expect(sw).toHaveAttribute('data-size', 'lg');
    expect(sw).toHaveAttribute('data-tone', 'success');
    expect(sw.style.getPropertyValue('--cx-switch-w')).toBe('58px');
  });

  it('expõe deslocamento e esticada do polegar para a mola CSS', () => {
    render(<GlassSwitch aria-label="x" size="md" />);
    const sw = screen.getByRole('switch');
    // 46 - 2×1 (borda) - 2×2 (pad) - 20 (polegar) = 20px
    expect(sw.style.getPropertyValue('--cx-switch-travel')).toBe('20px');
    expect(sw.style.getPropertyValue('--cx-switch-stretch')).toBe('5px');
  });

  it('className/style vão para o campo quando há label', () => {
    const { container } = render(<GlassSwitch label="x" className="extra" />);
    expect(container.firstElementChild).toHaveClass('cx-switch-field', 'extra');
    expect(screen.getByRole('switch')).not.toHaveClass('extra');
  });

  it('renderiza ícones no polegar', () => {
    render(
      <GlassSwitch
        aria-label="x"
        icons={{ on: <svg data-testid="on" />, off: <svg data-testid="off" /> }}
      />,
    );
    expect(screen.getByTestId('on')).toBeInTheDocument();
    expect(screen.getByTestId('off')).toBeInTheDocument();
  });

  it('encaminha ref para o <button>', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<GlassSwitch aria-label="x" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('avisa quando não há nome acessível', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<GlassSwitch />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('aria-label'));
  });
});
