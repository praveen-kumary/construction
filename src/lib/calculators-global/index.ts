/* Index barrel — exports all global calculators as a single array */
import type { Calculator } from '../calculators';
import { LUMBER_CALC } from './lumber';
import { DRYWALL_CALC } from './drywall';
import { ASPHALT_CALC } from './asphalt';
import { DECK_CALC } from './deck';
import { SHINGLES_CALC } from './shingles';
import { CONCRETE_YARDS_CALC } from './concrete-yards';
import { INSULATION_CALC } from './insulation-rvalue';
import { MULCH_CALC } from './mulch-topsoil';

export const GLOBAL_CALCS: Calculator[] = [
  LUMBER_CALC,
  DRYWALL_CALC,
  ASPHALT_CALC,
  DECK_CALC,
  SHINGLES_CALC,
  CONCRETE_YARDS_CALC,
  INSULATION_CALC,
  MULCH_CALC,
];
