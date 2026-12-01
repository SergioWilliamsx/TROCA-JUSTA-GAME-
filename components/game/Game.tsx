"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import "./game.css";

type Level = 1 | 2 | 3;
type PacketKind = "honest" | "corrupt" | "sync";
type Phase = "intro" | "select" | "audit" | "inspected" | "result";
type Outcome =
  | "troca-completa"
  | "fraude-detectada"
  | "golpe-aceito"
  | "sincronizacao-validada"
  | "falso-alarme"
  | "sincronizacao-abortada"
  | "falso-resync"
  | "tempo-esgotado";

const TOKENS = [
  "A7F2 91C4 0BE8 D635",
  "19D8 4A2E C730 B5F1",
  "E3B6 02F9 8C41 A7D5",
  "5C21 F8A4 D9E0 37B6",
  "B904 6DE1 2A7F C835",
  "72EA B390 4D16 F8C5",
  "D64B 1F80 A35E 927C",
  "0FA3 C752 6B9D E841",
  "8E15 D4C7 39A2 6FB0",
];

const CORRUPT_TOKEN = "FF03 7A91 C4DE 82B6";

const LEVEL_NAMES: Record<Level, string> = {
  1: "HONEST PEER",
  2: "BLOCK 5 TRAP",
  3: "RANDOM SURVIVAL",
};

const OUTCOME_COPY: Record<
  Outcome,
  { win: boolean; title: string; summary: string }
> = {
  "troca-completa": {
    win: true,
    title: "TROCA JUSTA COMPLETA",
    summary:
      "Os 9 pacotes foram conferidos antes de cada envio. Os dois cofres terminaram com a mesma quantidade de blocos.",
  },
  "fraude-detectada": {
    win: true,
    title: "FRAUDE DETECTADA",
    summary:
      "Você encontrou um código que não pertence a nenhum compromisso e interrompeu a troca antes de entregar a próxima chave.",
  },
  "golpe-aceito": {
    win: false,
    title: "PROTOCOLO COMPROMETIDO",
    summary:
      "Os códigos eram diferentes, mas o pacote foi validado. O outro lado recebeu sua chave sem entregar o bloco prometido.",
  },
  "sincronizacao-validada": {
    win: false,
    title: "PROTOCOLO COMPROMETIDO",
    summary:
      "O pacote era legítimo, mas pertencia a outra posição. Validá-lo agora deixou a grade fora de ordem.",
  },
  "falso-alarme": {
    win: false,
    title: "PROTOCOLO COMPROMETIDO",
    summary:
      "Os códigos eram iguais. A troca foi interrompida mesmo sem existir fraude.",
  },
  "sincronizacao-abortada": {
    win: false,
    title: "PROTOCOLO COMPROMETIDO",
    summary:
      "O pacote pertencia a outro compromisso. Um pedido de sincronização resolveria o problema sem encerrar a troca.",
  },
  "falso-resync": {
    win: false,
    title: "PROTOCOLO COMPROMETIDO",
    summary:
      "Você pediu sincronização, mas o pacote não estava fora de ordem. Use esse recurso somente quando o código recebido existir em outra posição.",
  },
  "tempo-esgotado": {
    win: false,
    title: "TEMPO ESGOTADO",
    summary:
      "A janela de auditoria terminou sem uma decisão. Por segurança, nenhuma nova chave deve ser enviada.",
  },
};

const RISK = [
  "RISCO BAIXO",
  "RISCO MÉDIO",
  "RISCO BAIXO",
  "RISCO MÉDIO",
  "RISCO ALTO",
  "RISCO MÉDIO",
  "RISCO BAIXO",
  "RISCO MÉDIO",
  "RISCO BAIXO",
];

function shortToken(token: string) {
  return token.replaceAll(" ", "").slice(0, 8);
}

function makeLevelThreeEvents(): PacketKind[] {
  const events: PacketKind[] = Array(9).fill("honest");
  const syncAt = 1 + Math.floor(Math.random() * 3);
  let fraudAt = 4 + Math.floor(Math.random() * 5);
  if (fraudAt === syncAt) fraudAt = 8;
  events[syncAt] = "sync";
  events[fraudAt] = "corrupt";
  return events;
}

function BrandLogo() {
  const cells = [
    [1, 1],
    [1, 3],
    [2, 1],
    [2, 2],
    [2, 3],
    [3, 1],
    [3, 3],
  ];

  return (
    <div className="brand-logo" aria-label="Protocolos de Troca Justa">
      <span className="brand-logo-mark" aria-hidden="true">
        {cells.map(([row, column]) => (
          <i
            key={`${row}-${column}`}
            style={{ gridRow: row, gridColumn: column }}
          />
        ))}
      </span>
      <strong className="brand-logo-copy">
        <span>PROTOCOLOS DE </span>
        <span>TROCA JUSTA</span>
      </strong>
    </div>
  );
}

