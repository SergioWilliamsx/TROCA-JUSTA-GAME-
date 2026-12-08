import React from "react";
import Link from "next/link";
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

const Styled04vfontespan = styled.span`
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

const Styled04VFONTE = styled.p`
  width: 100%;
  margin: 0;
`;

const StyledConwaysgameoflifeasananaloguetoahabitableworspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: clamp(22px, 1.9vw, 26px);
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 1.4;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    font-size: 22px;
    line-height: 33px;
  }
`;

const StyledConwaysGameofLifeasanAnaloguetoaHabitableWor = styled.p`
  width: 100%;
  max-width: 860px;
  margin: 0;
`;

const StyledJamesmccrumterencepkeespan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 13px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 18.85px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    font-size: 12px;
    line-height: 18px;
  }
`;

const StyledJAMESMcCRUMTERENCEPKEE = styled.p`
  width: 100%;
  max-width: 820px;
  margin: 0;
`;

const StyledProceedingsoftheinternationalastronomicalunionvolspan01 = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 700;
  line-height: 20.40px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    line-height: 18px;
  }
`;

const StyledProceedingsoftheinternationalastronomicalunionvolspan02 = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 20.40px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    line-height: 18px;
  }
`;

const StyledProceedingsoftheInternationalAstronomicalUnionVol = styled.p`
  width: 100%;
  max-width: 820px;
  margin: 0;
`;

const StyledDoi101017s1743921324001662span = styled.span`
  color: var(--text-secondary, #A1ACA2);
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

const StyledDOI101017S1743921324001662 = styled.p`
  width: 100%;
  max-width: 820px;
  margin: 0;
`;

const StyledParacontinuarpensandospan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 11px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 15.95px;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    line-height: 17px;
  }
`;

const StyledPARACONTINUARPENSANDO = styled.p`
  align-self: stretch;
  margin: 0;
`;

const StyledParecervivoumapistanoumaprovadevidaspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 25px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 35px;
  word-wrap: break-word;
`;

const StyledParecervivoumapistaNoumaprovadevida = styled.p`
  width: 100%;
  margin: 0;
`;

const StyledOmodeloampliaaperguntanosubstituiainvestigaspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 20.40px;
  word-wrap: break-word;
`;

const StyledOmodeloampliaaperguntanosubstituiainvestiga = styled.p`
  align-self: stretch;
  margin: 0;
