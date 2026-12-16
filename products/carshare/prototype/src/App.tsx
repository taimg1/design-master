import { useEffect, useRef, useState } from 'react';
import type { SearchValue } from './components/SearchBar';
import { observeReveals } from './lib/motion';
import { AudienceSplit } from './sections/AudienceSplit';
import { CatalogGrid, type CatalogStatus } from './sections/CatalogGrid';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Locations } from './sections/Locations';
import { Nav } from './sections/Nav';
import { Testimonials } from './sections/Testimonials';
import { Trust } from './sections/Trust';

// Default trip: the coming weekend, Saturday to Monday morning.
const INITIAL = { city: 'lviv', range: { from: new Date(2026, 11, 19), to: new Date(2026, 11, 21) } };
// Demo rule for the empty state: every car in Rivne is booked on the default weekend.
const FULLY_BOOKED = new Set(['rivne']);

export default function App() {
  const [search, setSearch] = useState<SearchValue>({ city: INITIAL.city, from: INITIAL.range.from, to: INITIAL.range.to });
  const [status, setStatus] = useState<CatalogStatus>('ready');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => observeReveals(), []);

  const run = (next: SearchValue) => {
    setSearch(next);
    setStatus('loading');
    document.getElementById('cars')?.scrollIntoView({ behavior: 'smooth' });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(FULLY_BOOKED.has(next.city) ? 'empty' : 'ready'), 900);
  };

  return (
    <>
      <Nav />
      <main>
        <Hero initial={{ city: search.city, range: { from: search.from, to: search.to } }} onSearch={run} submitting={status === 'loading'} />
        <HowItWorks />
        <CatalogGrid
          status={status}
          cityId={search.city}
          from={search.from}
          to={search.to}
          onShowNeighbour={city => run({ ...search, city })}
          onChangeDates={() => document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })}
        />
        <Trust />
        <AudienceSplit />
        <Locations onPick={city => run({ ...search, city })} />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