function IntroModal({ onStart }: { onStart: (level: Level) => void }) {
  return (
    <div className="modal-backdrop">
      <div className="modal intro-modal" role="dialog" aria-modal="true">
        <div className="modal-kicker">
          <span>GUIA RÁPIDO</span>
          <Link className="back-home" href="/">
            VOLTAR AO SITE ↗
          </Link>
        </div>
        <div className="intro-heading">
          <div>
            <span className="eyebrow">PROTOCOLO DE TROCA SEGURA</span>
            <h1>TROCA JUSTA</h1>
          </div>
          <span className="status-chip">9 RODADAS</span>
        </div>

        <p className="intro-lead">
          Você é o juiz de uma troca entre dois cofres. A cada rodada, compare
          dois códigos antes de liberar o próximo pedaço.
        </p>

        <div className="how-grid">
          <div className="how-card">
            <span className="how-number">01</span>
            <strong>ESCOLHA UM BLOCO</strong>
            <p>Comece pelas bordas. Deixe o centro, que vale mais, para depois.</p>
          </div>
          <div className="how-card">
            <span className="how-number">02</span>
            <strong>ABRA E COMPARE</strong>
            <p>Clique no bloco recebido e confira os 16 caracteres.</p>
          </div>
          <div className="how-card">
            <span className="how-number">03</span>
            <strong>TOME A DECISÃO</strong>
            <p>Iguais: valide. Código de outra posição: sincronize. Novo: fraude.</p>
          </div>
        </div>

        <div className="compare-demo">
          <div>
            <span>PROMISE // ESPERADO</span>
            <code>A7F2 91C4 0BE8 D635</code>
          </div>
          <div className="equals">=</div>
          <div>
            <span>RECEIVED // RECEBIDO</span>
            <code>A7F2 91C4 0BE8 D635</code>
          </div>
          <strong className="match-label">CÓDIGOS IGUAIS: VALIDAR</strong>
        </div>

        <div className="level-label">ESCOLHA O NÍVEL</div>
        <div className="level-options">
          <button onClick={() => onStart(1)} className="level-card">
            <span>LVL 1</span>
            <strong>PRIMEIRA TROCA</strong>
            <small>9 pacotes honestos · 20 segundos</small>
          </button>
          <button onClick={() => onStart(2)} className="level-card featured">
            <span>LVL 2</span>
            <strong>ARMADILHA NO 5</strong>
            <small>Fraude planejada · 20 segundos</small>
          </button>
          <button onClick={() => onStart(3)} className="level-card danger-level">
            <span>LVL 3</span>
            <strong>SOBREVIVÊNCIA</strong>
            <small>Fraude + dessincronia · 15 segundos</small>
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultModal({
  outcome,
  chosen,
  onRetry,
  onLevels,
}: {
  outcome: Outcome;
  chosen: number[];
  onRetry: () => void;
  onLevels: () => void;
}) {
  const result = OUTCOME_COPY[outcome];
  const edgeFirst =
    chosen.indexOf(4) === -1 ||
    [0, 2, 6, 8].every(
      (edge) => chosen.indexOf(edge) !== -1 && chosen.indexOf(edge) < chosen.indexOf(4),
    );

  return (
    <div className="modal-backdrop">
      <div className={`modal result-modal ${result.win ? "won" : "lost"}`}>
        <Link className="back-home result-back-home" href="/">
          VOLTAR AO SITE ↗
        </Link>
        <div className="result-mark">{result.win ? "CHECK OK" : "EXCHANGE STOPPED"}</div>
        <span className="eyebrow">
          {result.win ? "DIAGNÓSTICO POSITIVO" : "DIAGNÓSTICO DE SEGURANÇA"}
        </span>
        <h2>{result.title}</h2>

        {outcome === "troca-completa" && (
          <div className="assembled-grid" aria-label="Imagem completa em nove partes">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i}>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
        )}

        <p className="result-summary">{result.summary}</p>
        <div className="diagnostic">
          <span>ESTRATÉGIA DE RISCO</span>
          <strong>
            {edgeFirst
              ? "BLOCOS DE BORDA PRIORIZADOS"
              : "CENTRO EXPOSTO ANTES DAS BORDAS"}
          </strong>
          <p>
            {edgeFirst
              ? "Boa escolha: você protegeu o bloco mais valioso até entender o comportamento do outro lado."
              : "Na próxima tentativa, envie os cantos primeiro e preserve o centro até o fim."}
          </p>
        </div>
        <div className="result-actions">
          <button className="primary-btn" onClick={onRetry}>
            TENTAR NOVAMENTE
          </button>
          <button className="ghost-btn" onClick={onLevels}>
            ESCOLHER NÍVEL
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [level, setLevel] = useState<Level>(1);
  const [phase, setPhase] = useState<Phase>("intro");
  const [round, setRound] = useState(0);
  const [sent, setSent] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(20);
  const [kind, setKind] = useState<PacketKind>("honest");
  const [outcome, setOutcome] = useState<Outcome>("troca-completa");
  const [events, setEvents] = useState<PacketKind[]>(() =>
    Array(9).fill("honest"),
  );
  const [logs, setLogs] = useState<string[]>([
    "Sistema pronto. Aguardando escolha de nível.",
  ]);

  const timeLimit = level === 3 ? 15 : 20;
  const promise = TOKENS[round];
  const syncSource = (round + 2) % 9;
  const received =
    kind === "honest"
      ? promise
      : kind === "sync"
        ? TOKENS[syncSource]
        : CORRUPT_TOKEN;

  const addLog = (message: string) =>
    setLogs((current) => [...current.slice(-5), message]);

  useEffect(() => {
    if (phase !== "audit" && phase !== "inspected") return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setOutcome("tempo-esgotado");
          setPhase("result");
          setLogs((items) => [
            ...items.slice(-5),
            "Tempo esgotado. Troca interrompida sem liberar a chave.",
          ]);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, round]);

  const startGame = (nextLevel: Level) => {
    const nextEvents: PacketKind[] =
      nextLevel === 1
        ? Array(9).fill("honest")
        : nextLevel === 2
          ? Array.from({ length: 9 }, (_, i) => (i === 4 ? "corrupt" : "honest"))
          : makeLevelThreeEvents();
    setLevel(nextLevel);
    setEvents(nextEvents);
    setRound(0);
    setSent([]);
    setSelected(null);
    setKind(nextEvents[0]);
    setSeconds(nextLevel === 3 ? 15 : 20);
    setLogs([
      `Nível ${nextLevel} iniciado. Selecione um bloco do seu cofre para a rodada 1.`,
    ]);
    setPhase("select");
  };

  const selectBlock = (index: number) => {
    if (phase !== "select" || sent.includes(index)) return;
    setSelected(index);
    setKind(events[round]);
    setSeconds(timeLimit);
    setPhase("audit");
    addLog(
      `Bloco ${index} reservado. O Node B enviou o pacote ${round + 1}; abra para conferir.`,
    );
  };

  const inspect = (index: number) => {
    if (index !== round || phase !== "audit") return;
    setPhase("inspected");
    addLog("Pacote aberto. Compare PROMISE e RECEIVED antes de decidir.");
  };

  const finish = (result: Outcome, message: string) => {
    setOutcome(result);
    setPhase("result");
    addLog(message);
  };

  const validate = () => {
    if (phase !== "inspected" || selected === null) return;
    if (kind === "corrupt") {
      finish(
        "golpe-aceito",
        "ALERTA: um código desconhecido foi aceito e a próxima chave foi exposta.",
      );
      return;
    }
    if (kind === "sync") {
      finish(
        "sincronizacao-validada",
        "ALERTA: pacote verdadeiro, mas da posição errada. A grade perdeu a ordem.",
      );
      return;
    }

    const nextSent = [...sent, selected];
    setSent(nextSent);
    if (round === 8) {
      setOutcome("troca-completa");
      setPhase("result");
      setLogs((items) => [
        ...items.slice(-5),
        "9 de 9 blocos conferidos. Troca encerrada de forma justa.",
      ]);
      return;
    }
    const nextRound = round + 1;
    setRound(nextRound);
    setSelected(null);
    setKind(events[nextRound]);
    setSeconds(timeLimit);
    setPhase("select");
    addLog(
      `Códigos iguais. Chave enviada com segurança. Escolha o bloco da rodada ${nextRound + 1}.`,
    );
  };

  const abort = () => {
    if (phase !== "inspected") return;
    if (kind === "corrupt") {
      finish(
        "fraude-detectada",
        "Fraude confirmada: o código recebido não existe entre os 9 compromissos.",
      );
    } else if (kind === "sync") {
      finish(
        "sincronizacao-abortada",
        "A troca foi abortada, mas o código correspondia a outro compromisso.",
      );
    } else {
      finish("falso-alarme", "A troca foi abortada apesar de os códigos serem iguais.");
    }
  };

  const resync = () => {
    if (phase !== "inspected") return;
    if (kind !== "sync") {
      finish(
        "falso-resync",
        "Sincronização pedida sem pacote fora de ordem. Protocolo encerrado.",
      );
      return;
    }
    setKind("honest");
    setSeconds(timeLimit);
    setPhase("audit");
    addLog(
      `Pacote ${syncSource + 1} devolvido. O Node B reenviou o pacote correto; abra e confira novamente.`,
    );
  };

  const steps = useMemo(
    () => [
      { n: "01", title: "STEP 1: COMMITMENT", desc: "Código esperado registrado" },
      { n: "02", title: "STEP 2: PARTIAL KEY", desc: "Pedaço reservado no seu cofre" },
      { n: "03", title: "STEP 3: HASH CHECK", desc: "Compare os dois códigos" },
      { n: "04", title: "STEP 4: UNLOCK", desc: "Decida antes de liberar" },
    ],
    [],
  );

  const stepIndex =
    phase === "select" ? 0 : phase === "audit" ? 1 : phase === "inspected" ? 3 : 0;
  const showHints = level === 1;

  return (
    <main className="app-shell game-page">
      <header className="topbar">
        <BrandLogo />
        <Link className="back-home" href="/">
          VOLTAR AO SITE ↗
        </Link>
        <div className="top-status">
          <span className="live-dot" />
          <span>LVL {level}</span>
          <strong>/ {LEVEL_NAMES[level]}</strong>
        </div>
      </header>

      <section className="game-grid">
        <section className="panel vault-panel">
          <div className="panel-head">
            <div>
              <span>NODE A</span>
              <h2>YOUR VAULT</h2>
            </div>
            <div className="counter">
              <strong>{sent.length}</strong> / 9 SENT
            </div>
          </div>
          <p className="helper">
            {phase === "select"
              ? "Escolha um bloco bloqueado. Priorize as bordas."
              : "Bloco reservado. Aguarde a conferência do outro cofre."}
          </p>
          <div className="vault-grid">
            {TOKENS.map((token, i) => {
              const isSent = sent.includes(i);
              const isSelected = selected === i;
              return (
                <button
                  key={token}
                  className={`vault-block ${isSent ? "sent" : ""} ${isSelected ? "selected" : ""}`}
                  onClick={() => selectBlock(i)}
                  disabled={phase !== "select" || isSent}
                >
                  <span className="block-index">0{i}</span>
                  <span className="block-symbol">{isSent ? "OPEN" : "LOCK"}</span>
                  <code>{shortToken(token)}</code>
                  <small className={`risk risk-${i === 4 ? "high" : [1, 3, 5, 7].includes(i) ? "mid" : "low"}`}>
                    {RISK[i]}
                  </small>
                </button>
              );
            })}
          </div>
          <div className="vault-foot">
            <span>PRÓXIMA AÇÃO</span>
            <strong>
              {phase === "select"
                ? "SELECIONAR BLOCO"
                : phase === "audit"
                  ? "ABRIR PACOTE RECEBIDO"
                  : "COMPARAR E DECIDIR"}
            </strong>
          </div>
        </section>

        <section className="panel flow-panel">
          <div className="flow-title">
            <span>LIVE SEQUENCE</span>
            <h2>PROTOCOL FLOW</h2>
          </div>
          <div className="round-display">
            <span>ROUND</span>
            <strong>{String(round + 1).padStart(2, "0")}</strong>
            <small>/ 09</small>
          </div>
          <div className="steps">
            {steps.map((step, i) => (
              <div
                key={step.n}
                className={`step ${i < stepIndex ? "complete" : ""} ${i === stepIndex ? "active" : ""}`}
              >
                <span className="step-number">{step.n}</span>
                <div>
                  <strong>{step.title}</strong>
                  <small>{step.desc}</small>
                </div>
                <span className="step-state">
                  {i < stepIndex ? "OK" : i === stepIndex ? "NOW" : "--"}
                </span>
              </div>
            ))}
          </div>
          <div className={`timer ${seconds <= 5 ? "urgent" : ""}`}>
            <div>
              <span>AUDIT WINDOW</span>
              <small>TEMPO PARA DECIDIR</small>
            </div>
            <strong>00:{String(seconds).padStart(2, "0")}</strong>
            <div className="timer-bar">
              <i style={{ width: `${(seconds / timeLimit) * 100}%` }} />
            </div>
          </div>
        </section>

        <section className="panel vault-panel peer-panel">
          <div className="panel-head">
            <div>
              <span>NODE B</span>
              <h2>PEER VAULT</h2>
            </div>
            <div className="counter">
              <strong>{sent.length}</strong> / 9 VERIFIED
            </div>
          </div>
          <p className="helper">
            Clique no pacote pulsando para revelar o código recebido.
          </p>
          <div className="peer-grid">
            {TOKENS.map((_, i) => {
              const verified = i < round || (i === round && sent.length > round);
              const active = i === round && (phase === "audit" || phase === "inspected");
              return (
                <button
                  key={i}
                  onClick={() => inspect(i)}
                  disabled={!active || phase === "inspected"}
                  className={`peer-block ${verified ? "verified" : ""} ${active ? "active" : ""} ${phase === "inspected" && i === round ? "opened" : ""}`}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{verified ? "VERIFIED" : active ? (phase === "inspected" ? "OPEN" : "INSPECT") : "WAIT"}</strong>
                </button>
              );
            })}
          </div>

          <div className="commit-strip">
            <span className="strip-label">9 COMMITMENTS</span>
            <div>
              {TOKENS.map((_, i) => (
                <i key={i} className={i === round ? "current" : i < round ? "done" : ""}>
                  {i + 1}
                </i>
              ))}
            </div>
          </div>

          <div className={`inspector ${phase === "inspected" ? "revealed" : ""}`}>
            <div className="inspector-title">
              <div>
                <span>BLOCK INSPECTOR</span>
                <strong>PACOTE {String(round + 1).padStart(2, "0")}</strong>
              </div>
              <small>{phase === "inspected" ? "DADOS REVELADOS" : "AGUARDANDO ABERTURA"}</small>
            </div>
            <div className="code-row">
              <span>PROMISE</span>
              <code>{phase === "inspected" ? promise : "•••• •••• •••• ••••"}</code>
            </div>
            <div className="code-row">
              <span>RECEIVED</span>
              <code>{phase === "inspected" ? received : "•••• •••• •••• ••••"}</code>
            </div>
            {showHints && (
              <div className={`comparison ${phase !== "inspected" ? "hidden" : kind}`}>
                {kind === "honest"
                  ? "MATCH // OS CÓDIGOS BATEM"
                  : kind === "sync"
                    ? `OUTRA POSIÇÃO // CORRESPONDE AO PACOTE ${syncSource + 1}`
                    : "UNKNOWN // NÃO EXISTE NOS COMPROMISSOS"}
              </div>
            )}
          </div>
        </section>
      </section>

      <section className="controls">
        <button
          className="decision validate"
          disabled={phase !== "inspected"}
          onClick={validate}
        >
          <span>01 / CÓDIGOS IGUAIS</span>
          <strong>VALIDATE &amp; SEND NEXT KEY</strong>
          <small>Validar e enviar a próxima chave</small>
        </button>
        <button
          className="decision abort"
          disabled={phase !== "inspected"}
          onClick={abort}
        >
          <span>02 / CÓDIGO DESCONHECIDO</span>
          <strong>ABORT PROTOCOL (FRAUD)</strong>
          <small>Interromper por fraude real</small>
        </button>
        <button
          className="decision resync"
          disabled={phase !== "inspected"}
          onClick={resync}
        >
          <span>03 / CÓDIGO DE OUTRA POSIÇÃO</span>
          <strong>REQUEST RESYNC</strong>
          <small>Pedir o pacote correto novamente</small>
        </button>
      </section>

      <section className="terminal">
        <div className="terminal-head">
          <span>PROTOCOL_TERMINAL</span>
          <i>LIVE LOG</i>
        </div>
        <div className="terminal-lines">
          {logs.slice(-4).map((log, i) => (
            <p key={`${log}-${i}`}>
              <span>{String(logs.length - Math.min(logs.length, 4) + i + 1).padStart(3, "0")}</span>
              <i>&gt;</i> {log}
            </p>
          ))}
        </div>
      </section>

      <footer>
        <span>TROCA JUSTA // SIMULAÇÃO EDUCACIONAL</span>
        <button onClick={() => setPhase("intro")}>COMO JOGAR / NÍVEIS</button>
      </footer>

      {phase === "intro" && <IntroModal onStart={startGame} />}
      {phase === "result" && (
        <ResultModal
          outcome={outcome}
          chosen={sent.concat(selected === null ? [] : [selected])}
          onRetry={() => startGame(level)}
          onLevels={() => setPhase("intro")}
        />
      )}
    </main>
  );
}
