type Props = { className?: string; tone?: "gold" | "cream" };

export default function Logo({ className = "", tone = "gold" }: Props) {
  const color = tone === "gold" ? "#E5B53C" : "#F6F1E4";
  return (
    <span className={`inline-flex items-baseline gap-1 font-display ${className}`}>
      <span style={{ color }} className="text-[1.4em] font-semibold tracking-tight">
        Zynta
      </span>
    </span>
  );
}
