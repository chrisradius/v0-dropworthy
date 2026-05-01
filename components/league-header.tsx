'use client';

import { NavigationMenu } from '@/components/navigation-menu';
import { UserProfile } from '@/components/user-profile';

interface LeagueHeaderProps {
  leagueName: string;
  season: number;
  userRank?: number;
  userTeamName?: string;
}

export function LeagueHeader({
  leagueName,
  season,
  userRank,
  userTeamName,
}: LeagueHeaderProps) {
  return (
    <div className="glass-dark px-6 py-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <NavigationMenu />
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dw_logo-Do2qLmooCB7Ma2h3wtpy2JmTvUlQDx.png" alt="Dropworthy" className="h-32 w-auto" />
        </div>
        <div className="flex items-center gap-6">
          {userTeamName && (
            <div className="glass px-4 py-3">
              <p className="text-sm text-muted-foreground">Your Team</p>
              <p className="text-lg font-semibold text-accent">{userTeamName}</p>
              {userRank && (
                <div>
                  <p className="text-sm text-primary mt-1">Rank #{userRank}</p>
                  <p className="text-sm text-muted-foreground mt-1">Season {season}</p>
                </div>
              )}
            </div>
          )}
          <UserProfile />
        </div>
      </div>
    </div>
  );
}
