import {
  Youtube,
  Music2,
  Clapperboard,
  Instagram,
  Facebook,
  MessageCircle,
  Music4,
  Globe,
  Video,
  Gamepad2,
  Headphones,
  MapPin,
  Download,
  Share2,
  MoreHorizontal,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Youtube,
  Music2,
  Clapperboard,
  Instagram,
  Facebook,
  MessageCircle,
  Music4,
  Globe,
  Video,
  Gamepad2,
  Headphones,
  MapPin,
  Download,
  Share2,
  MoreHorizontal,
};

export function ActivityIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICONS[name] ?? MoreHorizontal;
  return <Icon {...props} />;
}
