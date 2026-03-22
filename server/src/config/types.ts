export interface FieldProps {
  label?: string;
  description?: string;
  placeholder?: string;
}

export type SchemaDefinition = Record<string, FieldProps>;

export interface PluginConfig {
  i18nDir?: string | null;
  locale?: string;
  contentTypes?: Record<string, SchemaDefinition>;
  components?: Record<string, SchemaDefinition>;
}
