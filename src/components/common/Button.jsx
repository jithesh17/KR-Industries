const Button = ({
    children,
    variant = "primary",
    onClick,
    className = "",
}) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 cursor-pointer";

    const variants = {
        primary : "bg-[#946603] text-white hover:bg-[#795202]",

        outline : "border border-[#946603]  text-[#946603] hover:bg-[#946603] hover:text-white",
    };

      return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};


export default Button;