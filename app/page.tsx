'use client';

import { useState } from 'react';
import { LeagueHeader } from '@/components/league-header';
import { PlayerCard } from '@/components/player-card';
import { VelocityMeter } from '@/components/velocity-meter';
import { SearchInput } from '@/components/search-input';
import { RosterGrid, RosterSlot } from '@/components/roster-grid';
import { ArtistSearchResult } from '@/components/artist-search-result';
import { FeaturedArtistCard } from '@/components/featured-artist-card';
import { NavigationMenu } from '@/components/navigation-menu';
import { ScheduledDropCard } from '@/components/scheduled-drop-card';

interface Artist {
  id: number;
  playerName: string;
  artistName: string;
  monthlyListeners: number;
  velocityPercent: number;
  role: 'artist' | 'producer' | 'dj';
  velocityData: Array<{ day: string; value: number }>;
  imageUrl?: string;
  capPoints: number;
}

// Mock data for available artists
const availableArtists: Artist[] = [
  {
    id: 1,
    playerName: 'Luna Echo',
    artistName: 'Synthwave Dreams',
    monthlyListeners: 85000000,
    velocityPercent: 24.5,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    capPoints: 40,
    velocityData: [
      { day: 'Mon', value: 72 },
      { day: 'Tue', value: 78 },
      { day: 'Wed', value: 81 },
      { day: 'Thu', value: 88 },
      { day: 'Fri', value: 92 },
      { day: 'Sat', value: 95 },
      { day: 'Sun', value: 98 },
    ],
  },
  {
    id: 2,
    playerName: 'Cipher Beats',
    artistName: 'Digital Pulse',
    monthlyListeners: 28000000,
    velocityPercent: 18.3,
    role: 'producer',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    capPoints: 30,
    velocityData: [
      { day: 'Mon', value: 55 },
      { day: 'Tue', value: 60 },
      { day: 'Wed', value: 65 },
      { day: 'Thu', value: 70 },
      { day: 'Fri', value: 76 },
      { day: 'Sat', value: 82 },
      { day: 'Sun', value: 85 },
    ],
  },
  {
    id: 3,
    playerName: 'Neon Dragon',
    artistName: 'Cybernetic Sounds',
    monthlyListeners: 5200000,
    velocityPercent: 12.7,
    role: 'dj',
    imageUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop',
    capPoints: 15,
    velocityData: [
      { day: 'Mon', value: 58 },
      { day: 'Tue', value: 62 },
      { day: 'Wed', value: 68 },
      { day: 'Thu', value: 72 },
      { day: 'Fri', value: 78 },
      { day: 'Sat', value: 85 },
      { day: 'Sun', value: 88 },
    ],
  },
  {
    id: 4,
    playerName: 'Vapor Wave',
    artistName: 'Nostalgic Vibes',
    monthlyListeners: 850000,
    velocityPercent: 15.2,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop',
    capPoints: 10,
    velocityData: [
      { day: 'Mon', value: 55 },
      { day: 'Tue', value: 60 },
      { day: 'Wed', value: 65 },
      { day: 'Thu', value: 70 },
      { day: 'Fri', value: 76 },
      { day: 'Sat', value: 82 },
      { day: 'Sun', value: 85 },
    ],
  },
  {
    id: 5,
    playerName: 'Sonic Rush',
    artistName: 'Electric Energy',
    monthlyListeners: 75000,
    velocityPercent: 9.8,
    role: 'producer',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=400&fit=crop',
    capPoints: 5,
    velocityData: [
      { day: 'Mon', value: 50 },
      { day: 'Tue', value: 53 },
      { day: 'Wed', value: 58 },
      { day: 'Thu', value: 62 },
      { day: 'Fri', value: 68 },
      { day: 'Sat', value: 75 },
      { day: 'Sun', value: 78 },
    ],
  },
];

