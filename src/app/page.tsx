import type { Metadata } from 'next';
import HomePage from '@/components/sections/HomePage';

export const metadata: Metadata = {
  title: 'Sanjivani Clinic — Genuine Medicines & Health Products Online',
  description: 'Shop genuine medicines, health devices, supplements, skincare, and kids care products at Sanjivani Clinic. Licensed pharmacy with nationwide delivery across India.',
};

export default function Page() {
  return <HomePage />;
}
