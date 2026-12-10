import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

const REQUIRED = ["VITE_FIREBASE_API_KEY", "VITE_FIREBASE_PROJECT_ID", "VITE_FIREBASE_APP_ID"];
const missing = REQUIRED.filter((k) => !import.meta.env[k]);

function Fatal({ title, children }) {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, background: "#EDEAE3", color: "#131313", fontFamily: "'Instrument Sans', system-ui, sans-serif",
    }}>
      <div style={{ maxWidth: 520, lineHeight: 1.6 }}>
        <h1 style={{ color: "#F1501B", fontSize: 22, marginBottom: 12 }}>{title}</h1>
        {children}
      </div>
    </div>
  );
}

if (missing.length) {
  // Importing firebase.js without these would throw and leave a white screen.
  root.render(
    <Fatal title="Firebase isn't configured">
      <p>Missing: <code>{missing.join(", ")}</code></p>
      <p style={{ marginTop: 10 }}>
        Copy <code>.env.example</code> to <code>.env</code>, fill in your Firebase
        web-app config, then restart <code>npm run dev</code>.
      </p>
    </Fatal>
  );
} else {
  import("./App.jsx")
    .then(({ default: App }) => {
      root.render(
        <React.StrictMode>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </React.StrictMode>
      );
    })
    .catch((e) => {
      console.error(e);
      root.render(<Fatal title="Failed to start"><p>{String(e.message || e)}</p></Fatal>);
    });
}
