import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Building2,
  Hotel,
  Briefcase,
  Layers,
  Award,
  Compass,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import SEO from '../../components/common/SEO';
import { WhatsAppIcon } from '../../components/common/BrandIcons';
import { useStore } from '../../context/StoreContext';
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from '../../utils/whatsapp';

const craftPillars = [
  {
    icon: Award,
    title: 'Kiln-Dried Timber & Precision Joinery',
    description:
      'Every sofa frame, bed base, and dining structure is engineered from seasoned hardwood and reinforced joinery built for decades of daily comfort.',
  },
  {
    icon: Compass,
    title: 'Tailored Finishes & Upholstery',
    description:
      'Select from curated velvets, textured bouclés, natural wood veneers, sintered marble tops, and brushed metal accents tailored to your palette.',
  },
  {
    icon: ShieldCheck,
    title: 'Contract-Grade Durability',
    description:
      'High-resilience cushioning, stain-resistant fabrics, and protective finishes ensure every piece looks refined in both private homes and high-traffic commercial spaces.',
  },
  {
    icon: Sparkles,
    title: 'End-to-End Concierge Care',
    description:
      'From initial space planning and material selection to careful delivery and in-room placement, our team handles every detail with precision.',
  },
];

const sectorCapabilities = [
  {
    icon: Hotel,
    title: 'Hotels & Hospitality',
    description:
      'Complete guest room packages, oversized acoustic headboards, lobby banquette pods, restaurant dining, and weather-resistant outdoor lounge furniture built to contract-grade durability.',
    highlights: [
      'Guest Room Suites & Headboards',
      'Lobby Banquettes & Lounges',
      'Restaurant Dining & Outdoor Seating',
    ],
  },
  {
    icon: Briefcase,
    title: 'Corporate & Offices',
    description:
      'Custom solid teak and walnut conference boardroom tables, ergonomic executive workstations, acoustic breakout booths, and reception visitor seating engineered with clean cable management.',
    highlights: [
      'Executive Desks & Workstations',
      'Boardroom Tables with Cable Routing',
      'Reception & Breakout Seating',
    ],
  },
  {
    icon: Layers,
    title: 'Architect & Developer Fit-Outs',
    description:
      'We collaborate closely with architectural firms and interior designers, providing 3D CAD visualization review, custom wood staining, material specification, and rapid batch manufacturing.',
    highlights: [
      '3D CAD Review & Specification',
      'Custom Wood Staining & Swatches',
      'Reliable Batch Manufacturing',
    ],
  },
];

