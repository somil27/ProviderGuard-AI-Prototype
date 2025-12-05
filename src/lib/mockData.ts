// Mock data for ProviderGuard AI prototype

export interface Provider {
  id: string;
  npi: string;
  name: string;
  specialty: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  confidenceScore: number;
  status: 'verified' | 'pending' | 'flagged' | 'review';
  lastUpdated: string;
  dataSource: string[];
  anomalyDetected: boolean;
  reviewPriority: 'high' | 'medium' | 'low';
  certifications?: string[];
  networkGap?: boolean;
}

export interface AgentStatus {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'completed';
  progress: number;
  processed: number;
  total: number;
  lastAction: string;
}

export interface QualityMetric {
  category: string;
  value: number;
  change: number;
  status: 'good' | 'warning' | 'critical';
}

const specialties = [
  'Cardiology', 'Dermatology', 'Family Medicine', 'Internal Medicine',
  'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology', 'Oncology', 'Neurology'
];

const cities = [
  { city: 'San Francisco', state: 'CA' },
  { city: 'Los Angeles', state: 'CA' },
  { city: 'New York', state: 'NY' },
  { city: 'Chicago', state: 'IL' },
  { city: 'Houston', state: 'TX' },
  { city: 'Phoenix', state: 'AZ' },
  { city: 'Philadelphia', state: 'PA' },
  { city: 'Boston', state: 'MA' }
];

const statuses: Provider['status'][] = ['verified', 'pending', 'flagged', 'review'];

// Generate 200 mock providers
export const mockProviders: Provider[] = Array.from({ length: 200 }, (_, i) => {
  const location = cities[Math.floor(Math.random() * cities.length)];
  const confidenceScore = Math.floor(Math.random() * 40) + 60; // 60-100
  const status = confidenceScore < 70 ? 'flagged' : confidenceScore < 85 ? 'review' : confidenceScore < 95 ? 'pending' : 'verified';
  
  return {
    id: `PRV-${String(i + 1).padStart(4, '0')}`,
    npi: `${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    name: `Dr. ${['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa'][Math.floor(Math.random() * 8)]} ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'][Math.floor(Math.random() * 8)]}`,
    specialty: specialties[Math.floor(Math.random() * specialties.length)],
    address: `${Math.floor(Math.random() * 9999) + 1} ${['Main', 'Oak', 'Maple', 'Cedar', 'Park'][Math.floor(Math.random() * 5)]} St`,
    city: location.city,
    state: location.state,
    zip: `${Math.floor(10000 + Math.random() * 90000)}`,
    phone: `(${Math.floor(200 + Math.random() * 799)}) ${Math.floor(200 + Math.random() * 799)}-${Math.floor(1000 + Math.random() * 9000)}`,
    email: `provider${i + 1}@healthcare.com`,
    confidenceScore,
    status,
    lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    dataSource: ['NPI Registry', 'Website', 'Google Maps'].slice(0, Math.floor(Math.random() * 3) + 1),
    anomalyDetected: Math.random() > 0.85,
    reviewPriority: confidenceScore < 70 ? 'high' : confidenceScore < 85 ? 'medium' : 'low',
    certifications: Math.random() > 0.5 ? ['Board Certified', 'State Licensed'] : undefined,
    networkGap: Math.random() > 0.9
  };
});

export const agentStatuses: AgentStatus[] = [
  {
    id: 'agent-1',
    name: 'Data Validation Agent',
    status: 'active',
    progress: 87,
    processed: 174,
    total: 200,
    lastAction: 'Verifying NPI: 1234567890 via CMS Registry'
  },
  {
    id: 'agent-2',
    name: 'Information Enrichment',
    status: 'active',
    progress: 82,
    processed: 164,
    total: 200,
    lastAction: 'Scraping certifications from State Board'
  },
  {
    id: 'agent-3',
    name: 'Quality Assurance',
    status: 'active',
    progress: 75,
    processed: 150,
    total: 200,
    lastAction: 'Running anomaly detection on Provider PRV-0145'
  },
  {
    id: 'agent-4',
    name: 'Directory Management',
    status: 'idle',
    progress: 45,
    processed: 90,
    total: 200,
    lastAction: 'Generated 90 directory entries, awaiting QA completion'
  }
];

export const qualityMetrics: QualityMetric[] = [
  { category: 'Overall Accuracy', value: 94.5, change: 12.3, status: 'good' },
  { category: 'Contact Verification', value: 96.2, change: 8.7, status: 'good' },
  { category: 'Address Validation', value: 91.8, change: 15.2, status: 'good' },
  { category: 'Pending Manual Review', value: 18, change: -65, status: 'good' }
];

export const chartData = {
  confidenceDistribution: [
    { range: '90-100%', count: 85, fill: '#10b981' },
    { range: '80-89%', count: 62, fill: '#3b82f6' },
    { range: '70-79%', count: 38, fill: '#f59e0b' },
    { range: '<70%', count: 15, fill: '#ef4444' }
  ],
  dailyProgress: [
    { day: 'Mon', validated: 28, enriched: 25, flagged: 3 },
    { day: 'Tue', validated: 35, enriched: 32, flagged: 5 },
    { day: 'Wed', validated: 42, enriched: 38, flagged: 4 },
    { day: 'Thu', validated: 48, enriched: 45, flagged: 6 },
    { day: 'Fri', validated: 47, enriched: 44, flagged: 2 }
  ],
  specialtyGaps: [
    { specialty: 'Cardiology', coverage: 92 },
    { specialty: 'Dermatology', coverage: 88 },
    { specialty: 'Pediatrics', coverage: 95 },
    { specialty: 'Psychiatry', coverage: 67 },
    { specialty: 'Orthopedics', coverage: 85 }
  ]
};
