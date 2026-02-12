import { GameKey, PageKey } from './types';

export const pageToGame: Record<PageKey, GameKey> = {
  home: 'fire',
  about: 'fire',
  media: 'flappy',
  credits: 'falldown',
  shows: 'falldown',
  merch: 'flappy',
  contact: 'fire'
};

export const gameLabels: Record<GameKey, string> = {
  fire: 'Rescue Run',
  falldown: 'FallDown Classic',
  flappy: 'Dive Runner'
};
