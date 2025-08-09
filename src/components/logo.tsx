import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-block font-black tracking-tighter", className)}>
        <span className="text-primary font-headline">D</span><span className="font-headline">A</span>
    </div>
  );
}
