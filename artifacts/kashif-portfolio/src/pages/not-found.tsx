import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.08),transparent_60%)]" />
      <div className="glass-panel relative z-10 w-full max-w-md rounded-2xl border border-primary/20 p-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 text-primary">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground tracking-wide">
          404 <span className="text-primary">/</span> Signal Lost
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          This transmission doesn't exist. The page you're looking for has
          drifted off the grid.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-2.5 text-sm font-medium text-primary transition-all hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]"
        >
          Return Home
        </a>
      </div>
    </div>
  );
}
