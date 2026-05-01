'use client';

interface ArtistSearchResultProps {
  name: string;
  type: 'artist' | 'producer' | 'dj';
  genre: string;
  followers: number;
  imageUrl?: string;
  onSelect?: () => void;
}

export function ArtistSearchResult({
  name,
  type,
  genre,
  followers,
  imageUrl,
  onSelect,
}: ArtistSearchResultProps) {
  return (
    <div
      onClick={onSelect}
      className="glass-dark p-4 rounded-lg hover-neon cursor-pointer transition-all"
    >
      <div className="flex gap-3 items-center">
        {imageUrl && (
          <div
            className="w-12 h-12 rounded-lg flex-shrink-0 bg-secondary"
            style={{
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-foreground truncate">{name}</h3>
            <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs rounded uppercase tracking-wider flex-shrink-0">
              {type}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{genre}</p>
          <p className="text-xs text-primary mt-1">{followers.toLocaleString()} followers</p>
        </div>
      </div>
    </div>
  );
}
