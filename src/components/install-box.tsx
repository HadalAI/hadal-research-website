'use client';

import { useEffect, useState } from 'react';

const TABS = [
  {
    id: 'unix',
    label: 'Linux and macOS',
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

  useEffect(() => {
    const platform =
      (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
      navigator.platform ??
      '';
    if (/win/i.test(platform) || /Windows/i.test(navigator.userAgent)) {
      setTab('windows');
    }
  }, []);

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
    <div className="install-box">
      <div className="install-head">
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
        </div>
        <a
          className="install-script"
          href={`/${tab === 'unix' ? 'install.sh' : 'install.ps1'}`}
        >
          Read {tab === 'unix' ? 'install.sh' : 'install.ps1'}
        </a>
      </div>
      <div className="install-row">
        <div className="install-command">
          <span className="install-prompt" aria-hidden="true">
            $
          </span>
          <code className="install-cmd">{current.command}</code>
        </div>
        <button type="button" className="install-copy" onClick={copy} aria-live="polite">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="install-note">
        Installs to <code>~/.local/bin/hadal</code>, verifies its SHA-256 and needs no sudo.
        No runtime dependencies.
      </p>
    </div>
  );
}
