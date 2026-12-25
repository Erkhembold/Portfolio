import RevealText from "@/components/RevealText"

const glass = "rounded-full border border-black/10 bg-white/60 backdrop-blur-md shadow-sm px-3 py-1 text-xs font-semibold text-ink"
const frame = "block w-full h-auto rounded-2xl border border-border shadow-md"
const lift = "transition-transform duration-500 ease-out motion-reduce:transition-none"

// Fill these in when the files are ready. Put images in public/projects/tuluvly/.
type Shot = { src: string; alt: string }
const deckSlides: Shot[] = [] // e.g. { src: "/projects/tuluvly/deck-1.webp", alt: "Tuluvly deck: the problem" }
const surveyShot: Shot | null = null // e.g. { src: "/projects/tuluvly/student-survey.webp", alt: "Student survey results" }
const parentBreakdown = "" // e.g. "200 parent responses: ..."

function Badges({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className={glass}>{item}</li>
      ))}
    </ul>
  )
}

function Slot({ shot, label }: { shot: Shot | null | undefined; label: string }) {
  if (shot) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={shot.src} alt={shot.alt} loading="lazy" className={frame} />
  }
  return (
    <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted">
      {label}
    </div>
  )
}

function Tuluvly() {
  return (
    <article className="space-y-10">
      <div className="space-y-4 max-w-3xl">
        <Badges items={["Featured", "Published on the App Store", "2026"]} />
        <RevealText as="h2" className="text-4xl md:text-6xl font-black tracking-tight">Tuluvly</RevealText>
        <p className="text-lg text-ink">A family chores and rewards app for iOS that I co-founded and co-developed with a team.</p>
        <p className="text-muted leading-relaxed">Parents create tasks, children complete them to earn points, and points turn into rewards the family chooses. The app is lightweight (3.1 MB) and ad-free.</p>
      </div>

      <div className="space-y-3 max-w-3xl">
        <h3 className="text-xl font-bold">Research before building</h3>
        <p className="text-muted leading-relaxed">
          Before writing the app, our team ran separate Google Forms surveys for students and parents (about 300 responses combined), including a 100-response student survey, <span lang="mn">“Сурагчдын хувийн зохион байгуулалт ба сэтгэл түгшил”</span> (students’ personal organization and anxiety). Alongside qualitative and quantitative youth research, this shaped three goals: address how gaps in personal organization can cause stress and family conflict, establish a digital time-planning system, and build trust-based communication between parents and children.
        </p>
        <p className="rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted">
          {parentBreakdown || "Parent survey breakdown coming soon."}
        </p>
      </div>

      {/* Front and center */}
      <figure className="mx-auto max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/tuluvly/app-store-description.webp" width={900} height={1628} alt="Tuluvly App Store description in Mongolian and English" className={`${frame} ${lift} hover:-translate-y-1`} />
      </figure>

      {/* Album */}
      <div className="mx-auto max-w-2xl grid grid-cols-2 gap-4 md:gap-6 items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/tuluvly/welcome-screen.webp" width={700} height={1421} loading="lazy" alt="Tuluvly welcome screen with Sign in with Apple" className={`${frame} ${lift} -rotate-2 hover:rotate-0`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/tuluvly/parent-today.webp" width={700} height={1333} loading="lazy" alt="Tuluvly parent dashboard for a demo family" className={`${frame} ${lift} rotate-2 hover:rotate-0`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/tuluvly/app-store-header.webp" width={1290} height={581} loading="lazy" alt="Tuluvly on the App Store: family chores and rewards" className={`${frame} ${lift} col-span-2 hover:-translate-y-1`} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 items-start">
        {deckSlides.length
          ? deckSlides.map((shot) => <Slot key={shot.src} shot={shot} label="" />)
          : <Slot shot={null} label="Deck slides coming soon" />}
        <Slot shot={surveyShot} label="Student survey screenshot coming soon" />
      </div>
    </article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="px-6 md:px-12 py-16">
      <div className="max-w-5xl mx-auto space-y-20">
        <Tuluvly />

        <article className="space-y-4 border-t border-border pt-12">
          <Badges items={["2026", "Free", "Bilingual"]} />
          <RevealText as="h2" className="text-2xl md:text-3xl font-bold">ScholarCompass Mongolia</RevealText>
          <p className="max-w-3xl text-muted leading-relaxed">A free bilingual educational platform that gives Mongolian students English and international exam preparation (IELTS and SAT), scholarship listings, and competition resources in one place.</p>
          <div className="flex flex-wrap gap-6">
            <a href="https://scholar-compass-youth-opportunities.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:opacity-70 transition-opacity">Visit ScholarCompass</a>
            <a href="https://www.instagram.com/scholarcompass_mongolia" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:opacity-70 transition-opacity">Instagram: @scholarcompass_mongolia</a>
          </div>
          <div className="grid gap-4 md:grid-cols-2 items-start pt-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/scholarcompass/platform.webp" width={1277} height={865} loading="lazy" alt="ScholarCompass home page with the Winter 2026 100-Word Pitch Competition countdown" className={frame} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/scholarcompass/instagram.webp" width={1408} height={715} loading="lazy" alt="ScholarCompass Mongolia Instagram profile and recent posts" className={frame} />
          </div>
        </article>

        <article className="space-y-4 border-t border-border pt-12">
          <Badges items={["2025–2026"]} />
          <RevealText as="h2" className="text-2xl md:text-3xl font-bold">International Translation — Environment &amp; Mining</RevealText>
          <ul className="max-w-3xl space-y-3 text-muted leading-relaxed">
            <li><strong className="text-ink">UNCCD COP17 (August 2026, Ulaanbaatar):</strong> Volunteer interpreter and narrator, explaining the Selbe 20-Minute City project to international guests.</li>
            <li><strong className="text-ink">Mining Week 2025:</strong> Volunteer multilingual translator, supporting the Ministry of Industry in communicating with foreign delegates and guests.</li>
          </ul>
          <div className="grid gap-4 md:grid-cols-2 items-start pt-2">
            <figure className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/projects/translation/cop17.webp" width={1600} height={1200} loading="lazy" alt="Erkhembold beside the UNCCD COP17 Ulaanbaatar 2026 sign" className={frame} />
              <figcaption className="text-sm text-muted">UNCCD COP17, Ulaanbaatar, 2026</figcaption>
            </figure>
            <figure className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/projects/translation/minepro-2025.webp" width={1600} height={1200} loading="lazy" alt="Erkhembold in a volunteer vest at the MinePro 2025 expo" className={frame} />
              <figcaption className="text-sm text-muted">MinePro Expo and Convention, 2025</figcaption>
            </figure>
          </div>
          <Badges items={["Translation", "Environment", "Diplomacy", "Multilingual"]} />
        </article>
      </div>
    </section>
  )
}
