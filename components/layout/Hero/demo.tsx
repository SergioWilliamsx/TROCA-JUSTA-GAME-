import styled from "styled-components";
import {DoisSyncsEUmJuiz} from '../../ui/ux/hero-vector/index'

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 50px;
`

const StyledDossi001astrobiologiacomputaospan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 12px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 17.40px;
  word-wrap: break-word;
`;

const StyledDOSSI001ASTROBIOLOGIACOMPUTAO = styled.p`
  align-self: stretch;
`;

const StyledEseavidaspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 60px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20px;
  word-wrap: break-word;
`;

const StyledEseavida = styled.p`
  align-self: stretch;
  flex: 1 1 0;
`;

const StyledNoprecisassespan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 60px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20px;
  word-wrap: break-word;
`;

const StyledNoprecisasse = styled.p`
  align-self: stretch;
  flex: 1 1 0;
`;

const StyledDebiologiaspan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 60px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20px;
  word-wrap: break-word;
`;

const StyledDebiologia = styled.p`
  align-self: stretch;
  flex: 1 1 0;
`;

const StyledEmningumspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 60px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20px;
  word-wrap: break-word;
`;

const StyledEmningum = styled.p`
  align-self: stretch;
  flex: 1 1 0;
`;

const StyledUmuniversodepixelsregrassimplesumanovaspan = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 18px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 28.80px;
  word-wrap: break-word;
`;

const StyledUmuniversodepixelsRegrassimplesUmanova = styled.p`
  align-self: stretch;
`;

const StyledConheaojogodavidadeconwayeapesquisaquspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 14px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 22.40px;
  word-wrap: break-word;
`;

const StyledConheaoJogodaVidadeConwayeapesquisaqu = styled.p`
  width: 650px;
`;

const StyledExploraromodelospan = styled.span`
  color: var(--text-on-accent, #050505);
  font-size: 13px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 18.85px;
  word-wrap: break-word;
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
  height: 272px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledDescription = styled.div`
  width: 665px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 26px;
  display: flex;
`;

const StyledChamadaExploreomodelo = styled.div`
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
`;

const StyledButtoncontainer = styled.button`
  width: 388px;
  justify-content: center;
  align-items: center;
  gap: 18px;
  display: inline-flex;
`;

const StyledContent = styled.div`
  width: 751px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 29px;
  display: inline-flex;
`;

export const Content = () => {
  return (
    <Container>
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
            <StyledChamadaExploreomodelo>
            <div><StyledExploraromodelospan>EXPLORAR O MODELO  ↓</StyledExploraromodelospan></div>
            </StyledChamadaExploreomodelo>
            <div><StyledLeituraguiada6minspan>LEITURA GUIADA / ~6 MIN</StyledLeituraguiada6minspan></div>
        </StyledButtoncontainer>
        </StyledContent>
        <DoisSyncsEUmJuiz />
    </Container>
  );
};