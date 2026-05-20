import { Link } from 'react-router-dom';
import { Zap, Users, ArrowLeftRight, Star, CheckCircle, ArrowRight } from 'lucide-react';

const features = [
  { icon: Users, title: 'Find Skill Partners', desc: 'Browse thousands of people ready to share their expertise and learn from yours.' },
  { icon: ArrowLeftRight, title: 'Fair Skill Exchange', desc: 'No money involved — just a pure exchange of skills between motivated learners.' },
  { icon: Star, title: 'Verified Reviews', desc: 'Build trust with transparent ratings and reviews after each session.' },
  { icon: CheckCircle, title: 'Track Progress', desc: 'Manage all your sessions, requests, and learning history in one place.' },
];

const stats = [
  { value: '500+', label: 'Active Skills' },
  { value: '2K+', label: 'Users' },
  { value: '1.5K+', label: 'Swaps Done' },
  { value: '4.8', label: 'Avg Rating' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-dark text-white overflow-hidden">
      {/* Navbar */}
      <nav className="border-b border-dark-border/50 backdrop-blur-sm sticky top-0 z-50 bg-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-xl">SkillSwap</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn btn-outline btn-sm">Sign In</Link>
            <Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 px-4">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            Learn anything. Teach anything.
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Exchange Skills,
            <br />
            <span className="text-gradient">Grow Together</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Connect with people who want to learn what you know — and teach you what they know.
            No money. Just knowledge.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/signup" className="btn btn-primary btn-lg w-full sm:w-auto">
              Start Swapping <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg w-full sm:w-auto">
              I have an account
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-dark-border/50">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-gradient mb-1">{s.value}</p>
              <p className="text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Everything you need to swap skills</h2>
            <p className="text-slate-400 max-w-xl mx-auto">A complete platform built for learners who believe in the power of community.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card hover:border-primary-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center mb-3">
                  <Icon size={20} className="text-primary-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="card-glass p-10">
            <h2 className="text-3xl font-bold mb-4">Ready to start learning?</h2>
            <p className="text-slate-400 mb-8">Join thousands of learners already swapping skills on the platform.</p>
            <Link to="/signup" className="btn btn-primary btn-lg">
              Create Free Account <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border/50 py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
            <Zap size={12} className="text-white" />
          </div>
          <span className="font-bold text-white">SkillSwap</span>
        </div>
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} SkillSwap. Built with ♥ for learners everywhere.</p>
      </footer>
    </div>
  );
}
