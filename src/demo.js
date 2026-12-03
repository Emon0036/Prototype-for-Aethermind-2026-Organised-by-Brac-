export const scenarios = [
  {
    id: 'normal',
    name: 'Normal Economy',
    icon: '◉',
    description: 'A steady month across the city.',
    event: 'Baseline conditions',
    duration: '6 months',
    tone: 'green',
    snapshots: {
      Mild: { income: 28000, expenses: 20800, savings: 36200, unemployment: 5.5, risk: 16, inflation: 4, stability: 84, savingsTrend: [32600, 33200, 33700, 34500, 35400, 36200], groupSavings: [36200, 56300, 119500] },
      Moderate: { income: 28000, expenses: 21000, savings: 35000, unemployment: 6, risk: 18, inflation: 4.2, stability: 82, savingsTrend: [32600, 33100, 32800, 34200, 34800, 35000], groupSavings: [35000, 55000, 118000] },
      Severe: { income: 28000, expenses: 21400, savings: 33100, unemployment: 6.5, risk: 21, inflation: 4.6, stability: 78, savingsTrend: [32600, 32700, 33200, 33300, 32900, 33100], groupSavings: [33100, 53800, 115000] },
    },
    insight: 'A stronger savings buffer can help households manage an unexpected change in monthly costs.',
    low: 35000, middle: 55000, high: 118000,
  },
  {
    id: 'food',
    name: 'Food Price Shock',
    icon: '⌁',
    description: 'Essential grocery prices rise.',
    event: 'Food prices +30%',
    duration: '6 months',
    tone: 'amber',
    snapshots: {
      Mild: { income: 28000, expenses: 22500, savings: 31000, unemployment: 6, risk: 25, inflation: 6.1, stability: 73, savingsTrend: [32600, 33100, 32200, 31800, 31400, 31000], groupSavings: [24800, 52000, 112000] },
      Moderate: { income: 28000, expenses: 23800, savings: 27200, unemployment: 6, risk: 31, inflation: 7.4, stability: 67, savingsTrend: [32600, 31900, 30600, 29400, 28100, 27200], groupSavings: [21700, 49200, 107380] },
      Severe: { income: 28000, expenses: 25500, savings: 22100, unemployment: 7, risk: 39, inflation: 9.2, stability: 58, savingsTrend: [32600, 30900, 28400, 26100, 23900, 22100], groupSavings: [18000, 45000, 98500] },
    },
    insight: 'Low-income households may feel a larger squeeze when essential food costs rise, leaving less room for savings.',
    low: 21700, middle: 49200, high: 107380,
  },
  {
    id: 'inflation',
    name: 'General Inflation',
    icon: '↗',
    description: 'Everyday costs trend upward.',
    event: 'General prices +12%',
    duration: '6 months',
    tone: 'amber',
    snapshots: {
      Mild: { income: 28000, expenses: 22400, savings: 32100, unemployment: 6, risk: 24, inflation: 7.8, stability: 74, savingsTrend: [32600, 32900, 32500, 32400, 32200, 32100], groupSavings: [25500, 53200, 114000] },
      Moderate: { income: 28000, expenses: 23900, savings: 28500, unemployment: 7, risk: 32, inflation: 10.4, stability: 65, savingsTrend: [32600, 31700, 30900, 30100, 29200, 28500], groupSavings: [22000, 49500, 108500] },
      Severe: { income: 28000, expenses: 25800, savings: 22900, unemployment: 8, risk: 42, inflation: 14.8, stability: 54, savingsTrend: [32600, 30500, 28100, 25900, 24100, 22900], groupSavings: [18500, 45800, 99700] },
    },
    insight: 'When many categories become more expensive at once, families may have fewer options to offset the pressure.',
    low: 22000, middle: 49500, high: 108500,
  },
  {
    id: 'jobs',
    name: 'Unemployment Crisis',
    icon: '⌂',
    description: 'Fewer workplaces are hiring.',
    event: 'Unemployment +8 pts',
    duration: '6 months',
    tone: 'red',
    snapshots: {
      Mild: { income: 27400, expenses: 21200, savings: 32000, unemployment: 9, risk: 25, inflation: 4.5, stability: 73, savingsTrend: [32600, 32300, 31900, 31800, 31900, 32000], groupSavings: [25500, 51800, 114500] },
      Moderate: { income: 26500, expenses: 21800, savings: 27600, unemployment: 14, risk: 37, inflation: 4.8, stability: 61, savingsTrend: [32600, 31400, 30100, 29200, 28300, 27600], groupSavings: [22100, 48600, 112100] },
      Severe: { income: 25100, expenses: 22400, savings: 21800, unemployment: 21, risk: 51, inflation: 5.2, stability: 47, savingsTrend: [32600, 30700, 28200, 25900, 23700, 21800], groupSavings: [18500, 44000, 103000] },
    },
    insight: 'Employment instability can reduce household income while recurring expenses remain difficult to adjust.',
    low: 22100, middle: 48600, high: 112100,
  },
  {
    id: 'tax',
    name: 'Income Tax Increase',
    icon: '৳',
    description: 'Take-home income is reduced.',
    event: 'Illustrative tax adjustment',
    duration: '6 months',
    tone: 'blue',
    snapshots: {
      Mild: { income: 27400, expenses: 21000, savings: 32900, unemployment: 6, risk: 20, inflation: 4.2, stability: 80, savingsTrend: [32600, 32700, 32800, 32900, 32900, 32900], groupSavings: [34700, 54000, 113500] },
      Moderate: { income: 26600, expenses: 21100, savings: 30800, unemployment: 6, risk: 23, inflation: 4.2, stability: 77, savingsTrend: [32600, 32200, 31900, 31500, 31100, 30800], groupSavings: [34300, 51100, 109000] },
      Severe: { income: 25800, expenses: 21300, savings: 28000, unemployment: 6, risk: 28, inflation: 4.2, stability: 72, savingsTrend: [32600, 31500, 30400, 29500, 28700, 28000], groupSavings: [33500, 48000, 102000] },
    },
    insight: 'A change in take-home pay can affect savings differently depending on a household’s income and existing buffer.',
    low: 34300, middle: 51100, high: 109000,
  },
  {
    id: 'recovery',
    name: 'Economic Recovery',
    icon: '↗',
    description: 'Activity and opportunity return.',
    event: 'Recovery conditions',
    duration: '6 months',
    tone: 'green',
    snapshots: {
      Mild: { income: 28400, expenses: 20900, savings: 37200, unemployment: 5.5, risk: 15, inflation: 4, stability: 86, savingsTrend: [32600, 33300, 34400, 35300, 36400, 37200], groupSavings: [36700, 55900, 119500] },
      Moderate: { income: 29100, expenses: 20800, savings: 40200, unemployment: 4.8, risk: 12, inflation: 3.8, stability: 89, savingsTrend: [32600, 33900, 35400, 37100, 38800, 40200], groupSavings: [36700, 57900, 122500] },
      Severe: { income: 29800, expenses: 20700, savings: 43800, unemployment: 4.1, risk: 9, inflation: 3.5, stability: 92, savingsTrend: [32600, 34500, 36600, 38900, 41400, 43800], groupSavings: [38900, 61300, 129000] },
    },
    insight: 'Improving employment and stable essential costs can give households more room to rebuild financial resilience.',
    low: 36700, middle: 57900, high: 122500,
  },
];

