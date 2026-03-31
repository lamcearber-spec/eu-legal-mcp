export interface VATRate {
  country: string;
  code: string;
  standard: number;
  reduced: number[];
  superReduced?: number;
  parking?: number;
}

export const EU_VAT_RATES: VATRate[] = [
  { country: "Austria", code: "AT", standard: 20, reduced: [13, 10] },
  { country: "Belgium", code: "BE", standard: 21, reduced: [12, 6], parking: 12 },
  { country: "Bulgaria", code: "BG", standard: 20, reduced: [9] },
  { country: "Croatia", code: "HR", standard: 25, reduced: [13, 5] },
  { country: "Cyprus", code: "CY", standard: 19, reduced: [9, 5, 3] },
  { country: "Czech Republic", code: "CZ", standard: 21, reduced: [12] },
  { country: "Denmark", code: "DK", standard: 25, reduced: [] },
  { country: "Estonia", code: "EE", standard: 22, reduced: [9] },
  { country: "Finland", code: "FI", standard: 25.5, reduced: [14, 10] },
  { country: "France", code: "FR", standard: 20, reduced: [10, 5.5], superReduced: 2.1 },
  { country: "Germany", code: "DE", standard: 19, reduced: [7] },
  { country: "Greece", code: "GR", standard: 24, reduced: [13, 6] },
  { country: "Hungary", code: "HU", standard: 27, reduced: [18, 5] },
  { country: "Ireland", code: "IE", standard: 23, reduced: [13.5, 9, 4.8], superReduced: 0, parking: 13.5 },
  { country: "Italy", code: "IT", standard: 22, reduced: [10, 5], superReduced: 4 },
  { country: "Latvia", code: "LV", standard: 21, reduced: [12, 5] },
  { country: "Lithuania", code: "LT", standard: 21, reduced: [9, 5] },
  { country: "Luxembourg", code: "LU", standard: 17, reduced: [14, 8], superReduced: 3, parking: 12 },
  { country: "Malta", code: "MT", standard: 18, reduced: [7, 5] },
  { country: "Netherlands", code: "NL", standard: 21, reduced: [9] },
  { country: "Poland", code: "PL", standard: 23, reduced: [8, 5] },
  { country: "Portugal", code: "PT", standard: 23, reduced: [13, 6], parking: 13 },
  { country: "Romania", code: "RO", standard: 19, reduced: [9, 5] },
  { country: "Slovakia", code: "SK", standard: 23, reduced: [10, 5] },
  { country: "Slovenia", code: "SI", standard: 22, reduced: [9.5, 5] },
  { country: "Spain", code: "ES", standard: 21, reduced: [10], superReduced: 4 },
  { country: "Sweden", code: "SE", standard: 25, reduced: [12, 6] },
];
