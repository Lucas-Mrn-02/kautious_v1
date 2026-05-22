type IntroScreenProps = {
  onEnter: () => void;
};

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <main className="intro-screen">
      <div className="intro-block intro-block-dark" />
      <div className="intro-block intro-block-mid" />
      <div className="intro-blue-cut" />

      <button
        className="logo-reveal-button"
        onClick={onEnter}
        aria-label="Entrer dans Kautious"
      >
        <span className="logo-k">K</span>
        <span className="logo-rest">autious</span>
      </button>

      <p className="intro-hint">Cliquez pour ouvrir le module formation</p>
    </main>
  );
}