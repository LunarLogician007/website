/* === Tweaks panel — theme + background controls === */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "teal",
  "grid": true,
  "circuit": true,
  "aurora": true
}/*EDITMODE-END*/;

function TweaksApp() {
  // hydrate defaults from localStorage if user changed them on another page
  const saved = (window.__site && window.__site.getSaved && window.__site.getSaved()) || {};
  const hydrated = {
    ...TWEAK_DEFAULTS,
    ...(saved.theme ? { theme: saved.theme } : {}),
    ...(saved.grid != null ? { grid: saved.grid !== '0' } : {}),
    ...(saved.circuit != null ? { circuit: saved.circuit !== '0' } : {}),
    ...(saved.aurora != null ? { aurora: saved.aurora !== '0' } : {}),
  };
  const [t, setTweak] = useTweaks(hydrated);

  React.useEffect(() => { window.__site && window.__site.setTheme(t.theme); }, [t.theme]);
  React.useEffect(() => { window.__site && window.__site.setGrid(t.grid); }, [t.grid]);
  React.useEffect(() => { window.__site && window.__site.setCircuit(t.circuit); }, [t.circuit]);
  React.useEffect(() => { window.__site && window.__site.setAurora(t.aurora); }, [t.aurora]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent theme" />
      <TweakRadio
        label="Palette"
        value={t.theme}
        options={["teal", "amber", "violet", "ember"]}
        onChange={(v) => setTweak("theme", v)}
      />
      <TweakSection label="Background" />
      <TweakToggle
        label="Grid lines"
        value={t.grid}
        onChange={(v) => setTweak("grid", v)}
      />
      <TweakToggle
        label="Circuit traces"
        value={t.circuit}
        onChange={(v) => setTweak("circuit", v)}
      />
      <TweakToggle
        label="Aurora glow"
        value={t.aurora}
        onChange={(v) => setTweak("aurora", v)}
      />
    </TweaksPanel>
  );
}

const root = document.createElement("div");
root.id = "tweaks-root";
document.body.appendChild(root);
ReactDOM.createRoot(root).render(<TweaksApp />);
