import { AppLogo } from "@/components/layout/app-logo";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="w-full max-w-md">
      <div className="mb-6 lg:hidden">
        <AppLogo />
      </div>
      <div className="glass-panel border-glow rounded-lg p-6">
        <div className="mb-6 border-b border-border/60 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">auth.api</p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
