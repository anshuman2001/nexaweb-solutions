import Link from 'next/link';
import { CheckCircle2, ArrowRight, Phone, type LucideIcon } from 'lucide-react';

/* ── Design tokens (match Products / Solutions / Homepage) ── */
const NAVY   = '#1e3a8a';
const BLUE   = '#2563eb';
const SLATE  = '#334155';
const MUTED  = '#64748b';
const BORDER = '#e2e8f0';
const LIGHT  = '#f8fafc';

export interface ProductDetailData {
  icon: LucideIcon;
  name: string;
  tagline: string;
  description: string;
  overview: string;
  features: { title: string; desc: string }[];
  builtFor: string[];
  modules?: string[];
}

export default function ProductDetailPage({ data }: { data: ProductDetailData }) {
  const { icon: Icon, name, tagline, description, overview, features, builtFor, modules } = data;

  return (
    <div style={{ background: '#fff', color: SLATE }}>

      {/* ── HERO ── */}
      <section style={{ background: `linear-gradient(135deg, #f1f5f9 0%, #fff 60%)`, borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '72px 24px 56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', border: `1px solid ${BORDER}`, color: BLUE, fontSize: 13, fontWeight: 600, padding: '6px 14px', borderRadius: 999, marginBottom: 20 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: '#16a34a' }} /> DigiAgentix SaaS Product
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div style={{ width: 60, height: 60, borderRadius: 14, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={30} color="#fff" />
            </div>
            <h1 style={{ fontSize: 40, fontWeight: 800, color: NAVY, lineHeight: 1.1, margin: 0 }}>{name}</h1>
          </div>
          <p style={{ fontSize: 20, fontWeight: 600, color: SLATE, margin: '0 0 14px' }}>{tagline}</p>
          <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.7, maxWidth: 760, margin: '0 0 28px' }}>{description}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: BLUE, color: '#fff', fontWeight: 700, fontSize: 15, padding: '13px 26px', borderRadius: 10, textDecoration: 'none' }}>
              <Phone size={17} /> Schedule a Demo
            </Link>
            <Link href="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', color: NAVY, fontWeight: 600, fontSize: 15, padding: '13px 24px', borderRadius: 10, textDecoration: 'none', border: `1px solid ${BORDER}` }}>
              View all products <ArrowRight size={16} />
            </Link>
            <span style={{ fontSize: 14, fontWeight: 600, color: MUTED, marginLeft: 4 }}>💬 Contact for Pricing</span>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 24px 10px' }}>
        <h2 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: BLUE, margin: '0 0 12px' }}>Overview</h2>
        <p style={{ fontSize: 17, color: SLATE, lineHeight: 1.8, maxWidth: 820, margin: 0 }}>{overview}</p>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: NAVY, margin: '0 0 28px' }}>Key Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {features.map((f) => (
            <div key={f.title} style={{ background: LIGHT, border: `1px solid ${BORDER}`, borderRadius: 12, padding: '20px 22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <CheckCircle2 size={20} color={BLUE} />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: NAVY, margin: 0 }}>{f.title}</h3>
              </div>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MODULES (optional) ── */}
      {modules && modules.length > 0 && (
        <section style={{ background: LIGHT, borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: NAVY, margin: '0 0 24px' }}>What&apos;s Included</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {modules.map((m) => (
                <span key={m} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', border: `1px solid ${BORDER}`, color: SLATE, fontSize: 14, fontWeight: 500, padding: '10px 16px', borderRadius: 999 }}>
                  <CheckCircle2 size={16} color="#16a34a" /> {m}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BUILT FOR ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: NAVY, margin: '0 0 20px' }}>Built For</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {builtFor.map((b) => (
            <span key={b} style={{ background: '#eff6ff', border: `1px solid #bfdbfe`, color: NAVY, fontSize: 14, fontWeight: 600, padding: '8px 16px', borderRadius: 10 }}>{b}</span>
          ))}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section style={{ background: NAVY }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>Ready to get started with {name}?</h2>
          <p style={{ fontSize: 16, color: '#bfdbfe', margin: '0 0 26px' }}>Book a free demo and we&apos;ll tailor {name} to your business. Contact us for custom pricing.</p>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: NAVY, fontWeight: 700, fontSize: 16, padding: '14px 32px', borderRadius: 10, textDecoration: 'none' }}>
            <Phone size={18} /> Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
}
