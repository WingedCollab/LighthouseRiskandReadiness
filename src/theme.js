export const BRAND = {
  plum: "#3B2A45",
  plumDark: "#2A1D33",
  orange: "#E8721E",
  orangeLight: "#F2955A",
  purple: "#6B3F86",
  greyLight: "#C9C2BB",
  teal: "#0E3B35",
  navy: "#14213D",
  cream: "#FBF7F2",
  paper: "#FFFFFF",
  ink: "#241A2B",
  slate: "#6B6273",
  red: "#C8443A",
  amber: "#D9922E",
  green: "#3E8A5B",
};

export const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');`;

export const btnPrimary = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: BRAND.orange,
  color: "#fff",
  border: "none",
  borderRadius: 999,
  padding: "12px 24px",
  fontWeight: 700,
  fontSize: 14,
  cursor: "pointer",
  marginTop: 28,
  fontFamily: "Inter, sans-serif",
};

export const btnGhost = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: "transparent",
  color: BRAND.plum,
  border: "1.5px solid #DCD3C6",
  borderRadius: 999,
  padding: "10px 18px",
  fontWeight: 600,
  fontSize: 13.5,
  cursor: "pointer",
  fontFamily: "Inter, sans-serif",
};

export const cardStyle = {
  background: BRAND.paper,
  border: "1px solid #ECE4D8",
  borderRadius: 12,
  padding: 20,
};

export const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: "1.5px solid #DCD3C6",
  fontSize: 15,
  fontFamily: "Inter, sans-serif",
  outline: "none",
  boxSizing: "border-box",
};

export const h2 = {
  fontFamily: "Oswald, sans-serif",
  fontSize: 26,
  fontWeight: 700,
  color: BRAND.ink,
  margin: "0 0 8px",
};

export const pText = { fontSize: 14.5, color: BRAND.slate, marginBottom: 24, lineHeight: 1.5 };

export function pillBtn(active) {
  return {
    padding: "9px 16px",
    borderRadius: 999,
    fontSize: 13.5,
    fontWeight: 600,
    border: active ? `1.5px solid ${BRAND.orange}` : "1.5px solid #DCD3C6",
    background: active ? BRAND.orange : "#fff",
    color: active ? "#fff" : BRAND.ink,
    cursor: "pointer",
    fontFamily: "Inter, sans-serif",
    transition: "all 0.15s",
  };
}
