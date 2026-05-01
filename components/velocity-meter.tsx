'use client';

import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface VelocityMeterProps {
  currentVelocity: number;
  data: Array<{ month: string; value: number }>;
  trend: 'up' | 'down' | 'stable';
}

export function VelocityMeter({
  currentVelocity,
  data,
  trend,
}: VelocityMeterProps) {
  const trendColor =
    trend === 'up' ? '#00ff88' : trend === 'down' ? '#ff3333' : '#a0a0b0';
  const trendLabel = trend === 'up' ? '+8.2%' : trend === 'down' ? '-2.1%' : 'Stable';

  return (
    <div className="glass-dark p-4 rounded-lg">
      <div className="mb-3">
        <p className="text-sm text-muted-foreground mb-1">Current Velocity</p>
        <p className="text-2xl font-bold text-primary">{currentVelocity}k</p>
        <p className="text-xs mt-1" style={{ color: trendColor }}>
          {trendLabel}
        </p>
      </div>
      <ResponsiveContainer width="100%" height={40}>
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={trendColor}
            dot={false}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
