import Link from 'next/link';
import { ArrowRight, Code, Database, Server, Notebook, CheckCircle, BrainCircuit } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <nav className="relative z-10 flex justify-between items-center p-6 lg:px-12 backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-8 h-8 text-primary-500" />
          <span className="text-xl font-bold tracking-tight text-foreground">DevPrep OS</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Login
          </Link>
          <Link href="/register" className="px-4 py-2 text-sm font-medium bg-primary-600 hover:bg-primary-500 text-white rounded-md transition-colors shadow-lg shadow-primary-500/20">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-8 border border-primary-500/20">
          <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
          Your Ultimate CS Dashboard
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Supercharge your <br /> Engineering Journey
        </h1>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
          Track DSA practice, manage notes, monitor learning across Web Dev to Cloud, organize job applications, and prepare for System Design — all in one unified operating system.
        </p>

        <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-all shadow-xl shadow-primary-500/30 hover:scale-105 active:scale-95">
          Launch Dashboard <ArrowRight className="w-5 h-5" />
        </Link>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 w-full max-w-6xl text-left">
          <FeatureCard 
            icon={<Code className="w-6 h-6 text-blue-400" />}
            title="DSA Tracker"
            description="Log your LeetCode journey. Filter by difficulty, track attempts, and save notes."
          />
          <FeatureCard 
            icon={<Notebook className="w-6 h-6 text-green-400" />}
            title="Knowledge Base"
            description="Markdown-supported notes for System Design, GATE prep, and framework concepts."
          />
          <FeatureCard 
            icon={<CheckCircle className="w-6 h-6 text-purple-400" />}
            title="Job Hunt CRM"
            description="Keep track of companies, roles, and application statuses effortlessly."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-secondary border border-border hover:border-primary-500/50 transition-colors group">
      <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
