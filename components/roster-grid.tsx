'use client';

import { ReactNode } from 'react';

export interface RosterSlot {
  id: number;
  category: string;
  restriction: string;
  color: string;
  capPoints: number;
}

interface RosterGridProps {
  slots: RosterSlot[];
  children: Array<ReactNode | null>;
  title: string;
  subtitle?: string;
  capPointsTotal?: number;
}

export function RosterGrid({ children, slots = [], title, subtitle, capPointsTotal }: RosterGridProps) {
  if (!slots || slots.length === 0) return null;
  return (
    <div className="mb-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {capPointsTotal !== undefined && (
          <div className="glass-dark px-4 py-2 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">CAP POINTS</p>
            <p className="text-2xl font-bold text-primary">{capPointsTotal} / 100</p>
          </div>
        )}
      </div>
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-min">
          {slots.map((slot, index) => (
            <div key={slot.id} className={`flex-shrink-0 w-56 relative ${slot.id === 1 ? 'ring-2 ring-primary rounded-lg' : ''}`}>
              {children[index] ? (
                children[index]
              ) : (
                <div className="glass-dark rounded-lg p-6 h-full flex flex-col items-center justify-center min-h-96 border-2 border-dashed border-border/50 hover:border-border transition-colors duration-300">
                  <div className={`text-4xl font-bold bg-gradient-to-br ${slot.color} bg-clip-text text-transparent mb-2`}>
                    {slot.id}
                  </div>
                  <h3 className="text-sm font-bold text-foreground text-center mb-2">{slot.category} ({slot.capPoints})</h3>
                  <p className="text-xs text-muted-foreground text-center">{slot.restriction}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
