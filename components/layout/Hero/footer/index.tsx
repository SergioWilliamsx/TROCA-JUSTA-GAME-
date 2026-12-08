import React from "react";
import styled from "styled-components";

const Styled01regraslocaisspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 10px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 14.50px;
  word-wrap: break-word;
`;

const Styled01REGRASLOCAIS = styled.p`
  width: 100%;
  align-self: stretch;
  margin: 0;
`;

const Styled02padresemergentesspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 10px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 14.50px;
  word-wrap: break-word;
`;

const Styled02PADRESEMERGENTES = styled.p`
  width: 100%;
  align-self: stretch;
  margin: 0;
`;

const Styled03mundoshabitveisspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 10px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 14.50px;
  word-wrap: break-word;
`;

const Styled03MUNDOSHABITVEIS = styled.p`
  width: 100%;
  align-self: stretch;
  margin: 0;
`;

const StyledFooter = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 50px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;

  @media (max-width: 1008px) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 0 20px;
  }
`;

export const Footer = () => {
  return (
  <StyledFooter>
    <Styled01REGRASLOCAIS>
      <Styled01regraslocaisspan>
        01 / REGRAS DA TROCA
      </Styled01regraslocaisspan>
    </Styled01REGRASLOCAIS>

    <Styled02PADRESEMERGENTES>
      <Styled02padresemergentesspan>
        02 / SINCRONIZAÇÃO
      </Styled02padresemergentesspan>
    </Styled02PADRESEMERGENTES>

    <Styled03MUNDOSHABITVEIS>
      <Styled03mundoshabitveisspan>
        03 / JUSTIÇA E PRIVACIDADE
      </Styled03mundoshabitveisspan>
    </Styled03MUNDOSHABITVEIS>
  </StyledFooter>
);
};