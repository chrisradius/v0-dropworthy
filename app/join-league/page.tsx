'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Zap, X, Lock, Globe, Trophy } from 'lucide-react';
import { NavigationMenu } from '@/components/navigation-menu';
import { UserProfile } from '@/components/user-profile';

interface League {
  id: number;
  name: string;
  genre: string;
  velocityCap: number;
  hasDraft: boolean;
  draftDate?: string;
  draftTime?: string;
  type: 'private' | 'public' | 'prize';
}

const privateLeaguesInvited: League[] = [
  {
    id: 1,
    name: 'Electronic Titans',
    genre: 'All',
    velocityCap: 100,
    hasDraft: false,
    type: 'private',
  },
  {
    id: 2,
    name: 'Indie Underground',
    genre: 'All',
    velocityCap: 150,
    hasDraft: true,
    draftDate: 'May 10, 2026',
    draftTime: '7:00 PM EST',
    type: 'private',
  },
  {
    id: 3,
    name: 'Synthwave Society',
    genre: 'All',
    velocityCap: 120,
    hasDraft: false,
    type: 'private',
  },
];

const publicLeagues: League[] = [
  {
    id: 4,
    name: 'Global Music League',
    genre: 'All',
    velocityCap: 100,
    hasDraft: true,
    draftDate: 'May 15, 2026',
    draftTime: '8:00 PM EST',
    type: 'public',
  },
  {
    id: 5,
    name: 'Rising Stars',
    genre: 'All',
    velocityCap: 80,
    hasDraft: false,
    type: 'public',
  },
];

const prizeLeagues: League[] = [
  {
    id: 6,
    name: 'Championship Clash',
    genre: 'All',
    velocityCap: 200,
    hasDraft: true,
    draftDate: 'May 20, 2026',
    draftTime: '6:00 PM EST',
    type: 'prize',
  },
  {
    id: 7,
    name: 'Elite Scouting Pro',
    genre: 'All',
    velocityCap: 150,
    hasDraft: true,
    draftDate: 'May 25, 2026',
    draftTime: '9:00 PM EST',
    type: 'prize',
  },
];

const leagueNews = [
  {
    title: 'Underground Rising: The New Wave of AI-Generated Artists',
    description: 'Emerging synthetic artists are changing the landscape. Who will be your breakout pick?',
  },
  {
    title: 'Chart Momentum Analysis: Top 10 Trending Artists This Week',
    description: 'Track velocity is spiking in the indie electronic scene. Strategic picks for Q2 ahead.',
  },
  {
    title: 'Viral Moments: Artists with Explosive Growth Potential',
    description: 'Data-driven deep dive into the artists gaining the most streams across platforms.',
  },
  {
    title: 'The Meta Game: Advanced Scouting Techniques in Music Leagues',
    description: 'Learn from championship-winning team managers about their selection strategies.',
  },
];

const activeLeagues = [
  {
    name: 'Electronic Titans',
    type: 'Head-to-Head',
    season: 'Season 2026',
    rank: 3,
    record: '12-3',
  },
];

