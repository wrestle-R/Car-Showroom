export interface Preferences {
  familySize: string;
  location: string;
  priority: string;
  usage: string;
}

const makes = {
  sedan: ['toyota', 'honda', 'bmw'],
  suv: ['ford', 'toyota', 'honda'],
  minivan: ['honda', 'toyota', 'chrysler'],
  pickup: ['ford', 'chevrolet', 'toyota'],
  compact: ['toyota', 'honda', 'volkswagen'],
  luxury: ['bmw', 'mercedes-benz', 'lexus'],
};

export function getRecommendedMakes(preferences: Preferences): string[] {
  const rawSize = preferences.familySize.trim();
  const size = Number(rawSize);
  if (!/^\d+$/.test(rawSize) || !Number.isSafeInteger(size) || size < 1 || size > 10) {
    throw new RangeError('Choose a whole family size between 1 and 10.');
  }
  // Terrain and passenger needs take precedence over optional preferences.
  let category: keyof typeof makes;
  if (preferences.location === 'Rural Area' || preferences.usage === 'Off-road Adventures') {
    category = 'pickup';
  } else if (size > 4) {
    category = 'minivan';
  } else if (preferences.priority === 'Cargo Space' || preferences.usage === 'Family Trips') {
    category = 'suv';
  } else if (preferences.priority === 'Fuel Efficiency' || preferences.usage === 'City Navigation') {
    category = 'compact';
  } else if (preferences.priority === 'Performance') {
    category = 'luxury';
  } else {
    category = size <= 2 ? 'sedan' : 'suv';
  }
  return [...makes[category]];
}
