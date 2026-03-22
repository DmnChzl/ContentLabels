import { describe, expect, it } from 'vitest';
import { mergeConfig } from './merge';

const mockConfig = (fields: string[], props: Record<string, Record<string, string>> = {}) => ({
  metadatas: Object.fromEntries(
    fields.map(field => [field, { edit: { label: '', description: '', placeholder: '', ...props[field] } }])
  )
});

describe('mergeConfig', () => {
  it('should apply label from schema', () => {
    const config = mockConfig(['title']);
    const result = mergeConfig(config, { title: { label: 'Lorem Ipsum' } }, null) as {
      metadatas: Record<string, { edit: Record<string, string> }>;
    };

    expect(result.metadatas.title.edit.label).toEqual('Lorem Ipsum');
  });

  it('should resolve label from translations', () => {
    const config = mockConfig(['subTitle']);
    const result = mergeConfig(
      config,
      { subTitle: { label: 'lorem.ipsum' } },
      { 'lorem.ipsum': 'Lorem ipsum dolor sit amet' }
    ) as { metadatas: Record<string, { edit: Record<string, string> }> };

    expect(result.metadatas.subTitle.edit.label).toEqual('Lorem ipsum dolor sit amet');
  });

  it('should fallback value when translation key is not found', () => {
    const config = mockConfig(['subTitle']);
    const result = mergeConfig(
      config,
      { subTitle: { label: 'lorem.ipsum' } },
      { 'dolor.sit.amet': 'Dolor sit amet' }
    ) as {
      metadatas: Record<string, { edit: Record<string, string> }>;
    };

    expect(result.metadatas.subTitle.edit.label).toEqual('lorem.ipsum');
  });

  it('should apply label, description and placeholder from schema', () => {
    const config = mockConfig(['link']);
    const result = mergeConfig(
      config,
      {
        link: {
          label: 'Lorem ipsum',
          description: 'Lorem ipsum dolor sit amet',
          placeholder: 'lorem-ipsum-dolor-sit-amet'
        }
      },
      null
    ) as { metadatas: Record<string, { edit: Record<string, string> }> };

    expect(result.metadatas.link.edit.label).toEqual('Lorem ipsum');
    expect(result.metadatas.link.edit.description).toEqual('Lorem ipsum dolor sit amet');
    expect(result.metadatas.link.edit.placeholder).toEqual('lorem-ipsum-dolor-sit-amet');
  });

  it('should skip props not defined in schema definition', () => {
    const config = mockConfig(['subTitle']);
    const result = mergeConfig(
      config,
      { subTitle: { label: 'Lorem ipsum', description: 'Lorem ipsum dolor sit amet' } },
      null
    ) as {
      metadatas: Record<string, { edit: Record<string, string> }>;
    };

    expect(result.metadatas.subTitle.edit.placeholder).toEqual('');
  });
});
