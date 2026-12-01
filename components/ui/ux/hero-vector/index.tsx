import styled from "styled-components";

const Diagram = styled.svg`
  display: block;
  width: 100%;
  max-width: 478px;
  height: auto;
  flex: 0 0 auto;

  @media (max-width: 1100px) {
    align-self: center;
  }
`;

export const DoisSyncsEUmJuiz = () => (
  <Diagram
    viewBox="0 0 386 468"
    role="img"
    aria-labelledby="sync-diagram-title sync-diagram-description"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title id="sync-diagram-title">Dois sinais. Uma decisão justa.</title>
    <desc id="sync-diagram-description">
      Dois usuários enviam registros para um juiz, que libera os dados quando
      os registros batem e não libera quando eles divergem.
    </desc>

    <text
      x="23"
      y="14"
      fill="#A1ACA2"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="8"
    >
      FIG. 01 / SINCRONIZAÇÃO DA TROCA
    </text>
    <text
      x="23"
      y="42"
      fill="#E9E9DE"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="14"
      fontWeight="500"
    >
      Dois sinais. Uma decisão justa.
    </text>

    <rect x="23.5" y="73.5" width="148" height="85" fill="#0B110D" stroke="#264330" />
    <rect x="201.5" y="73.5" width="148" height="85" fill="#0B110D" stroke="#264330" />

    <g fill="#A1ACA2" fontFamily="IBM Plex Mono, monospace" fontSize="8">
      <text x="35" y="92">USUÁRIO A</text>
      <text x="213" y="92">USUÁRIO B</text>
      <text x="35" y="145">CONFIRMAÇÃO REGISTRADA</text>
      <text x="213" y="145">CONFIRMAÇÃO REGISTRADA</text>
    </g>

    <g fill="#00FF41">
      <rect x="35" y="107" width="5" height="5" />
      <rect x="42" y="107" width="5" height="5" />
      <rect x="35" y="114" width="5" height="5" />
      <rect x="42" y="114" width="5" height="5" />
      <rect x="213" y="107" width="5" height="5" />
      <rect x="220" y="107" width="5" height="5" />
      <rect x="213" y="114" width="5" height="5" />
      <rect x="220" y="114" width="5" height="5" />
    </g>
    <g
      fill="#00FF41"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="13"
      fontWeight="500"
    >
      <text x="59" y="119">Sync_A</text>
      <text x="237" y="119">Sync_B</text>
    </g>

    <g fill="none" stroke="#00FF41" strokeWidth="1">
      <path d="M97.5 159V183H186V204" />
      <path d="M275.5 159V183H186" />
      <path d="M183 200L186 205L189 200" />
    </g>

    <rect x="109.5" y="205.5" width="153" height="121" fill="#0B110D" stroke="#00FF41" />

    <g fill="none" stroke="#00FF41" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M177 229c0-5 4-8 9-8s9 3 9 8v8c0 5-4 9-9 9s-9-4-9-9z" />
      <path d="M176 229c-2-2-1-6 2-7 1-4 7-5 10-2 4-1 7 2 7 6l-2 4-2-4c-4 1-8 0-11-2l-2 5z" />
      <path d="M183 235h1m5 0h1m-5 4 2 1m-10 7-4 3v11h10l4-4 4 4h10v-11l-4-3" />
      <path d="M178 246v14m16-14v14m-12-9 5-2 5 2v9h-10z" />
      <path d="M169 247l8 2v12l-8-2zM203 247l-8 2v12l8-2z" />
      <path d="M171 251l4 1m-4 3 4 1m23-4-4 1m4 3-4 1" />
    </g>

    <g
      fill="#E9E9DE"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="14"
      fontWeight="500"
      textAnchor="middle"
    >
      <text x="186" y="289">JUIZ</text>
    </g>
    <text
      x="186"
      y="310"
      fill="#A1ACA2"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="8"
      textAnchor="middle"
    >
      Confere os dois registros
    </text>

    <g fill="none" stroke="#264330" strokeWidth="1">
      <path d="M186 327V344H97V363" />
      <path d="M186 344H275V363" />
      <path d="M94 359L97 364L100 359" />
      <path d="M272 359L275 364L278 359" />
    </g>

    <rect x="23.5" y="364.5" width="148" height="45" fill="#00FF41" />
    <rect x="201.5" y="364.5" width="148" height="45" fill="#0B110D" stroke="#264330" />

    <g
      fontFamily="IBM Plex Mono, monospace"
      textAnchor="middle"
    >
      <text x="97" y="386" fill="#050505" fontSize="13" fontWeight="500">
        1 / LIBERAR
      </text>
      <text x="97" y="401" fill="#050505" fontSize="8">
        Registros batem
      </text>
      <text x="275" y="383" fill="#E9E9DE" fontSize="8" fontWeight="500">
        0 / NÃO LIBERAR
      </text>
      <text x="275" y="399" fill="#A1ACA2" fontSize="8">
        Registros não batem
      </text>
    </g>

    <text
      x="186"
      y="450"
      fill="#A1ACA2"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="8"
      textAnchor="middle"
    >
      O juiz confere os tokens, não o conteúdo dos dados.
    </text>
  </Diagram>
);
