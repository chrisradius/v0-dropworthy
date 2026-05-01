'use client';

import { useState } from 'react';
import { LeagueHeader } from '@/components/league-header';
import { Search, ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';

interface ArtistData {
  id: number;
  name: string;
  image: string;
  rank: number;
  genreRank: number;
  percentInLineup: number;
  monthlyListeners: number;
  lastMonthGrowth: number;
  lastYearGrowth: number;
  nextDrop: string;
  lastYearCapAvg: number;
  currentCap: number;
}

const artistsData: ArtistData[] = [
  {
    id: 1,
    name: 'Luna Echo',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=40&h=40&fit=crop',
    rank: 1,
    genreRank: 3,
    percentInLineup: 84.2,
    monthlyListeners: 85000000,
    lastMonthGrowth: 12.5,
    lastYearGrowth: 45.2,
    nextDrop: 'May 15, 2026',
    lastYearCapAvg: 45000,
    currentCap: 52000,
  },
  {
    id: 2,
    name: 'Cipher Beats',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=40&h=40&fit=crop',
    rank: 2,
    genreRank: 1,
    percentInLineup: 72.8,
    monthlyListeners: 28000000,
    lastMonthGrowth: 8.3,
    lastYearGrowth: 32.1,
    nextDrop: 'May 22, 2026',
    lastYearCapAvg: 38000,
    currentCap: 42000,
  },
  {
    id: 3,
    name: 'Neon Dragon',
    image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=40&h=40&fit=crop',
    rank: 3,
    genreRank: 5,
    percentInLineup: 61.5,
    monthlyListeners: 5200000,
    lastMonthGrowth: 5.7,
    lastYearGrowth: 28.9,
    nextDrop: 'June 1, 2026',
    lastYearCapAvg: 28000,
    currentCap: 32000,
  },
  {
    id: 4,
    name: 'Vapor Wave',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=40&h=40&fit=crop',
    rank: 4,
    genreRank: 2,
    percentInLineup: 55.3,
    monthlyListeners: 850000,
    lastMonthGrowth: 15.2,
    lastYearGrowth: 52.4,
    nextDrop: 'May 28, 2026',
    lastYearCapAvg: 22000,
    currentCap: 26000,
  },
  {
    id: 5,
    name: 'Sonic Rush',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=40&h=40&fit=crop',
    rank: 5,
    genreRank: 8,
    percentInLineup: 38.9,
    monthlyListeners: 75000,
    lastMonthGrowth: 22.1,
    lastYearGrowth: 67.3,
    nextDrop: 'June 5, 2026',
    lastYearCapAvg: 15000,
    currentCap: 19000,
  },
  {
    id: 6,
    name: 'Echo Ridge',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=40&h=40&fit=crop',
    rank: 6,
    genreRank: 4,
    percentInLineup: 42.1,
    monthlyListeners: 2800000,
    lastMonthGrowth: 9.8,
    lastYearGrowth: 38.6,
    nextDrop: 'June 8, 2026',
    lastYearCapAvg: 25000,
    currentCap: 29000,
  },
  {
    id: 7,
    name: 'Velvet Sonic',
    image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=40&h=40&fit=crop',
    rank: 7,
    genreRank: 6,
    percentInLineup: 35.7,
    monthlyListeners: 420000,
    lastMonthGrowth: 6.3,
    lastYearGrowth: 31.2,
    nextDrop: 'June 12, 2026',
    lastYearCapAvg: 18000,
    currentCap: 21000,
  },
  {
    id: 8,
    name: 'Neon Pulse',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=40&h=40&fit=crop',
    rank: 8,
    genreRank: 7,
    percentInLineup: 28.4,
    monthlyListeners: 380000,
    lastMonthGrowth: 18.9,
    lastYearGrowth: 71.5,
    nextDrop: 'June 15, 2026',
    lastYearCapAvg: 16000,
    currentCap: 20000,
  },
];

export default function ArtistAnalysisPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [activeTab, setActiveTab] = useState<'standard' | 'velocity'>('standard');

  const filteredArtists = artistsData.filter((artist) =>
    artist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const GrowthIndicator = ({ value }: { value: number }) => (
    <div className="flex items-center gap-1">
      {value > 0 ? (
        <TrendingUp size={16} className="text-green-400" />
      ) : (
        <TrendingDown size={16} className="text-red-400" />
      )}
      <span className={value > 0 ? 'text-green-400' : 'text-red-400'}>
        {value > 0 ? '+' : ''}{value.toFixed(1)}%
      </span>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <LeagueHeader leagueName="Firestarter League" season={2026} />

      <div className="px-4 py-8 md:px-8 md:py-12 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Artist Analysis</h1>
          <p className="text-sm text-muted-foreground">
            Comprehensive analytics based on standard scoring settings
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-border mb-6">
          <button
            onClick={() => setActiveTab('standard')}
            className={`pb-4 text-sm font-semibold transition-colors ${
              activeTab === 'standard'
                ? 'text-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
            }`}
          >
            Standard
          </button>
          <button
            onClick={() => setActiveTab('velocity')}
            className={`pb-4 text-sm font-semibold transition-colors ${
              activeTab === 'velocity'
                ? 'text-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
            }`}
          >
            Velocity Cap
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search
              size={20}
              className="absolute left-3 top-3 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background/40 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 bg-background/40 border border-border rounded-lg text-foreground hover:bg-background/60 transition-colors">
              {filterType}
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="glass-dark rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Artist
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Genre Rank
                  </th>
                  {activeTab === 'standard' ? (
                    <>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        % In Lineup
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Monthly Listeners
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Last Month Growth
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Last Year Growth
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                        Next Scheduled Drop
                      </th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Last Year Cap $ Avg
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Current Cap $
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredArtists.map((artist, index) => (
                  <tr
                    key={artist.id}
                    className={`border-b border-border/50 hover:bg-background/40 transition-colors ${
                      index % 2 === 0 ? 'bg-background/20' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <span className="font-semibold text-foreground">
                          {artist.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-foreground font-semibold">
                      {artist.rank}
                    </td>
                    <td className="px-6 py-4 text-center text-foreground">
                      {artist.genreRank}
                    </td>
                    {activeTab === 'standard' ? (
                      <>
                        <td className="px-6 py-4 text-center text-accent font-semibold">
                          {artist.percentInLineup.toFixed(1)}%
                        </td>
                        <td className="px-6 py-4 text-center text-foreground">
                          {formatNumber(artist.monthlyListeners)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <GrowthIndicator value={artist.lastMonthGrowth} />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <GrowthIndicator value={artist.lastYearGrowth} />
                        </td>
                        <td className="px-6 py-4 text-foreground">
                          {artist.nextDrop}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 text-center text-foreground font-semibold">
                          ${artist.lastYearCapAvg.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-center text-accent font-semibold">
                          ${artist.currentCap.toLocaleString()}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