export default function JoinLeaguePage() {
  const [selectedNews, setSelectedNews] = useState(0);
  const [joinStep, setJoinStep] = useState<'main' | 'selectType' | 'selectLeague' | null>(null);
  const [selectedLeagueType, setSelectedLeagueType] = useState<'private' | 'public' | 'prize' | null>(null);
  const [selectedLeague, setSelectedLeague] = useState<League | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showCreateLeagueModal, setShowCreateLeagueModal] = useState(false);
  const [createLeagueForm, setCreateLeagueForm] = useState({
    name: '',
    genres: ['All'],
    hasDraft: false,
    draftDate: '',
    draftTime: '',
  });

  const genreOptions = ['All', 'Electronic', 'Hip-Hop', 'Indie', 'Pop', 'Rock', 'R&B', 'Jazz'];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass-dark px-6 py-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <NavigationMenu />
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dw_logo-Do2qLmooCB7Ma2h3wtpy2JmTvUlQDx.png" alt="Dropworthy" className="h-32 w-auto" />
          </div>
          <UserProfile />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-8 md:px-8 md:py-12 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Fantasy Music Scouting 2026</h2>
          <p className="text-xl text-muted-foreground mb-4">
            Welcome to the best place to build your dream artist roster.
          </p>
          <p className="text-foreground mb-2">
            Get a league or team and challenge your friends to play. New to fantasy music? Need a Refresher?{' '}
            <a href="#" className="text-accent font-semibold hover:text-primary transition-colors">
              Learn more
            </a>
          </p>
        </div>

        {/* League Selection Modal/Section */}
        {joinStep === 'selectType' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-dark rounded-lg border border-border max-w-2xl w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Select League Type</h2>
                <button
                  onClick={() => setJoinStep(null)}
                  className="p-2 hover:bg-background/40 rounded-lg transition-colors"
                >
                  <X size={24} className="text-muted-foreground" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setSelectedLeagueType('private');
                    setJoinStep('selectLeague');
                  }}
                  className="p-6 rounded-lg border-2 border-border hover:border-accent hover:bg-accent/10 transition-all text-left"
                >
                  <Lock size={28} className="text-accent mb-3" />
                  <h3 className="font-bold text-foreground mb-2">Private League</h3>
                  <p className="text-sm text-muted-foreground">Join leagues you've been invited to</p>
                </button>

                <button
                  onClick={() => {
                    setSelectedLeagueType('public');
                    setJoinStep('selectLeague');
                  }}
                  className="p-6 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/10 transition-all text-left"
                >
                  <Globe size={28} className="text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">Free Public League</h3>
                  <p className="text-sm text-muted-foreground">Compete with fans worldwide</p>
                </button>

                <button
                  onClick={() => {
                    setSelectedLeagueType('prize');
                    setJoinStep('selectLeague');
                  }}
                  className="p-6 rounded-lg border-2 border-border hover:border-green-500 hover:bg-green-500/10 transition-all text-left"
                >
                  <Trophy size={28} className="text-green-500 mb-3" />
                  <h3 className="font-bold text-foreground mb-2">Public Prize League</h3>
                  <p className="text-sm text-muted-foreground">Compete for prizes and glory</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* League Selection */}
        {joinStep === 'selectLeague' && selectedLeagueType && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-dark rounded-lg border border-border max-w-2xl w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Select {selectedLeagueType === 'private' ? 'Private' : selectedLeagueType === 'public' ? 'Public' : 'Prize'} League
                </h2>
                <button
                  onClick={() => {
                    setJoinStep(null);
                    setSelectedLeagueType(null);
                  }}
                  className="p-2 hover:bg-background/40 rounded-lg transition-colors"
                >
                  <X size={24} className="text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-3">
                {(selectedLeagueType === 'private'
                  ? privateLeaguesInvited
                  : selectedLeagueType === 'public'
                  ? publicLeagues
                  : prizeLeagues
                ).map((league) => (
                  <button
                    key={league.id}
                    onClick={() => {
                      setSelectedLeague(league);
                      setShowModal(true);
                    }}
                    className="w-full p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/10 transition-all text-left"
                  >
                    <h3 className="font-bold text-foreground mb-1">{league.name}</h3>
                    <p className="text-sm text-muted-foreground">Velocity Cap: {league.velocityCap}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* League Details Modal */}
        {showModal && selectedLeague && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-dark rounded-lg border border-border max-w-md w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">{selectedLeague.name}</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-background/40 rounded-lg transition-colors"
                >
                  <X size={24} className="text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center p-3 bg-background/20 rounded-lg">
                  <span className="text-muted-foreground">Genre</span>
                  <span className="font-semibold text-foreground">{selectedLeague.genre}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-background/20 rounded-lg">
                  <span className="text-muted-foreground">Velocity Cap</span>
                  <span className="font-semibold text-foreground">{selectedLeague.velocityCap}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-background/20 rounded-lg">
                  <span className="text-muted-foreground">Draft?</span>
                  <span className="font-semibold text-foreground">{selectedLeague.hasDraft ? 'Yes' : 'No'}</span>
                </div>

                <div
                  className={`flex justify-between items-center p-3 rounded-lg ${
                    selectedLeague.hasDraft ? 'bg-background/20' : 'bg-background/10'
                  }`}
                >
                  <span className={selectedLeague.hasDraft ? 'text-muted-foreground' : 'text-muted-foreground/50'}>
                    Draft Date
                  </span>
                  <span
                    className={`font-semibold ${
                      selectedLeague.hasDraft ? 'text-foreground' : 'text-muted-foreground/50'
                    }`}
                  >
                    {selectedLeague.draftDate || '—'}
                  </span>
                </div>

                <div
                  className={`flex justify-between items-center p-3 rounded-lg ${
                    selectedLeague.hasDraft ? 'bg-background/20' : 'bg-background/10'
                  }`}
                >
                  <span className={selectedLeague.hasDraft ? 'text-muted-foreground' : 'text-muted-foreground/50'}>
                    Draft Time
                  </span>
                  <span
                    className={`font-semibold ${
                      selectedLeague.hasDraft ? 'text-foreground' : 'text-muted-foreground/50'
                    }`}
                  >
                    {selectedLeague.draftTime || '—'}
                  </span>
                </div>
              </div>

              <button className="w-full px-6 py-3 rounded-full bg-accent text-accent-foreground font-bold hover:bg-accent/90 transition-colors">
                Join Now
              </button>
            </div>
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Join a League Card */}
          <div className="glass-dark p-8 rounded-lg border border-border hover-neon transition-all duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-accent/20 rounded-lg">
                <Zap size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">Join a League</h3>
                <p className="text-muted-foreground mt-2">
                  Join our public leagues and compete with other fans and music enthusiasts
                </p>
              </div>
            </div>
            <button 
              onClick={() => setJoinStep('selectType')}
              className="w-full px-6 py-3 rounded-full border-2 border-accent text-accent font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300">
              Join Now
            </button>
          </div>

          {/* Create a League Card */}
          <div className="glass-dark p-8 rounded-lg border border-border hover-neon transition-all duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Plus size={28} className="text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">Create a League</h3>
                <p className="text-muted-foreground mt-2">
                  Be a commissioner, set the rules you like and invite friends to compete
                </p>
              </div>
            </div>
            <button 
              onClick={() => setShowCreateLeagueModal(true)}
              className="w-full px-6 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Create Now
            </button>
          </div>
        </div>

        {/* Create League Modal */}
        {showCreateLeagueModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-dark rounded-lg border border-border max-w-2xl w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Create a League</h2>
                <button
                  onClick={() => {
                    setShowCreateLeagueModal(false);
                    setCreateLeagueForm({
                      name: '',
                      genres: ['All'],
                      hasDraft: false,
                      draftDate: '',
                      draftTime: '',
                    });
                  }}
                  className="p-2 hover:bg-background/40 rounded-lg transition-colors"
                >
                  <X size={24} className="text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-6">
                {/* League Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    League Name
                  </label>
                  <input
                    type="text"
                    value={createLeagueForm.name}
                    onChange={(e) =>
                      setCreateLeagueForm({ ...createLeagueForm, name: e.target.value })
                    }
                    placeholder="Enter league name"
                    className="w-full px-4 py-2 bg-background/40 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* Genres */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Allowed Genres
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {genreOptions.map((genre) => (
                      <button
                        key={genre}
                        onClick={() => {
                          if (genre === 'All') {
                            setCreateLeagueForm({
                              ...createLeagueForm,
                              genres: ['All'],
                            });
                          } else {
                            const newGenres = createLeagueForm.genres.includes(genre)
                              ? createLeagueForm.genres.filter((g) => g !== genre)
                              : [...createLeagueForm.genres.filter((g) => g !== 'All'), genre];
                            setCreateLeagueForm({
                              ...createLeagueForm,
                              genres: newGenres.length === 0 ? ['All'] : newGenres,
                            });
                          }
                        }}
                        className={`px-4 py-2 rounded-full font-semibold transition-all ${
                          createLeagueForm.genres.includes(genre)
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-background/40 text-foreground border border-border hover:border-accent'
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Draft Toggle */}
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createLeagueForm.hasDraft}
                      onChange={(e) =>
                        setCreateLeagueForm({ ...createLeagueForm, hasDraft: e.target.checked })
                      }
                      className="w-4 h-4 accent-accent"
                    />
                    <span className="text-foreground font-semibold">Include a Draft</span>
                  </label>
                </div>

                {/* Draft Date and Time */}
                {createLeagueForm.hasDraft && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Draft Date
                      </label>
                      <input
                        type="date"
                        value={createLeagueForm.draftDate}
                        onChange={(e) =>
                          setCreateLeagueForm({ ...createLeagueForm, draftDate: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-background/40 border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Draft Time
                      </label>
                      <input
                        type="time"
                        value={createLeagueForm.draftTime}
                        onChange={(e) =>
                          setCreateLeagueForm({ ...createLeagueForm, draftTime: e.target.value })
                        }
                        className="w-full px-4 py-2 bg-background/40 border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>
                )}

                {/* Create Button */}
                <button
                  onClick={() => {
                    console.log('League created:', createLeagueForm);
                    setShowCreateLeagueModal(false);
                    setCreateLeagueForm({
                      name: '',
                      genres: ['All'],
                      hasDraft: false,
                      draftDate: '',
                      draftTime: '',
                    });
                  }}
                  disabled={!createLeagueForm.name}
                  className="w-full px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Create League
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Leagues Section */}
        {activeLeagues.length > 0 && (
          <div className="glass-dark p-8 rounded-lg border border-border mb-12">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <Zap size={24} className="text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-1">Active Leagues</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get ready for new season — start preparing your rosters!
                </p>
              </div>
            </div>

            {activeLeagues.map((league) => (
              <div key={league.name} className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-foreground">{league.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {league.type} • Season: {league.season} • Rank: {league.rank}th • {league.record}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded-full border border-border text-foreground hover:bg-background/40 transition-colors font-semibold">
                    Dismiss
                  </button>
                  <button className="px-4 py-2 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-semibold">
                    Send Reminder
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Content Section with News */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Featured News */}
          <div className="md:col-span-2">
            <div className="glass-dark p-8 rounded-lg border border-border">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-muted-foreground">Featured Music League Content</p>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{leagueNews[selectedNews].title}</h2>
              <p className="text-foreground text-lg leading-relaxed">{leagueNews[selectedNews].description}</p>
              <div className="mt-6 pt-6 border-t border-border">
                <a href="#" className="text-accent font-semibold hover:text-primary transition-colors">
                  Read Full Article →
                </a>
              </div>
            </div>
          </div>

          {/* News Sidebar */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">League News</h3>
            <div className="space-y-3">
              {leagueNews.map((news, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedNews(idx)}
                  className={`w-full p-4 rounded-lg border transition-all text-left ${
                    selectedNews === idx
                      ? 'glass-dark border-primary bg-primary/10'
                      : 'glass-dark border-border hover:border-primary/50'
                  }`}
                >
                  <p className="font-semibold text-foreground text-sm leading-tight">{news.title}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
