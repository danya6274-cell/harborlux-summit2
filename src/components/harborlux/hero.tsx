import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cinematic, copy, type Language } from '@/lib/harborlux';

export function Hero({ language }: { language: Language }) {
  const [phase, setPhase] = useState<'loading' | 'playing' | 'finished'>('loading');
  const [reduced, setReduced] = useState(true);
  const [ready, setReady] = useState(0);
  const [rainVisible, setRainVisible] = useState(false);
  const [activeRain, setActiveRain] = useState(0);
  const [inView, setInView] = useState(true);
  const rainA = useRef<HTMLVideoElement>(null);
  const rainB = useRef<HTMLVideoElement>(null);
  const tilt = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLElement>(null);
  const skipped = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setReduced(media.matches); if (media.matches) setPhase('finished'); };
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (reduced || phase !== 'loading') return;
    const timeout = window.setTimeout(() => setPhase('playing'), 5000);
    return () => window.clearTimeout(timeout);
  }, [reduced, phase]);
  useEffect(() => {
    if (!reduced && phase === 'loading' && ready >= 5) setPhase('playing');
  }, [ready, reduced, phase]);
  useEffect(() => {
    const element = hero.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => setInView(entries[0]?.isIntersecting ?? false), { threshold: .05 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (phase !== 'playing') return;
    const playTilt = window.setTimeout(() => { if (!skipped.current) void tilt.current?.play().catch(() => {}); }, 700);
    const finish = window.setTimeout(() => setPhase('finished'), 7400);
    return () => { window.clearTimeout(playTilt); window.clearTimeout(finish); };
  }, [phase]);
  useEffect(() => {
    if (reduced || phase === 'loading' || !inView) {
      rainA.current?.pause(); rainB.current?.pause();
      return;
    }
    let current = 0;
    const start = window.setTimeout(() => {
      const video = rainA.current;
      if (video) void video.play().then(() => setRainVisible(true)).catch(() => setRainVisible(false));
    }, phase === 'finished' ? 0 : 4200);
    const interval = window.setInterval(() => {
      current = current === 0 ? 1 : 0;
      const next = current === 0 ? rainA.current : rainB.current;
      if (next) {
        next.currentTime = 0;
        void next.play().then(() => { setActiveRain(current); setRainVisible(true); }).catch(() => {});
      }
    }, 3600);
    return () => { window.clearTimeout(start); window.clearInterval(interval); rainA.current?.pause(); rainB.current?.pause(); };
  }, [phase, reduced, inView]);
  useEffect(() => {
    const element = hero.current;
    if (!element || reduced) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--parallax-x', `${(event.clientX / window.innerWidth - .5) * 12}px`);
        element.style.setProperty('--parallax-y', `${(event.clientY / window.innerHeight - .5) * 6}px`);
      });
    };
    element.addEventListener('pointermove', move);
    return () => { element.removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, [reduced]);
  const skip = () => { skipped.current = true; setPhase('finished'); tilt.current?.pause(); };
  const loaded = () => setReady(v => v + 1);
  return <section id="home" ref={hero} className={`cinematic-hero phase-${phase}`} aria-label="HARBORLUX — Claim Your Summit">
    <div className="cinematic-stage" aria-hidden="true">
      <img className="scene-layer scene-back" src={cinematic.back} alt="" onLoad={loaded} onError={loaded} fetchPriority="high" />
      {!reduced && <div className={`rain-scene ${rainVisible ? 'rain-ready' : ''}`}>
        <video ref={rainA} className={`scene-layer rain-video ${activeRain === 0 ? 'rain-active' : ''}`} src={cinematic.rain} muted playsInline loop preload="none" />
        <video ref={rainB} className={`scene-layer rain-video ${activeRain === 1 ? 'rain-active' : ''}`} src={cinematic.rain} muted playsInline loop preload="none" />
      </div>}
      <img className="scene-layer scene-city" src={cinematic.mid} alt="" onLoad={loaded} onError={loaded} />
      <div className="scene-tint" />
    </div>
    <div className="summit-title"><p>Claim Your</p><h1 aria-label="Summit">{'Summit'.split('').map((letter, i) => <span className={`letter letter-${i}`} aria-hidden="true" key={i}>{letter}</span>)}</h1></div>
    <div className="cinematic-stage front-stage" aria-hidden="true"><img className="scene-layer scene-front" src={cinematic.front} alt="" onLoad={loaded} onError={loaded} /></div>
    <div className="hero-vignette" />
    <div className="intro-aerial" aria-hidden="true"><img src={cinematic.aerial} alt="" onLoad={loaded} onError={loaded} />{!reduced && <video ref={tilt} src={cinematic.tilt} muted playsInline preload="none" />}</div>
    <div className="door door-left" aria-hidden="true"><img src={cinematic.doors} alt="" onLoad={loaded} onError={loaded} /></div>
    <div className="door door-right" aria-hidden="true"><img src={cinematic.doors} alt="" /></div>
    <div className="hero-bottom"><div><span className="eyebrow">Exceptional homes. Extraordinary lives.</span><p>A higher perspective.<br />An extraordinary address.</p></div><Button variant="glass" asChild><a href="#residences">{copy[language].explore}<ArrowUpRight /></a></Button></div>
    <a className="scroll-cue" href="#residences" aria-label="Discover the collection"><ArrowDown size={16} /><span>SCROLL TO DISCOVER</span></a>
    {phase !== 'finished' && <Button variant="glass" className="skip-intro" onClick={skip}><FastForward />Skip intro</Button>}
    <div className="hero-coordinate">22°17′ N &nbsp; 114°10′ E</div>
  </section>;
}