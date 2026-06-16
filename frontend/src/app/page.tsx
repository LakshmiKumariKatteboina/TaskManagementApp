import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          textAlign: "center",
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h1 style={{ marginBottom: 10 }}>
          Task Management App
        </h1>

        <p style={{ color: "#666", marginBottom: 30 }}>
          Manage your tasks efficiently with authentication, tracking and updates.
        </p>

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 15,
          }}
        >
          <Link
            href="/login"
            style={btnPrimary}
          >
            Login
          </Link>

          <Link
            href="/signup"
            style={btnSecondary}
          >
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}

/* STYLES */

const btnPrimary = {
  padding: "12px",
  background: "#4f46e5",
  color: "white",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: "bold",
};

const btnSecondary = {
  padding: "12px",
  background: "#10b981",
  color: "white",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: "bold",
};