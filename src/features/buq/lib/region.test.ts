import { expect, it } from 'vitest';
import { regionOf } from '@/features/buq/lib/region';

it('finds an RGN ancestor for a Gambia facility', () => {
  const region = { name: 'Upper River', level: { code: 'RGN' } };
  const district = { name: 'Basse', level: { code: 'District' }, parent: region };
  expect(regionOf({ name: 'Facility', level: { code: 'City' }, parent: district } as never)).toBe(
    'Upper River',
  );
});
