import { Home, Briefcase, Users, Target, MessageSquare, GitBranch, Library,
         LayoutDashboard, User, Sparkles } from 'lucide-react';

export const VENDITORE_ITEMS = [
  { key: 'home', label: 'Homepage', icon: Home, status: 'live' },
  { key: 'allenamento-offerta', label: 'Allenamento · Offerta', icon: Briefcase, status: 'partial' },
  { key: 'allenamento-cliente', label: 'Allenamento · Cliente', icon: Users, status: 'partial' },
  { key: 'allenamento-missioni', label: 'Allenamento · Missioni', icon: Target, status: 'partial' },
  { key: 'chat-coach', label: 'Chat col Coach', icon: MessageSquare, status: 'live' },
  { key: 'flusso-ux-agenti', label: 'Flusso UX × Agenti', icon: GitBranch, status: 'live' },
  { key: 'libreria', label: 'Libreria scenari', icon: Library, status: 'live' },
  { kind: 'divider', key: 'divider-soon' },
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, status: 'soon' },
  { key: 'profilo', label: 'Profilo', icon: User, status: 'soon' },
  { key: 'onboarding', label: 'Onboarding', icon: Sparkles, status: 'soon' },
];
