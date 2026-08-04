import { buttonVariants } from "./buttonVariants";
import clsx from "clsx";

const variantStyles = {
  primary: "bg-primary hover:bg-primary-light text-white shadow-sm shadow-primary/20",
  secondary: "bg-surface hover:bg-background text-primary border border-primary shadow-sm",
  outline: "bg-transparent hover:bg-background text-text-primary border border-border-custom",
  danger: "bg-danger hover:bg-red-500 text-white shadow-sm shadow-danger/20",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  onClick,
  className,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={clsx(
        buttonVariants({
          variant,
          size,
          disabled,
        }),
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

export default Button;