`;

const StyledLeroartigooriginalspan = styled.span`
  color: var(--text-on-accent, #050505);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 17.40px;
  word-wrap: break-word;
`;

const StyledLEROARTIGOORIGINAL = styled.p`
  width: auto;
  margin: 0;
  text-align: center;
`;

const StyledLeroartigooriginal01span = styled.span`
  color: var(--text-on-accent, #050505);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 17.40px;
  word-wrap: break-word;
`;

const StyledRow04VFONTE = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledRowImplementaoeAnlisedeu = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledRowDhileaneQuixabeiraMailso = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledRowiSysRevistaBrasileirade = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledRowDOI105753isys20266859 = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledChamadaLerartigooriginal = styled.a`
  box-sizing: border-box;
  flex: 1 1 0;
  min-width: 0;
  min-height: 50px;
  height: auto;
  padding: 12px 16px;
  background: var(--accent-primary, #00FF41);
  outline: 1px var(--accent-primary, #00FF41) solid;
  outline-offset: -1px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  display: flex;
  text-align: center;
  text-decoration: none;
  cursor: pointer;

  @media (max-width: 1008px) {
    flex: none;
    width: 100%;
    height: 50px;
    padding: 0 20px;
  }
`;

const StyledChamadaLerartigooriginal01 = styled(Link)`
  box-sizing: border-box;
  flex: 1 1 0;
  min-width: 0;
  min-height: 50px;
  height: auto;
  padding: 12px 16px;
  background: var(--accent-primary, #00FF41);
  outline: 1px var(--accent-primary, #00FF41) solid;
  outline-offset: -1px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  display: flex;
  text-align: center;
  text-decoration: none;
  cursor: pointer;

  @media (max-width: 1008px) {
    flex: none;
    width: 100%;
    height: 50px;
    padding: 0 20px;
  }
`;

const StyledColumnarticlereference = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 16px;
  display: flex;

  @media (max-width: 1008px) {
    gap: 22px;
  }
`;

const StyledFrame3 = styled.div`
  align-self: stretch;
  justify-content: flex-start;
  align-items: stretch;
  gap: 15px;
  display: flex;

  @media (max-width: 1008px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const StyledColumnColumnarticlereference = styled.div`
  flex: 1.4 1 0;
  min-width: 0;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;

  @media (max-width: 1008px) {
    flex: none;
    width: 100%;
  }
`;

const StyledFrame2 = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  display: flex;

  @media (max-width: 1008px) {
    height: auto;
    justify-content: flex-start;
    gap: 24px;
  }
`;

const StyledColumnFrame2 = styled.div`
  box-sizing: border-box;
  flex: 1 1 0;
  min-width: 0;
  max-width: 460px;
  padding: 6px 0 0 30px;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
  border-left: 1px solid var(--border-subtle, #264330);

  @media (max-width: 1008px) {
    flex: none;
    max-width: none;
    width: 100%;
    padding: 24px 0 0 0;
    border-left: none;
  }
`;

const StyledContainerarticlecolumns = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1440px;
  padding: 36px 50px 46px;
  margin: 0 auto;
  position: relative;
  justify-content: space-between;
  align-items: stretch;
  gap: clamp(24px, 3vw, 48px);
  display: flex;

  @media (max-width: 1008px) {
    padding: 40px 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
`;

const Styled04Oartigo = styled.div`
  box-sizing: border-box;
  align-self: stretch;
  width: 100%;
  max-width: 100%;
  background: var(--surface-card, #0B110D);
  overflow: hidden;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

export const Component04OArtigo = () => {
  return (
    <Styled04Oartigo id="artigo">
      <StyledContainerarticlecolumns>
        <StyledLinhasuperior />
        <StyledColumnColumnarticlereference>
          <StyledColumnarticlereference>
            <StyledRow04VFONTE>
              <Styled04VFONTE><Styled04vfontespan>04 / VÁ À FONTE</Styled04vfontespan></Styled04VFONTE>
            </StyledRow04VFONTE>
            <StyledRowImplementaoeAnlisedeu>
              <StyledConwaysGameofLifeasanAnaloguetoaHabitableWor><StyledConwaysgameoflifeasananaloguetoahabitableworspan>Implementação e Análise de um protocolo de sincronização para Troca Justa com justiça forte e privacidade</StyledConwaysgameoflifeasananaloguetoahabitableworspan></StyledConwaysGameofLifeasanAnaloguetoaHabitableWor>
            </StyledRowImplementaoeAnlisedeu>
            <StyledRowDhileaneQuixabeiraMailso>
              <StyledJAMESMcCRUMTERENCEPKEE><StyledJamesmccrumterencepkeespan>Dhileane Quixabeira + Mailson Teles-Borges + Fabricia Roos-Frantz + RafaelZ. Frantz1 + Sandro Sawicki (UNIJUÍ)</StyledJamesmccrumterencepkeespan></StyledJAMESMcCRUMTERENCEPKEE>
            </StyledRowDhileaneQuixabeiraMailso>
            <StyledRowiSysRevistaBrasileirade>
              <StyledProceedingsoftheInternationalAstronomicalUnionVol><StyledProceedingsoftheinternationalastronomicalunionvolspan01>iSys – Revista Brasileira de Sistemas de Informação (SBC)</StyledProceedingsoftheinternationalastronomicalunionvolspan01><StyledProceedingsoftheinternationalastronomicalunionvolspan02>              Vol. 19 · Nº 1 · pp. 1:1–1:32 · publicação online: abril de 2026</StyledProceedingsoftheinternationalastronomicalunionvolspan02></StyledProceedingsoftheInternationalAstronomicalUnionVol>
            </StyledRowiSysRevistaBrasileirade>
            <StyledRowDOI105753isys20266859>
              <StyledDOI101017S1743921324001662><StyledDoi101017s1743921324001662span>DOI: 10.5753/isys.2026.6859</StyledDoi101017s1743921324001662span></StyledDOI101017S1743921324001662>
            </StyledRowDOI105753isys20266859>
          </StyledColumnarticlereference>
        </StyledColumnColumnarticlereference>
        <StyledColumnFrame2>
          <StyledFrame2>
            <StyledPARACONTINUARPENSANDO><StyledParacontinuarpensandospan>PARA CONTINUAR PENSANDO</StyledParacontinuarpensandospan></StyledPARACONTINUARPENSANDO>
            <StyledParecervivoumapistaNoumaprovadevida><StyledParecervivoumapistanoumaprovadevidaspan>Teste na prática se dá para levar vantagem</StyledParecervivoumapistanoumaprovadevidaspan></StyledParecervivoumapistaNoumaprovadevida>
            <StyledOmodeloampliaaperguntanosubstituiainvestiga><StyledOmodeloampliaaperguntanosubstituiainvestigaspan>Na teoria, a troca justa impede que um lado pegue o que quer e suma deixando o outro no prejuízo. Quer ver isso funcionando na prática sem precisar programar nada? Vá para o jogo, assuma o controle da conferência e tente julgar se os tokens batem em cada rodada.</StyledOmodeloampliaaperguntanosubstituiainvestigaspan></StyledOmodeloampliaaperguntanosubstituiainvestiga>
            <StyledFrame3>
              <StyledChamadaLerartigooriginal href="https://journals-sol.sbc.org.br/index.php/isys/article/view/6859" target="_blank" rel="noopener noreferrer">
                <StyledLEROARTIGOORIGINAL><StyledLeroartigooriginalspan>LER O ARTIGO ORIGINAL          </StyledLeroartigooriginalspan></StyledLEROARTIGOORIGINAL>
              </StyledChamadaLerartigooriginal>
              <StyledChamadaLerartigooriginal01 href="/jogo/">
                <div><StyledLeroartigooriginal01span>JOGAR AGORA [ ↗ ]</StyledLeroartigooriginal01span></div>
              </StyledChamadaLerartigooriginal01>
            </StyledFrame3>
          </StyledFrame2>
        </StyledColumnFrame2>
      </StyledContainerarticlecolumns>
    </Styled04Oartigo>
  );
};