export default function AboutPage() {
  const { settings } = useStore();
  const whatsappNumber = settings?.whatsappNumber || DEFAULT_WHATSAPP_NUMBER;

  const consultationLink = buildWhatsAppLink(
    whatsappNumber,
    'Hello Home & More Furniture, I would like to discuss a residential or commercial furnishing project with your team.'
  );

  return (
    <div className="py-10 sm:py-16 space-y-20">
      <SEO
        title="About Us | Craftsmanship & Interior Solutions"
        description="Discover Home & More Furniture — modern luxury furniture crafted for private residences, hotels, corporate offices, and architectural interior fit-outs."
        canonical="/about"
      />

      {/* 1. EDITORIAL HERO */}
      <section className="container-page">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B0A]">
            About Home &amp; More Furniture
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#24150F] tracking-tight leading-[1.15]">
            Modern Luxury Furniture, Crafted for How You Live &amp; Work
          </h1>
          <p className="text-sm sm:text-base text-[#786B62] leading-relaxed">
            At Home &amp; More Furniture, we believe great interiors begin with honest materials, sculpted comfort, and enduring craftsmanship. From statement living room sofas and marble TV consoles to executive workspaces and hospitality lounges, every piece is designed to bring warmth, poise, and lasting value to your space.
          </p>
        </div>

        {/* Showcase Composition */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#EAE2D9] bg-[#FAF7F3] aspect-[16/9]">
            <img
              src="/images/catalog/panda-l-shape-sofa.jpeg"
              alt="Home & More signature living room sectional sofa"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-[#EAE2D9] bg-[#FAF7F3] aspect-[16/9] lg:aspect-auto">
            <img
              src="/images/catalog/imperial-executive-office-desk-1.jpeg"
              alt="Home & More luxury executive office desk"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. BRAND METRICS BAND */}
      <section className="bg-[#24150F] text-white py-12 sm:py-14">
        <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F36B0A]">100%</div>
            <p className="text-xs sm:text-sm text-white/80">Seasoned Hardwood Frames</p>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F36B0A]">Bespoke</div>
            <p className="text-xs sm:text-sm text-white/80">Fabrics, Sizes &amp; Finishes</p>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F36B0A]">Contract</div>
            <p className="text-xs sm:text-sm text-white/80">Residential &amp; Commercial Grade</p>
          </div>
          <div className="space-y-1">
            <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F36B0A]">Direct</div>
            <p className="text-xs sm:text-sm text-white/80">Craftsmanship &amp; Installation</p>
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE & WHAT WE CRAFT */}
      <section className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Modern Living. Better You."
              subtitle="Designed for comfort, built to endure."
            />
            <p className="text-sm sm:text-base text-[#24150F]/85 leading-relaxed">
              Home &amp; More Furniture bridges contemporary international styling with dedicated in-house craftsmanship. Whether you are furnishing a serene family living room, an intimate dining space, an open-air terrace, or a full-scale hospitality or corporate interior, our collections are curated to feel effortless and timeless.
            </p>
            <p className="text-sm sm:text-base text-[#24150F]/85 leading-relaxed">
              Our catalogue spans luxury sofa sets and modular corner sectionals, plush bedroom suites, architectural center tables, marble and fireplace TV consoles, statement single chairs, dining ensembles, all-weather outdoor furniture, and executive office pieces.
            </p>

            <ul className="space-y-2.5 pt-2">
              <li className="flex items-center gap-2.5 text-sm font-medium text-[#24150F]">
                <CheckCircle2 className="w-4 h-4 text-[#F36B0A] shrink-0" />
                <span>Custom dimensions, upholstery swatches, and timber stains on request</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm font-medium text-[#24150F]">
                <CheckCircle2 className="w-4 h-4 text-[#F36B0A] shrink-0" />
                <span>Direct-from-workshop quality control on every seam and finish</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm font-medium text-[#24150F]">
                <CheckCircle2 className="w-4 h-4 text-[#F36B0A] shrink-0" />
                <span>Dedicated white-glove delivery, room placement, and professional setup</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-[#EAE2D9] bg-white aspect-[4/5]">
              <img
                src="/images/catalog/fino-single-chair-terracotta.jpeg"
                alt="Handcrafted terracotta tufted accent chairs"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#EAE2D9] bg-white aspect-[4/5] translate-y-5">
              <img
                src="/images/catalog/center-table-walnut-sunburst-set.jpeg"
                alt="Sculptural walnut sunburst center table set"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL, HOSPITALITY & CORPORATE SOLUTIONS */}
      <section className="bg-[#FAF7F3] border-y border-[#EAE2D9] py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F36B0A]">
              <Building2 className="w-3.5 h-3.5" />
              <span>Commercial &amp; Interior Partnerships</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#24150F] tracking-tight">
              Furnishing Hotels, Corporate Offices &amp; Architectural Spaces
            </h2>
            <p className="text-sm sm:text-base text-[#786B62] leading-relaxed">
              Beyond private homes, we partner with hospitality brands, corporate organizations, architects, and property developers to manufacture and deliver cohesive, contract-grade furniture tailored to every brief.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sectorCapabilities.map(({ icon: Icon, title, description, highlights }) => (
              <div
                key={title}
                className="p-6 sm:p-7 bg-white border border-[#EAE2D9] rounded-2xl flex flex-col justify-between space-y-5 hover:border-[#D9CBBF] hover:shadow-card-hover transition-all"
              >
                <div className="space-y-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF3EA] text-[#F36B0A] flex items-center justify-center border border-[#F36B0A]/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#24150F]">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#786B62] leading-relaxed">
                    {description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-[#EAE2D9] space-y-1.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#24150F]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F36B0A] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CRAFTSMANSHIP STANDARDS */}
      <section className="container-page space-y-10">
        <SectionHeading
          align="center"
          eyebrow="The Home & More Standard"
          title="Built With Intention From Frame to Finish"
          subtitle="Four pillars that guide every residential and commercial piece we produce."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {craftPillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white border border-[#EAE2D9] space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF7F3] border border-[#EAE2D9] text-[#F36B0A] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base text-[#24150F]">{title}</h3>
              <p className="text-xs text-[#786B62] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONSULTATION & CATALOG CTA */}
      <section className="container-page">
        <div className="rounded-2xl bg-[#24150F] text-white p-8 sm:p-12 border border-[#3B2419] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2.5 text-center lg:text-left max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B0A]">
              Start Your Space Transformation
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight">
              Furnishing a Home, Hotel, or Executive Workspace?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Speak directly with our design and production team for custom finish options, volume pricing, or personalized furniture recommendations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0">
            <a
              href={consultationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1EAA52] hover:bg-[#179045] text-white text-xs sm:text-sm font-semibold py-3 px-6 shadow-md transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Chat With Our Team</span>
            </a>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#F36B0A] hover:bg-[#D94D00] text-white text-xs sm:text-sm font-semibold py-3 px-6 transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