// Bench roster artists
const benchArtists: Artist[] = [
  {
    id: 6,
    playerName: 'Chrome Soul',
    artistName: 'Future Sound',
    monthlyListeners: 12500000,
    velocityPercent: 21.4,
    role: 'producer',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    capPoints: 30,
    velocityData: [
      { day: 'Mon', value: 62 },
      { day: 'Tue', value: 68 },
      { day: 'Wed', value: 73 },
      { day: 'Thu', value: 79 },
      { day: 'Fri', value: 85 },
      { day: 'Sat', value: 90 },
      { day: 'Sun', value: 95 },
    ],
  },
  {
    id: 7,
    playerName: 'Pixel Storm',
    artistName: '8-Bit Thunder',
    monthlyListeners: 3800000,
    velocityPercent: 16.8,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    capPoints: 20,
    velocityData: [
      { day: 'Mon', value: 54 },
      { day: 'Tue', value: 59 },
      { day: 'Wed', value: 64 },
      { day: 'Thu', value: 70 },
      { day: 'Fri', value: 75 },
      { day: 'Sat', value: 82 },
      { day: 'Sun', value: 88 },
    ],
  },
  {
    id: 8,
    playerName: 'Glass Heart',
    artistName: 'Ambient Whispers',
    monthlyListeners: 650000,
    velocityPercent: 11.3,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop',
    capPoints: 10,
    velocityData: [
      { day: 'Mon', value: 48 },
      { day: 'Tue', value: 52 },
      { day: 'Wed', value: 56 },
      { day: 'Thu', value: 61 },
      { day: 'Fri', value: 66 },
      { day: 'Sat', value: 72 },
      { day: 'Sun', value: 78 },
    ],
  },
  {
    id: 9,
    playerName: 'Neon Nights',
    artistName: 'Late Night Loops',
    monthlyListeners: 280000,
    velocityPercent: 8.5,
    role: 'dj',
    imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop',
    capPoints: 5,
    velocityData: [
      { day: 'Mon', value: 44 },
      { day: 'Tue', value: 48 },
      { day: 'Wed', value: 52 },
      { day: 'Thu', value: 57 },
      { day: 'Fri', value: 62 },
      { day: 'Sat', value: 68 },
      { day: 'Sun', value: 73 },
    ],
  },
  {
    id: 10,
    playerName: 'Cosmic Pulse',
    artistName: 'Universal Frequencies',
    monthlyListeners: 45000,
    velocityPercent: 5.2,
    role: 'producer',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=400&fit=crop',
    capPoints: 5,
    velocityData: [
      { day: 'Mon', value: 40 },
      { day: 'Tue', value: 43 },
      { day: 'Wed', value: 46 },
      { day: 'Thu', value: 50 },
      { day: 'Fri', value: 54 },
      { day: 'Sat', value: 59 },
      { day: 'Sun', value: 64 },
    ],
  },
  {
    id: 11,
    playerName: 'Echo Ridge',
    artistName: 'Mountain Sounds',
    monthlyListeners: 2800000,
    velocityPercent: 14.2,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop',
    capPoints: 15,
    velocityData: [
      { day: 'Mon', value: 46 },
      { day: 'Tue', value: 50 },
      { day: 'Wed', value: 54 },
      { day: 'Thu', value: 59 },
      { day: 'Fri', value: 64 },
      { day: 'Sat', value: 70 },
      { day: 'Sun', value: 76 },
    ],
  },
  {
    id: 12,
    playerName: 'Velvet Sonic',
    artistName: 'Smooth Waves',
    monthlyListeners: 420000,
    velocityPercent: 9.7,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop',
    capPoints: 10,
    velocityData: [
      { day: 'Mon', value: 46 },
      { day: 'Tue', value: 50 },
      { day: 'Wed', value: 54 },
      { day: 'Thu', value: 59 },
      { day: 'Fri', value: 64 },
      { day: 'Sat', value: 70 },
      { day: 'Sun', value: 76 },
    ],
  },
  {
    id: 13,
    playerName: 'Neon Pulse',
    artistName: 'Electric Visions',
    monthlyListeners: 380000,
    velocityPercent: 7.3,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    capPoints: 10,
    velocityData: [
      { day: 'Mon', value: 42 },
      { day: 'Tue', value: 45 },
      { day: 'Wed', value: 49 },
      { day: 'Thu', value: 53 },
      { day: 'Fri', value: 58 },
      { day: 'Sat', value: 64 },
      { day: 'Sun', value: 70 },
    ],
  },
  {
    id: 14,
    playerName: 'Lunar Echo',
    artistName: 'Midnight Melodies',
    monthlyListeners: 156000,
    velocityPercent: 6.1,
    role: 'artist',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    capPoints: 5,
    velocityData: [
      { day: 'Mon', value: 38 },
      { day: 'Tue', value: 40 },
      { day: 'Wed', value: 43 },
      { day: 'Thu', value: 46 },
      { day: 'Fri', value: 50 },
      { day: 'Sat', value: 55 },
      { day: 'Sun', value: 60 },
    ],
  },
];

