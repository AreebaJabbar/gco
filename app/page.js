export const dynamic = 'force-dynamic';

import Link from 'next/link';
import SectionTitle from '@/components/SectionTitle';
import AppealTable from '@/components/AppealTable';
import { getProjects } from '@/lib/db-projects';
import { site, appeal, appealTotals, fmt } from '@/lib/site';

export default async function HomePage() {
  const allProjects = await getProjects();
  const total = appealTotals();
  const stats = [
    { n: String(site.daughters), l: 'Daughters in our home' },
    { n: String(allProjects.length), l: 'Active welfare projects' },
    { n: `PKR ${fmt(total.pkr)}`, l: 'Christmas appeal target' },
    { n: 'Gujranwala', l: 'Punjab, Pakistan' },
  ];

  // 7 projects highlighted in Section 1 of Final Written Website Material
  const homeProjects = [
    {
      num: '1',
      title: 'Church',
      desc: 'Promoting faith, spiritual growth, worship, and fellowship through church services, Bible studies, and community outreach.',
      icon: 'fa-church',
    },
    {
      num: '2',
      title: 'Orphanage',
      desc: 'Providing orphaned children with shelter, nutritious food, education, healthcare, protection, and loving care.',
      icon: 'fa-house',
    },
    {
      num: '3',
      title: 'Old Age Home',
      desc: 'The building and material are already ready. We have not started yet because this project needs regular medical support, medicines, and care staff, which is very expensive in Pakistan.',
      icon: 'fa-person-cane',
    },
    {
      num: '4',
      title: 'Brick Kiln Freedom Project',
      desc: 'Supporting families affected by bonded labour through freedom initiatives, education, vocational training, and healthcare.',
      icon: 'fa-dove',
    },
    {
      num: '5',
      title: 'Community Development Institute',
      desc: 'Empowering youth and women through computer education, English language courses, and vocational skills training.',
      icon: 'fa-chalkboard-user',
    },
    {
      num: '6',
      title: 'Outreach',
      desc: 'Brings love, prayer and practical help to families and villages through evangelism, prayer visits, food and Bible distribution, health and education awareness, support for widows, disabled and homeless families, youth fellowship, and emergency relief.',
      icon: 'fa-hands-holding-child',
    },
    {
      num: '7',
      title: 'Free Ambulance Service – Saving Lives in Time',
      desc: 'Provides fast, free, 24/7 emergency transport with first aid for poor families, orphans, elderly, pregnant women, children, accident victims, brick kiln workers and villagers, in coordination with local hospitals, to save lives with love, speed and dignity, free of cost.',
      icon: 'fa-truck-medical',
    },
  ];

  return (
    <>
      {/* HERO SECTION - Responsive across mobile, tablet, and desktop */}
      <section className="relative overflow-hidden border-b-2 border-silver/40 bg-navy-dark">
        <img
          src="/assets/hero-home-cover.jpg"
          alt="Global Connection Welfare Organization"
          className="absolute inset-0 w-full h-full object-cover object-top sm:object-[center_20%]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(rgba(220,224,229,.08) 2px, transparent 2px), linear-gradient(105deg, rgba(1,22,72,0.88) 0%, rgba(6,36,99,0.62) 48%, rgba(5,78,160,0.28) 100%)',
            backgroundSize: '24px 24px, 100% 100%',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-28">
          <div className="max-w-3xl text-white">
            <div className="text-[11px] sm:text-xs tracking-[2px] sm:tracking-[3px] font-semibold text-silver-light mb-3 sm:mb-4 uppercase drop-shadow-sm">
              Global Connection Welfare Organization
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] drop-shadow-sm">
              Serving Humanity, Sharing God&apos;s Love.
            </h1>
            <p className="text-slate-100 mt-4 sm:mt-5 max-w-2xl drop-shadow-sm text-sm sm:text-base md:text-lg leading-relaxed">
              Transforming vulnerable communities across Pakistan through education, shelter, healthcare, community development, and liberation from bonded labour.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <Link
                href="/donate"
                className="btn-primary px-6 sm:px-7 py-3 inline-flex items-center justify-center gap-2 text-center text-sm sm:text-base"
              >
                <i className="fa-solid fa-heart"></i>
                <span>Donate Now</span>
              </Link>
              <Link
                href="/projects"
                className="btn-outline-white px-6 sm:px-7 py-3 inline-flex items-center justify-center gap-2 text-center text-sm sm:text-base"
              >
                <span>Our Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white shadow-md border-b border-silver/30 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 py-6 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          {stats.map((s) => (
            <div key={s.l} className="px-1">
              <div className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-navy break-words">
                {s.n}
              </div>
              <div className="text-muted text-xs sm:text-sm mt-1 leading-snug">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* OUR JOURNEY – SERVING SINCE 2014 */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
            <span className="eyebrow">Serving Since 2014</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-navy mb-4">
              Our Journey – Serving Since 2014
            </h2>
            <p>
              Global Connection Welfare Organization (GCWO)Global Connection Welfare Organization (GCWO) is proudly serving vulnerable communities in Pakistan since 2014, with a heartfelt commitment to helping the poor, the forgotten, and the oppressed.
            </p>
            <p>
              GCWO is the founder of Source of Life Friendly Home Shelters — a project that includes the First Christian Orphanage in Gujranwala, Pakistan, presently caring for 29 daughters, and the First Christian Old Age Home in Gujranwala, established to restore dignity, love, and respect to abandoned and lonely elderly mothers and fathers.
            </p>
            <p>
              Our journey began in the rural areas of Punjab with simple yet meaningful initiatives, including Bible distribution, food assistance for hungry families, and free education for underprivileged children who had little or no access to schooling.
            </p>
            <p>
              With limited resources but strong faith and determination, we travelled from village to village and brick kiln to brick kiln, sharing love, hope, compassion, and the Word of God.
            </p>
            <p>
              In 2023, by the grace of God, we officially established our organization and developed our own centre, marking an important milestone in our journey. In the same year, we started our Source of Life Friendly Orphanage, giving orphan girls a safe home, education, food, medical care, love, and a bright future. Today, 29 daughters are living under our care like a family.
            </p>
            <p>
              Along with the orphanage, we also started the vision of Old Age Home. The building and material are already ready. We are now working to start it fully, as this project needs regular medical support, medicines, and care staff, which is very expensive in Pakistan.
            </p>
            <p>
              Today, our organization operates several humanitarian initiatives, including Church Ministry, Orphanage, Old Age Home, Community Development Centre, Free Ambulance Service, and Outreach Program.
            </p>
            <p>
              We are also actively working in brick kiln communities through various outreach initiatives, helping families overcome bonded labour, providing free education to children, empowering women through vocational training, and offering medical assistance to vulnerable communities.
            </p>
            <p className="font-semibold text-navy">
              Our commitment is to continue transforming lives through compassion, service, faith, and sustainable development — so that no orphan child feels unloved and no elderly person feels abandoned, forgotten, or alone.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-4 border-white ring-1 ring-silver/50 card-shadow bg-white">
              <img
                src="/assets/about-story.jpg"
                alt="Our Journey – Serving Since 2014"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR MAIN OBJECTIVE */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 bg-bgsoft border-y border-silver/30">
        <div className="max-w-5xl mx-auto text-center">
          <span className="eyebrow">Purpose &amp; Goals</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mb-5 sm:mb-6">
            Our Main Objective
          </h2>
          <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 card-shadow border border-silver/40 text-left space-y-4">
            <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed">
              To uplift the most vulnerable people in Pakistan, including orphaned children, neglected elderly people, families affected by bonded labour, disadvantaged women, and underprivileged communities.
            </p>
            <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed">
              We strive to provide essential needs, education, healthcare, shelter, freedom, and opportunities for empowerment so that every individual can live with dignity, independence, and hope for a better future.
            </p>
          </div>
        </div>
      </section>

      {/* OUR PROJECTS - Serving With Love */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <SectionTitle eyebrow="What We Do" title="Serving With Love – Our 7 Life-Changing Projects" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 sm:mt-10">
          {homeProjects.map((p) => (
            <div
              key={p.num}
              className="bg-white rounded-2xl p-6 border border-silver/40 card-shadow flex flex-col justify-between hover:border-brand/40 transition-colors"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center text-xl mb-4 shadow-sm">
                  <i className={`fa-solid ${p.icon}`}></i>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-navy mb-2">
                  {p.num}. {p.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <Link
                href="/projects"
                className="text-sm font-semibold mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-brand hover:text-navy transition-colors"
              >
                <span>Learn More</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </Link>
            </div>
          ))}
          <div className="bg-navy rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg">
            <div>
              <span className="text-silver-light font-bold text-xs uppercase tracking-wider block mb-2 font-display">
                Explore All 7 Initiatives
              </span>
              <h3 className="font-display font-bold text-xl mb-3">All Our Projects</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                Discover our full range of 7 projects including Church Ministry, Orphanage, Old Age Home, Brick Kiln Freedom, Community Development, Outreach Ministry, and Free Ambulance Service.
              </p>
            </div>
            <Link
              href="/projects"
              className="btn-outline-white text-center py-2.5 mt-5 inline-flex items-center justify-center gap-2 text-sm"
            >
              <span>View All Projects</span>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* A MESSAGE FROM OUR FOUNDER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-bgsoft border-y border-silver/30">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-8 md:p-12 card-shadow border border-silver/40">
          <div className="max-w-3xl">
            <span className="eyebrow">Leadership</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mb-2">
              A Message from Our Founder
            </h2>
            <div className="text-slate-700 text-sm font-semibold mb-6">
              Pastor Qaiser Saleem<br />
              Founder &amp; President / CEO<br />
              Global Connection Welfare Organization (GCWO)
            </div>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed border-l-4 border-brand pl-4 sm:pl-5">
              <p>
                God bless you! My name is Pastor Qaiser Saleem, and I am from Gujranwala, Pakistan. My journey began with a heartbreaking moment — I saw a brick kiln child with wounded hands, an elderly mother abandoned on the roadside, and an orphaned girl without food. In that moment, my heart broke, and I prayed, &quot;God, make me a channel of Your love and blessings. &quot;From that prayer, Global Connection Welfare Organization was born. We started with one meal, one child, and one family. By God&apos;s grace, today our work has grown into seven life-changing areas of service: Church Ministry, Orphanage, Old Age Home, Brick Kiln Freedom Project, Community Development Centre, Free Ambulance Service, and Outreach Programs. My vision is simple, yet powerful: No child should go hungry. No elderly person should feel alone. No family should live in slavery. Every woman should have the opportunity to become financially independent. I cannot fulfil this mission alone. I need your prayers, your love, your generosity, and your partnership. Together, we can change lives — one heart, one life, and one act of kindness at a time.
              </p>
              <p className="font-bold text-navy pt-2">Pastor Qaiser Saleem</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl p-6 sm:p-8 md:p-12 text-center bg-navy text-white shadow-xl relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-silver-light font-bold text-xs uppercase tracking-widest block mb-3 font-display">
              Call to Action
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4">
              Be the Reason Someone Smiles Today!
            </h2>
            <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8">
              Your support can provide food, education, shelter, healthcare, and hope to someone in need.
            </p>
            <Link
              href="/donate"
              className="w-full sm:w-auto bg-leaf hover:bg-leaf-dark text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-lg shadow-lg inline-flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-heart"></i>
              <span>Donate Now</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CHRISTMAS APPEAL */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t border-silver/30">
        <SectionTitle eyebrow="Christmas 2026" title={appeal.title} />
        <p className="text-slate-600 leading-relaxed text-center max-w-3xl mx-auto mt-5 mb-8 text-sm sm:text-base">
          We humbly invite you to share the joy of Christmas with {appeal.forWhom}, by providing new clothes, warm wear and a special festive celebration. Contribute whatever you can easily give.
        </p>
        <AppealTable />
        <div className="text-center mt-8">
          <Link href="/donate" className="btn-primary px-7 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base">
            <i className="fa-solid fa-heart"></i> I Want to Help
          </Link>
        </div>
      </section>
    </>
  );
}
