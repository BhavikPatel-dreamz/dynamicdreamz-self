import type { LinkProps as NextLinkProps } from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { SmartLink } from "@/components/ui/smart-link";
import { cn } from "@/lib/class-names";

export type ButtonVariant = "primary" | "primaryDark" | "outline" | "dark" | "light";

export type ButtonLinkProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  href?: string;
  external?: boolean;
  target?: string;
  rel?: string;
  prefetch?: NextLinkProps["prefetch"];
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick">;

export type ButtonProps = ButtonLinkProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "text-white hover:text-[#4f4f4f] focus-visible:text-[#4f4f4f]",
  primaryDark: "text-white",
  outline: "text-[#4f4f4f] hover:text-white focus-visible:text-white",
  dark: "bg-white text-white hover:text-[#121212] focus-visible:text-[#121212]",
  light: "text-[#4f4f4f] hover:text-white focus-visible:text-white",
};

const borderClasses: Record<ButtonVariant, string> = {
  primary: "border-[#ad5151] group-hover/button:border-[#4f4f4f] group-focus-visible/button:border-[#4f4f4f]",
  primaryDark: "border-[#ad5151] group-hover/button:border-white group-focus-visible/button:border-white",
  outline: "border-current group-hover/button:border-[#ad5151] group-focus-visible/button:border-[#ad5151]",
  dark: "border-[#121212]",
  light: "border-white",
};

const fillClasses: Record<ButtonVariant, string> = {
  primary: "translate-x-0 bg-[#ad5151] group-hover/button:translate-x-full group-focus-visible/button:translate-x-full",
  primaryDark: "translate-x-0 bg-[#ad5151] group-hover/button:translate-x-full group-focus-visible/button:translate-x-full",
  outline: "-translate-x-full bg-[#ad5151] group-hover/button:translate-x-0 group-focus-visible/button:translate-x-0",
  dark: "translate-x-0 bg-[#121212] group-hover/button:translate-x-full group-focus-visible/button:translate-x-full",
  light: "translate-x-0 bg-white group-hover/button:translate-x-full group-focus-visible/button:translate-x-full",
};

export function ButtonLink({
  children,
  className,
  variant = "primary",
  href,
  external,
  target,
  rel,
  prefetch = false,
  type = "button",
  disabled,
  ...props
}: ButtonLinkProps) {
  const commonClasses = cn(
    "group/button relative z-[1] inline-flex items-center justify-center align-top overflow-hidden rounded-[30px] min-h-[49px] h-[49px] px-6 py-[15px] text-center font-montserrat text-base leading-[normal] font-bold text-[#4f4f4f] not-italic uppercase no-underline! transition-all duration-600 ease shrink-0 max-[992px]:min-h-[44px] max-[992px]:h-[44px] max-[992px]:text-[14px] max-[992px]:px-6 max-[992px]:py-[12px] max-[768px]:min-h-[44px] max-[768px]:h-[44px] disabled:pointer-events-none disabled:opacity-60 max-[576px]:py-3 max-[576px]:px-6 hover:cursor-pointer max-[360px]:w-full max-[360px]:shrink",
    variantClasses[variant],
    className,
  );

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-[2] rounded-[inherit] border-2 transition-colors duration-600",
          borderClasses[variant],
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-0 rounded-[inherit] transition-transform duration-600",
          fillClasses[variant],
        )}
      />
      <span className="relative z-[1] inline-block">{children}</span>
    </>
  );

  if (!href) {
    return (
      <button
        type={type}
        disabled={disabled}
        className={commonClasses}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <SmartLink
      className={commonClasses}
      href={href}
      external={external}
      prefetch={prefetch}
      rel={rel}
      target={target}
      {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
    >
      {innerContent}
    </SmartLink>
  );
}

export const Button = ButtonLink;
