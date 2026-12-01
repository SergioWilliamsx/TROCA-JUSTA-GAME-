import React from "react";
import styled from "styled-components";

const StyledLinhasuperior = styled.div`
  left: 50px;
  right: 50px;
  height: 1px;
  top: 0;
  position: absolute;
  background: var(--border-subtle, #264330);

  @media (max-width: 1008px) {
    left: 20px;
    right: 20px;
  }
`;

const StyledLinhainferior = styled.div`
  left: 50px;
  right: 50px;
  height: 1px;
  bottom: 0;
  position: absolute;
  background: var(--border-subtle, #264330);

  @media (max-width: 1008px) {
    left: 20px;
    right: 20px;
  }
`;

const StyledAperguntaspan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 17.40px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    font-size: 11px;
    line-height: 17px;
  }
`;

const StyledAPERGUNTA = styled.p`
  width: 100%;
  margin: 0;
`;

const StyledParaprocurarvidadiferentedanossaprecisamospan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 15px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 21.75px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    font-size: 14px;
    line-height: 21px;
  }
`;

const StyledParaprocurarvidadiferentedanossaprecisamo = styled.p`
  width: 100%;
  margin: 0;
`;

const StyledColumnAPERGUNTA = styled.div`
  flex: 0 0 200px;
  min-width: 0;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;

  @media (max-width: 1008px) {
    flex: none;
    width: 100%;
  }
`;

const StyledColumnParaprocurarvidadiferente = styled.div`
  flex: 1 1 0;
  min-width: 0;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;

  @media (max-width: 1008px) {
    flex: none;
    width: 100%;
  }
`;

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1440px;
  min-height: 64px;
  padding: 20px 50px;
  margin: 0 auto;
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 16px;

  @media (max-width: 1008px) {
    min-height: auto;
    padding: 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

const StyledFaixadeleitura = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  background: var(--surface-card, #0B110D);
  overflow: hidden;
`;

export const FaixaDeLeitura = () => {
  return (
    <StyledFaixadeleitura id="dilema">
      <Container>
        <StyledLinhasuperior />
        <StyledLinhainferior />
        <StyledColumnAPERGUNTA>
          <StyledAPERGUNTA><StyledAperguntaspan>&gt; A PERGUNTA</StyledAperguntaspan></StyledAPERGUNTA>
        </StyledColumnAPERGUNTA>
        <StyledColumnParaprocurarvidadiferente>
          <StyledParaprocurarvidadiferentedanossaprecisamo><StyledParaprocurarvidadiferentedanossaprecisamospan>Como fazer duas pessoas trocarem algo importante sem que uma pegue tudo e suma deixando a outra no prejuízo?</StyledParaprocurarvidadiferentedanossaprecisamospan></StyledParaprocurarvidadiferentedanossaprecisamo>
        </StyledColumnParaprocurarvidadiferente>
      </Container>
    </StyledFaixadeleitura>
  );
};