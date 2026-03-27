import { useState } from "react";

const lessons = [
  {
    id: 1,
    title: "Controles Básicos",
    icon: "🎮",
    color: "#00d4ff",
    topics: [
      {
        name: "Pasar el balón",
        ps: "X",
        xbox: "A",
        tip: "Pase corto a un compañero cercano. Mantén presionado para un pase más fuerte.",
        detail: "Usa los pases cortos para mantener la posesión y crear espacios. Mira el minimapa para ver los compañeros disponibles."
      },
      {
        name: "Disparar",
        ps: "○",
        xbox: "B",
        tip: "Tira a puerta. La barra de poder determina la fuerza del disparo.",
        detail: "Apunta con el stick izquierdo al momento de disparar. Los disparos en movimiento suelen ser más efectivos que los estáticos."
      },
      {
        name: "Sprint",
        ps: "R2",
        xbox: "RT",
        tip: "Corre más rápido. Úsalo con moderación para no fatigarte.",
        detail: "El sprint gasta resistencia. Alterna entre correr y caminar para mantener el ritmo durante todo el partido."
      },
      {
        name: "Centrar",
        ps: "□",
        xbox: "X",
        tip: "Envía el balón al área para un remate de cabeza.",
        detail: "Centra desde las bandas cuando tengas atacantes en el área. El timing es clave: centra cuando veas compañeros posicionados."
      },
      {
        name: "Regate habilidoso",
        ps: "R2 + L",
        xbox: "RT + L",
        tip: "Movimientos especiales para superar rivales.",
        detail: "Los regates de habilidad se aprenden practicando. Empieza con movimientos simples como el peinado o el elástico."
      },
    ]
  },
  {
    id: 2,
    title: "Defensa",
    icon: "🛡️",
    color: "#ff6b35",
    topics: [
      {
        name: "Presionar",
        ps: "○",
        xbox: "B",
        tip: "Presiona al rival para robarle el balón.",
        detail: "No abuses de la presión o dejarás espacios. Úsala estratégicamente cuando el rival esté en apuros."
      },
      {
        name: "Entrada suave",
        ps: "□",
        xbox: "X",
        tip: "Intenta robar el balón sin arriesgar.",
        detail: "La entrada suave es más segura que el tackle. Úsala cuando estés bien posicionado frente al rival."
      },
      {
        name: "Tackle deslizante",
        ps: "□ deslizar",
        xbox: "X deslizar",
        tip: "Entrada agresiva. Cuidado con las tarjetas.",
        detail: "Úsalo como último recurso. Si fallas, el rival quedará completamente libre y puedes recibir tarjeta amarilla."
      },
      {
        name: "Cambiar jugador",
        ps: "L1",
        xbox: "LB",
        tip: "Selecciona al defensor más cercano al balón.",
        detail: "Aprende a cambiar de jugador fluidamente. Usa el stick derecho para elegir a un jugador específico."
      },
    ]
  },
  {
    id: 3,
    title: "Tácticas",
    icon: "⚡",
    color: "#a8ff3e",
    topics: [
      {
        name: "Posesión del balón",
        ps: "",
        xbox: "",
        tip: "Mantén el balón para controlar el ritmo del juego.",
        detail: "Circula el balón con pases cortos. Evita los pases arriesgados en zonas de presión. La paciencia crea oportunidades."
      },
      {
        name: "Contraataque",
        ps: "",
        xbox: "",
        tip: "Ataca rápido tras recuperar el balón.",
        detail: "Cuando recuperes el balón en tu campo, busca inmediatamente a los jugadores rápidos adelantados. Aprovecha que el rival está desorganizado."
      },
      {
        name: "Juego por las bandas",
        ps: "",
        xbox: "",
        tip: "Usa los extremos para crear centros.",
        detail: "Los extremos rápidos son letales por las bandas. Sube los laterales como apoyo y crea superioridad numérica."
      },
      {
        name: "Presión alta",
        ps: "",
        xbox: "",
        tip: "Presiona al rival en su campo para robar arriba.",
        detail: "Es muy efectiva pero gasta mucha energía. Úsala en los últimos minutos cuando vayas perdiendo y necesites remontar."
      },
    ]
  },
  {
    id: 4,
    title: "Modos de Juego",
    icon: "🏆",
    color: "#ffd700",
    topics: [
      {
        name: "Ultimate Team (FUT)",
        ps: "",
        xbox: "",
        tip: "Construye tu equipo con cartas de jugadores.",
        detail: "El modo más popular. Completa objetivos y SBCs para ganar cartas. La química entre jugadores de la misma liga o nación es crucial."
      },
      {
        name: "Carrera",
        ps: "",
        xbox: "",
        tip: "Maneja un club o juega como un jugador.",
        detail: "Ideal para principiantes. Aprende a manejar el mercado de fichajes, el desarrollo de jóvenes promesas y las tácticas de equipo."
      },
      {
        name: "Volta Football",
        ps: "",
        xbox: "",
        tip: "Fútbol callejero 3v3, 4v4 o 5v5.",
        detail: "Más arcade y divertido. Perfecto para practicar regates y creatividad sin presión táctica."
      },
      {
        name: "Kick Off",
        ps: "",
        xbox: "",
        tip: "Partidos rápidos contra la IA o amigos.",
        detail: "El mejor modo para principiantes. Empieza en dificultad Amateur, luego sube a Semi-Pro cuando te sientas cómodo."
      },
    ]
  },
  {
    id: 5,
    title: "Consejos Pro",
    icon: "🌟",
    color: "#ff3ef5",
    topics: [
      {
        name: "Usa jugadores que conoces",
        ps: "",
        xbox: "",
        tip: "Empieza con ligas y jugadores que reconozcas.",
        detail: "Si conoces a los jugadores reales, sabrás intuitivamente sus fortalezas. Un Messi virtual es ágil y técnico, igual que el real."
      },
      {
        name: "Ajusta la dificultad",
        ps: "",
        xbox: "",
        tip: "No te frustres, sube la dificultad gradualmente.",
        detail: "Comienza en Amateur o Semi-Pro. Cuando ganes consistentemente, sube a Profesional. No te saltes pasos o te desmotivarás."
      },
      {
        name: "Practica en entrenamiento",
        ps: "",
        xbox: "",
        tip: "Usa el modo entrenamiento para dominar los controles.",
        detail: "El área de entrenamiento de FIFA permite practicar tiros libres, penaltis, regates y jugadas de estrategia sin presión."
      },
      {
        name: "Aprende los set pieces",
        ps: "",
        xbox: "",
        tip: "Los tiros libres y córners pueden decidir partidos.",
        detail: "Practica los tiros libres directos con jugadores especializados. Los córners bien trabajados crean muchas oportunidades de gol."
      },
    ]
  }
];

