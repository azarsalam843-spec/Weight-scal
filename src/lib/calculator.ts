export enum LivestockType {
  CATTLE = 'CATTLE',
  SHEEP = 'SHEEP',
  GOAT = 'GOAT',
}

export interface MeasurementInput {
  girth: number; // inches
  length: number; // inches
  type: LivestockType;
}

export interface WeightResult {
  lbs: number;
  kg: number;
}

export const ESTIMATION_FORMULAS = {
  [LivestockType.CATTLE]: (girth: number, length: number) => (girth * girth * length) / 300,
  [LivestockType.SHEEP]: (girth: number, length: number) => (girth * girth * length) / 300,
  [LivestockType.GOAT]: (girth: number, length: number) => (girth * girth * length) / 300,
};

export function estimateWeight(input: MeasurementInput): WeightResult {
  const formula = ESTIMATION_FORMULAS[input.type];
  const lbs = formula(input.girth, input.length);
  return {
    lbs: Math.round(lbs),
    kg: Math.round(lbs * 0.453592 * 10) / 10,
  };
}

export const MEASUREMENT_DESCRIPTIONS = {
  [LivestockType.CATTLE]: {
    girth: "Measure around the chest, directly behind the front legs and over the withers.",
    length: "Measure from the point of the shoulder to the point of the rump (pin bone).",
  },
  [LivestockType.SHEEP]: {
    girth: "Measure the circumference of the chest directly behind the front legs.",
    length: "Measure from the point of the shoulder to the point of the buttock.",
  },
  [LivestockType.GOAT]: {
    girth: "Measure around the chest, directly behind the front legs.",
    length: "Measure from the point of the shoulder to the pin bone.",
  },
};
