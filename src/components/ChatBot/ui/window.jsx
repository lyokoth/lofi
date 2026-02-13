import { motion } from "framer-motion";
import { Minus, Square, X } from "lucide-react";
import { css, cx } from "@emotion/css";
const colorMap = {
  pink: "#FFD1DC",
  blue: "#D1E8FF",
  mint: "#D1FFEB",
  purple: "#E6D1FF"
};
const headerColorMap = {
  pink: "#FFB7C5",
  blue: "#B7D9FF",
  mint: "#B7FFE0",
  purple: "#D9B7FF"
};
const windowStyle = css`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 3px solid black;
  box-shadow: 6px 6px 0px 0px rgba(0, 0, 0, 0.2);
`;
const titleBarStyle = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 3px solid black;
`;
const titleGroupStyle = css`
  display: flex;
  align-items: center;
  gap: 8px;
`;
const titleStyle = css`
  font-family: var(--font-retro);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;
const controlsStyle = css`
  display: flex;
  align-items: center;
  gap: 8px;
`;
const controlBtnStyle = css`
  padding: 4px;
  border-radius: 2px;
  border: 2px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
    border-color: rgba(0, 0, 0, 0.2);
  }
`;
const closeBtnStyle = css`
  &:hover {
    background-color: #f87171 !important;
    color: white;
  }
`;
const contentStyle = css`
  flex: 1;
  overflow: hidden;
  position: relative;
  background-color: white;
  margin: 2px;
`;
function PixelWindow({
  title,
  children,
  color = "purple",
  className,
  icon
}) {
  return <motion.div
    className={cx(windowStyle, className)}
    style={{ backgroundColor: colorMap[color] }}
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: "spring", bounce: 0.3 }}
  >
      <div
    className={titleBarStyle}
    style={{ backgroundColor: headerColorMap[color] }}
  >
        <div className={titleGroupStyle}>
          {icon}
          <h2 className={titleStyle}>{title}</h2>
        </div>
        <div className={controlsStyle}>
          <button className={controlBtnStyle}>
            <Minus size={16} />
          </button>
          <button className={controlBtnStyle}>
            <Square size={16} />
          </button>
          <button className={cx(controlBtnStyle, closeBtnStyle)}>
            <X size={16} />
          </button>
        </div>
      </div>
      <div className={contentStyle}>{children}</div>
    </motion.div>;
}
export {
  PixelWindow
};
