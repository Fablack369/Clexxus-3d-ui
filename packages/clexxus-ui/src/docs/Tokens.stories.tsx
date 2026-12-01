import type { Meta, StoryObj } from '@storybook/react-vite';
import { MotionDoc, PaletteDoc, SemanticColorsDoc, ShapeDoc, TransparencyDoc } from './TokenDocs';

const meta = {
  title: 'Design System/Tokens',
  tags: ['!autodocs'],
  parameters: { stageAlign: 'top', controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cores: Story = { render: () => <SemanticColorsDoc /> };
export const Paleta: Story = { render: () => <PaletteDoc />, parameters: { stage: 'plain' } };
export const FormaEElevacao: Story = {
  name: 'Forma e elevação',
  render: () => <ShapeDoc />,
  parameters: { stage: 'plain' },
};
export const DesfoqueETransparencia: Story = {
  name: 'Desfoque e transparência',
  render: () => <TransparencyDoc />,
};
export const Movimento: Story = { render: () => <MotionDoc /> };