export default function FifaApp() {
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTopic, setActiveTopic] = useState(null);
  const [platform, setPlatform] = useState("ps");

  const lesson = lessons[activeLesson];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0e1a 0%, #0d1b2a 50%, #0a0e1a 100%)",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
      padding: "0",
      overflowX: "hidden"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #001eff22, #00d4ff22)",
        borderBottom: "1px solid #00d4ff33",
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 48, height: 48,
            background: "linear-gradient(135deg, #00d4ff, #001eff)",
            borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, boxShadow: "0 0 20px #00d4ff55"
          }}>⚽</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: "#00d4ff" }}>
              FIFA Academy
            </div>
            <div style={{ fontSize: 12, color: "#aaa" }}>Aprende a dominar el juego</div>
          </div>
        </div>
        {/* Platform toggle */}
        <div style={{ display: "flex", gap: 8, background: "#ffffff0d", borderRadius: 10, padding: 4 }}>
          {["ps", "xbox"].map(p => (
            <button key={p} onClick={() => setPlatform(p)} style={{
              padding: "7px 18px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13,
              background: platform === p ? (p === "ps" ? "#00d4ff" : "#107c10") : "transparent",
              color: platform === p ? "#000" : "#888",
              transition: "all 0.2s"
            }}>
              {p === "ps" ? "🎮 PS" : "🟢 Xbox"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 0, minHeight: "calc(100vh - 89px)" }}>
        {/* Sidebar */}
        <div style={{
          width: 220,
          minWidth: 200,
          background: "#ffffff05",
          borderRight: "1px solid #ffffff0f",
          padding: "20px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 8
        }}>
          <div style={{ fontSize: 11, color: "#555", fontWeight: 700, letterSpacing: 1, marginBottom: 6, paddingLeft: 8 }}>
            LECCIONES
          </div>
          {lessons.map((l, i) => (
            <button key={l.id} onClick={() => { setActiveLesson(i); setActiveTopic(null); }} style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "11px 14px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
              background: activeLesson === i
                ? `linear-gradient(90deg, ${l.color}22, ${l.color}11)`
                : "transparent",
              borderLeft: activeLesson === i ? `3px solid ${l.color}` : "3px solid transparent",
              color: activeLesson === i ? "#fff" : "#888",
              fontWeight: activeLesson === i ? 700 : 500,
              fontSize: 13,
              textAlign: "left",
              transition: "all 0.2s"
            }}>
              <span style={{ fontSize: 18 }}>{l.icon}</span>
              <span>{l.title}</span>
            </button>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "28px 32px", maxWidth: 800, overflowY: "auto" }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <span style={{ fontSize: 32 }}>{lesson.icon}</span>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: lesson.color }}>
                {lesson.title}
              </h2>
            </div>
            <div style={{ color: "#666", fontSize: 14 }}>
              {lesson.topics.length} temas · Haz clic en cada uno para ver más detalles
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {lesson.topics.map((topic, i) => {
              const isOpen = activeTopic === i;
              const hasControls = topic.ps || topic.xbox;
              return (
                <div key={i} onClick={() => setActiveTopic(isOpen ? null : i)} style={{
                  background: isOpen
                    ? `linear-gradient(135deg, ${lesson.color}15, #ffffff08)`
                    : "#ffffff06",
                  border: `1px solid ${isOpen ? lesson.color + "55" : "#ffffff0f"}`,
                  borderRadius: 14,
                  cursor: "pointer",
                  overflow: "hidden",
                  transition: "all 0.25s",
                  boxShadow: isOpen ? `0 0 24px ${lesson.color}22` : "none"
                }}>
                  <div style={{
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
                        {topic.name}
                      </div>
                      <div style={{ color: "#888", fontSize: 13 }}>{topic.tip}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {hasControls && (
                        <div style={{
                          background: lesson.color + "22",
                          border: `1px solid ${lesson.color}55`,
                          color: lesson.color,
                          padding: "6px 14px",
                          borderRadius: 8,
                          fontWeight: 800,
                          fontSize: 14,
                          letterSpacing: 0.5,
                          whiteSpace: "nowrap"
                        }}>
                          {platform === "ps" ? topic.ps : topic.xbox}
                        </div>
                      )}
                      <div style={{
                        color: isOpen ? lesson.color : "#555",
                        fontSize: 18,
                        transition: "transform 0.2s",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)"
                      }}>▾</div>
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{
                      padding: "0 22px 20px",
                      borderTop: `1px solid ${lesson.color}22`
                    }}>
                      <div style={{
                        marginTop: 16,
                        padding: "16px 18px",
                        background: "#ffffff05",
                        borderRadius: 10,
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: "#ccc"
                      }}>
                        💡 <strong style={{ color: "#fff" }}>Consejo detallado:</strong> {topic.detail}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer tip */}
          <div style={{
            marginTop: 32,
            padding: "18px 22px",
            background: `linear-gradient(90deg, ${lesson.color}11, transparent)`,
            border: `1px solid ${lesson.color}33`,
            borderRadius: 14,
            fontSize: 13,
            color: "#aaa"
          }}>
            <span style={{ color: lesson.color, fontWeight: 700 }}>⚡ Pro tip:</span> La práctica constante es la clave. Juega partidos, comete errores y aprende de ellos. ¡Cada partido te hace mejor!
          </div>
        </div>
      </div>
    </div>
  );
}
