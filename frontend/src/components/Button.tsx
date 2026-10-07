type ButtonProps = {
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
};

const Button = ({
  type = "button",
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const variants = {
    primary: "bg-primary text-secondary",
    secondary: "bg-secondary text-primary",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${variants[variant]} ${className} rounded-sm px-6 py-2 font-body text-body border`}
    >
      {children}
    </button>
  );
};

export default Button;
