/** Gera o JSX equivalente às props atuais do playground (omite valores padrão). */
export function toJsx(
  component: string,
  values: Record<string, unknown>,
  defaults: Record<string, unknown> = {},
  extra: string[] = [],
): string {
  const { children, ...props } = values;
  const attrs: string[] = [];

  for (const [name, value] of Object.entries(props)) {
    if (value === undefined || value === '' || value === defaults[name]) continue;
    if (value === true) attrs.push(name);
    else if (value === false) attrs.push(`${name}={false}`);
    else if (typeof value === 'number') attrs.push(`${name}={${value}}`);
    else if (typeof value === 'string') attrs.push(`${name}="${value.replace(/"/g, '&quot;')}"`);
    else attrs.push(`${name}={${JSON.stringify(value)}}`);
  }
  attrs.push(...extra);

  const inline = attrs.length ? ` ${attrs.join(' ')}` : '';
  const multiline = component.length + inline.length > 72;
  const open = multiline
    ? `<${component}\n${attrs.map((a) => `  ${a}`).join('\n')}\n`
    : `<${component}${inline}`;

  const hasChildren = children !== undefined && children !== '';
  if (!hasChildren) return multiline ? `${open}/>` : `${open} />`;
  return `${open}>\n  ${String(children)}\n</${component}>`;
}
