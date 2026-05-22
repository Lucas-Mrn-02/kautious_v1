import { useState } from "react";

import IntroScreen from "./components/IntroScreen";
import TrainingScreen from "./components/TrainingScreen";
import ModulePage from "./components/ModulePage";

import "./App.css";

type Screen = "intro" | "training" | "poste" | "gestes";

export default function App() {
  const [screen, setScreen] = useState<Screen>("intro");

  if (screen === "intro") {
    return <IntroScreen onEnter={() => setScreen("training")} />;
  }

  if (screen === "poste") {
    return (
      <ModulePage
        variant="poste"
        title="Accueil sécurité au poste"
        onBack={() => setScreen("training")}
      />
    );
  }

  if (screen === "gestes") {
    return (
      <ModulePage
        variant="gestes"
        title="Accueil sécurité gestes et postures"
        onBack={() => setScreen("training")}
      />
    );
  }

  return (
    <TrainingScreen
      onOpenPoste={() => setScreen("poste")}
      onOpenGestes={() => setScreen("gestes")}
    />
  );
}