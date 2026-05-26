/**
 * Icon — wrapper semantico sopra Lucide.
 *
 * Perché un wrapper:
 * 1. Centralizza stroke e size: ogni icona dell'app è coerente con il DS.
 * 2. Disaccoppia l'app dalla libreria sottostante (Lucide → custom set DS futuro
 *    senza toccare i call site).
 * 3. Espone nomi semantici stabili ("offer", "challenge") invece dei nomi della libreria
 *    ("Package", "Target") — i nomi semantici sopravvivono al refactor.
 *
 * Convenzione: stroke 1.75, size 16 di default (per tag/inline). Override via prop.
 * Il DS-AIplus non pubblica un icon set ufficiale: Lucide è la scelta che meglio si
 * accorda con MuseoModerno + Roboto + bordi 1.5px del DS.
 */
import {
  // Module · admin
  SlidersHorizontal, LayoutDashboard, Film, Users, Package, Target,
  Fingerprint, ShieldCheck, Plug, Settings,
  // Module · seller
  DoorOpen, Home, FolderTree, ClipboardList, MessageSquare, Mic,
  BarChart3, Rewind, GitBranch, Headphones, BookOpen, UserCircle,
  // Module · manager
  TrendingUp, Search, Crosshair, Scale, Handshake,
  // Module · trasversali
  Lock, Bell, Lightbulb,
  // Step icons / inline
  Building2, ShieldAlert, Puzzle, PencilLine, FileText,
  Zap, Wrench, Bus, KeyRound, Play, Upload, Rocket,
  Sparkles, Check, X, Pencil, Plus, ArrowRight, ArrowLeft, MoreHorizontal,
  // Archetipi (Step 2)
  Sun, Eye, Swords, Flame, Wand2, Heart, Smile, Leaf, Palette, Crown, Compass, BookMarked,
  // Leve motivazionali
  ShieldHalf, Mountain,
  // Status
  Radio,
} from 'lucide-react';

const MAP = {
  // Admin
  'sliders-horizontal': SlidersHorizontal,
  'layout-dashboard': LayoutDashboard,
  'film': Film,
  'users': Users,
  'package': Package,
  'target': Target,
  'fingerprint': Fingerprint,
  'shield-check': ShieldCheck,
  'plug': Plug,
  'settings': Settings,

  // Seller
  'door-open': DoorOpen,
  'home': Home,
  'folder-tree': FolderTree,
  'clipboard-list': ClipboardList,
  'message-square': MessageSquare,
  'mic': Mic,
  'bar-chart-3': BarChart3,
  'rewind': Rewind,
  'git-branch': GitBranch,
  'headphones': Headphones,
  'book-open': BookOpen,
  'user-circle': UserCircle,

  // Manager
  'trending-up': TrendingUp,
  'search': Search,
  'crosshair': Crosshair,
  'scale': Scale,
  'handshake': Handshake,

  // Trasversali
  'lock': Lock,
  'bell': Bell,
  'lightbulb': Lightbulb,

  // Inline / step
  'building': Building2,
  'shield-alert': ShieldAlert,
  'puzzle': Puzzle,
  'pencil-line': PencilLine,
  'file-text': FileText,
  'zap': Zap,
  'wrench': Wrench,
  'bus': Bus,
  'key-round': KeyRound,
  'play': Play,
  'upload': Upload,
  'rocket': Rocket,
  'sparkles': Sparkles,
  'check': Check,
  'x': X,
  'pencil': Pencil,
  'plus': Plus,
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  'more': MoreHorizontal,
  'radio': Radio,

  // Archetipi (12)
  'arch-innocente': Sun,
  'arch-saggio': Eye,
  'arch-eroe': Swords,
  'arch-fuorilegge': Flame,
  'arch-mago': Wand2,
  'arch-uomo-comune': Users,
  'arch-amante': Heart,
  'arch-buffone': Smile,
  'arch-custode': Leaf,
  'arch-creatore': Palette,
  'arch-sovrano': Crown,
  'arch-esploratore': Compass,
  'arch-trend': BookMarked,

  // Leve motivazionali
  'leva-hunt': ShieldHalf,
  'leva-self': Mountain,
  'leva-tribe': Handshake,
};

export default function Icon({ name, size = 16, strokeWidth = 1.75, className = '', style }) {
  const Cmp = MAP[name];
  if (!Cmp) {
    if (typeof console !== 'undefined') console.warn(`Icon "${name}" non mappata`);
    return null;
  }
  return (
    <Cmp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      style={{ flexShrink: 0, ...style }}
      aria-hidden="true"
    />
  );
}
