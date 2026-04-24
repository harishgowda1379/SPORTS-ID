/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { RegistrationForm } from './components/RegistrationForm';
import { SuccessView } from './components/SuccessView';
import { AdminDashboard } from './components/AdminDashboard';
import { Screen, Member } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('registration');
  const [members, setMembers] = useState<Member[]>([
    {
      id: '001',
      fullName: 'Rahul Jayasimha',
      clubName: 'Titan Strikers',
      age: 24,
      dob: '1999-05-12',
      aadhaar: 'XXXX-XXXX-4582',
      phone: '+91 98765 43210',
      address: '123 Main St, Bangalore',
      state: 'Karnataka',
      city: 'Bangalore',
      status: 'Active',
      joinDate: 'Jan 24, 2024'
    },
    {
      id: '042',
      fullName: 'Ananya Sharma',
      clubName: 'Marine Eagles',
      age: 22,
      dob: '2001-08-20',
      aadhaar: 'XXXX-XXXX-9901',
      phone: '+91 91234 56789',
      address: '456 Ocean Ave, Mumbai',
      state: 'Maharashtra',
      city: 'Mumbai',
      status: 'Pending',
      joinDate: 'Feb 15, 2024'
    },
    {
      id: '118',
      fullName: 'Vikram Khanna',
      clubName: 'Capital Bulls',
      age: 28,
      dob: '1995-11-30',
      aadhaar: 'XXXX-XXXX-1234',
      phone: '+91 99001 12233',
      address: '789 Heritage Rd, Delhi',
      state: 'Delhi',
      city: 'Delhi',
      status: 'Inactive',
      joinDate: 'Mar 10, 2024'
    },
    {
      id: '005',
      fullName: 'Priya Menon',
      clubName: 'Coastal Sharks',
      age: 25,
      dob: '1998-02-14',
      aadhaar: 'XXXX-XXXX-7761',
      phone: '+91 94455 66778',
      address: '321 Palm Dr, Chennai',
      state: 'Tamil Nadu',
      city: 'Chennai',
      status: 'Active',
      joinDate: 'Apr 05, 2024'
    }
  ]);
  
  const [recentMember, setRecentMember] = useState<Member | null>(null);

  const handleRegistration = (data: any) => {
    const newMember: Member = {
      id: Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
      fullName: data.fullName,
      clubName: data.clubName,
      age: parseInt(data.age),
      dob: data.dob,
      aadhaar: data.aadhaar.replace(/.(?=.{4})/g, 'X'), // Masking logic
      phone: data.phone,
      address: data.address,
      state: data.state,
      city: data.city,
      status: 'Pending',
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };

    setMembers([newMember, ...members]);
    setRecentMember(newMember);
    setCurrentScreen('success');
  };

  return (
    <div className="min-h-screen bg-surface">
      <TopBar />
      <Sidebar currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      
      <main className="min-h-screen overflow-x-hidden">
        {currentScreen === 'registration' && (
          <RegistrationForm onSubmit={handleRegistration} />
        )}
        
        {currentScreen === 'success' && recentMember && (
          <SuccessView 
            member={recentMember} 
            onHome={() => setCurrentScreen('registration')} 
          />
        )}
        
        {currentScreen === 'admin' && (
          <AdminDashboard members={members} />
        )}
      </main>

      {/* Background blobs for aesthetic */}
      <div className="fixed top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
    </div>
  );
}

