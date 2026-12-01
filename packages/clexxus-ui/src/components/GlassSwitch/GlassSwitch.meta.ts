import type { ComponentMeta } from '../../meta/types';

export const glassSwitchMeta: ComponentMeta = {
  name: 'GlassSwitch',
  slug: 'glass-switch',
  category: 'Formulários',
  description:
    'Interruptor (role="switch") com materiais Glass, Liquid Glass, Neumorphic e Solid 3D. Polegar animado por mola que estica ao pressionar — sem WebGL.',
  importPath: 'clexxus-3d-ui/glass-switch',
  status: 'beta',
  usesWebGL: false,
  props: [
    {
      name: 'checked',
      type: 'boolean',
      description: 'Estado controlado. Use com onCheckedChange.',
      control: { type: 'boolean' },
      group: 'Estado',
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      default: false,
      description: 'Estado inicial (modo não controlado).',
      group: 'Estado',
    },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean) => void',
      description: 'Chamado com o novo estado.',
      group: 'Comportamento',
    },
    {
      name: 'material',
      type: "'glass' | 'liquid' | 'neumorphic' | 'solid'",
      default: 'glass',
      description: 'Material do trilho.',
      control: { type: 'radio', options: ['glass', 'liquid', 'neumorphic', 'solid'] },
      group: 'Material',
    },
    {
      name: 'tone',
      type: "'accent' | 'neutral' | 'success' | 'danger'",
      default: 'accent',
      description: 'Cor do estado ligado.',
      control: { type: 'select', options: ['accent', 'neutral', 'success', 'danger'] },
      group: 'Aparência',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: 'md',
      description: 'Trilho 36×20 / 46×26 / 58×32 px.',
      control: { type: 'radio', options: ['sm', 'md', 'lg'] },
      group: 'Aparência',
    },
    {
      name: 'label',
      type: 'ReactNode',
      description: 'Rótulo visível, associado via <label for> (clicável).',
      control: { type: 'text' },
      group: 'Conteúdo',
    },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'Texto auxiliar, associado via aria-describedby.',
      control: { type: 'text' },
      group: 'Conteúdo',
    },
    {
      name: 'labelPosition',
      type: "'start' | 'end'",
      default: 'end',
      description: 'Rótulo antes ou depois do switch.',
      control: { type: 'radio', options: ['start', 'end'] },
      group: 'Aparência',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      default: false,
      description: 'Rótulo e switch nas extremidades — listas de ajustes.',
      control: { type: 'boolean' },
      group: 'Aparência',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: false,
      description: 'Desabilita a interação.',
      control: { type: 'boolean' },
      group: 'Estado',
    },
    {
      name: 'icons',
      type: '{ on?: ReactNode; off?: ReactNode }',
      description: 'Ícones dentro do polegar.',
      group: 'Conteúdo',
    },
    {
      name: 'name',
      type: 'string',
      description: 'Nome no formulário (envia `value` quando ligado).',
      group: 'Comportamento',
    },
    {
      name: 'value',
      type: 'string',
      default: 'on',
      description: 'Valor enviado no formulário.',
      group: 'Comportamento',
    },
    {
      name: 'materialOverrides',
      type: 'MaterialOverrides<K>',
      description: 'Variação do material só para esta instância.',
      group: 'Material',
    },
  ],
  examples: [
    {
      title: 'Com rótulo',
      code: `import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';

<GlassSwitch label="Wi-Fi" defaultChecked />`,
    },
    {
      title: 'Controlado',
      code: `const [dark, setDark] = useState(true);

<GlassSwitch checked={dark} onCheckedChange={setDark} aria-label="Modo escuro" />`,
    },
    {
      title: 'Lista de ajustes',
      code: `<GlassSwitch
  fullWidth
  labelPosition="start"
  label="Backup automático"
  description="Todos os dias às 3h"
  material="liquid"
/>`,
    },
    {
      title: 'Em formulário',
      code: `<form>
  <GlassSwitch name="newsletter" value="sim" label="Receber novidades" />
</form>`,
    },
  ],
  accessibility: [
    'Elemento <button role="switch"> com aria-checked; alterna com clique, Espaço e Enter.',
    'O label é um <label for> nativo (clicável); a descrição usa aria-describedby.',
    'Sem label visível, exige aria-label/aria-labelledby (aviso em desenvolvimento).',
    'Foco visível; animação do polegar instantânea com movimento reduzido.',
    'Em forced-colors usa as cores do sistema (Highlight/ButtonText).',
  ],
};
