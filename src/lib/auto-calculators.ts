/* auto-calculators.ts — Aggregates all real calculator implementations */
import type { Calculator } from './calculators';
import { CONCRETE_CALCS } from './calcs/concrete';
import { BRICK_CALCS } from './calcs/brick';
import { STEEL_CALCS } from './calcs/steel';
import { REMAINING_CALCS } from './calcs/remaining';
import { MORE_CALCS } from './calcs/more';
import { EXTRAS_1_CALCS } from './calcs/extras-1';
import { EXTRAS_2_CALCS } from './calcs/extras-2';
import { EXTRAS_3_CALCS } from './calcs/extras-3';
import { GLOBAL_CALCS } from './calculators-global';

export type AutoCalculator = Calculator & {
  cat?: Calculator['category'];
  desc?: string;
  stdRef?: string;
  req?: boolean;
  opts?: string[];
  showIf?: (inputs: Record<string, unknown>) => boolean;
};

export const AUTO_CALCULATORS: AutoCalculator[] = [
  ...CONCRETE_CALCS,
  ...BRICK_CALCS,
  ...STEEL_CALCS,
  ...REMAINING_CALCS,
  ...MORE_CALCS,
  ...EXTRAS_1_CALCS,
  ...EXTRAS_2_CALCS,
  ...EXTRAS_3_CALCS,
  ...GLOBAL_CALCS,
];
