// import styled from 'styled-components'



// const HeroContainer = styled.div`
//     display: flex;
//     flex-direction: row;

// `


// export function HeroComponent() {
//     return (
//         <Container>

//         </Container>
//     )
// }

import styled from "styled-components";
import {DoisSyncsEUmJuiz} from '../../ui/ux/hero-vector/index'
import { Footer as HeroFooter } from "./footer";

const StyledDossi001astrobiologiacomputaospan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 12px;
  font-family: "IBM Plex Mono", monospace;
  font-weight: 400;
  line-height: 1.45;
  word-wrap: break-word;
`;

const StyledDOSSI001ASTROBIOLOGIACOMPUTAO = styled.p`
  margin: 0;
`;

const StyledEseavidaspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: clamp(30px, 4.2vw, 60px);
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  line-height: 1.15;
  word-wrap: break-word;
`;

const ContainerNovo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 41px;
  width: 100%;
  margin: 0;
  padding: 0;

  @media (max-width: 1008px) {
    padding-top: 20px;
    padding-bottom: 20px;
    gap: 24px;
  }
`;

const Column = styled.div`
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: clamp(24px, 4vw, 60px);
    width: 100%;
    max-width: 1440px;
    padding: 0 50px;
    margin: 0 auto;

    @media (max-width: 1100px) {
      flex-direction: column;
      align-items: stretch;
      gap: 48px;
    }

    @media (max-width: 1008px) {
      padding: 0 20px;
      gap: 24px;
    }
`;

const StyledEseavida = styled.p`
  align-self: stretch;
  flex: none;
  margin: 0;
`;

const StyledNoprecisassespan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: clamp(30px, 4.2vw, 60px);
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  line-height: 1.15;
  word-wrap: break-word;
`;

const StyledNoprecisasse = styled.p`
  align-self: stretch;
  flex: none;
  margin: 0;
`;

const StyledDebiologiaspan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: clamp(30px, 4.2vw, 60px);
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  line-height: 1.15;
  word-wrap: break-word;
`;

const StyledDebiologia = styled.p`
  align-self: stretch;
  flex: none;
  margin: 0;
`;

const StyledEmningumspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: clamp(30px, 4.2vw, 60px);
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  line-height: 1.15;
  word-wrap: break-word;
`;

const StyledEmningum = styled.p`
  align-self: stretch;
  flex: none;
  margin: 0;
`;

const StyledUmuniversodepixelsregrassimplesumanovaspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 18px;
  font-family: "IBM Plex Mono", monospace;
  font-weight: 400;
  line-height: 1.6;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    font-size: 16px;
    line-height: 24px;
  }
`;

const StyledUmuniversodepixelsRegrassimplesUmanova = styled.p`
  align-self: stretch;
  margin: 0;
`;

const StyledConheaojogodavidadeconwayeapesquisaquspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 14px;
  font-family: "IBM Plex Mono", monospace;
  font-weight: 400;
  line-height: 1.6;
  word-wrap: break-word;

  @media (max-width: 1008px) {
    line-height: 21px;
  }
`;

const StyledConheaoJogodaVidadeConwayeapesquisaqu = styled.p`
  width: 100%;
  max-width: 650px;
  margin: 0;
`;

const StyledExploraromodelospan = styled.span`
  display: block;
  color: var(--text-on-accent, #050505);
  font-size: 13px;
  font-family: "IBM Plex Mono", monospace;
  font-weight: 500;
  line-height: 18.85px;
  word-wrap: break-word;
  width: 100%;
`;

const StyledLeituraguiada6minspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 11px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 15.95px;
  word-wrap: break-word;
`;

const StyledTitle = styled.div`
  align-self: stretch;
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledDescription = styled.div`
  width: 100%;
  max-width: 665px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 26px;
  display: flex;

  @media (max-width: 1008px) {
    gap: 24px;
  }
`;

