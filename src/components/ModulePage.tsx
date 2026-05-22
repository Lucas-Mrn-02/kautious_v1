type ModulePageProps = {
  variant: "poste" | "gestes";
  title: string;
  onBack: () => void;
};

const moduleBlocks = {
  poste: ["Polisseur", "Fondeur", "Sertisseur", "Tailleur"],
  gestes: [
    "Postures essentielles",
    "Gestes répétitifs",
    "Prévention fatigue",
    "Validation réflexes",
  ],
};

export default function ModulePage({
  variant,
  title,
  onBack,
}: ModulePageProps) {
  return (
    <main className={`module-page module-page-${variant}`}>
      <div className={`module-entry-bar module-entry-bar-${variant}`} />

      <button className="module-back-button" onClick={onBack}>
        ← Modules
      </button>

      <section className="module-hero">
        <p className="module-page-kicker">
          Kautious x [insérer le nom d'une entreprise]
        </p>

        <h1>{title}</h1>
      </section>

      <section className="module-training-grid">
        {moduleBlocks[variant].map((block) => (
          <button className="module-training-block" key={block}>
            <h2>{block}</h2>
          </button>
        ))}
      </section>

      <div className="module-page-footer-logo">
        <span>K</span>
        <span>autious</span>
      </div>
    </main>
  );
}