'use client';

import { Code, Briefcase, BookOpen, Target } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Overview</h1>
        <p className="text-muted-foreground">Here is your prep activity at a glance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Code className="text-blue-400 w-5 h-5" />} label="DSA Solved" value="124" trend="+5 this week" />
        <StatCard icon={<Briefcase className="text-purple-400 w-5 h-5" />} label="Jobs Applied" value="42" trend="+12 this week" />
        <StatCard icon={<BookOpen className="text-green-400 w-5 h-5" />} label="Notes Created" value="18" trend="System Design focus" />
        <StatCard icon={<Target className="text-orange-400 w-5 h-5" />} label="Interviews" value="3" trend="Upcoming in 14 days" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity placeholder */}
        <div className="bg-secondary rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <ActivityItem title="Solved: Two Sum" time="2 hours ago" type="dsa" />
            <ActivityItem title="Applied to Google (SWE)" time="1 day ago" type="job" />
            <ActivityItem title="Added note: Load Balancers" time="2 days ago" type="note" />
          </div>
        </div>

        {/* AI Insights placeholder */}
        <div className="bg-gradient-to-br from-primary-900/20 to-purple-900/20 rounded-2xl border border-primary-500/20 p-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl"></div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">AI Insights</span>
          </h2>
          <p className="text-muted-foreground text-sm mb-4">Based on your recent activity, here is what you should focus on next:</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-1">•</span>
              <span>You've solved many Array questions. Try focusing on <strong>Dynamic Programming</strong> to balance your skills.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-1">•</span>
              <span>Your interview with <strong>Microsoft</strong> is coming up. Review your System Design notes on Microservices.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="bg-secondary rounded-2xl border border-border p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
        <h3 className="text-3xl font-bold">{value}</h3>
        <p className="text-xs text-muted-foreground mt-2">{trend}</p>
      </div>
    </div>
  );
}

function ActivityItem({ title, time, type }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-background transition-colors border border-transparent hover:border-border cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-primary-500"></div>
        <p className="font-medium text-sm text-foreground">{title}</p>
      </div>
      <p className="text-xs text-muted-foreground">{time}</p>
    </div>
  );
}
