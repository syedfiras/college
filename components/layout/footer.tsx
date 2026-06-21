import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/constants/site";

export function Footer() {
  return (
    <footer id="contact" className="bg-primary pb-6 pt-16 text-white md:pb-10">
      <div className="container-premium">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-white text-primary">
                <GraduationCap aria-hidden />
              </span>
              <div>
                <p className="font-display text-xl font-extrabold">Astra Institute</p>
                <p className="text-sm text-white/64">Admissions designed around clarity and career outcomes.</p>
              </div>
            </div>
            <p className="mt-6 max-w-md leading-7 text-white/68">
              A future-focused institute experience for ambitious students and families who want confidence before they commit.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold">Explore</h3>
            <div className="mt-4 grid gap-3">
              {navItems.filter((item) => item.href !== "#").map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-semibold text-white/70 transition hover:text-white">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold">Admissions desk</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              <p className="flex gap-2"><Phone className="size-4 shrink-0" aria-hidden /> +91 90000 00000</p>
              <p className="flex gap-2"><Mail className="size-4 shrink-0" aria-hidden /> admissions@astra.edu</p>
              <p className="flex gap-2"><MapPin className="size-4 shrink-0" aria-hidden /> Knowledge Park, Chennai</p>
            </div>
            <Button asChild variant="secondary" className="mt-6">
              <a href="#apply">Start Application</a>
            </Button>
          </div>
        </div>
        <div className="mt-12 border-t border-white/12 pt-6 text-sm text-white/54">
          © 2026 Astra Institute. Built for transparent admissions.
        </div>
      </div>
    </footer>
  );
}