const rosterSlots: RosterSlot[] = [
  { id: 1, category: 'Icon', restriction: '>50M Listeners', color: 'from-accent to-primary', capPoints: 40 },
  { id: 2, category: 'Mainstream', restriction: '10M - 50M', color: 'from-primary to-accent', capPoints: 30 },
  { id: 3, category: 'Rising Star', restriction: '1M - 10M', color: 'from-accent to-purple-500', capPoints: 15 },
  { id: 4, category: 'Indie', restriction: '100K - 1M', color: 'from-purple-500 to-accent', capPoints: 10 },
  { id: 5, category: 'Discovery', restriction: '<100K Listeners', color: 'from-muted to-primary', capPoints: 5 },
];

// Mock velocity chart data
const velocityData = [
  { month: 'Jan', value: 65 },
  { month: 'Feb', value: 72 },
  { month: 'Mar', value: 68 },
  { month: 'Apr', value: 78 },
  { month: 'May', value: 85 },
  { month: 'Jun', value: 92 },
];

// Mock search results
const mockSearchResults = [
  {
    id: 101,
    name: 'Aurora Blue',
    type: 'artist' as const,
    genre: 'Synthwave',
    followers: 156200,
  },
  {
    id: 102,
    name: 'Digital Phantom',
    type: 'producer' as const,
    genre: 'Glitch Hop',
    followers: 89400,
  },
  {
    id: 103,
    name: 'Cosmic Vibes',
    type: 'dj' as const,
    genre: 'House Mix',
    followers: 234500,
  },
];

// Helper to determine slot index based on monthly listeners
function getSlotIndexByListeners(listeners: number): number {
  if (listeners >= 50000000) return 0; // Icon
  if (listeners >= 10000000) return 1; // Mainstream
  if (listeners >= 1000000) return 2; // Rising Star
  if (listeners >= 100000) return 3; // Indie
  return 4; // Discovery
}

