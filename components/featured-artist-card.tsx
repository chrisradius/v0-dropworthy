'use client';

import { BarChart3, Plus, Music, Play } from 'lucide-react';

interface Track {
  id: number;
  name: string;
  duration: string;
}

interface FeaturedArtistCardProps {
  playerName: string;
  artistName: string;
  imageUrl: string;
  category: 'Icon' | 'Mainstream' | 'Rising Star' | 'Indie' | 'Discovery';
  capPoints: number;
  onViewAnalytics: () => void;
  onAddToRoster: () => void;
  onPlanTrack: (trackId: number) => void;
  tracks?: Track[];
}

export function FeaturedArtistCard({
  playerName,
  artistName,
  imageUrl,
  category,
  capPoints,
  onViewAnalytics,
  onAddToRoster,
  onPlanTrack,
  tracks = [],
}: FeaturedArtistCardProps) {
  return (
    <div className="glass-dark rounded-lg overflow-hidden hover-neon transition-all duration-300 mb-6">
      {/* Artist Section */}
      <div className="flex gap-4 p-4 border-b border-border">
        {/* Artist Image */}
        <div className="flex-shrink-0 w-28 h-28 rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={playerName}
            crossOrigin="anonymous"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Artist Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-bold text-foreground">{playerName}</h3>
                <p className="text-sm text-muted-foreground">{artistName}</p>
              </div>
              <span className="px-2 py-1 bg-black/60 backdrop-blur text-accent text-xs font-bold rounded uppercase">
                {category} ({capPoints})
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={onViewAnalytics}
              className="flex items-center gap-2 px-3 py-2 bg-border text-foreground rounded hover:bg-border/80 transition-colors text-sm font-semibold"
            >
              <BarChart3 size={16} />
              Analytics
            </button>
            <button
              onClick={onAddToRoster}
              className="flex items-center gap-2 px-3 py-2 bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-colors text-sm font-semibold"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Tracks Section */}
      {tracks.length > 0 && (
        <div className="p-4 h-72 overflow-y-auto flex flex-col">
          <p className="text-xs text-muted-foreground mb-3 font-semibold flex-shrink-0">TOP TRACKS</p>
          <div className="space-y-2 overflow-y-auto">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="flex items-center justify-between p-2 bg-background/20 rounded hover:bg-background/40 transition-colors"
              >
                <div className="flex items-center gap-2 flex-1">
                  <Music size={14} className="text-muted-foreground flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{track.name}</p>
                    <p className="text-xs text-muted-foreground">{track.duration}</p>
                  </div>
                </div>
                <button
                  onClick={() => onPlanTrack(track.id)}
                  className="flex items-center justify-center w-8 h-8 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors flex-shrink-0"
                  title="Play track"
                >
                  <Play size={16} fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
