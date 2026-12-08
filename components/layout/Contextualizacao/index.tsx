import styled from "styled-components";

const Section = styled.section`
  box-sizing: border-box;
  position: relative;
  width: 100%;
  max-width: 1440px;
  min-height: 560px;
  margin: 0 auto;
  padding: 43px 64px 67px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 1008px) {
    min-height: auto;
    padding: 40px 20px;
    gap: 24px;
  }
`;

const Divider = styled.div`
  position: absolute;
  right: 64px;
  bottom: 0;
  left: 64px;
  height: 1px;
  background: var(--border-subtle, #264330);

  @media (max-width: 1008px) {
    right: 20px;
    left: 20px;
  }
`;

const Eyebrow = styled.p`
  margin: 0;
  color: var(--accent-primary, #00ff41);
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  font-weight: 400;
  line-height: 17.4px;

  @media (max-width: 1008px) {
    font-size: 11px;
    line-height: 17px;
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.747fr) minmax(0, 1fr);
  align-items: center;
  gap: 0;

  @media (max-width: 1008px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Title = styled.h2`
  max-width: 541px;
  margin: 0;
  color: var(--text-primary, #e9e9de);
  font-family: "IBM Plex Mono", monospace;
  font-size: 36px;
  font-weight: 500;
  line-height: 1.25;
  overflow-wrap: anywhere;

  @media (max-width: 1008px) {
    font-size: 28px;
    line-height: 1.5;
  }
`;

const IntroDescription = styled.p`
  max-width: 540px;
  margin: 0;
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.7;
  overflow-wrap: anywhere;
`;

const ResearchPanel = styled.div`
  box-sizing: border-box;
  min-width: 0;
  padding: 0 0 20px;
  border: 1px solid var(--border-subtle, #264330);
  background: var(--surface-card, #0b110d);
`;

const PanelHeading = styled.p`
  min-height: 40px;
  box-sizing: border-box;
  margin: 0;
  padding: 12px 20px;
  border-bottom: 1px solid var(--border-subtle, #264330);
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 11px;
  font-weight: 400;
  line-height: 16px;
`;

const ResearchCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 16px;
  padding: 12px 16px 0;

  @media (max-width: 1008px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;

const ResearchCard = styled.article`
  box-sizing: border-box;
  min-width: 0;
  min-height: 320px;
  padding: 14px 0 16px;
  border: 1px solid var(--border-subtle, #264330);
  background: var(--background-page, #050505);
`;

const CardTitle = styled.h3`
  margin: 0;
  padding: 0 16px 4px;
  color: var(--text-primary, #e9e9de);
  font-family: "IBM Plex Mono", monospace;
  font-size: 18px;
  font-weight: 500;
  line-height: 26px;
`;

const CardMeta = styled.p`
  margin: 0;
  padding: 0 16px 8px;
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 11px;
  font-weight: 400;
  line-height: 16px;
  white-space: pre-wrap;
`;

const CardSignal = styled.p<{ $accent?: boolean }>`
  margin: 0;
  padding: 0 16px 12px;
  color: ${({ $accent }) =>
    $accent ? "var(--accent-primary, #00ff41)" : "var(--text-secondary, #a1aca2)"};
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  overflow-wrap: anywhere;
`;

const CardLabel = styled.p`
  margin: 0 10px 12px;
  padding: 5px 12px;
  background: var(--accent-primary, #00ff41);
  color: var(--text-on-accent, #050505);
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

const CardDescription = styled.p`
  margin: 0;
  padding: 0 16px;
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 13px;
  font-weight: 400;
  line-height: 22px;
  overflow-wrap: anywhere;
`;

export const Component041ContextualizacaoEObjetivos = () => (
  <Section id="contextualizacao">
    <Divider />
    <Eyebrow>04.1 / CONTEXTUALIZAÇÃO E OBJETIVOS</Eyebrow>
    <Content>
      <Intro>
        <Title>O problema investigado e os objetivos dos autores.</Title>
        <IntroDescription>
          Na internet, duas partes que não confiam entre si enfrentam um impasse:
          como trocar dados sem que um lado pegue tudo e desapareça? Para
          resolver isso sem expor arquivos a um servidor intermediário, os
          autores projetaram e validaram um protocolo de sincronização com
          justiça forte e privacidade.
        </IntroDescription>
      </Intro>
      <ResearchPanel>
        <PanelHeading>ESCOPO DA PESQUISA / CONTEXTO E OBJETIVOS</PanelHeading>
        <ResearchCards>
          <ResearchCard>
            <CardTitle>CONTEXTO</CardTitle>
            <CardMeta>CONFIANÇA     ↔     PRIVACIDADE</CardMeta>
            <CardSignal $accent>TTP_CENTRAL + DADOS EXPOSTOS</CardSignal>
            <CardLabel>01 / O PROBLEMA INVESTIGADO</CardLabel>
            <CardDescription>
              Na troca digital entre partes que não confiam entre si, soluções
              tradicionais dependem de uma Terceira Parte Confiável (TTP)
              centralizada. Esse intermediário observa e controla os dados
              traficados, gerando gargalos e riscos à privacidade.
            </CardDescription>
          </ResearchCard>
          <ResearchCard>
            <CardTitle>OBJETIVOS</CardTitle>
            <CardMeta>PROTOCOLO     ↔     SINCRONIZAÇÃO</CardMeta>
            <CardSignal>JUSTIÇA_FORTE + PRIVACIDADE</CardSignal>
            <CardLabel>02 / META DOS AUTORES</CardLabel>
            <CardDescription>
              Projetar, implementar e analisar um protocolo de sincronização que
              garanta justiça forte e término oportuno sem expor o conteúdo
              trocado, validando a proposta via verificação formal (SPIN) e
              testes experimentais em Python.
            </CardDescription>
          </ResearchCard>
        </ResearchCards>
      </ResearchPanel>
    </Content>
  </Section>
);