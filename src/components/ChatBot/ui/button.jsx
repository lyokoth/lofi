import { forwardRef } from "react";
import { css, cx } from "@emotion/css";
const variants = {
  primary: css`
    background-color: #FFD1DC;
    &:hover { background-color: #FFC4D2; }
    color: black;
  `,
  secondary: css`
    background-color: #D1E8FF;
    &:hover { background-color: #C4DFFF; }
    color: black;
  `,
  danger: css`
    background-color: #FFB7B7;
    &:hover { background-color: #FFA4A4; }
    color: black;
  `,
  ghost: css`
    background-color: transparent;
    &:hover { background-color: rgba(0,0,0,0.05); }
    color: black;
    box-shadow: none !important;
    border: 0 !important;
  `
};
const sizes = {
  sm: css`
    padding: 4px 12px;
    font-size: 0.875rem;
    height: 32px;
  `,
  md: css`
    padding: 8px 16px;
    font-size: 1rem;
    height: 40px;
  `,
  lg: css`
    padding: 12px 24px;
    font-size: 1.125rem;
    height: 48px;
  `,
  icon: css`
    padding: 8px;
    height: 40px;
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  `
};
const baseStyle = css`
  font-family: var(--font-pixel);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 2px solid black;
  transition: all 0.15s ease;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`;
const pixelBtnStyle = css`
  position: relative;
  box-shadow: 4px 4px 0px 0px rgba(0, 0, 0, 0.8);
  &:active {
    transform: translate(4px, 4px);
    box-shadow: none;
  }
`;
const PixelButton = forwardRef(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return <button
      ref={ref}
      className={cx(
        baseStyle,
        variants[variant],
        sizes[size],
        variant !== "ghost" && pixelBtnStyle,
        className
      )}
      {...props}
    />;
  }
);

PixelButton.displayName = "PixelButton";

export {
  PixelButton
};
