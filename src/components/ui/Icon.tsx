import {
	Award,
	Building2,
	Cpu,
	Facebook,
	GraduationCap,
	HeartHandshake,
	HeartPulse,
	Instagram,
	Leaf,
	Lightbulb,
	Linkedin,
	type LucideIcon,
	Medal,
	Sparkles,
	Star,
	Ticket,
	Trophy,
	Twitter,
	Users,
	Youtube,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
	award: Award,
	"building-2": Building2,
	cpu: Cpu,
	facebook: Facebook,
	"graduation-cap": GraduationCap,
	"heart-handshake": HeartHandshake,
	"heart-pulse": HeartPulse,
	instagram: Instagram,
	leaf: Leaf,
	lightbulb: Lightbulb,
	linkedin: Linkedin,
	medal: Medal,
	sparkles: Sparkles,
	star: Star,
	ticket: Ticket,
	trophy: Trophy,
	twitter: Twitter,
	users: Users,
	youtube: Youtube,
};

interface IconProps {
	name: string;
	className?: string;
}

/** Resolves an icon name coming from the data layer. */
export function Icon({ name, className }: IconProps) {
	const Component = icons[name] ?? Sparkles;
	return <Component className={className} aria-hidden="true" />;
}
