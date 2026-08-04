import clsx from "clsx";

export const inputVariants = ({
  error,
  disabled,
  leftIcon,
  rightIcon,
}) =>
  clsx(
    // Base styles
    "w-full",
    "py-3",
    "rounded-xl",
    "outline-none",
    "transition-all",
    "duration-300",
    "text-sm",
    "placeholder:text-text-secondary/50",
    "bg-surface",
    "text-text-primary",
    "shadow-sm",

    // Borders & Focus States
    {
      "border border-danger focus:ring-2 focus:ring-danger/20 focus:border-danger": error,
      "border border-border-custom focus:ring-2 focus:ring-primary/20 focus:border-primary": !error,
    },

    // Padding based on icons
    {
      "pl-12": leftIcon,
      "pl-4": !leftIcon,

      "pr-12": rightIcon,
      "pr-4": !rightIcon,
    },

    // Disabled
    {
      "opacity-60 cursor-not-allowed bg-background": disabled,
    }
  );