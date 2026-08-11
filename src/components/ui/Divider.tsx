import { cn } from "@/lib/cn";

interface DividerProps {
  label?: string;
  className?: string;
}

export default function Divider({ label, className }: DividerProps) {
  if (label) {
    return (
      <div className={cn("flex items-center gap-6", className)}>
        <div className="flex-1 h-px bg-border-subtle" />
        <span className="text-overline text-text-muted whitespace-nowrap">
          {label}
        </span>
        <div className="flex-1 h-px bg-border-subtle" />
      </div>
    );
  }

  return <div className={cn("h-px bg-border-subtle", className)} />;
}
