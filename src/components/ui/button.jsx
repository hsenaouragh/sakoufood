const Button = ({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
  ...props
}) => {
  const styles = {
    base: "inline-flex items-center justify-center min-h-[50px] px-8 py-3.5 rounded-full font-cairo-bold text-sm sm:text-base font-bold leading-normal text-white whitespace-nowrap no-underline cursor-pointer transition-all duration-200 ease-in-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA5] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0",

    primary:
      "border border-transparent bg-[#0D223F] text-white hover:bg-[#00BFA5] hover:text-[#0D223F] hover:shadow-lg shadow-sm",

    secondary:
      "border border-white/60 bg-transparent text-white hover:bg-white hover:text-[#0D223F] backdrop-blur-sm",

    turquoise:
      "border border-transparent bg-[#00BFA5] text-[#0D223F] hover:bg-white hover:text-[#0D223F] shadow-md shadow-[#00BFA5]/20",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.base} ${styles[variant] || styles.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
