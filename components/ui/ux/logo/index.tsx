import styled from "styled-components";

const LogoContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: fit-content;
  height: 42px;
  gap: 10px;

  @media (max-width: 1008px) {
    gap: 20px;
  }
`;

const LogoMark = styled.span`
  display: grid;
  width: 46px;
  height: 42px;
  grid-template-columns: repeat(3, 14px);
  grid-template-rows: repeat(3, 12.6667px);
  gap: 2px;

  span {
    background: #00ff41;
  }

  span:nth-child(1) {
    grid-area: 1 / 1;
  }

  span:nth-child(2) {
    grid-area: 1 / 3;
  }

  span:nth-child(3) {
    grid-area: 2 / 1;
  }

  span:nth-child(4) {
    grid-area: 2 / 2;
  }

  span:nth-child(5) {
    grid-area: 2 / 3;
  }

  span:nth-child(6) {
    grid-area: 3 / 1;
  }

  span:nth-child(7) {
    grid-area: 3 / 3;
  }
`;

const Title = styled.h2`
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  font-style: normal;
  font-size: 16px;
  line-height: 20.8px;
  color: #e9e9de;
  max-width: 130px;

  span {
    color: #00ff41;
  }
`;

export function LogoComponent() {
  return (
    <LogoContainer>
      <LogoMark role="img" aria-label="Logo (H)">
        {Array.from({ length: 7 }, (_, index) => (
          <span key={index} />
        ))}
      </LogoMark>
      <Title>
        PROTOCOLOS DE <span>TROCA JUSTA</span>
      </Title>
    </LogoContainer>
  );
}