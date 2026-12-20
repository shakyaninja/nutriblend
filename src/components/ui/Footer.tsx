import logo from '@/assets/branding/logo_transparent.png'
import officialData from '@/data/data.json'
import { ArrowIcon } from '@/components/common/ArrowIcon'

const officialText = (value: string) => value.replace(/\[cite:\s*\d+\]/g, '').trim()
const company = officialData.company_details
const contact = officialData.contact_details
const team = officialData.leadership_and_team
const socials = officialData.social_media

export function Footer() {
  return (
    <footer id="contact" className="relative z-20 overflow-hidden border-t border-white/10 bg-stone-950 px-6 py-12 text-stone-300 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.07] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-amber-200/20" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-amber-200/15" />
          <div className="relative grid gap-10 md:grid-cols-[1.4fr_0.8fr] md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-amber-300">{officialText(company.slogans[0])}</p>
              <h2 className="max-w-2xl text-balance text-[clamp(2.2rem,6vw,5rem)] font-bold uppercase leading-[0.95] tracking-[0.03em] text-stone-100 sm:whitespace-nowrap">
                {officialText(company.name)}
              </h2>
              <p className="mt-6 max-w-lg text-justify text-sm leading-relaxed text-stone-400 sm:text-base">
                {officialText(company.vision)}
              </p>
            </div>
            <a href={`mailto:${officialText(contact.primary_email)}`} className="group flex min-w-0 items-center justify-between gap-3 border-b border-white/20 pb-3 text-sm text-stone-200 transition-colors hover:border-amber-300 hover:text-amber-200">
              <span className="min-w-0 break-all">{officialText(contact.primary_email)}</span>
              <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div id="about" className="grid gap-10 py-12 md:grid-cols-[0.8fr_1fr_1fr] md:gap-12">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Explore</p>
            <nav className="flex flex-col items-start gap-3 text-sm text-stone-400">
              <a href="/product/" className="transition-colors hover:text-white">Products</a>
              <a href="#about" className="transition-colors hover:text-white">About {officialText(company.name)}</a>
              <a href="#contact" className="transition-colors hover:text-white">Get in touch</a>
              <a href="/privacy-policy/" className="transition-colors hover:text-white">Privacy Notice</a>
              <a href="/returns-and-refunds/" className="transition-colors hover:text-white">Returns and Refund Policy</a>
            </nav>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Leadership</p>
            <div className="space-y-3 text-xs leading-relaxed text-stone-500">
              {team.map((member) => (
                <div key={member.name}>
                  <p className="text-stone-300">{officialText(member.name)}</p>
                  <p>{officialText(member.role)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Contact</p>
            <div className="space-y-1 text-xs leading-relaxed text-stone-500">
              <p>{officialText(contact.address)}</p>
              <p>{officialText(contact.support_email)}</p>
            </div>
            <div className="flex gap-4 text-xs md:justify-end">
              <a href={socials.facebook} target="_blank" rel="noreferrer" className="hover:text-white">Facebook</a>
              <a href={socials.instagram} target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            </div>
            <img src={logo.src} alt="NutriBlend Health" className="ml-auto h-auto w-56 max-w-full object-contain object-right sm:w-72" />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs leading-relaxed text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NutriBlend Health. All rights reserved.</span>
          <span>Parent company: {officialText(company.parent_company)}</span>
        </div>
      </div>
    </footer>
  )
}
