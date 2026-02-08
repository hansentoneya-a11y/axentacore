export default function SectionHeader({
  subtitle,
  title,
  description,
  centered = false,
}) {
  return (
    <div
      className={`mb-16 md:mb-24 ${
        centered ? "text-center mx-auto max-w-3xl" : "max-w-4xl"
      }`}
    >
      <div
        className={`flex flex-col ${centered ? "items-center" : "items-start"}`}
      >
        {subtitle && (
          <span className="mb-4 inline-block py-1 px-3 rounded text-sm font-bold tracking-widest uppercase bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
            {subtitle}
          </span>
        )}

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-foreground)] mb-6">
          {title}
        </h2>

        {/* Decorative Line */}
        <div className="w-24 h-2 bg-[var(--color-primary)] mb-8 rounded-full" />

        {description && (
          <p className="text-xl md:text-2xl text-[var(--color-muted)] leading-relaxed text-balance">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
