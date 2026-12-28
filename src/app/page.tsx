import Link from 'next/link';
import InstallBox from '@/components/install-box';
import './home.css';

const FEATURES = [
  {
    title: 'Tools, MCP and plugins',
    body: 'Shell, read/write/edit, atomic patches, web fetch, search, screen control, skills, MCP servers over stdio or HTTP, and Hermes or OpenClaw sidecars.',
  },
  {
    title: 'Memory and sessions in SQLite',
    body: 'Sessions, full-text message search, durable memory, autolearn, per-session goals and a tool audit trail live in one local database under ~/.hadal.',
  },
  {
    title: 'Approvals and parallel bots',
    body: 'Pick Smart, Full Access or Always Ask per session. Run hadal orchestrate to fan one prompt out to several bot profiles and optionally synthesize one answer.',
  },
  {
    title: 'Updates built in',
    body: 'The TUI checks for a newer release at startup and tells you when one exists. Run /update or hadal update; the download is checksum-verified and swapped in place.',
  },
];

const COMMANDS = [
  ['hadal', 'Open the TUI'],
  ['hadal chat -q "…"', 'One-shot or line-mode chat'],
  ['hadal orchestrate -p "…"', 'Run several bot profiles at once'],
  ['hadal providers', 'List providers and which are ready'],
  ['hadal auth <provider>', 'Store a key in ~/.hadal/auth.json (0600)'],
  ['hadal doctor', 'Check config, keys, DB and workspace'],
  ['hadal update', 'Install the latest release in place'],
  ['hadal backup', 'Snapshot SQLite with VACUUM INTO'],
];

const RESEARCH = [
  {
    name: 'Qori 1',
    line: 'A 1.7B open model that writes file edits a harness can apply byte-for-byte.',
    href: '/models/qori-1',
  },
  {
    name: 'Qori-OCR',
    line: 'A compact CTC word recogniser for English crops, 4.05 MB as int8.',
    href: '/models/qori-ocr',
  },
  {
    name: 'Publications',
    line: 'Papers, negative results and reproducibility bundles from the lab.',
    href: '/publications',
  },
  {
    name: 'Notes',
    line: 'Working notes and release write-ups.',
    href: '/blog',
  },
];

