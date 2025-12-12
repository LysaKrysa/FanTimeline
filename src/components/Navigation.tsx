import { User, Calendar, Music, BarChart3, FileText } from 'lucide-react';
import { TabType } from '@/types';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'artists', label: 'Artists', icon: Music },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'posts', label: 'Posts', icon: FileText },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="glass-panel mx-4 mt-4 px-2 py-2">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-glow-secondary flex items-center justify-center">
              <Music className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-lg hidden sm:block gradient-text">
              Fan Timeline
            </span>
          </div>
          
          <div className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`nav-tab flex items-center gap-2 ${activeTab === tab.id ? 'active' : 'text-muted-foreground'}`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden md:block">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
