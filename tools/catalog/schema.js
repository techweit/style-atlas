import { z } from 'zod';

const label = z.string().trim().min(1);
export const controls = [
  'button',
  'text',
  'range',
  'select',
  'checkbox',
  'radio',
  'details',
  'dialog',
];
export const metadata = z.strictObject({
  name: label,
  nameJa: label,
  category: label,
  description: label,
  tags: z.array(label).default([]),
  aliases: z.array(label).default([]),
  order: z.number().finite().optional(),
  references: z.array(z.strictObject({ label, url: z.url({ protocol: /^https?$/ }) })).default([]),
  dynamicControls: z.array(z.enum(controls)).default([]),
});

export function parseMetadata(json) {
  const result = metadata.safeParse(JSON.parse(json));
  if (!result.success) {
    throw new Error(
      result.error.issues.map((issue) => issue.path.join('.') + ' ' + issue.message).join('\n'),
    );
  }
  return result.data;
}
