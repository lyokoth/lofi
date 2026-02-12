import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Minus, Square, X } from "lucide-react";
import styled from "@emotion/styled";

interface PixelWindowProps {
  title: string;
  children: ReactNode;
  color?: "pink" | "blue" | "mint" | "purple";
  className?: string;
  icon?: ReactNode;
}

const colorMap = {
  pink: "#FFD1DC",
  blue: "#D1E8FF",
  mint: "#D1FFEB",
  purple: "#E6D1FF",
};

const headerColorMap = {
  pink: "#FFB7C5",
  blue: "#B7D9FF",
  mint: "#B7FFE0",
  purple: "#D9B7FF",
};

const WindowContainer = styled(motion.div)<{ winColor: string }>`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 3px solid black;
  box-shadow: 6px 6px 0px 0px rgba(0, 0, 0, 0.2);
  background-color: ${({ winColor }) => winColor};
`;

const TitleBar = styled.div<{ barColor: string }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 3px solid black;
  background-color: ${({ barColor }) => barColor};
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Title = styled.h2`
  font-family: var(--font-retro);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

const WindowControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ControlButton = styled.button`
  padding: 4px;
  border-radius: 2px;
  border: 2px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: rgba(0,0,0,0.1);
    border-color: rgba(0, 0, 0, 0.2);
  }
`;

const CloseButton = styled(ControlButton)`
  &:hover {
    background-color: #f87171;
    color: white;
  }
`;

const ContentArea = styled.div`
  flex: 1;
  overflow: hidden;
  position: relative;
  background-color: white;
  margin: 2px;
`;

export function PixelWindow({
  title,
  children,
  color = "purple",
  className,
  icon,
}: PixelWindowProps) {
  return (
    <WindowContainer
      winColor={colorMap[color]}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.3 }}
      className={className}
    >
      <TitleBar barColor={headerColorMap[color]}>
        <TitleGroup>
          {icon}
          <Title>{title}</Title>
        </TitleGroup>
        <WindowControls>
          <ControlButton>
            <Minus size={16} />
          </ControlButton>
          <ControlButton>
            <Square size={16} />
          </ControlButton>
          <CloseButton>
            <X size={16} />
          </CloseButton>
        </WindowControls>
      </TitleBar>
      <ContentArea>{children}</ContentArea>
    </WindowContainer>
  );
}
