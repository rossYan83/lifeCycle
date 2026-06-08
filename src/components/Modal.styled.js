import styled, { keyframes} from 'styled-components';



const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;
const fadeOut = keyframes`from { opacity: 1; } to { opacity: 0; }`;
const slideIn = keyframes`from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; }`;
const slideOut = keyframes`from { transform: translateY(0); opacity: 1; } to { transform: translateY(20px); opacity: 0; }`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${({ $closing }) => ($closing ? fadeOut : fadeIn)} 0.2s ease forwards;
`;

export const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 32px;
  max-width: 440px;
  width: calc(100% - 32px);
  position: relative;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  animation: ${({ $closing }) => ($closing ? slideOut : slideIn)} 0.2s ease forwards;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  line-height: 1;
  padding: 4px;

  &:hover { color: #333; }
`;

export const Icon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  font-size: 22px;
  color: #1d4ed8;
`;

export const Title = styled.h2`
  font-size: 20px;
  margin: 0 0 12px;
  color: #111;
`;

export const Body = styled.p`
  font-size: 15px;
  color: #111;
  line-height: 1.6;
  margin: 0 0 24px;

  code {
    background: #f3f4f6;
    padding: 1px 5px;
    border-radius: 4px;
    font-size: 13px;
  }
`;

export const Footer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

export const SecondaryBtn = styled.button`
  padding: 8px 18px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: #fff;
  color: #333;
  font-size: 14px;
  cursor: pointer;

  &:hover { background: #f5f5f5; }
`;

export const PrimaryBtn = styled.button`
  padding: 8px 18px;
  border: none;
  border-radius: 6px;
  background: #111;
  color: #fff;
  font-size: 14px;
  cursor: pointer;

  &:hover { background: #333; }
`;

export const AppWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
`;

export const AppTitle = styled.h1`
  font-size: 28px;
  color: #111;
  margin: 0 0 8px;
`;

export const AppSubtitle = styled.p`
  color: #888;
  margin: 0 0 24px;
`;

export const OpenButton = styled.button`
  padding: 10px 24px;
  background: #111;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;

  &:hover { background: #333; }
`;

export const Hint = styled.p`
  font-size: 13px;
  color: #aaa;
  margin-top: 8px;

  kbd {
    // background: #eee;
    // border: 1px solid #ddd;
    // border-radius: 3px;
    // padding: 1px 5px;
    // font-size: 12px;
  }
`;