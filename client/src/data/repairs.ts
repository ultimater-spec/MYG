import type { RepairServiceItem } from '@/types/repair';

export const repairServicesData: RepairServiceItem[] = [
  {
    id: 'rep-01',
    code: 'SRV-01',
    name: 'OLED & Glass Display Replacement',
    description: 'Cracked glass, dead pixels, or unresponsive touch restored with fresh weather seals.',
    startingPrice: 99,
    turnaround: '45–60 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-02',
    code: 'SRV-02',
    name: 'Battery Health Renewal',
    description: 'High-cycle OEM-spec cells installed with full charge-controller diagnostics.',
    startingPrice: 59,
    turnaround: '35–45 min',
    warranty: '180-day coverage',
  },
  {
    id: 'rep-03',
    code: 'SRV-03',
    name: 'Charging Port & Audio Restoration',
    description: 'Ultrasonic cleaning or modular replacement for USB-C, Lightning, mic, and speakers.',
    startingPrice: 49,
    turnaround: '60 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-04',
    code: 'SRV-04',
    name: 'Camera Module & Lens Glass',
    description: 'Optical focus calibration and sapphire lens replacement for sharp capture quality.',
    startingPrice: 79,
    turnaround: '60–90 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-05',
    code: 'SRV-05',
    name: 'Liquid Ingress & Board Diagnostics',
    description: 'Immediate ultrasonic corrosion treatment and micro-soldering evaluation.',
    startingPrice: 69,
    turnaround: '24–48 hrs',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-06',
    code: 'SRV-06',
    name: 'Full 62-Point Device Health Audit',
    description: 'Comprehensive inspection of battery cycles, thermals, cameras, sensors, and network.',
    startingPrice: 29,
    turnaround: '30 min',
    warranty: 'Report included',
  },
];

