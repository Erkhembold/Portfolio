type Photo = { src: string; top: string; bottom: string }

const photos: Photo[] = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0800-LsCMadwISLdapR1lFd9KTT8CLoPTpx.jpeg", top: "MFF U14", bottom: "League Trophy" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0830-nlIQJ39FKV7PTGmzR12dDlz0SFs9La.jpeg", top: "Team", bottom: "Celebration" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2425-ZfQSsTyosNLKhgoLDt4caRf7781n9W.jpeg", top: "Futsal", bottom: "Action" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0803-kdGj1AbP2Q4XetZArOj7hUGSwz1lvT.jpeg", top: "Team Photo", bottom: "With Fans" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_3270-mIBTXRAF2oItc6jTd3E1Qfebk4yWVy.jpeg", top: "Erkhembold", bottom: "In Jersey" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_3260-ZY7qf51SmIxVeeiVDE3RYz0j04FrbK.jpeg", top: "Teammates", bottom: "Walking" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4172-Mmd41avqdxBxJRWFHGz9dZWsMiISol.jpeg", top: "Defensive", bottom: "Stance" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_3721-3SuoGJH2aaR6wmGBm2AbjsR95e417W.jpeg", top: "Against", bottom: "Opponents" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4001-dSlbbbikbj5vcCl4tMZjii5KXlyCVA.jpeg", top: "Near The", bottom: "Goal" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5759%20%281%29-kzfznoa81frt9EyUlp2hLzyLO6IfD4.jpeg", top: "Aerial", bottom: "Duel" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0872-oiI7ChmeFkUlE504z4ESkbi0XXv0o6.jpeg", top: "Gothia Cup", bottom: "Stadium" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0628%20%281%29-FcQgNyeeu6cVPmyxVZCVutmCp3YeEc.jpeg", top: "Dribbling", bottom: "Past Defender" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5758%20%281%29-99rJHMUSc796xq9ZxIORKTkfmodqKD.jpeg", top: "Scoring", bottom: "Past Keeper" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5761%20%281%29-p0JMRdETqrvcO7AR8yjymaPtvgKd8D.jpeg", top: "Goal Line", bottom: "Action" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5167-b9aMHGlOTJyoadXj7SKyYTHxyRAfQ7.jpeg", top: "Dribbling", bottom: "Vs Defender" },
]

export default function FootballGallery() {
  return (
    <section className="px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {photos.map((photo) => (
          <a
            key={photo.src}
            href={photo.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-[4/5] overflow-hidden rounded-lg border border-border bg-neutral-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={`${photo.top} ${photo.bottom}`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />

            <span className="absolute top-4 left-4 text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {photo.top}
            </span>
            <span className="absolute bottom-4 right-4 text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {photo.bottom}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
