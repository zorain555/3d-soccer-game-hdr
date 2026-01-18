import React from 'react';

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GOAL = 'GOAL',
  THROW_IN = 'THROW_IN',
  GAME_OVER = 'GAME_OVER',
  TOURNAMENT_WIN = 'TOURNAMENT_WIN',
}

export enum GameMode {
  QUICK_MATCH = 'QUICK_MATCH',
  TOURNAMENT = 'TOURNAMENT',
  MULTIPLAYER = 'MULTIPLAYER', // Local PvP
  ONLINE = 'ONLINE', // Online PvP
}

export enum Team {
  HOME = 'HOME',
  AWAY = 'AWAY',
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export type SkillType = 'RAINBOW' | 'SPIN_LEFT' | 'ROULETTE' | 'HEEL_CHOP' | 'SPEED_BURST' | null;

export interface PlayerState {
  id: number;
  team: Team;
  role: 'GK' | 'DEF' | 'MID' | 'FWD';
  position: Vector3;
  velocity: Vector3;
  rotation: number;
  isSprinting: boolean;
  isSliding: boolean;
  hasPossession: boolean;
  stamina: number;
  activeSkill: SkillType;
  skillTimer: number;
  // New Aiming Props
  shotPower: number; // 0 to 100
  aimOffset: number; // Radians relative to player rotation
}

export interface BallState {
  position: Vector3;
  velocity: Vector3;
  spin: number; // Positive = curve right, Negative = curve left
  isAirborne: boolean;
}

export interface MatchStats {
  homeScore: number;
  awayScore: number;
  time: number;
  possessionHome: number;
}

export interface GameSettings {
  shadows: boolean;
  hdr: boolean;
  cameraHeight: number;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  soundEnabled: boolean;
}

export interface TournamentState {
  round: 1 | 2 | 3; // 1: Quarter, 2: Semi, 3: Final
  active: boolean;
}

// Augment JSX.IntrinsicElements to include React Three Fiber elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
      orthographicCamera: any;
      hemisphereLight: any;
      group: any;
      mesh: any;
      planeGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      ringGeometry: any;
      cylinderGeometry: any;
      boxGeometry: any;
      sphereGeometry: any;
      icosahedronGeometry: any;
      coneGeometry: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
      orthographicCamera: any;
      hemisphereLight: any;
      group: any;
      mesh: any;
      planeGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      ringGeometry: any;
      cylinderGeometry: any;
      boxGeometry: any;
      sphereGeometry: any;
      icosahedronGeometry: any;
      coneGeometry: any;
    }
  }
}
