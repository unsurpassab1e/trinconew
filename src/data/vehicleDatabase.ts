export interface CarModelEngine {
  model: string;
  engines: string[];
}

export const carMakes = [
  "Acura", "Alfa Romeo", "Aston Martin", "Audi", "Bentley", "BMW", "Buick", 
  "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Ferrari", "Fiat", "Ford", 
  "Genesis", "GMC", "Honda", "Hyundai", "INFINITI", "Jaguar", "Jeep", "Kia", 
  "Lamborghini", "Land Rover", "Lexus", "Lincoln", "Lotus", "Lucid", "Maserati", 
  "Mazda", "McLaren", "Mercedes-Benz", "MINI", "Mitsubishi", "Nissan", "Polestar", 
  "Porsche", "Ram", "Rivian", "Rolls-Royce", "Subaru", "Tesla", "Toyota", 
  "Volkswagen", "Volvo"
].sort();

export const carModelsWithEngines: Record<string, CarModelEngine[]> = {
  // ... (keep all the existing car models and engines data)
};

// Helper functions
export const getModelsForMake = (make: string): string[] => {
  if (!make || !carModelsWithEngines[make]) return [];
  return carModelsWithEngines[make].map(item => item.model);
};

export const getEnginesForModel = (make: string, model: string): string[] => {
  if (!make || !model || !carModelsWithEngines[make]) return [];
  const modelData = carModelsWithEngines[make].find(item => item.model === model);
  return modelData ? modelData.engines : [];
};