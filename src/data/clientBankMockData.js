// Mock client/bank dimension for enterprise -> client perspective

export const clientBanks = [
  { id: 'sbi', name: 'SBI', region: 'APAC', tier: 'Tier-1' },
  { id: 'hdfc', name: 'HDFC', region: 'APAC', tier: 'Tier-1' },
  { id: 'kotak', name: 'Kotak', region: 'APAC', tier: 'Tier-1' },
  { id: 'others', name: 'Others', region: 'Global', tier: 'Aggregate' },
];

// Map products to client banks (mock assignment)
export const clientBankProducts = {
  sbi:     ['ms-4', 'ec-1', 'ms-2'],
  hdfc:    ['ec-5', 'ms-5', 'ec-3'],
  kotak:   ['ms-2', 'ec-3', 'ms-5'],
  others:  ['ms-4', 'ec-5'],
};

// Map signals to client banks (mock assignment)
export const clientBankSignals = {
  sbi:    ['ms-4', 'ec-3', 'ms-2'],
  hdfc:   ['ec-5', 'ms-5', 'ec-3'],
  kotak:  ['ms-2', 'ec-3', 'ec-5'],
  others: ['ms-4'],
};

