import {
  BadgeCheck,
  Building2,
  CalendarDays,
  Clock,
  CodeXml,
  Compass,
  Cpu,
  FileText,
  Globe,
  Handshake,
  Image,
  Laptop,
  MailCheck,
  MapPin,
  MessageSquareCheck,
  MessagesSquare,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Tags,
  UserCheck,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const icons = {
  "badge-check": BadgeCheck,
  building: Building2,
  calendar: CalendarDays,
  clock: Clock,
  code: CodeXml,
  "no-code": UserCheck,
  compass: Compass,
  cpu: Cpu,
  "file-text": FileText,
  globe: Globe,
  handshake: Handshake,
  image: Image,
  laptop: Laptop,
  "mail-check": MailCheck,
  "map-pin": MapPin,
  "message-check": MessageSquareCheck,
  messages: MessagesSquare,
  phone: Phone,
  rocket: Rocket,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  tags: Tags,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />;
}
