
export const PITCH_WIDTH = 60;
export const PITCH_LENGTH = 100;
export const GOAL_WIDTH = 14;
export const PLAYER_SPEED = 0.18; 
export const SPRINT_MULTIPLIER = 1.5;
export const BALL_FRICTION = 0.992;
export const PLAYER_SIZE = 1.5;
export const STAMINA_DRAIN = 0.5;
export const STAMINA_REGEN = 0.2;
export const MAX_STAMINA = 100;
export const MATCH_DURATION_SECONDS = 540; // 9 minutes real time

export const AIM_MAX_ANGLE = Math.PI / 4; // 45 degrees left or right
export const AIM_SENSITIVITY = 2.5; // How fast the arrow moves
export const MAX_SHOT_POWER = 100;
export const SHOT_CHARGE_RATE = 60; // Power gained per second

export const TEAM_COLORS = {
  HOME: '#3b82f6', // Blue 500
  AWAY: '#ef4444', // Red 500
  GK: '#fbbf24',   // Amber 400
  SKIN: '#d4a373',
};

export const INITIAL_SETTINGS = {
  shadows: true,
  hdr: true,
  cameraHeight: 35,
  difficulty: 'MEDIUM',
  soundEnabled: true,
} as const;

export const FORMATIONS = {
  '4-4-2': [
    { x: 0, z: -45, role: 'GK' },
    { x: -15, z: -35, role: 'DEF' }, { x: 15, z: -35, role: 'DEF' }, { x: -5, z: -35, role: 'DEF' }, { x: 5, z: -35, role: 'DEF' },
    { x: -20, z: -15, role: 'MID' }, { x: 20, z: -15, role: 'MID' }, { x: -6, z: -10, role: 'MID' }, { x: 6, z: -10, role: 'MID' },
    { x: -5, z: 20, role: 'FWD' }, { x: 5, z: 20, role: 'FWD' }
  ]
};

// Key Mappings
export const SKILL_KEYS_P1 = {
    U: 'RAINBOW',
    Y: 'SPIN_LEFT',
    F: 'ROULETTE',
    H: 'HEEL_CHOP',
    Z: 'SPEED_BURST'
};

export const SKILL_KEYS_P2 = {
    6: 'RAINBOW',  // Numpad or Digit
    7: 'SPIN_LEFT',
    9: 'ROULETTE',
    8: 'HEEL_CHOP',
    5: 'SPEED_BURST'
};
