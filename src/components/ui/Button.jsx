export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer leading-none active:scale-[0.99] font-semibold";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-glow active:bg-primary focus:ring-primary/60",
    secondary:
      "bg-surface-light text-white hover:opacity-90 transition-opacity active:opacity-80 focus:ring-white/40",
    white:
    "bg-white text-surface-dark",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4",
    lg: "h-12 px-6 text-xl",
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
