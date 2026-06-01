import { ComponentType, SVGProps } from 'react';

declare module 'lucide-react' {
  export type LucideIcon = ComponentType<SVGProps<SVGSVGElement>>;
  type Icon = LucideIcon;
  
  // Specific exports used throughout the project
  export const QrCode: Icon;
  export const Link: Icon;
  export const FileText: Icon;
  export const Wifi: Icon;
  export const Mail: Icon;
  export const Phone: Icon;
  export const MessageSquare: Icon;
  export const Users: Icon;
  export const User: Icon;
  export const MapPin: Icon;
  export const Calendar: Icon;
  export const Globe: Icon;
  export const CreditCard: Icon;
  export const History: Icon;
  export const Star: Icon;
  export const Bookmark: Icon;
  export const Trash2: Icon;
  export const ArrowUpRight: Icon;
  export const Copy: Icon;
  export const Check: Icon;
  export const Sparkles: Icon;
  export const Upload: Icon;
  export const X: Icon;
  export const Printer: Icon;
  export const Share: Icon;
  export const RotateCcw: Icon;
  export const HelpCircle: Icon;
  export const Shield: Icon;
  export const Target: Icon;
  export const Zap: Icon;
  export const Menu: Icon;
  export const Settings2: Icon;
  export const Info: Icon;
  export const ChevronDown: Icon;
  export const Cookie: Icon;
  export const AlertTriangle: Icon;
  export const ShieldCheck: Icon;
  export const BarChart3: Icon;
}
