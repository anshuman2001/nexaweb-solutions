import { Metadata } from 'next';
import { GraduationCap } from 'lucide-react';
import ProductDetailPage, { type ProductDetailData } from '@/components/ProductDetailPage';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://digiagentix.com';

export const metadata: Metadata = {
  title: 'DigiAgentix LMS — Learning Management System',
  description: 'Learning management system to deliver online courses, run live classes and assessments, track progress, and issue certificates for institutes and businesses.',
  alternates: { canonical: `${siteUrl}/lms` },
  openGraph: {
    title: 'DigiAgentix LMS — Learning Management System',
    description: 'Deliver courses, run live classes, assess learners, and issue certificates — all in one platform.',
    url: `${siteUrl}/lms`,
    siteName: 'DigiAgentix',
  },
};

const data: ProductDetailData = {
  icon: GraduationCap,
  name: 'DigiAgentix LMS',
  tagline: 'Learning Management System',
  description: 'Deliver online courses, run live classes and assessments, track learner progress, and issue certificates — for institutes, academies, and corporate training teams.',
  overview: 'DigiAgentix LMS gives educators and businesses everything needed to teach online. Build structured courses, host live and recorded classes, test learners with quizzes and assignments, and automatically issue certificates — while detailed analytics show you exactly how every student and batch is progressing.',
  features: [
    { title: 'Course & Content Management', desc: 'Organise courses into modules with video, PDF, and downloadable resources.' },
    { title: 'Live Classes & Recordings', desc: 'Host live sessions and share recordings learners can revisit anytime.' },
    { title: 'Quizzes & Assignments', desc: 'Create assessments with auto-grading, question banks, and deadlines.' },
    { title: 'Progress Tracking', desc: 'Track completion, scores, and engagement for every learner and batch.' },
    { title: 'Certificates', desc: 'Auto-issue branded certificates on course completion.' },
    { title: 'Student & Batch Management', desc: 'Manage enrolments, batches, instructors, and access in one place.' },
  ],
  modules: ['Courses', 'Live Classes', 'Quizzes & Assignments', 'Progress Analytics', 'Certificates', 'Batches', 'Instructors', 'Payments'],
  builtFor: ['Coaching Institutes', 'EdTech Startups', 'Schools & Colleges', 'Corporate Training', 'Skill Academies', 'Trainers'],
};

export default function LmsPage() {
  return <ProductDetailPage data={data} />;
}
