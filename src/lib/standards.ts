export interface StandardDoc {
  code: string;
  name: string;
  description: string;
  region: string;
  topics: string[];
}

export const STANDARDS: StandardDoc[] = [
  { 
    code: 'is-456-2000', 
    name: 'IS 456:2000', 
    description: 'Plain and Reinforced Concrete - Code of Practice. The foundational code for all concrete structural design in India.',
    region: 'India',
    topics: ['Concrete Mix Design', 'Reinforcement Detailing', 'Durability', 'Structural Analysis']
  },
  { 
    code: 'aci-318-19', 
    name: 'ACI 318-19', 
    description: 'Building Code Requirements for Structural Concrete. The primary standard for structural concrete design in the United States and globally adopted in many regions.',
    region: 'United States',
    topics: ['Flexural Loads', 'Shear Limits', 'Seismic Design', 'Slab Systems']
  },
  { 
    code: 'bs-8110', 
    name: 'BS 8110', 
    description: 'Structural use of concrete. British Standard detailing the design and detailing of reinforced and prestressed concrete structures.',
    region: 'United Kingdom',
    topics: ['Prestressed Concrete', 'Fire Resistance', 'Deflection Control']
  },
  { 
    code: 'eurocode-2', 
    name: 'Eurocode 2', 
    description: 'Design of concrete structures (EN 1992). Harmonized standard across the European Union.',
    region: 'Europe',
    topics: ['Limit State Design', 'Creep & Shrinkage', 'High Strength Concrete']
  }
];
