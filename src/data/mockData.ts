import type { Patient, Notification, ChartDataPoint, KpiCard } from '@/types'
import { Icons } from '@/components/Icons'
import React from 'react'

export const PATIENTS: Patient[] = [
  {
    id: 'P-001', name: 'Eleanor Martinez', age: 47, gender: 'Female',
    dob: '1977-03-14', blood: 'O+', phone: '+1 (555) 234-8901',
    email: 'e.martinez@email.com', address: '45 Maple St, Boston MA',
    status: 'active', doctor: 'Dr. Sarah Chen', department: 'Cardiology',
    diagnosis: 'Hypertension Stage 2', admitted: '2024-11-12',
    nextAppt: '2025-02-20', insurance: 'BlueCross PPO',
    weight: '68kg', height: '165cm', color: '#4f8bff',
  },
  {
    id: 'P-002', name: 'James Thornton', age: 62, gender: 'Male',
    dob: '1962-07-22', blood: 'A-', phone: '+1 (555) 345-9012',
    email: 'j.thornton@email.com', address: '12 Oak Ave, Chicago IL',
    status: 'critical', doctor: 'Dr. Mark Williams', department: 'ICU',
    diagnosis: 'Acute MI Recovery', admitted: '2025-01-03',
    nextAppt: '2025-02-08', insurance: 'Aetna Gold',
    weight: '84kg', height: '180cm', color: '#ff5e5e',
  },
  {
    id: 'P-003', name: 'Priya Patel', age: 35, gender: 'Female',
    dob: '1989-11-05', blood: 'B+', phone: '+1 (555) 456-0123',
    email: 'p.patel@email.com', address: '78 Pine Rd, Austin TX',
    status: 'active', doctor: 'Dr. Amy Johnson', department: 'Endocrinology',
    diagnosis: 'Type 2 Diabetes', admitted: '2024-09-28',
    nextAppt: '2025-03-01', insurance: 'United PPO',
    weight: '59kg', height: '162cm', color: '#00e5c0',
  },
  {
    id: 'P-004', name: 'Robert Kim', age: 55, gender: 'Male',
    dob: '1969-04-18', blood: 'AB+', phone: '+1 (555) 567-1234',
    email: 'r.kim@email.com', address: '23 Birch Ln, Seattle WA',
    status: 'pending', doctor: 'Dr. David Lee', department: 'Orthopedics',
    diagnosis: 'Lumbar Disc Herniation', admitted: '2025-01-15',
    nextAppt: '2025-02-14', insurance: 'Kaiser HMO',
    weight: '77kg', height: '174cm', color: '#f5a623',
  },
  {
    id: 'P-005', name: 'Sofia Andersson', age: 28, gender: 'Female',
    dob: '1996-09-30', blood: 'O-', phone: '+1 (555) 678-2345',
    email: 's.andersson@email.com', address: '56 Cedar Dr, Miami FL',
    status: 'active', doctor: 'Dr. Sarah Chen', department: 'Neurology',
    diagnosis: 'Migraine Disorder', admitted: '2024-12-10',
    nextAppt: '2025-02-25', insurance: 'Cigna EPO',
    weight: '55kg', height: '170cm', color: '#a78bfa',
  },
  {
    id: 'P-006', name: 'Marcus Johnson', age: 71, gender: 'Male',
    dob: '1953-02-08', blood: 'A+', phone: '+1 (555) 789-3456',
    email: 'm.johnson@email.com', address: '90 Elm St, Phoenix AZ',
    status: 'pending', doctor: 'Dr. Mark Williams', department: 'Geriatrics',
    diagnosis: 'COPD + Type 2 DM', admitted: '2025-01-08',
    nextAppt: '2025-02-18', insurance: 'Medicare Plus',
    weight: '72kg', height: '176cm', color: '#f87171',
  },
  {
    id: 'P-007', name: 'Yuki Tanaka', age: 42, gender: 'Female',
    dob: '1982-06-25', blood: 'B-', phone: '+1 (555) 890-4567',
    email: 'y.tanaka@email.com', address: '34 Willow Way, NYC NY',
    status: 'active', doctor: 'Dr. Amy Johnson', department: 'Oncology',
    diagnosis: 'Breast Cancer Stage II', admitted: '2024-10-05',
    nextAppt: '2025-02-12', insurance: 'Empire BCBS',
    weight: '52kg', height: '158cm', color: '#34d399',
  },
  {
    id: 'P-008', name: 'Carlos Rivera', age: 39, gender: 'Male',
    dob: '1985-12-14', blood: 'O+', phone: '+1 (555) 901-5678',
    email: 'c.rivera@email.com', address: '67 Spruce Ct, Denver CO',
    status: 'active', doctor: 'Dr. David Lee', department: 'Pulmonology',
    diagnosis: 'Asthma + Allergic Rhinitis', admitted: '2024-11-20',
    nextAppt: '2025-03-05', insurance: 'Humana Choice',
    weight: '80kg', height: '178cm', color: '#60a5fa',
  },
]

export const NOTIFICATIONS: Notification[] = [
  { id: 1, type: 'alert', icon: React.createElement(Icons.Alert), title: 'Critical Patient Alert', body: 'James Thornton vitals deteriorating — ICU Room 4', time: '2 min ago', unread: true, color: 'rgba(255,94,94,0.15)' },
  { id: 2, type: 'appointment', icon: React.createElement(Icons.Calendar), title: 'Appointment Reminder', body: 'Sofia Andersson scheduled for 3:00 PM today', time: '15 min ago', unread: true, color: 'rgba(79,139,255,0.15)' },
  { id: 3, type: 'lab', icon: React.createElement(Icons.TestTube), title: 'Lab Results Ready', body: 'Priya Patel HbA1c results are now available', time: '1 hr ago', unread: true, color: 'rgba(0,229,192,0.15)' },
  { id: 4, type: 'message', icon: React.createElement(Icons.Message), title: 'New Message', body: 'Dr. Williams sent a note about patient R. Kim', time: '2 hr ago', unread: false, color: 'rgba(245,166,35,0.15)' },
  { id: 5, type: 'discharge', icon: React.createElement(Icons.Hospital), title: 'Discharge Ready', body: 'Carlos Rivera discharge paperwork complete', time: '3 hr ago', unread: false, color: 'rgba(100,200,100,0.15)' },
]

export const CHART_DATA: ChartDataPoint[] = [
  { month: 'Aug', val: 65 }, { month: 'Sep', val: 78 },
  { month: 'Oct', val: 72 }, { month: 'Nov', val: 91 },
  { month: 'Dec', val: 85 }, { month: 'Jan', val: 94 },
  { month: 'Feb', val: 88 },
]

export const KPI_CARDS: KpiCard[] = [
  { label: 'Total Patients', val: '1,284', delta: '+12%', up: true, icon: React.createElement(Icons.Patients), accent: '#4f8bff' },
  { label: 'Appointments Today', val: '47', delta: '+8', up: true, icon: React.createElement(Icons.Calendar), accent: '#00e5c0' },
  { label: 'Critical Cases', val: '6', delta: '+2', up: false, icon: React.createElement(Icons.Alert), accent: '#ff5e5e' },
  { label: 'Avg Recovery Rate', val: '94.2%', delta: '+1.4%', up: true, icon: React.createElement(Icons.TrendingUp), accent: '#f5a623' },
]

export const AVATAR_COLORS = ['#4f8bff','#00e5c0','#f5a623','#ff5e5e','#a78bfa','#f87171','#34d399','#60a5fa']
