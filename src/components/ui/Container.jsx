import { cn } from "@/lib/cn";

export default function Container({
  children,
  className = "",
  size = "default",
}) {
  const sizes = {
    sm: "max-w-5xl",
    default: "max-w-[1440px]",
    lg: "max-w-[1600px]",
  };

  return (
    <div
      className={cn(
        "w-full mx-auto px-6 md:px-10 lg:px-16",
        sizes[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
