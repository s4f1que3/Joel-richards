import { Briefcase, GraduationCap, Globe2, Award, MapPin } from "lucide-react";
import { experience, education, skills, type Role } from "@/lib/profile";

function Badge({ name }: { name: string }) {
  const initials = name
    .split(/[\s:,&]+/)
    .filter((w) => /^[A-Z]/.test(w) && !["The", "Of", "And"].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-sm">
      {initials}
    </span>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-text-primary">{title}</h2>
    </div>
  );
}

/* Highlights strip under the hero */
export function Highlights() {
  const items = [
    { icon: Briefcase, value: "10+ years", label: "Trade policy practice" },
    { icon: Globe2, value: "CARICOM · OECS · Geneva", label: "Regional and multilateral work" },
    { icon: GraduationCap, value: "PhD · MSc · BSc", label: "International relations & trade" },
    { icon: Award, value: `${skills.length} skills`, label: "Endorsed by peers" },
  ];
  return (
    <section className="border-y border-border-color bg-white">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {items.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-start gap-3">
            <span className="mt-0.5 rounded-lg bg-accent-soft p-2 text-primary">
              <Icon size={16} />
            </span>
            <div>
              <p className="text-sm font-semibold text-text-primary">{value}</p>
              <p className="text-xs text-text-secondary">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Experience timeline */
export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeader eyebrow="Experience" title="Career timeline" />
      <ol className="relative ml-5 border-l-2 border-accent-soft">
        {experience.map((role: Role) => (
          <li key={`${role.title}-${role.period}`} className="relative pb-10 pl-10 last:pb-0">
            <span
              className={`absolute -left-[11px] top-2 h-5 w-5 rounded-full border-4 border-white ${
                role.current ? "bg-primary ring-2 ring-primary/30" : "bg-accent"
              }`}
            />
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <Badge name={role.organisation} />
                  <div>
                    <h3 className="font-semibold leading-snug text-text-primary">{role.title}</h3>
                    <p className="text-sm text-text-secondary">
                      {role.organisation}
                      {role.type && <span> · {role.type}</span>}
                    </p>
                  </div>
                </div>
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                    role.current ? "bg-primary/10 text-primary" : "bg-surface text-text-secondary"
                  }`}
                >
                  {role.period}
                </span>
              </div>
              {role.location && (
                <p className="mt-3 flex items-center gap-1.5 text-xs text-text-secondary">
                  <MapPin size={12} /> {role.location}
                </p>
              )}
              {role.description && (
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{role.description}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* Education cards */
export function Education() {
  return (
    <section id="education" className="border-t border-border-color bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <SectionHeader eyebrow="Education" title="Academic background" />
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((d) => (
            <div
              key={d.qualification}
              className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            >
              <span className="h-fit rounded-xl bg-accent-soft p-3 text-primary">
                <GraduationCap size={20} />
              </span>
              <div>
                <p className="text-xs font-medium text-primary">{d.period}</p>
                <h3 className="mt-1 font-semibold leading-snug text-text-primary">{d.qualification}</h3>
                <p className="text-sm text-text-secondary">{d.institution}</p>
                {d.detail && <p className="mt-3 text-sm leading-relaxed text-text-secondary">{d.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Skills with endorsement counts */
export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeader eyebrow="Skills" title="Areas of expertise" />
      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s.name}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 ${
              s.endorsements >= 20
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-sm ring-transparent"
                : "bg-white text-text-primary ring-border-color"
            }`}
          >
            {s.name}
            {s.endorsements > 0 && (
              <span className={`text-xs ${s.endorsements >= 20 ? "text-white/80" : "text-text-secondary"}`}>
                {s.endorsements}
              </span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
