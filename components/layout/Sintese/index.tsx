import styled from "styled-components";

const Section = styled.section`
  box-sizing: border-box;
  position: relative;
  width: 100%;
  max-width: 1440px;
  min-height: 600px;
  margin: 0 auto;
  padding: 43px 64px 60px;

  @media (max-width: 1008px) {
    min-height: auto;
    padding: 40px 20px;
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
  height: 34px;
  margin: 0;
  color: var(--accent-primary, #00ff41);
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  font-weight: 400;
  line-height: 17.4px;

  @media (max-width: 1008px) {
    height: auto;
    font-size: 11px;
    line-height: 17px;
  }
`;

const Title = styled.h2`
  height: 63px;
  margin: 0;
  color: var(--text-primary, #e9e9de);
  font-family: "IBM Plex Mono", monospace;
  font-size: 36px;
  font-weight: 500;
  line-height: 45px;
  overflow-wrap: anywhere;

  @media (max-width: 1008px) {
    height: auto;
    padding: 8px 0 16px;
    font-size: 28px;
    line-height: 1.35;
  }
`;

const Description = styled.p`
  min-height: 84px;
  margin: 0;
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 14px;
  font-weight: 400;
  line-height: 22.4px;
  overflow-wrap: anywhere;

  @media (max-width: 1008px) {
    min-height: 0;
    padding-bottom: 24px;
    font-size: 13px;
    line-height: 22px;
  }
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 32px;

  @media (max-width: 1008px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

const Card = styled.article`
  box-sizing: border-box;
  min-width: 0;
  min-height: 297px;
  padding: 24px 24px 18px;
  border: 1px solid var(--border-subtle, #264330);
  background: var(--surface-card, #0b110d);
  display: flex;
  flex-direction: column;
  gap: 15px;

  @media (max-width: 1008px) {
    min-height: 0;
    padding: 20px;
    gap: 14px;
  }
`;

const CardTitle = styled.h3`
  margin: 0;
  color: var(--text-primary, #e9e9de);
  font-family: "IBM Plex Mono", monospace;
  font-size: 16px;
  font-weight: 400;
  line-height: 26px;
  overflow-wrap: anywhere;
`;

const CardTag = styled.p`
  box-sizing: border-box;
  min-height: 56px;
  margin: 0;
  padding: 18px 12px 20px;
  border: 1px solid var(--border-subtle, #264330);
  background: var(--background-page, #050505);
  color: var(--accent-primary, #00ff41);
  font-family: "IBM Plex Mono", monospace;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  overflow-wrap: anywhere;

  @media (max-width: 1008px) {
    min-height: 0;
    padding: 12px;
  }
`;

const CardDescription = styled.p`
  margin: 0;
  color: var(--text-secondary, #a1aca2);
  font-family: "IBM Plex Mono", monospace;
  font-size: 13px;
  font-weight: 400;
  line-height: 22px;
  overflow-wrap: anywhere;
`;

export const Component042SinteseCientifica = () => (
  <Section id="sintese-cientifica">
    <Divider />
    <Eyebrow>04.2 / SÍNTESE CIENTÍFICA</Eyebrow>
    <Title>Base teórica, método e conclusões.</Title>
    <Description>
      Os pilares conceituais, o caminho de verificação e os resultados
      comprovados por Quixabeira et al. (2026).
    </Description>
    <Cards>
      <Card>
        <CardTitle>01 / FUNDAMENTAÇÃO TEÓRICA</CardTitle>
        <CardTag>TEEs · JUSTIÇA FORTE · TIMELINESS</CardTag>
        <CardDescription>
          Apoia-se nos conceitos de Troca Justa (Fair Exchange), Justiça Forte
          (Strong Fairness), Término Oportuno (Timeliness) e Privacidade,
          combinando Enclaves de Hardware Confiáveis (TEEs) com a separação
          entre plano de dados e tokens de sincronização.
        </CardDescription>
      </Card>
      <Card>
        <CardTitle>02 / METODOLOGIA DE PESQUISA</CardTitle>
        <CardTag>SPIN (LTL) + TESTES EM PYTHON</CardTag>
        <CardDescription>
          O caminho de pesquisa combinou modelagem formal e verificação
          exaustiva de estados via model checking com a ferramenta SPIN
          (fórmulas LTL simulando atrasos, falhas e desvios) com implementação
          prática e testes experimentais em Python.
        </CardDescription>
      </Card>
      <Card>
        <CardTitle>03 / RESULTADOS E CONCLUSÕES</CardTitle>
        <CardTag>PROVA FORMAL + VIABILIDADE</CardTag>
        <CardDescription>
          Os autores comprovaram formal e experimentalmente que o protocolo
          assegura justiça forte e encerramento dentro do prazo sem expor dados
          sensíveis, mostrando-se viável para sistemas distribuídos e
          aprendizado colaborativo.
        </CardDescription>
      </Card>
    </Cards>
  </Section>
);