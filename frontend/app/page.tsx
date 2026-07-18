export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "#050816",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          fontSize: "70px",
          color: "#00E5FF",
        }}
      >
        Verify X
      </h1>

      <p
        style={{
          fontSize: "24px",
          color: "#A0AEC0",
        }}
      >
        Trust Before You Believe
      </p>

      <button
        style={{
          marginTop: "30px",
          padding: "15px 35px",
          borderRadius: "12px",
          border: "none",
          background: "#00E5FF",
          color: "black",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </main>
  );
}
