import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <p
      className={cn(
        "font-heading text-xl font-bold italic",
        className,
      )}
    >
      L
    </p>
  );
}

