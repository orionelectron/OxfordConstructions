import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { cn, statusColor } from '@/lib/utils';

interface ProjectCardProps {
  slug: string;
  title: string;
  summary: string;
  location: string;
  category: string;
  status: string;
  cover_image: string | null;
}

export function ProjectCard({
  slug,
  title,
  summary,
  location,
  category,
  status,
  cover_image,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group block card overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-100">
        {cover_image ? (
          <Image
            src={cover_image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-200 to-brand-300" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span
            className={cn(
              'px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border',
              statusColor(status)
            )}
          >
            {status}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-brand-900/80 backdrop-blur-sm text-white">
            {category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center group-hover:bg-accent-500 group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4 text-brand-900 group-hover:text-white" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-bold text-brand-900 group-hover:text-accent-600 transition-colors line-clamp-1 mb-2">
          {title}
        </h3>
        <p className="text-sm text-brand-600 line-clamp-2 mb-3">{summary}</p>
        <div className="flex items-center gap-1.5 text-xs text-brand-500">
          <MapPin className="w-3.5 h-3.5" />
          <span>{location}</span>
        </div>
      </div>
    </Link>
  );
}
