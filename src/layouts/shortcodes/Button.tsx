import Link from "next/link";
import clsx from "clsx";

type ButtonVariant = "primary" | "outline";

interface ButtonProps {
  label: string;
  link?: string;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const Button = ({
  label,
  link,
  variant = "primary",
  external = false,
  className,
  type = "button",
}: ButtonProps) => {
  const classes = clsx(
    "btn mb-4 me-4 no-underline cursor-pointer",
    variant === "outline"
      ? "btn-outline-primary bg-light hover:text-dark"
      : "btn-primary",
    className
  );
  if (link) {
    return (
      <Link
        href={link}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer nofollow" : undefined}
        className={classes}
      >
        {label}
      </Link>
    );
  }

  // Otherwise render a normal button (useful for form submit)
  return (
    <button type={type} className={classes}>
      {label}
    </button>
  );
};

export default Button;
