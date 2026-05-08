type Props = {
  label: string;
  tone?: "dark" | "light";
};

export default function SectionLabel({ label, tone = "dark" }: Props) {
  const color = tone === "dark" ? "text-cream" : "text-navy-900";
  return (
    <div className={`flex justify-center ${color}`}>
      <span className="pill-label">{label}</span>
    </div>
  );
}
