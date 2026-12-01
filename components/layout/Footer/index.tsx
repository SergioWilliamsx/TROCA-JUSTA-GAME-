import React from "react";
import styled from "styled-components";
import { LogoComponent } from "../../ui/ux/logo";

const StyledDivisorderodap = styled.div`
  height: 1px;
  left: clamp(20px, 4.45vw, 64px);
  right: clamp(20px, 4.45vw, 64px);
  top: 0;
  position: absolute;
  background: var(--border-subtle, #264330);

  @media (max-width: 1008px) {
    left: 20px;
    right: 20px;
  }
`;

const StyledClulavivaglider = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider01 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider02 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider03 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider04 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider05 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledClulavivaglider06 = styled.div`
  align-self: stretch;
  background: var(--accent-primary, #00FF41);
`;

const StyledMundospossveisspan01 = styled.span`
  color: var(--text-primary, #E9E9DE);
  font-size: 16px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20.80px;
  word-wrap: break-word;
`;

const StyledMundospossveisspan02 = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 16px;
  font-family: IBM Plex Mono;
  font-weight: 500;
  line-height: 20.80px;
  word-wrap: break-word;
`;

const StyledMUNDOSPOSSVEIS = styled.p`
  width: 130px;
  height: 42px;
`;

const StyledAstrobiologiaparatodasaspessoasspan = styled.span`
  color: var(--text-secondary, #A1ACA2);
  font-size: 11px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 15.95px;
  word-wrap: break-word;
`;

const StyledASTROBIOLOGIAPARATODASASPESSOAS = styled.p`
  width: 100%;
  margin: 0;
`;

const StyledFimdaleiturainciodaperguntaspan = styled.span`
  color: var(--accent-primary, #00FF41);
  font-size: 10px;
  font-family: IBM Plex Mono;
  font-weight: 400;
  line-height: 14.50px;
  word-wrap: break-word;
`;

const StyledColumnUMGUIAPARATROCARDADOSSE = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  padding-top: 42px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
`;

const StyledColumnFIMDALEITURAINCIODAP = styled.div`
  flex: 0 0 24.4%;
  min-width: 0;
  padding-top: 42px;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
`;

const StyledFrame1 = styled.div`
  width: 46px;
  height: 42px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: inline-flex;
`;

const StyledLogo = styled.div`
  width: 186px;
  height: 42px;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
`;

const StyledColumnlogo = styled.div`
  flex: 0 0 32.5%;
  min-width: 0;
  padding-top: 29px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
`;

const StyledRodap = styled.footer`
  box-sizing: border-box;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  min-height: 100px;
  padding: 0 50px 24px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  gap: 24px;

  @media (max-width: 1008px) {
    min-height: auto;
    flex-direction: column;
    padding: 32px 20px;
    gap: 22px;

    ${StyledColumnlogo} {
      flex: none;
      width: 100%;
      padding-top: 0;
    }

    ${StyledColumnUMGUIAPARATROCARDADOSSE} {
      flex: none;
      width: 100%;
      padding-top: 0;
    }

    ${StyledColumnFIMDALEITURAINCIODAP} {
      flex: none;
      width: 100%;
      padding-top: 0;
      justify-content: flex-start;
    }
  }
`;

export const Rodap = () => {
  return (
    <StyledRodap>
      <StyledDivisorderodap />
      <StyledColumnlogo>
        <LogoComponent />
      </StyledColumnlogo>
      <StyledColumnUMGUIAPARATROCARDADOSSE>
        <StyledASTROBIOLOGIAPARATODASASPESSOAS><StyledAstrobiologiaparatodasaspessoasspan>UM GUIA PARA TROCAR DADOS SEM PRECISAR CONFIAR.</StyledAstrobiologiaparatodasaspessoasspan></StyledASTROBIOLOGIAPARATODASASPESSOAS>
      </StyledColumnUMGUIAPARATROCARDADOSSE>
      <StyledColumnFIMDALEITURAINCIODAP>
        <div><StyledFimdaleiturainciodaperguntaspan>FIM DA LEITURA</StyledFimdaleiturainciodaperguntaspan></div>
      </StyledColumnFIMDALEITURAINCIODAP>
    </StyledRodap>
  );
};