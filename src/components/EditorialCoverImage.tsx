import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getDiscoverImage } from '../utils/discoverImage';
import { isPostImageExpired } from '../utils/blog';

interface EditorialCoverImageProps {
  vacancy: VacancyRecord;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  priority?: boolean;
}

export function EditorialCoverImage({
  vacancy,
  className = '',
  aspectClass = 'aspect-[16/9]',
  showCaption = false,
  priority = false,
}: EditorialCoverImageProps) {
  const [failed, setFailed] = useState(false);

  if (isPostImageExpired(vacancy)) {
    return null;
  }

  const info = getDiscoverImage(vacancy);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-md bg-gradient-to-br from-[#EFECE6] via-[#E5E0D8] to-[#D6D0C4] border border-[#E5E0D8]`}
      >
        {!failed ? (
          <img
            src={info.src}
            alt={info.alt}
            width={info.width}
            height={info.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#44403C]">
            <BookOpen className="w-8 h-8 text-[#1E3A8A] mb-2" aria-hidden="true" />
            <span className="font-display text-sm sm:text-base font-bold text-[#1C1917] leading-snug line-clamp-2">
              {vacancy.shortTitle}
            </span>
          </div>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2 text-xs text-[#57534E] italic leading-relaxed">
          {info.caption}
        </figcaption>
      )}
    </figure>
  );
}
