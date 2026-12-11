import { WarpFieldBackground } from "./shaders/warp-field/WarpFieldBackground";
import { VantaRiftExpeditionButton } from "./shaders/aura-weekly-november-2026/VantaRiftExpeditionButton";
import "./shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <WarpFieldBackground
        variant="letters"
        speed={15.0}
        streakOpacity={0.60}
        tileOpacity={0.90}
        fov={75}
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
      <VantaRiftExpeditionButton />
    </div>
  );
}

export default Scene;