export default function Page() {
  const [leagueView, setLeagueView] = useState<'results' | 'velocity'>('results');

  const leagueTeams = [
    { rank: 1, name: 'Thunder Collective', score: 2850, trend: 'up', isUserTeam: false },
    { rank: 2, name: 'Sonic Dynasty', score: 2720, trend: 'up', isUserTeam: false },
    { rank: 3, name: 'Sonic Collective', score: 2580, trend: 'down', isUserTeam: true },
    { rank: 4, name: 'Echo Masters', score: 2465, trend: 'up', isUserTeam: false },
    { rank: 5, name: 'Pulse Alliance', score: 2310, trend: 'stable', isUserTeam: false },
    { rank: 6, name: 'Velocity Crew', score: 2185, trend: 'down', isUserTeam: false },
    { rank: 7, name: 'Harmony Collective', score: 2045, trend: 'up', isUserTeam: false },
    { rank: 8, name: 'Digital Prophets', score: 1920, trend: 'stable', isUserTeam: false },
  ];
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [roster, setRoster] = useState<(Artist | null)[]>([
    { ...availableArtists[0] }, // Icon - Luna Echo (85M)
    { ...availableArtists[1] }, // Mainstream - Cipher Beats (28M)
    { ...availableArtists[2] }, // Rising Star - Neon Dragon (5.2M)
    { ...availableArtists[3] }, // Indie - Vapor Wave (850K)
    { ...availableArtists[4] }, // Discovery - Sonic Rush (75K)
  ]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowSearchResults(query.length > 0);
  };

  const handleAddArtist = (artistId: number) => {
    const artist = availableArtists.find(a => a.id === artistId);
    if (artist) {
      const slotIndex = getSlotIndexByListeners(artist.monthlyListeners);
      // For Icon slot, user picks one and only one
      if (slotIndex === 0) {
        setRoster(prev => [artist, ...prev.slice(1)]);
      } else {
        // For other slots, add if empty
        setRoster(prev => {
          const newRoster = [...prev];
          if (!newRoster[slotIndex]) {
            newRoster[slotIndex] = artist;
          }
          return newRoster;
        });
      }
      setSearchQuery('');
      setShowSearchResults(false);
    }
  };

  const filteredSearchResults = availableArtists.filter(
    (artist) => !roster.includes(artist)
  );

  const capPointsTotal = roster.reduce((sum, artist) => {
    return sum + (artist?.capPoints || 0);
  }, 0);

  const rosterChildren = roster.map((artist, index) => {
    let category: 'Icon' | 'Mainstream' | 'Rising Star' | 'Indie' | 'Discovery' = 'Discovery';
    if (artist) {
      if (artist.monthlyListeners >= 50000000) category = 'Icon';
      else if (artist.monthlyListeners >= 10000000) category = 'Mainstream';
      else if (artist.monthlyListeners >= 1000000) category = 'Rising Star';
      else if (artist.monthlyListeners >= 100000) category = 'Indie';
      else category = 'Discovery';

      return (
        <PlayerCard
          key={artist.id}
          playerName={artist.playerName}
          artistName={artist.artistName}
          monthlyListeners={artist.monthlyListeners}
          velocityPercent={artist.velocityPercent}
          velocityData={artist.velocityData}
          imageUrl={artist.imageUrl}
          category={category}
          capPoints={artist.capPoints}
        />
      );
    }
    return null;
  });

  const benchChildren = benchArtists.map((artist) => {
    let category: 'Icon' | 'Mainstream' | 'Rising Star' | 'Indie' | 'Discovery' = 'Discovery';
    if (artist.monthlyListeners >= 50000000) category = 'Icon';
    else if (artist.monthlyListeners >= 10000000) category = 'Mainstream';
    else if (artist.monthlyListeners >= 1000000) category = 'Rising Star';
    else if (artist.monthlyListeners >= 100000) category = 'Indie';
    else category = 'Discovery';

    return (
      <div key={artist.id} className="flex-shrink-0 w-56">
        <PlayerCard
          playerName={artist.playerName}
          artistName={artist.artistName}
          monthlyListeners={artist.monthlyListeners}
          velocityPercent={artist.velocityPercent}
          velocityData={artist.velocityData}
          imageUrl={artist.imageUrl}
          category={category}
          capPoints={artist.capPoints}
        />
      </div>
    );
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Main content */}
      <div className="px-4 py-8 md:px-8 md:py-12 max-w-7xl mx-auto">
        {/* Header */}
        <LeagueHeader
          leagueName="Dropworthy"
          season={2025}
          userRank={3}
          userTeamName="Sonic Collective"
        />

        {/* Search and Stats Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <SearchInput onSearch={handleSearch} />
            
            {/* Search Results */}
            {showSearchResults && filteredSearchResults.length > 0 && (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredSearchResults.map((artist) => (
                  <div
                    key={artist.id}
                    onClick={() => handleAddArtist(artist.id)}
                  >
                    <ArtistSearchResult
                      name={artist.artistName}
                      type={artist.role}
                      genre="Electronic"
                      followers={artist.monthlyListeners}
                      onSelect={() => handleAddArtist(artist.id)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Featured Artist Card */}
            {!showSearchResults && benchArtists.length > 0 && (() => {
              const featured = benchArtists[0];
              let category: 'Icon' | 'Mainstream' | 'Rising Star' | 'Indie' | 'Discovery' = 'Discovery';
              if (featured.monthlyListeners >= 50000000) category = 'Icon';
              else if (featured.monthlyListeners >= 10000000) category = 'Mainstream';
              else if (featured.monthlyListeners >= 1000000) category = 'Rising Star';
              else if (featured.monthlyListeners >= 100000) category = 'Indie';
              else category = 'Discovery';

              return (
                <FeaturedArtistCard
                  playerName={featured.playerName}
                  artistName={featured.artistName}
                  imageUrl={featured.imageUrl || ''}
                  category={category}
                  capPoints={featured.capPoints}
                  onViewAnalytics={() => console.log('Viewing analytics for:', featured.artistName)}
                  onAddToRoster={() => handleAddArtist(featured.id)}
                  onPlanTrack={(trackId) => console.log('Planning track:', trackId)}
                  tracks={[
                    { id: 1, name: 'Horizon Dreams', duration: '3:45' },
                    { id: 2, name: 'Neon Nights', duration: '4:12' },
                    { id: 3, name: 'Electric Pulse', duration: '3:28' },
                    { id: 4, name: 'Cosmic Waves', duration: '4:55' },
                    { id: 5, name: 'Digital Flow', duration: '3:18' },
                  ]}
                />
              );
            })()}
          </div>

          {/* Firestarter League Stats */}
          <div className="glass-dark p-6 rounded-lg h-fit hover-neon transition-all duration-300">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-foreground mb-2">Firestarter League</h3>
              <p className="text-xs text-accent font-semibold">Season Closes May 31, 2026</p>
            </div>

            {/* Toggle Buttons */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setLeagueView('results')}
                className={`flex-1 py-2 px-3 rounded text-sm font-semibold transition-all ${
                  leagueView === 'results'
                    ? 'bg-primary text-background'
                    : 'bg-background/40 text-foreground hover:bg-background/60'
                }`}
              >
                League Results
              </button>
              <button
                onClick={() => setLeagueView('velocity')}
                className={`flex-1 py-2 px-3 rounded text-sm font-semibold transition-all ${
                  leagueView === 'velocity'
                    ? 'bg-primary text-background'
                    : 'bg-background/40 text-foreground hover:bg-background/60'
                }`}
              >
                League Velocity
              </button>
            </div>

            {leagueView === 'results' ? (
              <div className="space-y-1.5">
                {leagueTeams.map((team) => (
                  <div
                    key={team.rank}
                    className={`flex items-center justify-between p-1.5 rounded transition-colors ${
                      team.isUserTeam
                        ? 'bg-primary/20 border border-primary'
                        : 'bg-background/20 hover:bg-background/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-lg font-bold w-6 ${team.isUserTeam ? 'text-primary' : 'text-muted-foreground'}`}>
                        {team.rank}
                      </span>
                      <span className={`text-sm font-semibold ${team.isUserTeam ? 'text-primary' : 'text-foreground'}`}>
                        {team.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-accent">{team.score}</span>
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded ${
                          team.trend === 'up'
                            ? 'bg-green-500/20 text-green-400'
                            : team.trend === 'down'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {team.trend === 'up' ? '↑' : team.trend === 'down' ? '↓' : '→'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <VelocityMeter
                  currentVelocity={92}
                  data={velocityData}
                  trend="up"
                />
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">SEASON STATS</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avg Velocity</span>
                      <span className="text-primary font-semibold">78k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Artists</span>
                      <span className="text-accent font-semibold">243</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Active Lineup */}
        <RosterGrid
          title="Active Lineup"
          subtitle="Your scouted artists performing at peak velocity"
          slots={rosterSlots}
          children={rosterChildren}
          capPointsTotal={capPointsTotal}
        />

        {/* Suggested Artists */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Suggested artists for you</h2>
            <p className="text-sm text-muted-foreground">Emerging talent with breakthrough potential</p>
          </div>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-min">
              {benchChildren}
            </div>
          </div>
        </div>

        {/* Friday's Scheduled Drops */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Friday's Scheduled Drops</h2>
            <p className="text-sm text-muted-foreground">Upcoming releases from top artists</p>
          </div>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-min">
              <ScheduledDropCard
                trackName="Horizon Dreams"
                imageUrl="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
                likedByCount={125420}
              />
              <ScheduledDropCard
                trackName="Neon Nights"
                imageUrl="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop"
                likedByCount={98750}
              />
              <ScheduledDropCard
                trackName="Electric Pulse"
                imageUrl="https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop"
                likedByCount={76340}
              />
              <ScheduledDropCard
                trackName="Cosmic Waves"
                imageUrl="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=300&fit=crop"
                likedByCount={143820}
              />
              <ScheduledDropCard
                trackName="Digital Flow"
                imageUrl="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&h=300&fit=crop"
                likedByCount={52100}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            Scout responsibly. Dropworthy &mdash; The Future of Music Discovery.
          </p>
        </div>
      </div>
    </div>
  );
}
