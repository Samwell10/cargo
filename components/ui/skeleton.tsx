import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-primary dark:bg-white dark:text-primary text-white/10",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
