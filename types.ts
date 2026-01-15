
export type ShapeType = 'circle' | 'square' | 'triangle' | 'cross' | 'dot';

export interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  density: number;
  shape: ShapeType;
  angle: number;
  rotationSpeed: number;
  opacity: number;
}

export interface MousePosition {
  x: number | null;
  y: number | null;
  radius: number;
}
