import { Metadata } from 'next';
import { Users } from 'lucide-react';
import ProductDetailPage, { type ProductDetailData } from '@/components/ProductDetailPage';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://digiagentix.com';

export const metadata: Metadata = {
  title: 'DigiAgentix HRMS — HR & Payroll Management Software',
  description: 'All-in-one HRMS to manage employees, attendance, leaves, payroll, and performance — with automated payslips and PF/ESI/TDS compliance reports.',
  alternates: { canonical: `${siteUrl}/hrms` },
  openGraph: {
    title: 'DigiAgentix HRMS — HR & Payroll Management Software',
    description: 'Manage your entire workforce in one cloud platform — attendance, payroll, compliance and performance.',
    url: `${siteUrl}/hrms`,
    siteName: 'DigiAgentix',
  },
};

const data: ProductDetailData = {
  icon: Users,
  name: 'DigiAgentix HRMS',
  tagline: 'All-in-One HR & Payroll Management',
  description: 'Manage your entire workforce in one platform — employee records, attendance, leaves, payroll, and performance — with automated payslips and compliance-ready reports.',
  overview: 'DigiAgentix HRMS brings every part of your HR operations into a single cloud platform. From onboarding a new hire to running monthly payroll and staying compliant with Indian statutory requirements, your HR team gets one connected system instead of scattered spreadsheets — saving hours every week and reducing payroll errors.',
  features: [
    { title: 'Employee Database & Onboarding', desc: 'A central record for every employee, with digital onboarding, documents, and role management.' },
    { title: 'Attendance & Leave', desc: 'Track attendance, shifts, and leaves with biometric/geo integrations and approval workflows.' },
    { title: 'Automated Payroll', desc: 'Run accurate payroll in minutes and auto-generate payslips every cycle.' },
    { title: 'Statutory Compliance', desc: 'Built-in PF, ESI, and TDS calculations with compliance-ready reports.' },
    { title: 'Performance & Appraisals', desc: 'Set goals, run reviews, and track performance across teams.' },
    { title: 'Employee Self-Service', desc: 'Employees apply for leave, download payslips, and update details themselves.' },
  ],
  modules: ['Onboarding', 'Attendance', 'Leave Management', 'Payroll', 'Compliance Reports', 'Performance', 'Self-Service Portal', 'Analytics'],
  builtFor: ['Startups', 'SMEs', 'IT Companies', 'Agencies', 'Manufacturing', 'Retail Chains'],
};

export default function HrmsPage() {
  return <ProductDetailPage data={data} />;
}
