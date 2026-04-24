export type Screen = 'registration' | 'success' | 'admin';

export interface Member {
  id: string;
  fullName: string;
  clubName: string;
  age: number;
  dob: string;
  aadhaar: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  status: 'Active' | 'Pending' | 'Inactive';
  joinDate: string;
}

export interface Stats {
  totalMembers: number;
  newThisMonth: number;
  activeClubs: number;
}
