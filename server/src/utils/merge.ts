import { SchemaDefinition } from '../config/types';

const SUPPORTED_PROPS = ['label', 'description', 'placeholder'] as const;

export const mergeConfig = (
  existingConfig: Record<string, unknown>,
  schema: SchemaDefinition,
  translations: Record<string, string> | null
): Record<string, unknown> => {
  const config = structuredClone(existingConfig);
  const metadatas = config.metadatas as Record<string, { edit: Record<string, string> }>;

  for (const [fieldName, fieldMeta] of Object.entries(schema)) {
    if (!metadatas[fieldName]) {
      console.warn(`[content-labels] '${fieldName}' is not supported`);
      continue;
    }

    for (const prop of SUPPORTED_PROPS) {
      if (fieldMeta[prop] === undefined) continue;
      const value = fieldMeta[prop];
      metadatas[fieldName].edit[prop] = translations?.[value] ?? value;
    }
  }

  return config;
};
