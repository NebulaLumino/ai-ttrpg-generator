"use client";
import { useState } from "react";

export default function Page() {
  const [formData, setFormData] = useState<Record<string, string>>({
      "genre": "Fantasy",
      "campaignLength": "One-Shot (1 session)",
      "partySize": "2 players",
      "tone": "Serious & Dramatic",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        genre: formData["genre"],
        campaignLength: formData["campaignLength"],
        partySize: formData["partySize"],
        tone: formData["tone"],
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result);
    } catch { setError("Failed to generate content."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-950 via-slate-900 to-rose-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-rose-400 to-rose-200 bg-clip-text text-transparent">
            🧙 AI TTRPG Generator
          </h1>
          <p className="text-slate-400">Generate tabletop RPG campaigns and adventures</p>
        </header>

        <form onSubmit={handleGenerate} className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 mb-8 border border-rose-500/20 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-rose-300 mb-2">Genre</label>
              <select value={formData["genre"]} onChange={e => setFormData({...formData, "genre": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                {Array.from({length: 8}).map((_, i) => <option key={i}>{["Fantasy", "Sci-Fi", "Horror", "Post-Apocalyptic", "Superhero", "Historical", "Mystery", "Romance"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-rose-300 mb-2">Campaign Length</label>
              <select value={formData["campaignLength"]} onChange={e => setFormData({...formData, "campaignLength": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                {Array.from({length: 4}).map((_, i) => <option key={i}>{["One-Shot (1 session)", "Short (2-4 sessions)", "Medium (5-10 sessions)", "Long Campaign (10+ sessions)"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-rose-300 mb-2">Party Size</label>
              <select value={formData["partySize"]} onChange={e => setFormData({...formData, "partySize": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                {Array.from({length: 4}).map((_, i) => <option key={i}>{["2 players", "3-4 players", "5-6 players", "7+ players"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-rose-300 mb-2">Tone</label>
              <select value={formData["tone"]} onChange={e => setFormData({...formData, "tone": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                {Array.from({length: 6}).map((_, i) => <option key={i}>{["Serious & Dramatic", "Humorous & Light", "Dark & Dangerous", "Heroic", "Mystery-driven", "Sandbox"]}[i]</option>)}
              </select>
            </div>          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 rounded-xl font-semibold text-white transition-all disabled:opacity-50">
            {loading ? "Generating..." : "🧙 Generate"}
          </button>
        </form>

        {error && <div className="bg-red-900/40 border border-red-500/40 rounded-xl p-4 text-red-300 mb-6">{error}</div>}

        {result && (
          <div className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 border border-rose-500/20">
            <h2 className="text-xl font-bold text-rose-300 mb-4">Generated Content</h2>
            <div className="whitespace-pre-wrap text-slate-200 leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
