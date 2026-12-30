import { Metadata } from 'next';
import { Stethoscope } from 'lucide-react';
import ProductDetailPage, { type ProductDetailData } from '@/components/ProductDetailPage';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://digiagentix.com';

export const metadata: Metadata = {
  title: 'DigiAgentix Hospital SaaS — Hospital & Clinic Management System',
  description: 'Cloud-based hospital management software — OPD/IPD, appointments, EMR, pharmacy, lab, and billing in one secure system for hospitals and clinics.',
  alternates: { canonical: `${siteUrl}/hospital-saas` },
  openGraph: {
    title: 'DigiAgentix Hospital SaaS — Hospital & Clinic Management System',
    description: 'Run your hospital or clinic on one secure cloud platform — patients, appointments, pharmacy, lab and billing.',
    url: `${siteUrl}/hospital-saas`,
    siteName: 'DigiAgentix',
  },
};

const data: ProductDetailData = {
  icon: Stethoscope,
  name: 'DigiAgentix Hospital SaaS',
  tagline: 'Hospital & Clinic Management System',
  description: 'A complete cloud-based platform for hospitals and clinics — OPD/IPD, appointments, electronic medical records, pharmacy, lab, and billing, all in one secure system.',
  overview: 'DigiAgentix Hospital SaaS digitises your entire facility, from the front desk to the pharmacy. Staff manage patients, appointments, records, and billing in one secure place, while doctors access medical history instantly — improving patient experience and cutting down manual paperwork across departments.',
  features: [
    { title: 'Patient Registration & EMR', desc: 'Digital patient records with complete medical history, prescriptions, and documents.' },
    { title: 'OPD / IPD Management', desc: 'Handle outpatient and inpatient workflows, bed allocation, and admissions.' },
    { title: 'Appointment Scheduling', desc: 'Online and front-desk booking with doctor availability and reminders.' },
    { title: 'Pharmacy & Inventory', desc: 'Manage medicine stock, expiry, and dispensing with low-stock alerts.' },
    { title: 'Lab & Diagnostics', desc: 'Order tests, record results, and share reports with patients and doctors.' },
    { title: 'Billing & Insurance', desc: 'Generate bills, manage packages, and handle insurance/TPA claims.' },
  ],
  modules: ['Patient Records (EMR)', 'OPD / IPD', 'Appointments', 'Pharmacy', 'Laboratory', 'Billing', 'Insurance Claims', 'Staff & Roles'],
  builtFor: ['Hospitals', 'Clinics', 'Nursing Homes', 'Diagnostic Centres', 'Polyclinics', 'Multi-Speciality Centres'],
};

export default function HospitalSaasPage() {
  return <ProductDetailPage data={data} />;
}
