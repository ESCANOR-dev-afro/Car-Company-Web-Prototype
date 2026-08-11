import Link from "next/link";
import { cn } from "@/lib/cn";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  size?: "default" | "sm";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "default",
  className,
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center text-caption tracking-[0.12em] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer";

  const variants = {
    primary: cn(
      "border border-accent-gold text-accent-gold",
      "hover:bg-accent-gold hover:text-bg-primary",
      "active:scale-[0.97]"
    ),
    ghost: cn(
      "text-text-secondary border border-transparent",
      "hover:text-text-primary",
      "relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-text-primary",
      "after:transition-all after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)]",
      "hover:after:w-full"
    ),
  };

  const sizes = {
    default: "px-8 py-3.5",
    sm: "px-6 py-2.5 text-[0.65rem]",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
