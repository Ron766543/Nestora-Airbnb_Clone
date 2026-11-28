import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode } from 'swiper/modules'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import SearchBar from '../../components/SearchBar'
import ListingGrid from '../../components/ListingGrid'
import ErrorNote from '../../components/ui/ErrorNote'
import SafeImg from '../../components/ui/SafeImg'
import Reveal from '../../components/ui/Reveal'
import useListings from '../../hooks/useListings'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { bookingSteps, propertyTypes, unsplash } from '../../data/seed'

export default function Home() {
  const hero = useRef(null)
  const { listings, loading, error, reload } = useListings()
  const featured = listings.slice(0, 6)

  // Hero entrance animation
  useEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-text', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-photo', { scale: 0.88, opacity: 0, duration: 1, stagger: 0.15, delay: 0.2, ease: 'power3.out' })
    }, hero)

    return () => ctx.revert()
  }, [])

  return (
    <div>
      <section ref={hero} className="page grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <p className="hero-text inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-4 py-1.5 text-sm font-bold text-violet-700">
            <Sparkles size={15} /> New stays added every week
          </p>
          <h1 className="hero-text mt-5 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Find a stay that fits your <span className="bg-linear-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">vibe</span>
          </h1>
          <p className="hero-text mt-5 max-w-lg text-lg text-slate-600">
            Cabins in the woods, beach houses and city lofts, all from hosts who sweat the details.
          </p>
          <div className="hero-text mt-8 max-w-xl"><SearchBar /></div>
        </div>

        <div className="relative grid grid-cols-2 gap-4">
          <SafeImg src={unsplash('1499793983690-e29da59ef1c2')} alt="Beach house with hammocks" className="hero-photo card row-span-2 h-full min-h-80 w-full rounded-[2.5rem] object-cover" />
          <SafeImg src={unsplash('1449158743715-0a90ebb6d2d8')} alt="Cabin in the mountains" className="hero-photo card h-40 w-full object-cover sm:h-52" />
          <SafeImg src={unsplash('1600596542815-ffad4c1539a9')} alt="Villa with a pool" className="hero-photo card h-40 w-full object-cover sm:h-52" />

          <span className="absolute -left-2 top-8 flex animate-float items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 shadow-md shadow-emerald-200/60 sm:-left-6">
            <ShieldCheck size={18} /> Hosts approve every booking
          </span>
        </div>
      </section>

      <div className="overflow-hidden border-y border-slate-800 bg-slate-900 text-white" aria-hidden="true">
        <div className="flex w-max animate-marquee items-center gap-10 py-4">
          {[1, 2, 3, 4].flatMap((round) =>
            propertyTypes.map(({ value, label, icon: Icon }) => (
              <span key={`${round}-${value}`} className="flex items-center gap-3 text-lg font-semibold">
                <Icon size={20} className="text-violet-300" /> {label}
                <Sparkles size={14} className="text-indigo-400" />
              </span>
            ))
          )}
        </div>
      </div>

      <section className="page mt-16">
        <Reveal>
          <h2 className="text-3xl font-bold">Browse by type</h2>
          <p className="mt-1 text-slate-600">Swipe through and pick the kind of place you are after.</p>
        </Reveal>

        <Swiper
          modules={[FreeMode]}
          freeMode
          grabCursor
          slidesPerView={1.4}
          spaceBetween={16}
          breakpoints={{ 640: { slidesPerView: 2.5 }, 1024: { slidesPerView: 4.2 } }}
          className="mt-6 pb-3!"
        >
          {propertyTypes.map(({ value, label, image }) => (
            <SwiperSlide key={value}>
              <Link to={`/explore?propertyType=${value}`} className="group card relative block h-72 overflow-hidden">
                <SafeImg src={image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-900/85 to-transparent p-4 pt-16 text-white">
                  <p className="font-display text-2xl font-bold">{label}</p>
                  <p className="flex items-center gap-1 text-sm text-white/80">See stays <ArrowRight size={14} className="transition group-hover:translate-x-1" /></p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="page mt-20">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Fresh on Stayz</h2>
          <Link to="/explore" className="flex items-center gap-1 font-semibold underline">See all stays <ArrowRight size={16} /></Link>
        </Reveal>

        <ErrorNote message={error} onRetry={reload} />
        {!error && <ListingGrid listings={featured} loading={loading} />}
        {!loading && !error && featured.length === 0 && (
          <p className="card p-8 text-center">No stays are live yet. Hosts can add the first one.</p>
        )}
      </section>

      <section className="page mt-24 grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <SafeImg src={unsplash('1505691938895-1758d7feb511', 1000)} alt="A bright bedroom with a view" className="card h-80 w-full rounded-[2.5rem] object-cover lg:h-[28rem]" />
        </Reveal>

        <div>
          <Reveal><h2 className="text-3xl font-bold sm:text-4xl">How booking works</h2></Reveal>
          <ol className="mt-6 space-y-4">
            {bookingSteps.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <li className="card flex gap-4 p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-600"><Icon size={22} /></span>
                  <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="mt-1 text-slate-600">{text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Reveal className="page mt-24">
        <div className="card relative overflow-hidden">
          <SafeImg src={unsplash('1470770841072-f978cf4d019e', 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/60" />
          <div className="relative flex flex-col items-start gap-5 p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">Got a spare room or a whole house?</h2>
              <p className="mt-2 text-white/85">List it for free and approve every guest yourself.</p>
            </div>
            <Link to="/become-host" className="btn btn-primary shrink-0">Become a host <ArrowRight size={18} /></Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
