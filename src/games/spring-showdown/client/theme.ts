/** Arena look of a Spring Showdown variant; a variant not listed here plays on the default (purple) board. */
export type PogoDecor = 'none' | 'dots' | 'hazard' | 'frost';

export interface PogoTheme {
  /** area behind the board, around the frame */
  backdrop: number;
  /** board frame */
  frame: number;
  /** checkerboard squares */
  tileA: number;
  tileB: number;
  /** small mark drawn on empty squares */
  decor: PogoDecor;
  decorColor: number;
}

const DEFAULT: PogoTheme = {
  backdrop: 0x1b1033,
  frame: 0x2c1b52,
  tileA: 0x3d2a73,
  tileB: 0x4a3489,
  decor: 'none',
  decorColor: 0xffffff,
};

const THEMES: Record<string, PogoTheme> = {
  'spring-painter': DEFAULT,
  // meadow: green, with flowers
  'spring-rush': {
    backdrop: 0x0f2a1a,
    frame: 0x1d4a2c,
    tileA: 0x2c6b3f,
    tileB: 0x378050,
    decor: 'dots',
    decorColor: 0xffe27a,
  },
  // Blast Bot's yard: scorched orange with hazard marks
  'spring-madness': {
    backdrop: 0x2a1006,
    frame: 0x5a2410,
    tileA: 0x7a3517,
    tileB: 0x8c421c,
    decor: 'hazard',
    decorColor: 0xffc23f,
  },
  // frozen steel: icy blue with frost lines
  'spring-lock': {
    backdrop: 0x0b1c2e,
    frame: 0x1c3b5a,
    tileA: 0x2b5578,
    tileB: 0x34658c,
    decor: 'frost',
    decorColor: 0xcdeeff,
  },
};

export const themeFor = (variant: string | undefined): PogoTheme => (variant && THEMES[variant]) || DEFAULT;
