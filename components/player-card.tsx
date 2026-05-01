'use client';

import { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { Heart, MoreVertical, Plus, Trash2, Share2, Zap } from 'lucide-react';

interface PlayerCardProps {
  playerName: string;
  artistName: string;
  monthlyListeners: number;
  velocityPercent: number;
  velocityData: Array<{ day: string; value: number }>;
  imageUrl?: string;
  category: 'Icon' | 'Mainstream' | 'Rising Star' | 'Indie' | 'Discovery';
  capPoints: number;
  isInLineup?: boolean;
  onAddToLineup?: () => void;
  onRemoveFromLineup?: () => void;
}

export function PlayerCard({
  playerName,
  artistName,
  monthlyListeners,
  velocityPercent,
  velocityData,
  imageUrl,
  category,
  capPoints,
  isInLineup = false,
  onAddToLineup,
  onRemoveFromLineup,
}: PlayerCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const formatListeners = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count.toString();
  };

  const trendColor = velocityPercent >= 0 ? '#00ff88' : '#ff3333';

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-dark rounded-xl overflow-hidden transition-all duration-300 cursor-pointer h-full flex flex-col ${
        isHovered ? 'scale-105 neon-glow' : ''
      }`}
    >
      {/* Profile Image Section */}
      <div className="relative w-full aspect-square bg-secondary/50 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={playerName}
            crossOrigin="anonymous"
            className="w-full h-full object-cover transition-transform duration-300"
            style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {playerName.charAt(0)}
              </div>
              <p className="text-xs text-muted-foreground">{artistName}</p>
            </div>
          </div>
        )}
        {/* Category Badge */}
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-black/60 backdrop-blur text-accent text-xs font-bold rounded uppercase">
            {category} ({capPoints})
          </span>
        </div>

        {/* Heart and Menu */}
        {isHovered && (
          <div className="absolute top-2 left-2 flex gap-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="p-2 bg-black/60 backdrop-blur rounded-full hover:bg-black/80 transition-colors"
            >
              <Heart
                size={18}
                className={isLiked ? 'fill-red-500 text-red-500' : 'text-foreground'}
              />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 bg-black/60 backdrop-blur rounded-full hover:bg-black/80 transition-colors"
              >
                <MoreVertical size={18} className="text-foreground" />
              </button>

              {/* Dropdown Menu */}
              {showMenu && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-background/95 backdrop-blur border border-border rounded-lg shadow-lg z-50">
                  {!isInLineup && (
                    <button
                      onClick={() => {
                        onAddToLineup?.();
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-primary/20 flex items-center gap-2 border-b border-border/50"
                    >
                      <Plus size={16} />
                      Add to Lineup
                    </button>
                  )}
                  {isInLineup && (
                    <button
                      onClick={() => {
                        onRemoveFromLineup?.();
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-red-500/20 flex items-center gap-2 border-b border-border/50"
                    >
                      <Trash2 size={16} />
                      Remove from Lineup
                    </button>
                  )}
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-primary/20 flex items-center gap-2 border-b border-border/50">
                    <Share2 size={16} />
                    Share
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-primary/20 flex items-center gap-2">
                    <Zap size={16} />
                    Find Similar Artists
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Artist Info */}
        <h3 className="text-sm font-bold text-foreground truncate mb-1">
          {playerName}
        </h3>
        <p className="text-xs text-muted-foreground truncate mb-3">
          {artistName}
        </p>

        {/* Monthly Listeners */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Monthly Listeners</p>
          <p className="text-lg font-bold text-primary">
            {formatListeners(monthlyListeners)}
          </p>
        </div>

        {/* Velocity Meter Section */}
        <div className="flex-1 flex flex-col justify-end">
          {/* Sparkline Chart */}
          <div className="h-12 mb-3 -mx-4 px-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={trendColor}
                  dot={false}
                  strokeWidth={2}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Growth Percent */}
          <div className="flex items-baseline gap-1">
            <span
              className="text-xl font-bold"
              style={{ color: trendColor }}
            >
              {velocityPercent >= 0 ? '+' : ''}{velocityPercent}%
            </span>
            <span className="text-xs text-muted-foreground">Weekly Growth</span>
          </div>
        </div>
      </div>
    </div>
  );
}
