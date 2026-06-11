import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { BarChart3, GraduationCap, MoveDown, ShieldCheck, Sparkles, Users, Volume2, VolumeX } from 'lucide-react';
import PixelCharacter from './PixelCharacter';

export default function AlumniJourneyScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [boyOutfit, setBoyOutfit] = useState<'student' | 'graduate' | 'professional'>('student');
  const [girlOutfit, setGirlOutfit] = useState<'student' | 'graduate' | 'professional'>('student');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 85, damping: 25, mass: 0.4 });
  const scrollVelocity = useVelocity(scrollYProgress);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const unsubscribe = scrollVelocity.on('change', (v) => {
      setIsWalking(Math.abs(v) > 0.0003);
    });
    return () => unsubscribe();
  }, [scrollVelocity, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (v < 0.48) {
        setBoyOutfit('student');
        setGirlOutfit('student');
      } else if (v < 0.74) {
        setBoyOutfit('graduate');
        setGirlOutfit('graduate');
      } else {
        setBoyOutfit('professional');
        setGirlOutfit('professional');
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, prefersReducedMotion]);

  const background = useTransform(
    smoothProgress,
    [0, 0.28, 0.48, 0.68, 0.82, 1],
    [
      'radial-gradient(circle at center, hsl(120 20% 98%) 0%, hsl(140 20% 94%) 100%)',
      'radial-gradient(circle at center, hsl(145 30% 94%) 0%, hsl(145 25% 88%) 100%)',
      'radial-gradient(circle at center, hsl(152 60% 28%) 0%, hsl(152 70% 12%) 100%)',
      'radial-gradient(circle at center, hsl(155 30% 12%) 0%, hsl(155 40% 4%) 100%)',
      'radial-gradient(circle at center, hsl(155 35% 6%) 0%, hsl(155 45% 2%) 100%)',
      'radial-gradient(circle at center, #022c22 0%, #030712 100%)',
    ]
  );

  const boyX = useTransform(smoothProgress, [0, 1], ['0px', '0px']);
  const girlX = useTransform(smoothProgress, [0, 1], ['0px', '0px']);
  const boyGlow = useTransform(smoothProgress, [0.44, 0.5, 0.56], ['drop-shadow(0 0 0px rgba(0,0,0,0))', 'drop-shadow(0 0 25px rgba(234,179,8,0.95))', 'drop-shadow(0 0 0px rgba(0,0,0,0))']);
  const girlGlow = useTransform(smoothProgress, [0.44, 0.5, 0.56], ['drop-shadow(0 0 0px rgba(0,0,0,0))', 'drop-shadow(0 0 25px rgba(234,179,8,0.95))', 'drop-shadow(0 0 0px rgba(0,0,0,0))']);

  const text1Y = useTransform(smoothProgress, [0.0, 0.18, 0.25], [0, -30, -60]);
  const text1Opacity = useTransform(smoothProgress, [0.0, 0.18, 0.25], [1, 1, 0]);
  const text2Y = useTransform(smoothProgress, [0.2, 0.28, 0.43, 0.5], [50, 0, 0, -50]);
  const text2Opacity = useTransform(smoothProgress, [0.2, 0.28, 0.43, 0.5], [0, 1, 1, 0]);
  const text3Y = useTransform(smoothProgress, [0.45, 0.53, 0.68, 0.75], [50, 0, 0, -50]);
  const text3Opacity = useTransform(smoothProgress, [0.45, 0.53, 0.68, 0.75], [0, 1, 1, 0]);
  const text4Y = useTransform(smoothProgress, [0.7, 0.78, 0.95], [50, 0, 0]);
  const text4Opacity = useTransform(smoothProgress, [0.7, 0.78, 0.95], [0, 1, 1]);

  const bubbleStudent = useTransform(smoothProgress, [0.02, 0.06, 0.18, 0.22], [0, 1, 1, 0]);
  const bubbleGrowth = useTransform(smoothProgress, [0.26, 0.3, 0.42, 0.46], [0, 1, 1, 0]);
  const bubbleGrad = useTransform(smoothProgress, [0.52, 0.56, 0.68, 0.72], [0, 1, 1, 0]);
  const bubbleTogether = useTransform(smoothProgress, [0.78, 0.82, 0.98, 1.0], [0, 1, 1, 0]);

  if (prefersReducedMotion) return null;

  return (
    <div ref={containerRef} className="relative h-[550vh] w-full select-none">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center items-center">
        <motion.div style={{ background }} className="absolute inset-0 z-0 pointer-events-none" />
        <button
          onClick={() => setAudioEnabled((v) => !v)}
          className="absolute top-6 right-6 z-40 bg-card/75 hover:bg-card border border-border/80 p-2.5 rounded-full"
          title={audioEnabled ? 'Mute audio' : 'Enable audio'}
        >
          {audioEnabled ? <Volume2 className="h-5 w-5 text-primary" /> : <VolumeX className="h-5 w-5 text-muted-foreground" />}
        </button>

        <div className="container mx-auto px-6 md:px-12 w-full h-[85vh] grid md:grid-cols-2 gap-8 items-center relative z-10 max-w-7xl">
          <div className="relative w-full h-[50vh] md:h-[65vh] flex items-center justify-start pointer-events-none">
            <motion.div style={{ y: text1Y, opacity: text1Opacity }} className="absolute w-full flex flex-col text-left pr-4">
              <div className="flex gap-2 items-center bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200/50 w-max mb-4">
                <Sparkles className="h-4.5 w-4.5 text-emerald-800" /><span className="text-[10px] uppercase font-black tracking-widest text-emerald-950">Welcome Hub</span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 uppercase leading-none">Welcome to the PLP Alumni Tracer Hub</h2>
            </motion.div>
            <motion.div style={{ y: text2Y, opacity: text2Opacity }} className="absolute w-full flex flex-col text-left pr-4">
              <div className="flex gap-2 items-center bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200/50 w-max mb-4"><ShieldCheck className="h-4.5 w-4.5 text-emerald-800" /><span className="text-[10px] uppercase font-black tracking-widest text-emerald-950">System Information</span></div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 uppercase leading-none">Securely Track Your Success.</h2>
            </motion.div>
            <motion.div style={{ y: text3Y, opacity: text3Opacity }} className="absolute w-full flex flex-col text-left pr-4">
              <div className="flex gap-2 items-center bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30 w-max mb-4"><BarChart3 className="h-4.5 w-4.5 text-amber-500" /><span className="text-[10px] uppercase font-black tracking-widest text-amber-700">Predictive Analytics</span></div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-none">Real-Time Trend Maps.</h2>
            </motion.div>
            <motion.div style={{ y: text4Y, opacity: text4Opacity }} className="absolute w-full flex flex-col text-left pr-4">
              <div className="flex gap-2 items-center bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-800 w-max mb-4"><Users className="h-4.5 w-4.5 text-yellow-400" /><span className="text-[10px] uppercase font-black tracking-widest text-white">Alumni Connect</span></div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-none">Build Strong Alumni Connections.</h2>
            </motion.div>
          </div>

          <div className="relative w-full h-[35vh] md:h-[65vh] flex items-center justify-center bg-emerald-950/5 border border-slate-300/40 rounded-3xl overflow-hidden">
            <div className="absolute bottom-[25%] left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500/20 via-yellow-500/45 to-emerald-500/20" />
            <div className="absolute bottom-[25%] left-0 right-0 h-[222px] pointer-events-none overflow-visible">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end gap-6">
                <motion.div style={{ x: boyX, filter: boyGlow }} className="z-20">
                  <PixelCharacter gender="boy" state={boyOutfit} isWalking={isWalking && smoothProgress.get() < 0.98} />
                </motion.div>
                <motion.div style={{ x: girlX, filter: girlGlow }} className="z-30">
                  <PixelCharacter gender="girl" state={girlOutfit} isWalking={isWalking && smoothProgress.get() < 0.98} />
                </motion.div>
              </div>

              <div className="absolute bottom-[222px] left-0 right-0 flex justify-center pointer-events-none z-30">
                <motion.div style={{ opacity: bubbleStudent }} className="bg-white border border-slate-200 shadow-2xl px-4 py-2.5 rounded-2xl flex items-center gap-2.5 max-w-xs w-max translate-y-[-10px]"><ShieldCheck className="h-4 w-4 text-primary" /><span className="font-display font-bold text-xs text-slate-900">Enrollment profile verified</span></motion.div>
                <motion.div style={{ opacity: bubbleGrowth }} className="absolute bg-white border border-slate-200 shadow-2xl px-4 py-2.5 rounded-2xl flex items-center gap-2.5 max-w-xs w-max translate-y-[-10px]"><BarChart3 className="h-4 w-4 text-primary" /><span className="font-display font-bold text-xs text-slate-900">Skill tracker and analytics active</span></motion.div>
                <motion.div style={{ opacity: bubbleGrad }} className="absolute bg-emerald-900 border border-emerald-700 shadow-2xl px-4 py-2.5 rounded-2xl flex items-center gap-2.5 max-w-xs w-max translate-y-[-10px]"><GraduationCap className="h-4 w-4 text-yellow-400" /><span className="font-display font-bold text-xs text-white">Graduation milestone unlocked</span></motion.div>
                <motion.div style={{ opacity: bubbleTogether }} className="absolute bg-white border border-slate-200 shadow-2xl px-4 py-2.5 rounded-2xl flex items-center gap-2.5 max-w-xs w-max translate-y-[-10px]"><Users className="h-4 w-4 text-primary" /><span className="font-display font-bold text-xs text-slate-900">PLP Tracer Insights are ready</span></motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 right-6 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 z-30">
          <span>Scroll to Advance Journey</span>
          <MoveDown className="h-4 w-4 animate-bounce" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
