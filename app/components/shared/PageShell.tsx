interface PageShellProps {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}

export function PageShell({ eyebrow, title, children }: PageShellProps) {
  return (
    <div className="bg-[#1C1C1E] min-h-[60vh]">
      {/* Header */}
      <div className="border-b border-[#B8963E]/10">
        <div className="container mx-auto px-6 py-20 md:py-28">
          {eyebrow && (
            <span
              className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] mb-4 block"
              style={{ fontFamily: "'Cormorant SC', serif" }}
            >
              {eyebrow}
            </span>
          )}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-light text-[#D4C5B0]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16 md:py-24">
        {children}
      </div>
    </div>
  );
}
