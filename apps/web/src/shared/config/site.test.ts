import { describe, expect, it } from 'vitest';

import { siteConfig } from './site';

describe('siteConfig', () => {
  it('содержит название и описание для метаданных', () => {
    expect(siteConfig.name).not.toHaveLength(0);
    expect(siteConfig.description).not.toHaveLength(0);
  });
});
