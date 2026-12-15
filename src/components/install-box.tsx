'use client';

import { useState } from 'react';

const TABS = [
  {
    id: 'unix',
    label: 'Linux / macOS',
    command: 'curl -fsSL https://www.hadal.run/install.sh | sh',
  },
  {
    id: 'windows',
    label: 'Windows',
    command: 'irm https://www.hadal.run/install.ps1 | iex',
  },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function InstallBox() {
  const [tab, setTab] = useState<TabId>('unix');
  const [copied, setCopied] = useState(false);
  const current = TABS.find((t) => t.id === tab) ?? TABS[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="install">
      <div className="install-tabs" role="tablist" aria-label="Install platform">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`install-tab${tab === t.id ? ' is-active' : ''}`}
            onClick={() => {
              setTab(t.id);
              setCopied(false);
            }}
          >
            {t.label}
          </button>
        ))}
        <span className="install-direct">
          script: <a href={`/${tab === 'unix' ? 'install.sh' : 'install.ps1'}`}>{tab === 'unix' ? 'install.sh' : 'install.ps1'}</a>
        </span>
      </div>
      <div className="install-row">
        <span className="install-prompt" aria-hidden="true">$</span>
        <code className="install-cmd">{current.command}</code>
        <button type="button" className="install-copy" onClick={copy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <p className="install-note">
        Installs the latest release to <code>~/.local/bin/hadal</code>, verifies its SHA-256,
        and needs no sudo. No Node, Python, or browser required at runtime.
      </p>
    </div>
  );
}