export default function HomePage() {
  return (
    <main className="hadal-home">
      <section className="hero-band">
        <div className="home-shell hero-inner">
          <img
            src="/pufferfish.svg"
            alt=""
            aria-hidden="true"
            className="hero-fish"
            width={390}
            height={340}
          />
          <h1 className="hero-title">
            <span className="hero-line">Any subscription.</span>
            <span className="hero-line">Any model.</span>
            <span className="hero-line">One lean terminal agent.</span>
          </h1>
          <p className="hero-lede">
            Hadal is a fast, local-first coding agent that lives in your terminal. A single Rust
            binary with a pufferfish mascot, a <span className="hero-nowrap">full-screen TUI</span>, a
            CLI, 313 providers and 3,544 models. No desktop app, no browser tab, no runtime to
            babysit.
          </p>
          <div className="hero-install">
            <InstallBox />
          </div>
          <p className="hero-meta">
            <span className="hero-meta-fact">Rust</span>
            <span className="hero-meta-fact">Apache-2.0</span>
            <span className="hero-meta-fact">v0.2.0</span>
            <a href="https://github.com/okyssta/hadal" target="_blank" rel="noreferrer">
              Source on GitHub
            </a>
            <a href="https://github.com/okyssta/hadal/releases" target="_blank" rel="noreferrer">
              Releases
            </a>
            <Link href="/publications">Research papers</Link>
          </p>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">A full-screen TUI, not a chat box.</h2>
          <p className="section-intro">
            Streaming answers, collapsible thinking and tool blocks, slash autocomplete, a command
            palette, live token and cache meters, and clickable approval modes.
          </p>

          <div className="terminal" role="img" aria-label="Illustrative Hadal TUI session">
            <div className="terminal-bar">
              <span className="terminal-name">hadal</span>
              <span>openrouter/anthropic/claude-sonnet-4.5</span>
              <span>New chat</span>
              <span className="terminal-bar-meta">ready</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line">
                <span className="t-signal">›</span> fix the flaky auth test and explain the change
              </div>
              <div className="terminal-line t-dim">
                thinking: reading the auth test and credential store
              </div>
              <div className="terminal-line">
                <span className="t-signal">[tool]</span> read_file{' '}
                {'{"path":"crates/hadal-cli/src/tui.rs"}'}
              </div>
              <div className="terminal-line t-dim">[read_file 4ms] ok</div>
              <div className="terminal-line">
                <span className="t-signal">[tool]</span> edit_file{' '}
                {'{"path":"crates/hadal-cli/src/tui.rs"}'}
              </div>
              <div className="terminal-line terminal-ask">
                approve? edit_file [y/N] y
              </div>
              <div className="terminal-line t-dim">[edit_file 7ms] patched 1 hunk</div>
              <div className="terminal-line terminal-answer">
                Fixed the stale token check and added a regression test. The session kept the
                prefix cache warm; 2,184 tokens in, 412 out.
              </div>
            </div>
            <div className="terminal-foot">
              <span>ready</span>
              <span>cache 68%</span>
              <span>94 tok/s</span>
              <span>R34%</span>
              <span className="terminal-mode">Always Ask</span>
            </div>
          </div>
          <p className="terminal-caption">
            Illustrative session with example values. The layout follows terminal size and theme.
          </p>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">What is inside</h2>
          <div className="features">
            {FEATURES.map((f) => (
              <article key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
          <p className="features-note">
            Tools, MCP servers and plugins run as your user, so install only what you trust.
          </p>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">Bring your own model.</h2>
          <div className="providers-grid">
            <p className="providers-copy">
              OpenAI, Anthropic, Gemini, Responses/Codex, OpenRouter, CommandCode, DeepSeek, Groq,
              local Ollama and vLLM, plus any OpenAI-compatible endpoint. Connect with{' '}
              <code>/connect</code> or <code>hadal auth</code> and switch live in{' '}
              <code>/models</code>.
            </p>
            <div className="provider-counts">
              <div className="count-item">
                <span className="count-value">313</span>
                <span className="count-label">providers</span>
              </div>
              <div className="count-item">
                <span className="count-value">3,544</span>
                <span className="count-label">models</span>
              </div>
            </div>
          </div>
          <p className="security-note">
            Bring your own key or existing subscription. Credentials stay local in{' '}
            <code>~/.hadal/auth.json</code> with mode 0600; provider wire formats cover OpenAI,
            Anthropic, Gemini, OpenAI Responses and OpenAI-compatible endpoints.
          </p>
        </div>
      </section>

      <section className="home-section" id="install">
        <div className="home-shell">
          <h2 className="section-heading">Get started</h2>
          <ol className="home-steps">
            <li className="home-step">
              <span className="step-num">1</span>
              <div>
                <h3>Install the binary</h3>
                <p>
                  Use the install command at the top of this page, or grab a release archive for
                  Linux x86_64 and ARM64, macOS Intel and Apple Silicon, or Windows x86_64 from
                  GitHub Releases. From source:
                </p>
                <code className="step-code">git clone https://github.com/okyssta/hadal.git &amp;&amp; cd hadal &amp;&amp; cargo build --release</code>
              </div>
            </li>
            <li className="home-step">
              <span className="step-num">2</span>
              <div>
                <h3>Connect a provider</h3>
                <p>
                  Run <code>hadal auth deepseek</code> (or another provider id), or type{' '}
                  <code>/connect</code> inside the TUI. Then pick a model with <code>/models</code>.
                </p>
              </div>
            </li>
            <li className="home-step">
              <span className="step-num">3</span>
              <div>
                <h3>Open the TUI</h3>
                <p>
                  Bare <code>hadal</code> opens the TUI. Use <code>/goal</code>,{' '}
                  <code>/thinking</code>, <code>/compact</code>, <code>/approval</code> and{' '}
                  <code>/status</code>; press <code>Ctrl+P</code> for the command palette.
                </p>
              </div>
            </li>
            <li className="home-step">
              <span className="step-num">4</span>
              <div>
                <h3>Stay current</h3>
                <p>
                  <code>hadal update</code>, or <code>/update</code> in the TUI, checks GitHub
                  Releases, verifies the published SHA-256 and replaces the binary. Set{' '}
                  <code>HADAL_NO_UPDATE_CHECK=1</code> to skip the startup notice.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">Command sheet</h2>
          <div className="cmd-grid">
            {COMMANDS.map(([cmd, desc]) => (
              <div key={cmd} className="cmd-row">
                <code>{cmd}</code>
                <span>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">A single binary, no runtime.</h2>
          <div className="platform-grid">
            <div>
              <p className="platform-copy">
                Release archives ship for Linux x86_64 and ARM64, macOS Intel and Apple Silicon,
                and Windows x86_64. The installer verifies SHA-256 and needs no sudo. No Node,
                Python or browser is required at runtime.
              </p>
              <p className="platform-links">
                <a
                  href="https://github.com/okyssta/hadal/releases"
                  target="_blank"
                  rel="noreferrer"
                >
                  Releases on GitHub
                </a>
                <a href="https://github.com/okyssta/hadal" target="_blank" rel="noreferrer">
                  Source on GitHub
                </a>
                <a href="/install.sh">install.sh</a>
                <a href="/install.ps1">install.ps1</a>
              </p>
            </div>
            <p className="platform-copy">
              Tools, MCP servers and plugins run as your user. Credentials stay local in{' '}
              <code>~/.hadal/auth.json</code> with mode 0600. The binary is Apache-2.0; read it,
              fork it, or build it from source.
            </p>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-shell">
          <h2 className="section-heading">From the lab</h2>
          <p className="section-intro">
            Hadal grows out of Hadal Research. The open models, papers and working notes stay
            available in the archive.
          </p>
          <div className="lab-list">
            {RESEARCH.map((r) => (
              <div key={r.href} className="lab-row">
                <Link href={r.href} className="lab-link">
                  {r.name}
                </Link>
                <p>{r.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
