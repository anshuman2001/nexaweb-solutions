import { Metadata } from 'next';
import { CreditCard } from 'lucide-react';
import ProductDetailPage, { type ProductDetailData } from '@/components/ProductDetailPage';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://digiagentix.com';

export const metadata: Metadata = {
  title: 'DigiAgentix Billing Software — GST Billing & Invoicing',
  description: 'GST-compliant billing and invoicing software with inventory, payments tracking, e-invoicing, and financial reports for shops, distributors, and businesses.',
  alternates: { canonical: `${siteUrl}/billing-software` },
  openGraph: {
    title: 'DigiAgentix Billing Software — GST Billing & Invoicing',
    description: 'Create GST invoices, manage inventory, and track payments — built for Indian businesses.',
    url: `${siteUrl}/billing-software`,
    siteName: 'DigiAgentix',
  },
};

const data: ProductDetailData = {
  icon: CreditCard,
  name: 'DigiAgentix Billing Software',
  tagline: 'GST Billing & Invoicing Software',
  description: 'Create GST-compliant invoices, manage inventory, track payments, and generate financial reports — built for shops, distributors, and growing businesses.',
  overview: 'DigiAgentix Billing Software makes day-to-day invoicing and accounts effortless. Create professional GST invoices in seconds, keep stock accurate, know exactly who owes you money, and generate the reports your accountant needs — all from one simple, fast interface that your staff can learn in minutes.',
  features: [
    { title: 'GST Invoicing & E-Invoicing', desc: 'Create GST-compliant invoices and generate e-invoices and e-way bills.' },
    { title: 'Inventory & Stock', desc: 'Track stock in real time with low-stock alerts and batch/expiry support.' },
    { title: 'Payments & Receivables', desc: 'Record payments, track dues, and send payment reminders to customers.' },
    { title: 'Multi-Branch & Multi-User', desc: 'Run multiple outlets and users with role-based access control.' },
    { title: 'GST & Financial Reports', desc: 'GSTR-ready reports, sales summaries, and profit insights on demand.' },
    { title: 'Barcode & Thermal Printing', desc: 'Barcode scanning and thermal/A4 invoice printing for fast checkout.' },
  ],
  modules: ['GST Invoices', 'E-Invoicing', 'Inventory', 'Payments', 'Customers & Vendors', 'Reports', 'Multi-Branch', 'Barcode'],
  builtFor: ['Retail Shops', 'Wholesalers & Distributors', 'Restaurants', 'Pharmacies', 'Service Businesses', 'SMEs'],
};

export default function BillingSoftwarePage() {
  return <ProductDetailPage data={data} />;
}
