import { useRef } from 'react';
import { Star, Play } from 'lucide-react';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      return;
    }

    video.pause();
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/unnamed_(1).jpg"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/60" />
      </div>

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 border border-brand-orange/30 mb-8" data-reveal>
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">Premium Fitness Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6" data-reveal>
              Transform Your Body.
              <br />
              <span className="text-brand-orange">Transform</span> Your Life.
            </h1>

            <p className="text-lg text-white/60 max-w-md mb-10 leading-relaxed" data-reveal>
              Reborn Fitness Studio is where strength meets discipline. Train with elite coaches, premium equipment, and a community that pushes you beyond limits.
            </p>

            <div className="flex flex-wrap gap-4 mb-12" data-reveal>
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-orange text-white font-semibold hover:bg-orange-500 transition-all duration-300 orange-glow hover:scale-105"
              >
                Join Today
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/15 text-white font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <Play className="w-4 h-4 fill-white" />
                Book Free Trial
              </a>
            </div>

            <div className="flex flex-wrap gap-8" data-reveal>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-4 h-4 fill-brand-orange text-brand-orange" />
                  <span className="text-2xl font-bold">4.8</span>
                </div>
                <span className="text-sm text-white/50 uppercase tracking-wider">Rating</span>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold mb-1">500+</div>
                <span className="text-sm text-white/50 uppercase tracking-wider">Reviews</span>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold mb-1">100%</div>
                <span className="text-sm text-white/50 uppercase tracking-wider">Results</span>
              </div>
            </div>
          </div>

          <div className="relative" data-reveal>
            <div className="overflow-hidden rounded-[26px] border border-white/10 bg-black/30 shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-sm">
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  src="/GYM%20VIDEO.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,106,0,0.18),_transparent_55%)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-orange to-transparent" />
      </div>
    </section>
  );
}
