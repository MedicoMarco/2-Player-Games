// Only rendering uses these budgets. Physics, input and replay clocks run independently.
export const GRAPHICS = {
  low: {
    name: 'Niedrig', density: .85, pixels: 921600, shadow: 0, reflections: false,
    crowdRows: 0, spotlights: false, trim: .125, previewFps: 30,
    damage: 'classic', sparks: 3, heavy: 4, smoke: 0, chips: 0, impactLimit: 8,
  },
  medium: {
    name: 'Mittel', density: 1, pixels: 2073600, shadow: 768, reflections: true,
    crowdRows: 1, spotlights: false, trim: .055, previewFps: 45,
    damage: 'standard', sparks: 10, heavy: 28, smoke: 1, chips: 5, impactLimit: 16,
  },
  high: {
    name: 'Hoch', density: 1.5, pixels: 3686400, shadow: 1536, reflections: true,
    crowdRows: 2, spotlights: true, trim: 0, previewFps: 60,
    damage: 'detailed', sparks: 20, heavy: 46, smoke: 3, chips: 9, impactLimit: 32,
  },
  ultra: {
    name: 'Ultra', density: 2, pixels: 8294400, shadow: 2048, reflections: true,
    crowdRows: 3, spotlights: true, trim: 0, previewFps: 0,
    damage: 'detailed', sparks: 32, heavy: 64, smoke: 5, chips: 14, impactLimit: 48,
  },
};

export function automaticQuality(device) {
  if (device.hardwareConcurrency <= 4 || device.deviceMemory <= 4) return 'low';
  return device.touch ? 'medium' : 'high';
}

export function renderDensity(profile, width, height, dpr) {
  return Math.min(dpr, profile.density, Math.sqrt(profile.pixels / (width * height)));
}
