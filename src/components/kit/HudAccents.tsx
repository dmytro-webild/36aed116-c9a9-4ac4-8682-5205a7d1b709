import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type CornerBracketsProps = {
  className?: string;
  sizeClassName?: string;
};

export const CornerBrackets = ({
  className,
  sizeClassName = "size-3.5 sm:size-4",
}: CornerBracketsProps) => (
  <div aria-hidden="true" className={cn("pointer-events-none absolute -inset-2 z-20", className)}>
    <span
      className={cn(
        "absolute left-0 top-0 border-l-[1.5px] border-t-[1.5px] border-foreground/75",
        sizeClassName,
      )}
    />
    <span
      className={cn(
        "absolute right-0 top-0 border-r-[1.5px] border-t-[1.5px] border-foreground/75",
        sizeClassName,
      )}
    />
    <span
      className={cn(
        "absolute bottom-0 left-0 border-b-[1.5px] border-l-[1.5px] border-foreground/75",
        sizeClassName,
      )}
    />
    <span
      className={cn(
        "absolute bottom-0 right-0 border-b-[1.5px] border-r-[1.5px] border-foreground/75",
        sizeClassName,
      )}
    />
  </div>
);

type SectionDividerProps = {
  className?: string;
};

export const SectionDivider = ({ className }: SectionDividerProps) => (
  <div
    aria-hidden="true"
    className={cn(
      "pointer-events-none relative mx-auto flex w-[min(100%,44rem)] items-center justify-center",
      className,
    )}
  >
    <div className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(234,244,250,0.34),transparent)]" />
    <span className="absolute size-1.5 rounded-full bg-foreground shadow-[0_0_10px_2px_rgba(234,244,250,0.55)]" />
  </div>
);
