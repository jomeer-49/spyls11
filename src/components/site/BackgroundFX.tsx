export function BackgroundFX() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute top-[-20%] left-[-10%] h-[60vh] w-[60vh] rounded-full opacity-40 blur-3xl animate-pulse-glow"
        style={{ background: "radial-gradient(circle, #3FC7E8 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] h-[60vh] w-[60vh] rounded-full opacity-30 blur-3xl animate-pulse-glow"
        style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)", animationDelay: "2s" }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
