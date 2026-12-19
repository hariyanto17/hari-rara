import { useEffect, useState } from 'react'
import {
  BookOpen,
  CalendarDays,
  Gift,
  Heart,
  Images,
  MessageCircle,
  PartyPopper,
} from 'lucide-react'

const navigationItems = [
  { label: 'Ar-Rum', icon: BookOpen },
  { label: 'Mempelai', icon: Heart },
  { label: 'Acara', icon: CalendarDays },
  { label: 'Galeri', icon: Images },
  { label: 'Ucapan', icon: MessageCircle },
  { label: 'Hadiah', icon: Gift },
  { label: 'Penutup', icon: PartyPopper },
]

function App() {
  const [isOpened, setIsOpened] = useState(false)
  const [hasSlidAway, setHasSlidAway] = useState(false)
  const [showInvitation, setShowInvitation] = useState(false)

  useEffect(() => {
    if (!isOpened) return

    const timeoutId = window.setTimeout(() => setHasSlidAway(true), 7500)
    return () => window.clearTimeout(timeoutId)
  }, [isOpened])

  useEffect(() => {
    if (!hasSlidAway) return

    const timeoutId = window.setTimeout(() => setShowInvitation(true), 2500)
    return () => window.clearTimeout(timeoutId)
  }, [hasSlidAway])

  return (
    <main className="relative isolate grid min-h-svh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-[#1a0808] px-5 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#fff8e9] sm:px-8">
      <div
        aria-hidden={hasSlidAway}
        className={`pointer-events-none absolute inset-0 z-0 transition-transform duration-[2500ms] ease-in-out motion-reduce:transition-none ${hasSlidAway ? '-translate-x-[110vw] sm:-translate-x-[115vw]' : 'translate-x-0'}`}
      >
        <div
          className={`absolute left-1/2 top-0 h-full w-[max(100vw,177.78svh)] -translate-x-1/2 origin-center transition-transform delay-1000 duration-[6000ms] ease-in-out motion-reduce:transition-none ${isOpened ? 'scale-[2] sm:scale-[3.5]' : 'scale-100'}`}
        >
          <img
            aria-hidden="true"
            src="/background.jpeg"
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-[filter] duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? 'blur-0' : 'blur-[3px]'}`}
          />
          <img
            src="/hari-rhaa-cutout.png"
            alt="Hari dan Rara mengenakan busana adat pernikahan"
            className={`absolute bottom-[24svh] left-1/2 h-[min(34svh,22rem)] max-h-full w-auto max-w-[min(100%,12rem)] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_1rem_1.5rem_rgba(0,0,0,0.3)] transition-[filter] duration-1000 ease-in-out motion-reduce:transition-none sm:bottom-[26svh] sm:h-[min(46svh,30rem)] sm:max-w-[18rem] ${isOpened ? 'blur-0' : 'blur-[3px]'}`}
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] transition-all duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? 'bg-transparent backdrop-blur-none' : 'bg-black/15 backdrop-blur-sm'}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-black/55 via-black/10 to-black/40 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? 'opacity-0' : 'opacity-100'}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 z-20 border border-amber-100/40 transition-opacity duration-700 sm:inset-6 ${isOpened ? 'opacity-0' : 'opacity-100'}`}
      />

      <div
        aria-hidden={isOpened}
        className={`relative z-10 pt-5 text-center transition-all duration-700 ease-in-out motion-reduce:transition-none sm:pt-10 ${isOpened ? 'pointer-events-none -translate-y-4 opacity-0 blur-sm' : 'translate-y-8 opacity-100 blur-0'}`}
      >
        <p className="text-2xl font-medium uppercase tracking-[0.18em] text-amber-100/90 sm:text-[1.75rem]">
          The Wedding Of
        </p>
        <h1 className="mt-2 font-script text-6xl leading-none text-amber-100 sm:mt-3 sm:text-8xl">
          Hari &amp; Rara
        </h1>
      </div>

      <div aria-hidden="true" className="relative z-10 min-h-0" />

      <div
        aria-hidden={isOpened}
        className={`relative z-10 mx-auto flex w-full max-w-sm flex-col items-center gap-2 pb-2 text-center transition-all duration-700 ease-in-out motion-reduce:transition-none ${isOpened ? 'pointer-events-none translate-y-4 opacity-0 blur-sm' : 'translate-y-0 opacity-100 blur-0'}`}
      >
        <div className="space-y-0.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-100 sm:text-sm">
            Kepada YTH.
          </p>
          <p className="text-sm font-medium text-amber-50 sm:text-base">
            Bapak/Ibu/Saudara/i
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpened(true)}
          className="mt-1 rounded-full border border-amber-100/70 bg-black/30 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-amber-50 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
        >
          Buka Undangan
        </button>
        <p className="max-w-xs text-xs leading-relaxed tracking-wide text-amber-50/90 sm:max-w-md sm:text-sm">
          Kami mengundang Anda untuk merayakan hari bahagia kami
        </p>
      </div>

      {showInvitation && (
        <>
          <section
            id="ar-rum"
            className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto px-5 pb-24 pt-10 text-center sm:px-8"
          >
            <div className="w-full max-w-2xl space-y-5 rounded-3xl border border-amber-100/25 bg-black/40 px-6 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-12">
              <p
                lang="ar"
                dir="rtl"
                className="font-serif text-3xl leading-relaxed text-amber-100 sm:text-4xl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="text-sm leading-7 text-amber-50/95 sm:text-base sm:leading-8">
                Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan
                pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu
                merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta
                dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar
                terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200">
                QS. Ar-Rum: 21
              </p>
            </div>
          </section>

          <nav
            aria-label="Navigasi undangan"
            className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 rounded-2xl border border-amber-100/20 bg-[#1a0808]/90 px-1 pt-2 pb-2 text-amber-50 shadow-[0_-8px_24px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          >
            <div className="mx-auto grid max-w-3xl grid-cols-7">
              {navigationItems.map(({ label, icon: Icon }, index) => (
                <div
                  key={label}
                  aria-current={index === 0 ? 'page' : undefined}
                  className={`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-center ${index === 0 ? 'text-amber-200' : 'text-amber-50/75'}`}
                >
                  <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                  <span className="whitespace-nowrap text-[0.55rem] leading-none sm:text-xs">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </nav>
        </>
      )}
    </main>
  )
}

export default App
