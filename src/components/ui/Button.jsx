import React from "react";
import { Icon } from "@iconify/react";

/**
 * Reusable Button component with consistent styling across the application
 * @param {Object} props
 * @param {'primary' | 'secondary' | 'danger' | 'ghost'} props.variant - Button style variant
 * @param {'sm' | 'md' | 'lg'} props.size - Button size
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.loading - Loading state with spinner
 * @param {string} props.icon - Iconify icon name
 * @param {boolean} props.fullWidth - Full width button
 * @param {function} props.onClick - Click handler
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.className - Additional CSS classes
 */
export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  as: Component = "button",
  onClick,
  children,
  className = "",
  type = "button",
  ...rest
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const sizeStyles = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  // Safe style resolution
  const currentSizeClass = sizeStyles[size] || sizeStyles.md;
  const currentIconSize = iconSizes[size] || iconSizes.md;

  // Variant styles
  const variantStyles = {
    primary:
      "bg-primary hover:bg-primary-hover text-white shadow-sm hover:shadow-md focus:ring-primary",
    secondary:
      "bg-secondary hover:bg-secondary-hover text-white shadow-sm hover:shadow-md focus:ring-secondary",
    danger:
      "bg-danger hover:bg-danger-hover text-white shadow-sm hover:shadow-md focus:ring-danger",
    ghost:
      "bg-transparent text-text-muted hover:bg-muted/50 focus:ring-primary",
  };

  const currentVariantClass =
    disabled || loading
      ? "bg-muted/50 cursor-not-allowed border-transparent"
      : variantStyles[variant] || variantStyles.primary;

  // Loading styles
  const loadingStyles = "cursor-wait opacity-80";

  // Combine all styles
  const buttonClasses = `
    ${baseStyles}
    ${currentSizeClass}
    ${currentVariantClass}
    ${loading ? "cursor-wait opacity-80" : ""}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim();

  // Helper to render icon with correct scaling
  const renderIcon = (iconNode) => {
    if (!iconNode) return null;

    if (typeof iconNode === "string") {
      return (
        <Icon
          icon={iconNode}
          width={currentIconSize}
          height={currentIconSize}
          className="shrink-0"
        />
      );
    }

    if (React.isValidElement(iconNode)) {
      return React.cloneElement(iconNode, {
        width: currentIconSize,
        height: currentIconSize,
        size: currentIconSize, // Support Lucide/other icon libs that use 'size'
        className: `shrink-0 ${iconNode.props.className || ""}`.trim(),
      });
    }

    return iconNode;
  };

  return (
    <Component
      {...(Component === "button" ? { type } : {})}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <Icon
          icon="ph:spinner-bold"
          className="animate-spin"
          width={currentIconSize}
          height={currentIconSize}
        />
      ) : (
        renderIcon(icon)
      )}
      {children}
    </Component>
  );
}
