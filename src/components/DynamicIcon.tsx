import {
  Smartphone, Laptop, Tv, Shirt, Footprints, Watch, Sparkles, Gem, Home, Sofa,
  ToyBrick, Dumbbell, BookOpen, Apple, PawPrint, Car,
  Package, Users, Award, Star,
  ShieldCheck, Truck, BadgeCheck, RefreshCw, Tag, Headphones, Lock, MapPin,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Smartphone, Laptop, Tv, Shirt, Footprints, Watch, Sparkles, Gem, Home, Sofa,
  ToyBrick, Dumbbell, BookOpen, Apple, PawPrint, Car,
  Package, Users, Award, Star,
  ShieldCheck, Truck, BadgeCheck, RefreshCw, Tag, Headphones, Lock, MapPin,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Package;
  return <Icon className={className} />;
}
