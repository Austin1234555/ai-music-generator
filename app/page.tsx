"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const generateMusic = async () => {
    if (!prompt) return;

    try {
      setLoading(true);

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const response = await fetch(
        `http://127.0.0.1:8000/generate?prompt=${encodeURIComponent(prompt)}`,
        { method: "POST" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed");
      }

      if (audioRef.current) {
        audioRef.current.src = data.audio_url;
        audioRef.current.load();
        audioRef.current.play();
      }

    } catch (error) {
      console.error(error);
      alert("AI Music Generation Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <div
        style={{
          background: "#1f2937",
          padding: "40px",
          borderRadius: "18px",
          width: "460px",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
        }}
      >
        <h1 style={{ fontSize: "26px", marginBottom: "12px" }}>
          AI Music Generator
        </h1>

        <p style={{ marginBottom: "22px", color: "#9ca3af" }}>
          Describe the music you want. Our AI will generate it instantly.
        </p>

        <input
          type="text"
          placeholder="e.g. Epic cinematic background music"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "18px",
            border: "none",
            fontSize: "14px",
          }}
        />

        <button
          onClick={generateMusic}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            background: "linear-gradient(90deg,#3b82f6,#8b5cf6)",
            color: "white",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
            fontSize: "15px",
            marginBottom: "20px",
          }}
        >
          {loading ? "Generating AI Music..." : "Generate Music"}
        </button>

        <audio ref={audioRef} controls loop style={{ width: "100%" }} />
      </div>
    </main>
  );
}
