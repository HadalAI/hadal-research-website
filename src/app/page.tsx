export default function HomePage() {
  return (
    <main className="sheet">
      <section className="rise flex min-h-[58vh] flex-col items-center justify-center py-16 text-center">
        <p className="kicker m-0">Agent · Coming soon</p>
        <h1 className="hero rise rise-1 mt-4 max-w-[28rem]">
          Hadal is building an agent.
        </h1>
        <p className="lede muted rise rise-2 mt-5 max-w-[30rem]">
          Simple, focused, and coming soon. Our earlier models and papers remain available above.
        </p>
        <p className="meta rise rise-2 mt-8 mb-0 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href="mailto:hello@hadal.run?subject=Hadal%20Waitlist">Join waitlist</a>
          <span className="muted" aria-hidden="true">·</span>
          <a href="mailto:hello@hadal.run">hello@hadal.run</a>
          <span className="muted" aria-hidden="true">·</span>
          <a href="https://github.com/HadalAI" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </section>
    </main>
  );
}
