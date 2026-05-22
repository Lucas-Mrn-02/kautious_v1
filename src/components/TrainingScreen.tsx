type TrainingScreenProps = {
  onOpenPoste: () => void;
  onOpenGestes: () => void;
};

export default function TrainingScreen({
  onOpenPoste,
  onOpenGestes,
}: TrainingScreenProps) {
  return (
    <main className="training-screen">
      <div className="module-reveal-background">
        <div className="module-reveal-strip module-reveal-strip-left" />
        <div className="module-reveal-strip module-reveal-strip-right" />
      </div>

      <div className="module-diagonal-separator" />

      <div className="transition-logo">
        <span className="transition-logo-k">K</span>
        <span className="transition-logo-rest">autious</span>
      </div>

      <section className="module-split-only">
        <button
          className="split-module-card split-module-card-left"
          onClick={onOpenPoste}
        >
          <h2>Accueil sécurité au poste</h2>
        </button>

        <button
          className="split-module-card split-module-card-right"
          onClick={onOpenGestes}
        >
          <h2>Accueil sécurité gestes et postures</h2>
        </button>
      </section>
    </main>
  );
}