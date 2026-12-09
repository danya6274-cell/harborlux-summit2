import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowUp, Globe2, BedDouble, Bath, Scan, Check, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Hero } from '@/components/harborlux/hero';
import { EnquiryForm } from '@/components/harborlux/enquiry';
import { cinematic, copy, filterResidences, formatPrice, photos, type Residence, type Language } from '@/lib/harborlux';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Harborlux — Claim Your Summit' },
    { name: 'description', content: 'Harborlux: harbour-view penthouses above a city that never sleeps. Claim your summit.' },
    { property: 'og:title', content: 'Harborlux — Claim Your Summit' },
    { property: 'og:description', content: 'Harborlux: harbour-view penthouses above a city that never sleeps. Claim your summit.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: cinematic.aerial },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: cinematic.aerial },
  ] }),
  component: Index,
});

function Index() {
  const [language, setLanguage] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useState('All locations');
  const [type, setType] = useState('All residences');
  const [sort, setSort] = useState('featured');
  const [selected, setSelected] = useState<Residence | null>(null);
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null);
  const [interest, setInterest] = useState('');
  const t = copy[language];
  const visible = filterResidences(location, type, sort);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const enquireAbout = (residence: Residence) => {
    setInterest(residence.name); setSelected(null);
    window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }), 150);
  };
  return <>
    <a className="skip-link" href="#residences">Skip to residences</a>
    <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
      <a className="wordmark" href="#home" aria-label="Harborlux home">HARBORLUX<span className="brand-dot" /></a>
      <nav className="glass-nav" aria-label="Main navigation"><a href="#home">{t.home}</a><a href="#firm">{t.firm}</a><a href="#residences">{t.homes}</a><a href="#contact">{t.talk}</a></nav>
      <div className="header-actions"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="glass" className="language-button" aria-label="Choose language"><Globe2 />{language === 'en' ? 'Eng' : 'Fr'}</Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onSelect={() => setLanguage('en')}>English {language === 'en' && <Check size={14} />}</DropdownMenuItem><DropdownMenuItem onSelect={() => setLanguage('fr')}>Français {language === 'fr' && <Check size={14} />}</DropdownMenuItem></DropdownMenuContent></DropdownMenu><Button variant="rose" asChild><a href="#contact">{t.enquire}<ArrowUpRight /></a></Button></div>
    </header>
    <main>
      <Hero language={language} />
      <section id="residences" className="collection section-shell">
        <div className="section-heading"><div><span className="eyebrow"><span className="tiny-line" />The curated collection</span><h2>Some addresses<br />change everything.</h2></div><div className="section-intro"><p>For those who see beyond the ordinary.<br />Discover a considered collection of exceptional<br className="desktop-break" /> homes on the edge of possibility.</p><span className="fictional-note">An imagined collection · Illustrative USD prices</span></div></div>
        <div className="collection-toolbar"><div className="filters"><SlidersHorizontal size={16} /><label className="sr-only" htmlFor="location-filter">Location</label><select id="location-filter" value={location} onChange={e => setLocation(e.target.value)}><option>All locations</option><option>Victoria Harbour</option><option>West Kowloon</option><option>Repulse Bay</option></select><label className="sr-only" htmlFor="type-filter">Property type</label><select id="type-filter" value={type} onChange={e => setType(e.target.value)}><option>All residences</option><option>Penthouse</option><option>Apartment</option><option>Villa</option></select></div><div className="sort-controls"><span aria-live="polite">{visible.length} residences</span><label className="sr-only" htmlFor="sort-filter">Sort by price</label><select id="sort-filter" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
        <div className="property-grid">{visible.map((r, index) => <article className="property-card" key={r.id}><div className="property-image-wrap"><img src={r.image} alt={r.id === 'summit' ? 'Neon-lit rooftop pool above a harbour skyline' : `${r.name} — illustrative luxury ${r.type.toLowerCase()} photography`} loading="lazy" decoding="async" /><span className="property-tag">{r.type}</span><span className="property-index">0{index + 1}</span></div><div className="property-topline"><span className="eyebrow">{r.location}</span><span>{formatPrice(r.price)}</span></div><h3>{r.name}</h3><div className="property-specs"><span><BedDouble />{r.beds} beds</span><span><Bath />{r.baths} baths</span><span><Scan />{r.area.toLocaleString('en-US')} sq ft</span></div><p className="property-description">{r.description}</p><Button variant="editorial" onClick={() => setSelected(r)}>{t.view}<ArrowUpRight /></Button></article>)}</div>
        {!visible.length && <div className="empty-collection"><h3>A different perspective awaits.</h3><p>No residences match this combination.</p><Button variant="outline" onClick={() => { setLocation('All locations'); setType('All residences'); }}>Reset filters</Button></div>}
        <div className="collection-end"><span>Extraordinary is a point of view.</span><a href="#contact">Find your own<ArrowUpRight size={16} /></a></div>
      </section>
      <section id="firm" className="firm-section section-shell"><div className="firm-image"><img src={photos.architecture} alt="Sculptural glass architecture seen from below" loading="lazy" /><span className="image-caption">A different way to look at the world.</span></div><div className="firm-copy"><span className="eyebrow"><span className="tiny-line" />The Firm</span><h2>The art<br />of arrival.</h2><p className="firm-lead">The right home doesn’t simply fit your life.<br />It elevates it.</p><p>HARBORLUX is an imagined boutique real-estate house for people who value perspective. We bring a discerning eye to remarkable architecture, exceptional settings, and the details that make a place entirely your own.</p><div className="service-list"><div><span>01</span><div><h3>A considered collection</h3><p>Architectural character. Uncompromising locations.</p></div></div><div><span>02</span><div><h3>A personal perspective</h3><p>Thoughtful guidance for buyers and investors.</p></div></div><div><span>03</span><div><h3>An effortless experience</h3><p>Private viewing and concierge service concepts.</p></div></div></div><Button variant="editorial" asChild><a href="#contact">Begin a conversation<ArrowUpRight /></a></Button></div></section>
      <section className="editorial-section" aria-labelledby="editorial-title"><img className="editorial-photo" src={cinematic.aerial} alt="An exclusive rooftop pool overlooking the illuminated harbour at night" loading="lazy" /><div className="editorial-shade" /><div className="editorial-content"><span className="eyebrow">Above the expected</span><h2 id="editorial-title">The city is yours.<br />The moment, too.</h2><p>A skyline to inspire. A sanctuary to return to.<br />A life beautifully above it all.</p><Button variant="glass" asChild><a href="#contact">Discover private viewings<ArrowUpRight /></a></Button></div><span className="editorial-caption">The Summit Penthouse / A fictional vision</span></section>
      <section id="contact" className="contact-section section-shell"><div className="contact-copy"><span className="eyebrow"><span className="tiny-line" />Your next chapter</span><h2>Let’s find<br />your summit.</h2><p>Every extraordinary journey starts with<br className="desktop-break" /> a conversation. Tell us what moves you.</p><div className="contact-detail"><span className="contact-monogram">H<span>L</span></span><div><span className="eyebrow">HARBORLUX</span><p>A higher standard of living.</p></div></div><p className="contact-disclaimer">HARBORLUX is a fictional brand. This enquiry preview lets you explore the experience without sending or storing personal information.</p></div><EnquiryForm interest={interest} language={language} /></section>
    </main>
    <footer className="site-footer section-shell"><div className="footer-top"><a className="wordmark" href="#home">HARBORLUX<span className="brand-dot" /></a><p>Extraordinary homes.<br />A world of possibility.</p><nav aria-label="Footer navigation"><a href="#firm">{t.firm}</a><a href="#residences">{t.homes}</a><a href="#contact">{t.talk}</a></nav><Button variant="glass" asChild><a href="#home" aria-label={t.back}><ArrowUp /></a></Button></div><div className="footer-bottom"><span>© 2026 HARBORLUX. A fictional real-estate experience.</span><div><Button variant="link" onClick={() => setLegal('privacy')}>Privacy</Button><Button variant="link" onClick={() => setLegal('terms')}>Terms</Button></div><span>Built around a different perspective.</span></div></footer>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="residence-dialog">{selected && <><img className="detail-image" src={selected.image} alt={`${selected.name} illustrative property view`} /><div className="detail-body"><span className="eyebrow">{selected.location} / {selected.type}</span><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.description}</DialogDescription><div className="detail-price">{formatPrice(selected.price)}<span>Illustrative USD price</span></div><div className="property-specs"><span><BedDouble />{selected.beds} beds</span><span><Bath />{selected.baths} baths</span><span><Scan />{selected.area.toLocaleString('en-US')} sq ft</span></div><ul className="detail-features">{selected.features.map(f => <li key={f}><Check size={16} />{f}</li>)}</ul><p className="fictional-note">Fictional residence. Images are illustrative; no real availability is represented.</p><Button variant="rose" onClick={() => enquireAbout(selected)}>{t.enquire}<ArrowUpRight /></Button></div></>}</DialogContent></Dialog>
    <Dialog open={!!legal} onOpenChange={open => { if (!open) setLegal(null); }}><DialogContent className="legal-dialog"><DialogTitle>{legal === 'privacy' ? 'Privacy, thoughtfully considered.' : 'A note on this experience.'}</DialogTitle><DialogDescription>{legal === 'privacy' ? 'Your information stays with you.' : 'HARBORLUX is a fictional luxury real-estate showcase.'}</DialogDescription>{legal === 'privacy' ? <div><p>The enquiry form is a demonstration. Information entered is kept only in this page’s temporary state. It is not submitted to a server, emailed, or saved to a CRM, and is cleared when you refresh or leave.</p><p>Fonts, imagery, and videos are provided by external services, which receive standard network requests when this page loads. Please avoid entering sensitive information in the demo.</p></div> : <div><p>All residence names, descriptions, prices, measurements, and service offerings are illustrative. They do not represent available properties, a purchase offer, or a financial recommendation.</p><p>Photography illustrates an imagined collection and may not depict the described residence. The enquiry preview does not book a viewing or create a client relationship.</p></div>}</DialogContent></Dialog>
  </>;
}