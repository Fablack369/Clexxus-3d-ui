import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassButton } from './GlassButton';

afterEach(() => vi.restoreAllMocks());

describe('GlassButton', () => {
  it('renderiza um <button type="button"> acessível pelo nome', () => {
    render(<GlassButton>Salvar</GlassButton>);
    const button = screen.getByRole('button', { name: 'Salvar' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('aplica material, tamanho, forma e tom como atributos de dados', () => {
    render(
      <GlassButton material="solid" size="lg" shape="pill" tone="accent">
        Ok
      </GlassButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('cx-surface', 'cx-pressable', 'cx-button');
    expect(button).toHaveAttribute('data-cx-material', 'solid');
    expect(button).toHaveAttribute('data-size', 'lg');
    expect(button).toHaveAttribute('data-shape', 'pill');
    expect(button).toHaveAttribute('data-tone', 'accent');
  });

  it('usa glass/md/rounded/neutral por padrão, com brilho ativo', () => {
    render(<GlassButton>Ok</GlassButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-cx-material', 'glass');
    expect(button).toHaveAttribute('data-size', 'md');
    expect(button).toHaveAttribute('data-glow');
  });

  it('chama onClick', async () => {
    const onClick = vi.fn();
    render(<GlassButton onClick={onClick}>Ok</GlassButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('não dispara onClick quando desabilitado', async () => {
    const onClick = vi.fn();
    render(
      <GlassButton disabled onClick={onClick}>
        Ok
      </GlassButton>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('em loading: aria-busy, continua focável, bloqueia clique e anuncia o estado', async () => {
    const onClick = vi.fn();
    render(
      <GlassButton loading onClick={onClick}>
        Enviar
      </GlassButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled();
    expect(screen.getByText('Carregando')).toHaveClass('cx-sr-only');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('substitui o texto por loadingText', () => {
    render(
      <GlassButton loading loadingText="Enviando…">
        Enviar
      </GlassButton>,
    );
    expect(screen.getByText('Enviando…')).toBeInTheDocument();
    expect(screen.queryByText('Enviar')).not.toBeInTheDocument();
  });

  it('renderiza ícones como decorativos', () => {
    render(
      <GlassButton
        leadingIcon={<svg data-testid="lead" />}
        trailingIcon={<svg data-testid="trail" />}
      >
        Ok
      </GlassButton>,
    );
    expect(screen.getByTestId('lead').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('trail').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('converte materialOverrides em variáveis CSS da instância', () => {
    render(
      <GlassButton material="glass" materialOverrides={{ blur: 30, opacity: 0.2 }}>
        Ok
      </GlassButton>,
    );
    const button = screen.getByRole('button');
    expect(button.style.getPropertyValue('--cx-glass-blur')).toBe('30px');
    expect(button.style.getPropertyValue('--cx-glass-opacity')).toBe('0.2');
  });

  it('cria um filtro de refração próprio quando refraction é sobrescrita', () => {
    const { container } = render(
      <GlassButton material="liquid" materialOverrides={{ refraction: 60 }}>
        Ok
      </GlassButton>,
    );
    const filter = container.querySelector('filter');
    expect(filter).not.toBeNull();
    expect(screen.getByRole('button').style.getPropertyValue('--cx-liquid-filter')).toBe(
      `url(#${filter!.id})`,
    );
  });

  it('atualiza a posição do brilho com o mouse', () => {
    render(<GlassButton>Ok</GlassButton>);
    const button = screen.getByRole('button');
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 40,
    } as DOMRect);
    fireEvent.pointerMove(button, { clientX: 50, clientY: 20, pointerType: 'mouse' });
    expect(button.style.getPropertyValue('--cx-pointer-x')).toBe('25%');
    expect(button.style.getPropertyValue('--cx-pointer-y')).toBe('50%');
  });

  it('encaminha ref para o elemento <button>', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<GlassButton ref={ref}>Ok</GlassButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('avisa quando um botão só com ícone não tem nome acessível', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<GlassButton shape="circle" leadingIcon={<svg />} />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('aria-label'));
  });

  it('aceita className e repassa atributos nativos', () => {
    render(
      <GlassButton className="extra" type="submit" name="acao" value="1">
        Ok
      </GlassButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('extra', 'cx-button');
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('name', 'acao');
  });

  it('pressScale vira --cx-press-scale (mola CSS); false desativa', () => {
    const { rerender } = render(<GlassButton>Ok</GlassButton>);
    const button = screen.getByRole('button');
    expect(button.style.getPropertyValue('--cx-press-scale')).toBe('');
    rerender(<GlassButton pressScale={0.9}>Ok</GlassButton>);
    expect(button.style.getPropertyValue('--cx-press-scale')).toBe('0.9');
    rerender(<GlassButton pressScale={false}>Ok</GlassButton>);
    expect(button.style.getPropertyValue('--cx-press-scale')).toBe('1');
  });
});
