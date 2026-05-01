'use client';

export function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <div className="text-right">
        <p className="text-sm font-semibold text-foreground">Jordan Alex</p>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <p className="text-xs text-green-400 font-semibold">Active</p>
        </div>
      </div>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-bold text-background">JA</span>
      </div>
    </div>
  );
}