export const citizens = [
  { id: 'rohan', name: 'Rohan Das', initials: 'RD', age: 32, role: 'Office employee', family: 4, group: 'Middle income', income: 30000, expenses: 22000, monthlySurplus: 8000, foodShockExpenses: 25500, foodShockSurplus: 4500, savings: 45000, debt: 12000, status: 'Employed', goal: 'Save for a laptop', risk: 'Low', response: 'Reduce discretionary spending and delay a laptop purchase.', color: '#b7a5ff' },
  { id: 'karim', name: 'Karim Mia', initials: 'KM', age: 41, role: 'Rickshaw driver', family: 5, group: 'Low income', income: 18000, expenses: 15500, monthlySurplus: 2500, foodShockExpenses: 17800, foodShockSurplus: 200, savings: 12000, debt: 8000, status: 'Self-employed', goal: 'Build an emergency fund', risk: 'Elevated', response: 'Protect food spending and pause non-essential purchases.', color: '#f0b45e' },
  { id: 'nadia', name: 'Nadia Akter', initials: 'NA', age: 29, role: 'School teacher', family: 3, group: 'Middle income', income: 32000, expenses: 23800, monthlySurplus: 8200, foodShockExpenses: 26600, foodShockSurplus: 5400, savings: 52000, debt: 5000, status: 'Employed', goal: 'Continue professional studies', risk: 'Low', response: 'Adjust savings goals while keeping education costs steady.', color: '#75c6b0' },
  { id: 'rahim', name: 'Rahim Uddin', initials: 'RU', age: 38, role: 'Shop owner', family: 4, group: 'Middle income', income: 36000, expenses: 29000, monthlySurplus: 7000, foodShockExpenses: 32700, foodShockSurplus: 3300, savings: 39000, debt: 22000, status: 'Self-employed', goal: 'Expand his grocery shop', risk: 'Moderate', response: 'Review stock purchases and postpone a shop upgrade.', color: '#e18c79' },
  { id: 'ayesha', name: 'Ayesha Begum', initials: 'AB', age: 26, role: 'Garment worker', family: 3, group: 'Low income', income: 19000, expenses: 16600, monthlySurplus: 2400, foodShockExpenses: 19000, foodShockSurplus: 0, savings: 9500, debt: 6000, status: 'Employed', goal: 'Support her younger sibling', risk: 'Elevated', response: 'Prioritize essential costs and reduce flexible purchases.', color: '#7fa8de' },
  { id: 'tanvir', name: 'Tanvir Hasan', initials: 'TH', age: 21, role: 'University student', family: 4, group: 'Supported', income: 8000, expenses: 7500, monthlySurplus: 500, foodShockExpenses: 8500, foodShockSurplus: -500, savings: 4000, debt: 0, status: 'Student', goal: 'Complete his degree', risk: 'Moderate', response: 'Plan expenses with family and defer optional purchases.', color: '#d8a4c7' },
];

