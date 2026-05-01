'use client';

import { Heart } from 'lucide-react';
import { useState } from 'react';

interface ScheduledDropCardProps {
  trackName: string;
  imageUrl: string;
  likedByCount: number;
  isLiked?: boolean;
  onLike?: () => void;
}

export function ScheduledDropCard({
  trackName,
  imageUrl,
  likedByCount,
  isLiked = false,
  onLike,
}: ScheduledDropCardProps) {
  const [liked, setLiked] = useState(isLiked);

  const handleLike = () => {
    setLiked(!liked);
    onLike?.();
  };

  return (
    <div className="flex-shrink-0 w-48">
      <div className="glass-dark rounded-lg overflow-hidden hover-neon transition-all duration-300 group cursor-pointer">
        <div className="relative aspect-square overflow-hidden bg-secondary/50">
          <img
            src={imageUrl}
            alt={trackName}
            crossOrigin="anonymous"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Like Button */}
          <button
            onClick={handleLike}
            className="absolute bottom-2 right-2 p-2 bg-black/60 backdrop-blur rounded-full hover:bg-black/80 transition-colors"
          >
            <Heart
              size={18}
              className={liked ? 'fill-red-500 text-red-500' : 'text-foreground'}
            />
          </button>
        </div>

        {/* Card Content */}
        <div className="p-3">
          <h3 className="text-sm font-semibold text-foreground truncate mb-1">
            {trackName}
          </h3>
          <p className="text-xs text-muted-foreground">
            Liked by {likedByCount.toLocaleString()} listeners
          </p>
        </div>
      </div>
    </div>
  );
}
