import type { ComponentType, SVGProps } from "react";
import { CONTACT } from "../data";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  Instagram,
  Facebook,
  WhatsApp,
} from "./icons";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: IconType;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 border-2 border-line-dark bg-graphite-800 px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-putty transition-colors hover:border-tape hover:text-tape"
    >
      <Icon width={18} height={18} />
      {label}
    </a>
  );
}

function Detail({
  icon: Icon,
  term,
  desc,
  href,
}: {
  icon: IconType;
  term: string;
  desc: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
      <Icon width={18} height={18} className="mt-0.5 shrink-0 text-tape" />
      <div>
        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-dark">
          {term}
        </dt>
        <dd className="mt-1 text-sm text-putty">
          {href ? (
            <a href={href} className="transition-colors hover:text-tape">
              {desc}
            </a>
          ) : (
            desc
          )}
        </dd>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="grid-paper--dark bg-graphite text-putty"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
          {/* ---- the ask ---- */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 border-2 border-tape bg-tape" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-dark">
                Let’s talk
              </span>
            </div>

            <h2 className="mt-4 font-display text-5xl leading-[0.95] sm:text-6xl">
              Got a list?{" "}
              <span className="text-tape">Call me.</span>
            </h2>

            <p className="mt-5 max-w-md leading-relaxed text-muted-dark">
              Tell me what’s broken, sagging, leaking or half-built. I’ll give
              you a straight quote — usually the same day — and a time I’ll
              actually show up.
            </p>

            <a
              href={CONTACT.phoneHref}
              className="group mt-8 inline-flex items-center gap-4"
            >
              <span className="flex h-12 w-12 items-center justify-center border-2 border-tape bg-tape text-graphite">
                <Phone width={22} height={22} />
              </span>
              <span className="font-display text-4xl text-putty transition-colors group-hover:text-tape sm:text-5xl">
                {CONTACT.phone}
              </span>
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              <SocialLink
                href={CONTACT.socials.whatsapp}
                icon={WhatsApp}
                label="WhatsApp"
              />
              <SocialLink
                href={CONTACT.socials.instagram}
                icon={Instagram}
                label="Instagram"
              />
              <SocialLink
                href={CONTACT.socials.facebook}
                icon={Facebook}
                label="Facebook"
              />
              <SocialLink href={CONTACT.emailHref} icon={Mail} label="Email" />
            </div>
          </div>

          {/* ---- the details card ---- */}
          <div className="border-2 border-line-dark bg-graphite-800 p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-tape">
              The details
            </h3>
            <dl className="mt-5 flex flex-col divide-y divide-line-dark">
              <Detail
                icon={MapPin}
                term="Service area"
                desc={CONTACT.serviceArea}
              />
              <Detail icon={Clock} term="Hours" desc={CONTACT.hours} />
              <Detail
                icon={Mail}
                term="Email"
                desc={CONTACT.email}
                href={CONTACT.emailHref}
              />
              <Detail icon={Check} term="Credentials" desc={CONTACT.license} />
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
