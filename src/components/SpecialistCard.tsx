import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Briefcase } from 'lucide-react';

interface SpecialistCardProps {
  slug: string;
  name: string;
  role: string;
  department: string | null;
  bio: string;
  experience_years: number;
  avatar: string | null;
}

export function SpecialistCard({
  slug,
  name,
  role,
  department,
  bio,
  experience_years,
  avatar,
}: SpecialistCardProps) {
  return (
    <Link href={`/specialists/${slug}`} className="group block card overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-100">
        {avatar ? (
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center">
            <span className="font-display text-6xl text-white/60 font-bold">
              {name.charAt(0)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="text-[10px] uppercase tracking-widest text-accent-300 font-semibold mb-1.5">
            {department || 'Specialist'}
          </div>
          <h3 className="font-display text-xl font-bold text-white mb-0.5">{name}</h3>
          <p className="text-sm text-brand-200">{role}</p>
        </div>
        <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-accent-500 transition-colors">
          <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-brand-600 line-clamp-2 mb-3">{bio}</p>
        <div className="flex items-center gap-1.5 text-xs text-brand-500">
          <Briefcase className="w-3.5 h-3.5" />
          <span>{experience_years}+ years experience</span>
        </div>
      </div>
    </Link>
  );
}
