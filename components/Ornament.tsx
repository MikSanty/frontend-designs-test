export default function Ornament({ light = false }: { light?: boolean }) {
  const lineBase = light
    ? "from-transparent to-gold-light"
    : "from-transparent to-gold";
  const lineEnd = light
    ? "from-gold-light to-transparent"
    : "from-gold to-transparent";
  const diamond = light ? "bg-gold-light" : "bg-gold";

  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <span className={`w-10 h-px bg-gradient-to-r ${lineBase}`} />
      <span
        className={`w-1.5 h-1.5 rotate-45 ${diamond} opacity-60`}
      />
      <span className={`w-10 h-px bg-gradient-to-r ${lineEnd}`} />
    </div>
  );
}
