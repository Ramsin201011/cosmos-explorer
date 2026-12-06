export type Planet = {
  id: string; name: string; englishName: string; type: string; color: string;
  radiusKm: number; massKg: number; distanceAu: number; eccentricity: number;
  inclinationDeg: number; rotationHours: number; orbitalDays: number;
  axialTiltDeg: number; gravity: number; escapeVelocityKms: number;
  temperatureC: { min: number; avg: number; max: number };
  moons: number; rings: boolean; atmosphere: string; description: string; source: string;
};