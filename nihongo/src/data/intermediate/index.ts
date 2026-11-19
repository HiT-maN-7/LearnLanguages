import type { Unit } from '../basic/types'
import { INTER1 } from './unit1'
import { INTER2 } from './unit2'
import { INTER3 } from './unit3'
import { INTER4 } from './unit4'
import { INTER5 } from './unit5'
import { INTER6 } from './unit6'
import { INTER7 } from './unit7'
import { INTER8 } from './unit8'

/**
 * Intermediate level (中級 chūkyū, roughly JLPT N4). Same engine as Basic: each unit is an ordinary
 * `Unit` with `level: 'intermediate'`, ids i1-…, built with the helpers in ../basic/build.ts.
 * Registered after Basic in UNITS (../basic/index.ts), so Unit 1 opens once the u8 test is passed.
 */
export const INTERMEDIATE_UNITS: Unit[] = [INTER1, INTER2, INTER3, INTER4, INTER5, INTER6, INTER7, INTER8]
