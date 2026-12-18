export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-800 bg-obsidian-950 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-obsidian-800/50 lg:p-4">
          AUREON AI 2.0 &mdash; NEXT-GENERATION ECOSYSTEM
        </p>
      </div>

      <div className="flex flex-col items-center text-center my-12">
        <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-violet-500 to-cyan-400 bg-clip-text text-transparent mb-6">
          ONE INTELLIGENCE. <br />INFINITE POSSIBILITIES.
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-8">
          The ultimate all-in-one AI platform featuring advanced conversational AI, developer coding workspace, document suites, vision intelligence, voice assistant, and multi-step agents.
        </p>
        <div className="flex gap-4">
          <a
            href="#chat"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 font-semibold text-white shadow-lg hover:from-purple-500 hover:to-violet-500 transition-all"
          >
            Launch Workspace
          </a>
          <a
            href="#docs"
            className="px-8 py-4 rounded-xl glass-panel font-semibold text-gray-200 hover:bg-gray-800 transition-all"
          >
            Architecture Docs
          </a>
        </div>
      </div>

      <div className="grid text-center lg:grid-cols-3 lg:text-left gap-6 w-full max-w-6xl mt-12">
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-purple-400 mb-2">Aureon Core & Code</h2>
          <p className="text-gray-400">Advanced reasoning, streaming responses, and secure sandboxed code execution across 20+ languages.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-violet-400 mb-2">Documents & Vision</h2>
          <p className="text-gray-400">Create, edit, convert PDFs, Word, Excel, and analyze images with multimodal intelligence.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Voice & Agents</h2>
          <p className="text-gray-400">Hands-free voice interaction with animated orb waveform and multi-step autonomous AI agents.</p>
        </div>
      </div>
    </main>
  );
}