const StyledChamadaExploreomodelo = styled.a`
  box-sizing: border-box;
  width: 100%;
  padding-left: 30px;
  padding-right: 30px;
  padding-top: 15px;
  padding-bottom: 15px;
  background: var(--accent-primary, #00FF41);
  outline: 1px var(--accent-primary, #00FF41) solid;
  outline-offset: -1px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  display: flex;
  text-decoration: none;
  cursor: pointer;
`;

const StyledButtoncontainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  gap: 18px;
  display: flex;

  @media (max-width: 1008px){
    flex-direction: column;
    align-items: stretch;
    gap: 24px;
  }

  & > div,
  & > a {
    width: 100%;
  }

  & > div:last-child {
    text-align: center;

    @media (max-width: 1008px) {
      text-align: left;
    }
  }
`;

const StyledContent = styled.div`
  width: min(100%, 751px);
  min-width: 0;
  flex: 1 1 751px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 29px;
  display: inline-flex;

  @media (max-width: 1100px) {
    width: 100%;
    flex: none;

    ${StyledEseavidaspan},
    ${StyledNoprecisassespan},
    ${StyledDebiologiaspan},
    ${StyledEmningumspan} {
      font-size: clamp(30px, 6vw, 52px);
    }
  }

  @media (max-width: 1008px) {
    gap: 24px;

    ${StyledEseavidaspan},
    ${StyledNoprecisassespan},
    ${StyledDebiologiaspan},
    ${StyledEmningumspan} {
      font-size: 28px;
      line-height: 35px;
    }
  }
`;

export function HeroComponent() {
  return (
    <ContainerNovo id="inicio">
      <Column>
        <StyledContent>
        <StyledDOSSI001ASTROBIOLOGIACOMPUTAO><StyledDossi001astrobiologiacomputaospan>DOSSIÊ 001 / ARTIGO CIENTÍFICO • ISYS SBC</StyledDossi001astrobiologiacomputaospan></StyledDOSSI001ASTROBIOLOGIACOMPUTAO>
        <StyledTitle>
            <StyledEseavida><StyledEseavidaspan>E se duas pessoas</StyledEseavidaspan></StyledEseavida>
            <StyledNoprecisasse><StyledNoprecisassespan>trocassem dados </StyledNoprecisassespan></StyledNoprecisasse>
            <StyledDebiologia><StyledDebiologiaspan>sem precisar confiar</StyledDebiologiaspan></StyledDebiologia>
            <StyledEmningum><StyledEmningumspan>em ninguém</StyledEmningumspan></StyledEmningum>
        </StyledTitle>
        <StyledDescription>
            <StyledUmuniversodepixelsRegrassimplesUmanova><StyledUmuniversodepixelsregrassimplesumanovaspan>É possível garantir uma troca justa na internet usando um servidor central que não enxerga nada do que você envia?</StyledUmuniversodepixelsregrassimplesumanovaspan></StyledUmuniversodepixelsRegrassimplesUmanova>
            <StyledConheaoJogodaVidadeConwayeapesquisaqu><StyledConheaojogodavidadeconwayeapesquisaquspan>Descubra como um protocolo de sincronização combina enclaves de hardware locais e um servidor público cego para garantir trocas digitais justas sem expor seus arquivos.</StyledConheaojogodavidadeconwayeapesquisaquspan></StyledConheaoJogodaVidadeConwayeapesquisaqu>
        </StyledDescription>
        <StyledButtoncontainer>
            <StyledChamadaExploreomodelo href="#dilema">
            <div><StyledExploraromodelospan>EXPLORAR O MODELO  ↓</StyledExploraromodelospan></div>
            </StyledChamadaExploreomodelo>
            <div><StyledLeituraguiada6minspan>LEITURA GUIADA / ~6 MIN</StyledLeituraguiada6minspan></div>
        </StyledButtoncontainer>
        </StyledContent>
        <DoisSyncsEUmJuiz />
      </Column>
      <HeroFooter />
      
    </ContainerNovo>
  );
};