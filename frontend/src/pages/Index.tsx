import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Leaf,
  Activity,
  Brain,
  Heart,
  Droplets,
  Moon,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  { icon: Activity, title: "Health Tracking", desc: "BMI, calories, workouts — all in one place" },
  { icon: Brain, title: "AI Planning", desc: "Personalized plans powered by AI" },
  { icon: Heart, title: "Mental Wellness", desc: "Meditation & stress tools" },
  { icon: Droplets, title: "Hydration", desc: "Smart water tracking" },
  { icon: Moon, title: "Sleep Insights", desc: "Analyze your sleep" },
  { icon: Sparkles, title: "Gamification", desc: "Earn rewards & stay motivated" },
];

const Index = () => {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <div className="bg-main"></div>
      <div className="bg-glow"></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="container flex items-center justify-between h-16 px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="logo-box">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="logo-text">VitalFlow</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>

            <Link to="/auth">
              <Button className="cta-btn">
                Get Started <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex items-center justify-center min-h-[90vh] text-center px-6">

        {/* Background image */}
        <div className="hero-bg">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-20" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">

          <div className="badge">
            <Sparkles className="w-4 h-4" />
            AI-Powered Wellness Platform
          </div>

          <h1 className="hero-title">
            Your{" "}
            <span className="gradient-text">
              Health & Wellness
            </span>{" "}
            Companion
          </h1>

          <p className="hero-sub">
            Track fitness, plan meals, improve mental health, and grow with a powerful all-in-one platform.
          </p>

          <Link to="/auth">
            <Button className="hero-btn">
              Start Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">
        <div className="container mx-auto">

          <h2 className="section-title">Everything You Need</h2>
          <p className="section-sub">Designed for your complete wellness journey.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="icon-wrapper">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="cta-box">

            <h2 className="section-title">Ready to Transform Your Health?</h2>
            <p className="section-sub">Start your journey today.</p>

            <Link to="/auth">
              <Button className="cta-btn-large">
                Get Started Today <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="container mx-auto flex justify-between text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-green-400" />
            VitalFlow
          </div>
          <p>© 2026 VitalFlow</p>
        </div>
      </footer>

      {/* 🎨 STYLES */}
      <style>{`

        .bg-main {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(34,211,238,0.15), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(139,92,246,0.15), transparent 40%),
            linear-gradient(135deg, #020617, #020617, #031525);
          z-index: -2;
        }

        .bg-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 70%);
          z-index: -1;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: -1;
        }

        .logo-box {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #22c55e, #3b82f6);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text {
          font-weight: 600;
          font-size: 18px;
        }

        .hero-title {
          font-size: 56px;
          font-weight: 800;
          margin: 20px 0;
        }

        .gradient-text {
          background: linear-gradient(90deg, #22c55e, #06b6d4, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-sub {
          color: #bbb;
          margin-bottom: 25px;
        }

        .hero-btn {
          background: linear-gradient(135deg, #22c55e, #3b82f6);
          padding: 12px 28px;
        }

        .badge {
          display: inline-flex;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
        }

        .feature-card {
          padding: 28px;
          border-radius: 18px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          transition: 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-8px);
        }

        .icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, #22c55e, #3b82f6);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }

        .feature-title {
          font-size: 18px;
          font-weight: 600;
        }

        .feature-desc {
          color: #aaa;
        }

        .section-title {
          font-size: 32px;
          font-weight: 700;
          text-align: center;
        }

        .section-sub {
          text-align: center;
          color: #aaa;
          margin-top: 6px;
        }

        .cta-box {
          padding: 50px;
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(34,197,94,0.1), rgba(59,130,246,0.1));
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(16px);
          text-align: center;
        }

        .cta-btn, .cta-btn-large {
          background: linear-gradient(135deg, #22c55e, #3b82f6);
        }

      `}</style>

    </div>
  );
};

export default Index;