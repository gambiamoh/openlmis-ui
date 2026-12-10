import { expect, it } from 'vitest';
import { regionOf } from '@/features/buq/lib/region';
import type { GeographicZone } from '@/features/reference-data/lib/types';

const RGN: GeographicZone = {
  id: 'z1',
  code: 'URR',
  name: 'Upper River',
  level: { code: 'RGN', name: 'Region' },
};
const DISTRICT: GeographicZone = {
  id: 'z2',
  code: 'BAS',
  name: 'Basse',
  level: { code: 'District', name: 'District' },
  parent: RGN,
};

it('finds an RGN ancestor for a Gambia facility', () => {
  expect(regionOf(DISTRICT)).toBe('Upper River');
});