export const foodShockCitizenSnapshots = {
  rohan: { Mild: [24000, 6000], Moderate: [25500, 4500], Severe: [27000, 3000] },
  karim: { Mild: [16800, 1200], Moderate: [17800, 200], Severe: [18300, -300] },
  nadia: { Mild: [25600, 6400], Moderate: [26600, 5400], Severe: [27600, 4400] },
  rahim: { Mild: [31200, 4800], Moderate: [32700, 3300], Severe: [34000, 2000] },
  ayesha: { Mild: [18200, 800], Moderate: [19000, 0], Severe: [19600, -600] },
  tanvir: { Mild: [8000, 0], Moderate: [8500, -500], Severe: [9000, -1000] },
};

export const playbackStages = [
  { title: 'Economic event introduced', note: 'A scripted food price increase is introduced to the demo city.' },
  { title: 'Market indicators change', note: 'Market locations receive a predefined amber warning state.' },
  { title: 'Household budgets respond', note: 'Static citizen examples show different monthly budget pressures.' },
  { title: 'Example responses appear', note: 'Citizens consider fictional adjustments to flexible spending.' },
  { title: 'Dashboard snapshot updates', note: 'The indicators switch to the selected illustrative snapshot.' },
  { title: 'Illustrative insights', note: 'Authored examples summarize possible differences across groups.' },
];

export const occupationVulnerability = {
  normal: [['Garment worker', 33], ['Rickshaw driver', 29], ['Small shop owner', 22], ['School teacher', 13]],
  food: [['Garment worker', 46], ['Rickshaw driver', 42], ['Small shop owner', 31], ['School teacher', 21]],
  inflation: [['Garment worker', 48], ['Rickshaw driver', 44], ['Small shop owner', 35], ['School teacher', 25]],
  jobs: [['Garment worker', 51], ['Rickshaw driver', 39], ['Small shop owner', 36], ['School teacher', 23]],
  tax: [['Garment worker', 35], ['Rickshaw driver', 30], ['Small shop owner', 25], ['School teacher', 19]],
  recovery: [['Garment worker', 24], ['Rickshaw driver', 22], ['Small shop owner', 16], ['School teacher', 10]],
};

export const spendingBalance = {
  normal: [72, 28],
  food: [79, 21],
  inflation: [81, 19],
  jobs: [76, 24],
  tax: [73, 27],
  recovery: [70, 30],
};
