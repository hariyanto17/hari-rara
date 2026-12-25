import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  BookOpen,
  CalendarPlus,
  CalendarDays,
  Copy,
  Gift,
  Heart,
  Images,
  MapPin,
  MessageCircle,
  Music2,
  PartyPopper,
  Quote,
  Send,
  Sparkles,
  VolumeX,
  X,
} from "lucide-react";
import {
  fetchGuestbookEntries,
  saveGuestbookEntry,
  type GuestbookEntry,
} from "./guestbook.ts";

const navigationItems = [
  { label: "Ar-Rum", icon: BookOpen, section: "ar-rum" as const },
  { label: "Mempelai", icon: Heart, section: "mempelai" as const },
  { label: "Acara", icon: CalendarDays, section: "acara" as const },
  { label: "Love Story", icon: Heart, section: "love-story" as const },
  { label: "Galeri", icon: Images, section: "galeri" as const },
  { label: "Doa", icon: BookOpen, section: "doa" as const },
  { label: "Wishes", icon: Quote, section: "wishes" as const },
  { label: "Ucapan", icon: MessageCircle, section: "ucapan" as const },
  { label: "Hadiah", icon: Gift, section: "hadiah" as const },
  { label: "Penutup", icon: PartyPopper, section: "penutup" as const },
];

type ActiveSection =
  | "ar-rum"
  | "mempelai"
  | "mempelai-pria"
  | "acara"
  | "love-story"
  | "galeri"
  | "ucapan"
  | "doa"
  | "wishes"
  | "hadiah"
  | "penutup";
type NavigationSection =
  | "ar-rum"
  | "mempelai"
  | "acara"
  | "love-story"
  | "galeri"
  | "ucapan"
  | "doa"
  | "wishes"
  | "hadiah"
  | "penutup";
const sectionOrder: ActiveSection[] = [
  "ar-rum",
  "mempelai",
  "mempelai-pria",
  "acara",
  "love-story",
  "galeri",
  "doa",
  "wishes",
  "ucapan",
  "hadiah",
  "penutup",
];
const bankAccountNumber = "040301099609502";
const galleryImages = [
  "/galery/1.JPG",
  "/galery/2.jpeg",
  "/galery/3.jpeg",
  "/galery/4.jpeg",
  "/galery/5.jpeg",
  "/galery/6.jpeg",
  "/galery/7.jpeg",
  "/galery/8.jpeg",
  "/galery/9.jpeg",
  "/galery/10.jpeg",
  "/galery/11.jpeg",
  "/galery/12.jpeg",
  "/galery/13.jpeg",
  "/galery/14.jpeg",
  "/galery/15.jpeg",
  "/galery/16.jpeg",
  "/galery/17.JPG",
  "/galery/18.jpeg",
  "/galery/19.jpeg",
  "/galery/20.jpeg",
];

const weddingTimestamp = new Date("2027-01-03T09:00:00+08:00").getTime();
const weddingLocation =
  "Masjid Agung Al-Ma’arif - Bone, Kabupaten Bone, Sulawesi Selatan";
const calendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams(
  {
    action: "TEMPLATE",
    text: "Pernikahan Hari & Rara",
    dates: "20270103T090000/20270103T140000",
    ctz: "Asia/Makassar",
    details:
      "Mappacci pukul 09.00 WITA, akad nikah pukul 11.00 WITA, dan resepsi pukul 12.00 WITA.",
    location: weddingLocation,
  },
).toString()}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  weddingLocation,
)}`;

function getInviteeName() {
  const name = new URLSearchParams(window.location.search).get("to")?.trim();
  if (!name) return "";

  const [firstCharacter, ...remainingCharacters] = Array.from(name);
  return `${firstCharacter.toLocaleUpperCase("id-ID")}${remainingCharacters.join("")}`;
}

function getInviteeAddress() {
  return (
    new URLSearchParams(window.location.search).get("address")?.trim() ?? ""
  );
}

function InstagramMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px]"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function getCountdown() {
  const totalSeconds = Math.max(
    0,
    Math.floor((weddingTimestamp - Date.now()) / 1000),
  );

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function App() {
  const inviteeName = getInviteeName();
  const inviteeAddress = getInviteeAddress();
  const [isOpened, setIsOpened] = useState(false);
  const [hasSlidAway, setHasSlidAway] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>("ar-rum");
  const [showBrideCard, setShowBrideCard] = useState(false);
  const [showGroomCard, setShowGroomCard] = useState(false);
  const [showEventCard, setShowEventCard] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<
    number | null
  >(null);
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>(
    [],
  );
  const [guestbookName, setGuestbookName] = useState("");
  const [guestbookMessage, setGuestbookMessage] = useState("");
  const [isLoadingGuestbook, setIsLoadingGuestbook] = useState(true);
  const [isSubmittingGuestbook, setIsSubmittingGuestbook] = useState(false);
  const [guestbookLoadError, setGuestbookLoadError] = useState("");
  const [guestbookSubmitError, setGuestbookSubmitError] = useState("");
  const [guestbookNotice, setGuestbookNotice] = useState("");
  const [giftCopyStatus, setGiftCopyStatus] = useState("");
  const [audioPlaybackError, setAudioPlaybackError] = useState("");
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);
  const audioRef = useRef<HTMLAudioElement>(null);
  const activeSectionRef = useRef<ActiveSection>("ar-rum");
  const scrollLockRef = useRef(false);
  const navigationScrollerRef = useRef<HTMLDivElement>(null);
  const activeNavigationItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpened) return;

    const timeoutId = window.setTimeout(() => setHasSlidAway(true), 7500);
    return () => window.clearTimeout(timeoutId);
  }, [isOpened]);

  useEffect(() => {
    if (!hasSlidAway) return;

    const timeoutId = window.setTimeout(() => setShowInvitation(true), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [hasSlidAway]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const overflow = showInvitation ? "" : "hidden";

    root.style.overflow = overflow;
    body.style.overflow = overflow;

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [showInvitation]);

  useEffect(() => {
    if (!showInvitation) return;

    document.getElementById("ar-rum")?.scrollIntoView({ behavior: "smooth" });
  }, [showInvitation]);

  useEffect(() => {
    if (!showInvitation) return;

    const scroller = navigationScrollerRef.current;
    const activeItem = activeNavigationItemRef.current;
    if (!scroller || !activeItem) return;

    const scrollerBounds = scroller.getBoundingClientRect();
    const itemBounds = activeItem.getBoundingClientRect();
    const targetScrollLeft =
      scroller.scrollLeft +
      itemBounds.left -
      scrollerBounds.left -
      (scroller.clientWidth - activeItem.offsetWidth) / 2;

    scroller.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
  }, [activeSection, showInvitation]);

  useEffect(() => {
    if (!showInvitation) return;

    const intervalId = window.setInterval(
      () => setCountdown(getCountdown()),
      1000,
    );
    return () => window.clearInterval(intervalId);
  }, [showInvitation]);

  useEffect(() => {
    if (!showInvitation) return;

    let isCurrent = true;
    fetchGuestbookEntries()
      .then((entries) => {
        if (!isCurrent) return;
        setGuestbookEntries(entries);
        setGuestbookLoadError("");
      })
      .catch((error: unknown) => {
        if (!isCurrent) return;
        setGuestbookLoadError(
          error instanceof Error ? error.message : "Gagal memuat ucapan.",
        );
      })
      .finally(() => {
        if (isCurrent) setIsLoadingGuestbook(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [showInvitation]);

  useEffect(() => {
    if (selectedGalleryImage === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedGalleryImage(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedGalleryImage]);

  useEffect(() => {
    if (activeSection !== "mempelai") return;

    const timeoutId = window.setTimeout(() => {
      activeSectionRef.current = "mempelai-pria";
      setActiveSection("mempelai-pria");
      document
        .getElementById("mempelai-pria")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [activeSection]);

  useEffect(() => {
    if (activeSection !== "mempelai") {
      setShowBrideCard(false);
      return;
    }

    const timeoutId = window.setTimeout(() => setShowBrideCard(true), 1900);
    return () => window.clearTimeout(timeoutId);
  }, [activeSection]);

  useEffect(() => {
    if (activeSection !== "mempelai-pria") {
      setShowGroomCard(false);
      return;
    }

    const timeoutId = window.setTimeout(() => setShowGroomCard(true), 1900);
    return () => window.clearTimeout(timeoutId);
  }, [activeSection]);

  useEffect(() => {
    if (activeSection !== "acara") {
      setShowEventCard(false);
      return;
    }

    const timeoutId = window.setTimeout(() => setShowEventCard(true), 1900);
    return () => window.clearTimeout(timeoutId);
  }, [activeSection]);

  useEffect(() => {
    if (!showInvitation) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const sectionId = visibleSections[0]?.target.id;

        if (scrollLockRef.current) return;

        if (
          sectionId === "ar-rum" ||
          sectionId === "mempelai" ||
          sectionId === "mempelai-pria" ||
          sectionId === "acara" ||
          sectionId === "love-story" ||
          sectionId === "galeri" ||
          sectionId === "doa" ||
          sectionId === "wishes" ||
          sectionId === "ucapan" ||
          sectionId === "hadiah" ||
          sectionId === "penutup"
        ) {
          activeSectionRef.current = sectionId;
          setActiveSection(sectionId);
        }
      },
      { threshold: [0.45, 0.65] },
    );

    document
      .querySelectorAll(
        "#ar-rum, #mempelai, #mempelai-pria, #acara, #love-story, #galeri, #doa, #wishes, #ucapan, #hadiah, #penutup",
      )
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [showInvitation]);

  useEffect(() => {
    if (!showInvitation) return;

    let touchStartY: number | undefined;
    let touchStartTarget: EventTarget | null = null;
    let touchStartScrollTop = 0;
    let touchStartScrollHeight = 0;
    let touchStartClientHeight = 0;
    let touchStartedInScrollContainer = false;
    let touchStartedOnNavigation = false;
    let unlockTimeoutId: number | undefined;

    const releaseScrollLockSoon = () => {
      if (unlockTimeoutId !== undefined) {
        window.clearTimeout(unlockTimeoutId);
      }

      unlockTimeoutId = window.setTimeout(() => {
        scrollLockRef.current = false;
      }, 850);
    };

    const canScrollSectionContent = (
      target: EventTarget | null,
      direction: 1 | -1,
    ) => {
      const scrollContainer =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-section-scroll]")
          : null;

      if (!scrollContainer) return false;
      return direction > 0
        ? scrollContainer.scrollTop + scrollContainer.clientHeight <
            scrollContainer.scrollHeight - 1
        : scrollContainer.scrollTop > 0;
    };

    const moveOneSection = (direction: 1 | -1) => {
      if (scrollLockRef.current) {
        releaseScrollLockSoon();
        return;
      }

      const currentIndex = sectionOrder.indexOf(activeSectionRef.current);
      const nextSection = sectionOrder[currentIndex + direction];

      if (!nextSection) return;

      scrollLockRef.current = true;
      activeSectionRef.current = nextSection;
      setActiveSection(nextSection);
      document
        .getElementById(nextSection)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      releaseScrollLockSoon();
    };

    const onWheel = (event: WheelEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest("[data-horizontal-nav]")
      ) {
        return;
      }

      if (event.deltaY === 0) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      if (canScrollSectionContent(event.target, direction)) return;

      event.preventDefault();
      if (Math.abs(event.deltaY) >= 12) {
        moveOneSection(direction);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY;
      touchStartTarget = event.target;
      touchStartedOnNavigation =
        event.target instanceof Element &&
        event.target.closest("[data-horizontal-nav]") !== null;
      const scrollContainer =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-section-scroll]")
          : null;
      touchStartedInScrollContainer = scrollContainer !== null;
      touchStartScrollTop = scrollContainer?.scrollTop ?? 0;
      touchStartScrollHeight = scrollContainer?.scrollHeight ?? 0;
      touchStartClientHeight = scrollContainer?.clientHeight ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (touchStartedOnNavigation) return;

      if (touchStartY !== undefined && event.touches[0]) {
        const distance = touchStartY - event.touches[0].clientY;
        if (
          distance !== 0 &&
          canScrollSectionContent(touchStartTarget, distance > 0 ? 1 : -1)
        ) {
          return;
        }
        event.preventDefault();
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY;
      if (touchStartedOnNavigation) {
        touchStartY = undefined;
        touchStartTarget = null;
        touchStartedOnNavigation = false;
        touchStartedInScrollContainer = false;
        return;
      }

      if (touchStartY === undefined || endY === undefined) {
        touchStartY = undefined;
        touchStartTarget = null;
        touchStartedOnNavigation = false;
        touchStartedInScrollContainer = false;
        return;
      }

      const distance = touchStartY - endY;
      touchStartY = undefined;
      const startTarget = touchStartTarget;
      touchStartTarget = null;
      const startedContentCanScrollDown =
        touchStartedInScrollContainer &&
        touchStartScrollTop + touchStartClientHeight <
          touchStartScrollHeight - 1;
      const startedContentCanScrollUp =
        touchStartedInScrollContainer && touchStartScrollTop > 0;
      touchStartedInScrollContainer = false;

      if (Math.abs(distance) >= 30) {
        const direction = distance > 0 ? 1 : -1;
        const contentCouldScrollAtStart =
          direction > 0
            ? startedContentCanScrollDown
            : startedContentCanScrollUp;
        if (
          !contentCouldScrollAtStart &&
          !canScrollSectionContent(startTarget, direction)
        ) {
          moveOneSection(direction);
        }
      }
    };

    const onTouchCancel = () => {
      touchStartY = undefined;
      touchStartTarget = null;
      touchStartedOnNavigation = false;
      touchStartedInScrollContainer = false;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.matches("input, textarea, select"))
      ) {
        return;
      }

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        moveOneSection(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        moveOneSection(-1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
      window.removeEventListener("keydown", onKeyDown);
      if (unlockTimeoutId !== undefined) {
        window.clearTimeout(unlockTimeoutId);
      }
      scrollLockRef.current = false;
    };
  }, [showInvitation]);

  const handleGuestbookSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = guestbookName.trim();
    const message = guestbookMessage.trim();
    if (!name || !message) {
      setGuestbookSubmitError("Nama dan ucapan tidak boleh kosong.");
      return;
    }

    setIsSubmittingGuestbook(true);
    setGuestbookSubmitError("");
    setGuestbookNotice("");

    try {
      await saveGuestbookEntry(name, message);
      setGuestbookName("");
      setGuestbookMessage("");
      setGuestbookNotice("Terima kasih, ucapan Anda berhasil dikirim.");

      try {
        setGuestbookEntries(await fetchGuestbookEntries());
        setGuestbookLoadError("");
      } catch (error) {
        setGuestbookLoadError(
          error instanceof Error ? error.message : "Gagal memuat ulang ucapan.",
        );
      }
    } catch (error) {
      setGuestbookSubmitError(
        error instanceof Error ? error.message : "Gagal mengirim ucapan.",
      );
    } finally {
      setIsSubmittingGuestbook(false);
    }
  };

  const handleCopyAccountNumber = async () => {
    setGiftCopyStatus("");

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(bankAccountNumber);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = bankAccountNumber;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.append(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        temporaryInput.remove();

        if (!copied) {
          throw new Error("Browser tidak mengizinkan penyalinan otomatis.");
        }
      }

      setGiftCopyStatus("Nomor rekening berhasil disalin.");
    } catch (error) {
      setGiftCopyStatus(
        error instanceof Error
          ? `Nomor rekening gagal disalin: ${error.message}`
          : "Nomor rekening gagal disalin.",
      );
    }
  };

  const handleOpenInvitation = () => {
    if (
      !document.fullscreenElement &&
      document.documentElement.requestFullscreen
    ) {
      void document.documentElement.requestFullscreen().catch(() => {});
    }

    setIsOpened(true);
    setAudioPlaybackError("");

    const audio = audioRef.current;
    if (!audio) {
      setAudioPlaybackError("Elemen audio tidak tersedia.");
      return;
    }

    audio.volume = 0.8;
    void audio.play().catch((error: unknown) => {
      setAudioPlaybackError(
        error instanceof Error ? error.message : "Audio gagal diputar.",
      );
    });
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) {
      setAudioPlaybackError("Elemen audio tidak tersedia.");
      return;
    }

    if (audio.paused) {
      audio.volume = 0.8;
      setAudioPlaybackError("");
      void audio.play().catch((error: unknown) => {
        setAudioPlaybackError(
          error instanceof Error ? error.message : "Audio gagal diputar.",
        );
      });
    } else {
      audio.pause();
    }
  };

  const scrollToSection = (section: NavigationSection) => {
    scrollLockRef.current = true;
    activeSectionRef.current = section;
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      scrollLockRef.current = false;
    }, 850);
  };

  const cameraPosition = !hasSlidAway
    ? "translate-x-0 translate-y-0"
    : activeSection === "penutup"
      ? "translate-x-0 -translate-y-[9svh] sm:-translate-y-[1svh]"
      : activeSection === "acara" ||
          activeSection === "love-story" ||
          activeSection === "galeri" ||
          activeSection === "doa" ||
          activeSection === "wishes" ||
          activeSection === "ucapan" ||
          activeSection === "hadiah"
        ? "translate-x-0 translate-y-[65svh] sm:translate-y-[130svh]"
        : activeSection === "mempelai-pria"
          ? "translate-x-[50vw] translate-y-0"
          : activeSection === "mempelai"
            ? "-translate-x-[52vw] sm:-translate-x-[55vw] translate-y-0"
            : "-translate-x-[110vw] sm:-translate-x-[115vw] translate-y-0";

  return (
    <main className="relative min-h-svh bg-[#1a0808] text-[#fff8e9]">
      <audio
        ref={audioRef}
        src="/audio/1.mp3"
        preload="none"
        loop
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />
      {isOpened && (
        <button
          type="button"
          aria-label={isMusicPlaying ? "Matikan musik" : "Putar musik"}
          aria-pressed={isMusicPlaying}
          onClick={handleToggleMusic}
          className="fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 flex size-11 items-center justify-center rounded-full border border-amber-100/50 bg-[#351019]/90 text-amber-100 shadow-lg backdrop-blur-md transition-colors hover:bg-[#51202b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-100"
        >
          {isMusicPlaying ? (
            <Music2 aria-hidden="true" size={20} />
          ) : (
            <VolumeX aria-hidden="true" size={20} />
          )}
        </button>
      )}
      {audioPlaybackError && (
        <p
          role="alert"
          className="fixed inset-x-5 top-4 z-50 mx-auto max-w-md rounded-xl border border-red-200/30 bg-black/80 px-4 py-3 text-center text-sm text-red-100 shadow-lg"
        >
          Audio gagal diputar: {audioPlaybackError}
        </p>
      )}
      <div
        aria-hidden={
          hasSlidAway &&
          (activeSection === "ar-rum" ||
            activeSection === "acara" ||
            activeSection === "love-story" ||
            activeSection === "galeri" ||
            activeSection === "doa" ||
            activeSection === "wishes" ||
            activeSection === "ucapan" ||
            activeSection === "hadiah")
        }
        className={`pointer-events-none fixed inset-0 z-0 transition-transform duration-[2600ms] ease-in-out motion-reduce:transition-none ${cameraPosition}`}
      >
        <div
          className={`absolute left-1/2 top-0 h-full w-[max(100vw,177.78svh)] -translate-x-1/2 origin-center transition-transform ease-in-out motion-reduce:transition-none ${activeSection === "penutup" ? "delay-0 duration-[2800ms] scale-100" : `delay-1000 duration-[6000ms] ${isOpened ? "scale-[2] sm:scale-[3.5]" : "scale-100"}`}`}
        >
          <img
            aria-hidden="true"
            src="/background.jpeg"
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-[filter] duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? "blur-0" : "blur-[3px]"}`}
          />
          <img
            src="/hari-rhaa-cutout.png"
            alt="Hari dan Rara mengenakan busana adat pernikahan"
            className={`absolute bottom-[24svh] left-1/2 h-[min(34svh,22rem)] max-h-full w-auto max-w-[min(100%,12rem)] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_1rem_1.5rem_rgba(0,0,0,0.3)] transition-[filter] duration-1000 ease-in-out motion-reduce:transition-none sm:bottom-[26svh] sm:h-[min(46svh,30rem)] sm:max-w-[18rem] ${isOpened ? "blur-0" : "blur-[3px]"}`}
          />
        </div>
      </div>
      <section className="relative isolate z-10 grid min-h-svh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden px-5 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[2] transition-all duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? "bg-transparent backdrop-blur-none" : "bg-black/15 backdrop-blur-sm"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-black/55 via-black/10 to-black/40 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${isOpened ? "opacity-0" : "opacity-100"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3 z-20 border border-amber-100/40 transition-opacity duration-700 sm:inset-6 ${isOpened ? "opacity-0" : "opacity-100"}`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[18%] bottom-[20%] z-[5] flex -translate-y-4 items-center justify-center"
        >
          <img
            src="/cover.png"
            alt=""
            className={`h-full max-h-[min(44svh,24rem)] w-auto max-w-[min(82vw,18rem)] object-contain transition-all duration-700 ease-in-out motion-reduce:transition-none [@media(max-height:700px)]:max-h-[30svh] [@media(max-height:600px)]:max-h-[26svh] ${isOpened ? "scale-95 opacity-0 blur-sm" : "scale-100 opacity-100 blur-0"}`}
          />
        </div>

        <div
          aria-hidden={isOpened}
          className={`relative z-10 pt-5 text-center transition-all duration-700 ease-in-out motion-reduce:transition-none sm:pt-10 ${isOpened ? "pointer-events-none -translate-y-16 opacity-0 blur-sm" : "-translate-y-4 opacity-100 blur-0"}`}
        >
          <p className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.08em] text-amber-100/90 sm:text-base sm:tracking-[0.14em]">
            You are invited to the wedding of
          </p>
          <h1 className="mt-12 font-script text-6xl leading-none text-amber-100 sm:mt-14 sm:text-8xl">
            Rara &amp; Hari
          </h1>
        </div>

        <div aria-hidden="true" className="relative z-10 min-h-0" />

        <div
          aria-hidden={isOpened}
          className={`relative z-10 mx-auto flex w-full max-w-sm flex-col items-center gap-2 pb-2 text-center transition-all duration-700 ease-in-out motion-reduce:transition-none ${isOpened ? "pointer-events-none translate-y-4 opacity-0 blur-sm" : "translate-y-0 opacity-100 blur-0"}`}
        >
          <div className="space-y-2">
            <p className="whitespace-nowrap text-xs italic tracking-[0.08em] text-amber-50/90 sm:text-sm sm:tracking-[0.12em]">
              <span className="font-semibold text-amber-100">Kepada Yth.</span>{" "}
              <span className="font-medium">Bapak/Ibu/Saudara/i</span>
            </p>
            {inviteeName && (
              <p className="text-xl font-semibold text-amber-50 sm:text-2xl">
                {inviteeName}
              </p>
            )}
            {inviteeAddress && (
              <>
                <p className="text-sm text-amber-50/90 sm:text-base">Di</p>
                <p className="text-sm text-amber-50/90 sm:text-base">
                  {inviteeAddress}
                </p>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={handleOpenInvitation}
            className="mt-1 rounded-full border border-amber-100/70 bg-black/30 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-amber-50 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
          >
            Buka Undangan
          </button>
          <p className="max-w-xs text-xs leading-relaxed tracking-wide text-amber-50/90 sm:max-w-md sm:text-sm">
            Mohon Maaf Apabila Penulisan Nama atau Gelar Tidak Sesuai, Semoga
            Tetap Berkenan Hadir dan Memberikan Doa Restu.
          </p>
        </div>
      </section>

      {showInvitation && (
        <>
          <section
            id="ar-rum"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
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
                Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia
                menciptakan pasangan-pasangan untukmu dari (jenis) dirimu
                sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di
                antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang
                demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah)
                bagi kaum yang berpikir.
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200">
                QS. Ar-Rum: 21
              </p>
            </div>
          </section>

          <section
            id="mempelai"
            className="relative z-10 flex min-h-svh items-center justify-end px-5 py-20 text-left sm:px-8"
          >
            <div
              aria-hidden={!showBrideCard}
              className={`mr-2 w-[min(72vw,22rem)] space-y-3 rounded-3xl border border-amber-100/25 bg-black/35 px-4 py-6 shadow-2xl backdrop-blur-md transition-opacity duration-500 sm:px-8 sm:py-10 ${showBrideCard ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <p className="font-script text-4xl leading-none text-amber-100 sm:text-5xl">
                Andi Saphira Azzahra, S.Sos.
              </p>
              <p className="text-xs italic text-amber-50/80 sm:text-sm">
                Putri dari
              </p>
              <p className="text-base leading-relaxed text-amber-50 sm:text-lg">
                Bapak Musdi &amp;
                <br />
                Ibu Andi Sudarmi, S.Pd.
              </p>
              <a
                href="https://www.instagram.com/azzhraaaay/"
                target="_blank"
                rel="noreferrer"
                aria-label="Buka Instagram Andi Saphira di tab baru"
                className="inline-flex items-center gap-2 rounded-full border border-amber-100/60 bg-black/20 px-4 py-2 text-sm font-medium text-amber-100 transition-colors hover:bg-amber-100/10 focus-visible:outline-2 focus-visible:outline-amber-100"
              >
                <InstagramMark />
                Instagram
              </a>
            </div>
          </section>

          <section
            id="mempelai-pria"
            className="relative z-10 flex min-h-svh items-center justify-start px-5 py-20 text-left sm:px-8"
          >
            <div
              aria-hidden={!showGroomCard}
              className={`ml-2 w-[min(60vw,22rem)] space-y-3 rounded-3xl border border-amber-100/25 bg-black/35 px-4 py-6 shadow-2xl backdrop-blur-md transition-opacity duration-500 sm:px-8 sm:py-10 ${showGroomCard ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <p className="font-script text-4xl leading-none text-amber-100 sm:text-5xl">
                Hariyanto, S.Kom.
              </p>
              <p className="text-xs italic text-amber-50/80 sm:text-sm">
                Putra dari
              </p>
              <p className="text-base leading-relaxed text-amber-50 sm:text-lg">
                Bapak Suwardi &amp;
                <br />
                Ibu Jumannah
              </p>
              <a
                href="https://www.instagram.com/hari.anto.dev_/"
                target="_blank"
                rel="noreferrer"
                aria-label="Buka Instagram Hariyanto di tab baru"
                className="inline-flex items-center gap-2 rounded-full border border-amber-100/60 bg-black/20 px-4 py-2 text-sm font-medium text-amber-100 transition-colors hover:bg-amber-100/10 focus-visible:outline-2 focus-visible:outline-amber-100"
              >
                <InstagramMark />
                Instagram
              </a>
            </div>
          </section>

          <section
            id="acara"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
          >
            <div
              data-section-scroll
              aria-hidden={!showEventCard}
              className={`max-h-[calc(100svh-10rem)] w-full max-w-2xl space-y-3 overflow-y-auto overscroll-contain rounded-3xl border border-amber-100/25 bg-[#351019]/75 px-5 py-5 shadow-2xl backdrop-blur-md transition-opacity duration-500 sm:px-10 sm:py-7 ${showEventCard ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <h2 className="font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Acara Pernikahan
              </h2>
              <div className="flex items-center justify-center gap-3 border-y border-amber-100/30 py-2 uppercase tracking-[0.12em] text-amber-50 sm:gap-6">
                <span className="text-xs font-semibold sm:text-sm">Ahad</span>
                <span className="font-serif text-4xl leading-none text-amber-200 sm:text-5xl">
                  3
                </span>
                <span className="text-xs font-semibold sm:text-sm">
                  Januari 2027
                </span>
              </div>

              <div
                aria-label="Hitung mundur menuju acara"
                className="grid grid-cols-4 divide-x divide-amber-100/30"
              >
                {[
                  { label: "Hari", value: countdown.days },
                  { label: "Jam", value: countdown.hours },
                  { label: "Menit", value: countdown.minutes },
                  { label: "Detik", value: countdown.seconds },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <span className="font-serif text-xl font-semibold text-amber-100 sm:text-2xl">
                      {label === "Hari"
                        ? value
                        : String(value).padStart(2, "0")}
                    </span>
                    <span className="text-[0.65rem] text-amber-50/85 sm:text-xs">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-100/70 bg-amber-100 px-5 py-2 text-sm font-semibold text-[#351019] transition-colors hover:bg-white"
              >
                <CalendarPlus aria-hidden="true" size={18} />
                Simpan tanggal
              </a>

              <div className="grid grid-cols-3 divide-x divide-amber-100/30 border-b border-amber-100/30 pb-3">
                <div className="space-y-1 px-2">
                  <h3 className="font-serif text-base font-semibold text-amber-100 sm:text-xl">
                    Mappacci
                  </h3>
                  <p className="text-[0.7rem] text-amber-50 sm:text-xs">
                    Pukul 09.00 WITA
                  </p>
                </div>
                <div className="space-y-1 px-2">
                  <h3 className="font-serif text-base font-semibold text-amber-100 sm:text-xl">
                    Akad
                  </h3>
                  <p className="text-[0.7rem] text-amber-50 sm:text-xs">
                    Pukul 11.00 WITA
                  </p>
                </div>
                <div className="space-y-1 px-2">
                  <h3 className="font-serif text-base font-semibold text-amber-100 sm:text-xl">
                    Resepsi
                  </h3>
                  <p className="text-[0.7rem] text-amber-50 sm:text-xs">
                    Pukul 12.00 WITA - Selesai
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="flex items-center justify-center gap-2 font-serif text-lg font-semibold text-amber-100 sm:text-xl">
                  <MapPin aria-hidden="true" size={18} />
                  Masjid Agung Al-Ma’arif - Bone
                </h3>
                <p className="text-xs text-amber-50/85 sm:text-sm">
                  Kabupaten Bone, Sulawesi Selatan
                </p>
              </div>

              <img
                src="/maps.png"
                alt="Peta lokasi Masjid Agung Al-Ma’arif - Bone"
                loading="lazy"
                className="h-40 w-full rounded-2xl border border-amber-100/40 object-cover object-center sm:h-48"
              />

              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-100/70 bg-amber-100 px-5 py-2 text-sm font-semibold text-[#351019] transition-colors hover:bg-white"
              >
                Buka Google Maps
              </a>
            </div>
          </section>

          <section
            id="love-story"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-left sm:px-8"
          >
            <article
              data-section-scroll
              className="max-h-[calc(100svh-9rem)] w-full max-w-2xl space-y-5 overflow-y-auto overscroll-contain rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-5 py-6 shadow-2xl backdrop-blur-md sm:px-10 sm:py-8"
            >
              <h2 className="text-center font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Love Story
              </h2>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Awal Cerita
                </h3>
                <p className="text-sm leading-relaxed text-amber-50/95 sm:text-base">
                  Semua bermula dari pertemuan tak terduga dan sapaan sederhana.
                  Percakapan yang terus tumbuh membuat kami nyaman, saling
                  memahami, dan menemukan rasa yang semakin istimewa.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Lamaran
                </h3>
                <p className="text-sm leading-relaxed text-amber-50/95 sm:text-base">
                  Dengan cinta, keyakinan, doa, dan restu kedua keluarga, kami
                  memantapkan komitmen melalui lamaran. Inilah langkah awal
                  menuju masa depan bersama yang penuh harapan dan ketulusan.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Pernikahan
                </h3>
                <p className="text-sm leading-relaxed text-amber-50/95 sm:text-base">
                  Dengan penuh syukur, dua perjalanan hidup dipertemukan dalam
                  ikatan suci pernikahan. Semoga ini menjadi awal kisah panjang
                  yang dipenuhi cinta, kesetiaan, kebahagiaan, dan keberkahan
                  dalam setiap langkah.
                </p>
              </div>
            </article>
          </section>

          <section
            id="galeri"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
          >
            <div
              data-section-scroll
              className={`max-h-[calc(100svh-9rem)] w-full max-w-2xl space-y-4 overflow-y-auto overscroll-contain rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-4 py-5 shadow-2xl backdrop-blur-md transition-opacity duration-500 sm:px-8 sm:py-7 ${activeSection === "galeri" ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <h2 className="font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Galeri
              </h2>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {galleryImages.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Perbesar foto galeri ${index + 1}`}
                    onClick={() => setSelectedGalleryImage(index)}
                    className="block overflow-hidden rounded-xl border border-amber-100/30 bg-black/20 focus-visible:outline-2 focus-visible:outline-amber-100"
                  >
                    <img
                      src={src}
                      alt={`Foto galeri Hari dan Rara ${index + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section
            id="doa"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
          >
            <article className="w-full max-w-2xl space-y-5 rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-5 py-7 shadow-2xl backdrop-blur-md sm:px-10 sm:py-9">
              <h2 className="font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Doa Pengantin
              </h2>
              <p
                lang="ar"
                dir="rtl"
                className="font-serif text-2xl leading-[2.2] text-amber-100 sm:text-3xl"
              >
                بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا
                فِيْ خَيْرٍ
              </p>
              <p className="text-sm leading-relaxed text-amber-50/95 sm:text-base">
                Semoga Allah memberkahimu di waktu bahagia dan di waktu susah,
                dan semoga Allah menyatukan kalian berdua dalam kebaikan.
              </p>
            </article>
          </section>

          <section
            id="wishes"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
          >
            <article className="w-full max-w-2xl space-y-5 rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-5 py-7 shadow-2xl backdrop-blur-md sm:px-10 sm:py-9">
              <h2 className="font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Wishes
              </h2>
              <Sparkles
                aria-hidden="true"
                className="mx-auto text-amber-200"
                size={28}
                strokeWidth={1.5}
              />
              <blockquote className="font-serif text-lg italic leading-relaxed text-amber-50 sm:text-xl">
                Kamu akan hidup dengan akhlaknya, bukan ketampanannya. Kamu akan
                hidup dengan ilmunya, bukan gaya hidupnya. Kamu akan hidup
                dengan tanggung jawabnya, bukan hartanya.
              </blockquote>
              <p className="text-sm font-medium text-amber-200">Buya Hamka</p>
            </article>
          </section>

          <section
            id="ucapan"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-left sm:px-8"
          >
            <div
              data-section-scroll
              className={`max-h-[calc(100svh-9rem)] w-full max-w-2xl space-y-5 overflow-y-auto overscroll-contain rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-5 py-6 shadow-2xl backdrop-blur-md transition-opacity duration-500 sm:px-8 sm:py-7 ${activeSection === "ucapan" ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <h2 className="text-center font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Ucapan &amp; Doa
              </h2>

              <form className="space-y-3" onSubmit={handleGuestbookSubmit}>
                <div className="space-y-1.5">
                  <label
                    htmlFor="guestbook-name"
                    className="text-sm font-medium text-amber-100"
                  >
                    Nama
                  </label>
                  <input
                    id="guestbook-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={guestbookName}
                    onChange={(event) => setGuestbookName(event.target.value)}
                    placeholder="Masukkan nama"
                    className="w-full rounded-xl border border-amber-100/30 bg-black/25 px-4 py-3 text-sm text-amber-50 outline-none placeholder:text-amber-50/45 focus:border-amber-100/75 focus:ring-2 focus:ring-amber-100/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="guestbook-message"
                    className="text-sm font-medium text-amber-100"
                  >
                    Ucapan
                  </label>
                  <textarea
                    id="guestbook-message"
                    name="message"
                    required
                    maxLength={1000}
                    rows={4}
                    value={guestbookMessage}
                    onChange={(event) =>
                      setGuestbookMessage(event.target.value)
                    }
                    placeholder="Tuliskan ucapan dan doa"
                    className="w-full resize-y rounded-xl border border-amber-100/30 bg-black/25 px-4 py-3 text-sm leading-relaxed text-amber-50 outline-none placeholder:text-amber-50/45 focus:border-amber-100/75 focus:ring-2 focus:ring-amber-100/20"
                  />
                  <p className="text-right text-xs text-amber-50/60">
                    {guestbookMessage.length}/1000
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingGuestbook}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-100/70 bg-amber-100 px-5 py-3 text-sm font-semibold text-[#351019] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send aria-hidden="true" size={17} />
                  {isSubmittingGuestbook ? "Mengirim..." : "Kirim Ucapan"}
                </button>

                {guestbookSubmitError && (
                  <p role="alert" className="text-sm text-red-200">
                    Ucapan gagal dikirim: {guestbookSubmitError}
                  </p>
                )}
                {guestbookNotice && (
                  <p role="status" className="text-sm text-amber-100">
                    {guestbookNotice}
                  </p>
                )}
              </form>

              <div className="space-y-3 border-t border-amber-100/20 pt-4">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Doa dari keluarga dan sahabat
                </h3>
                {isLoadingGuestbook ? (
                  <p className="text-sm text-amber-50/75">Memuat ucapan...</p>
                ) : guestbookLoadError ? (
                  <p role="alert" className="text-sm text-red-200">
                    Ucapan gagal dimuat: {guestbookLoadError}
                  </p>
                ) : guestbookEntries.length === 0 ? (
                  <p className="text-sm text-amber-50/75">
                    Belum ada ucapan. Jadilah yang pertama mengirim doa.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {guestbookEntries.map((entry) => (
                      <li
                        key={entry.id}
                        className="space-y-1 rounded-2xl border border-amber-100/15 bg-black/20 px-4 py-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <p className="font-semibold text-amber-100">
                            {entry.name}
                          </p>
                          {entry.createdAt && (
                            <time
                              dateTime={entry.createdAt.toISOString()}
                              className="text-xs text-amber-50/60"
                            >
                              {entry.createdAt.toLocaleString("id-ID", {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </time>
                          )}
                        </div>
                        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-amber-50/90">
                          {entry.message}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          <section
            id="hadiah"
            className="relative z-10 flex min-h-svh items-center justify-center px-5 py-20 text-center sm:px-8"
          >
            <article className="w-full max-w-xl space-y-5 rounded-3xl border border-amber-100/25 bg-[#351019]/80 px-5 py-7 shadow-2xl backdrop-blur-md sm:px-10 sm:py-9">
              <h2 className="font-script text-4xl leading-tight text-amber-100 sm:text-5xl">
                Tanda Kasih
              </h2>

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Transfer Bank
                </h3>
                <p className="text-sm text-amber-50/90">Bank BRI</p>
                <p className="text-sm text-amber-50/90">
                  a.n. Andi Saphira Azzahra
                </p>
                <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-amber-100">
                  {bankAccountNumber}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAccountNumber}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-100/70 bg-amber-100 px-5 py-2.5 text-sm font-semibold text-[#351019] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
                >
                  <Copy aria-hidden="true" size={17} />
                  Salin Nomor
                </button>
                {giftCopyStatus && (
                  <p role="status" className="text-sm text-amber-100">
                    {giftCopyStatus}
                  </p>
                )}
              </div>

              <hr className="border-amber-100/25" />

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-amber-100">
                  Kirim Hadiah
                </h3>
                <p className="text-sm leading-relaxed text-amber-50/90 sm:text-base">
                  ALAMAT: Jl. A. Muh. Yusuf, Kel. Macanang, Kec. Tanete Riattang
                  Barat
                </p>
              </div>
            </article>
          </section>

          <section
            id="penutup"
            className="relative z-10 flex min-h-svh flex-col items-center px-5 pt-[12svh] pb-[calc(8rem+env(safe-area-inset-bottom))] text-center sm:px-8 sm:pt-[14svh]"
          >
            <h2
              className={`font-script text-5xl leading-tight text-amber-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] transition-opacity duration-1000 ease-in-out motion-reduce:transition-none sm:text-7xl ${activeSection === "penutup" ? "delay-[1800ms] opacity-100" : "delay-0 opacity-0"}`}
            >
              Terima Kasih
            </h2>
            <div className="mt-auto space-y-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-100 sm:text-base">
                Join our wedding
              </p>
              <p className="font-script text-5xl leading-tight text-amber-100 sm:text-6xl">
                Rara &amp; Hari
              </p>
              <p className="text-sm text-amber-50 sm:text-base">
                Minggu, 3 Januari 2027
              </p>
            </div>
          </section>

          {selectedGalleryImage !== null && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm"
              onClick={() => setSelectedGalleryImage(null)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Foto galeri Hari dan Rara ${selectedGalleryImage + 1}`}
                className="relative w-full max-w-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  aria-label="Tutup foto diperbesar"
                  onClick={() => setSelectedGalleryImage(null)}
                  className="absolute -right-3 -top-3 z-10 flex size-8 items-center justify-center rounded-full border border-amber-100/50 bg-[#351019] text-amber-50 shadow-lg focus-visible:outline-2 focus-visible:outline-amber-100"
                >
                  <X aria-hidden="true" size={18} />
                </button>
                <img
                  src={galleryImages[selectedGalleryImage]}
                  alt={`Foto galeri Hari dan Rara ${selectedGalleryImage + 1}`}
                  className="mx-auto max-h-[calc(100svh-5rem)] w-full rounded-2xl border border-amber-100/30 object-contain shadow-2xl"
                />
              </div>
            </div>
          )}

          <nav
            aria-label="Navigasi undangan"
            className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 rounded-2xl border border-amber-100/20 bg-[#1a0808]/90 px-1 pt-2 pb-2 text-amber-50 shadow-[0_-8px_24px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          >
            <div
              ref={navigationScrollerRef}
              data-horizontal-nav
              className="mx-auto flex max-w-3xl snap-x snap-mandatory gap-1 overflow-x-auto overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {navigationItems.map(({ label, icon: Icon, section }) => {
                const isActive =
                  section === activeSection ||
                  (section === "mempelai" && activeSection === "mempelai-pria");
                const className = `flex min-w-[4.25rem] shrink-0 snap-center flex-col items-center justify-center gap-1 rounded-xl py-1 text-center transition-colors ${isActive ? "text-amber-200" : "text-amber-50/75"}`;
                const content = (
                  <>
                    <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                    <span className="max-w-full whitespace-normal text-[0.5rem] leading-tight sm:whitespace-nowrap sm:text-xs">
                      {label}
                    </span>
                  </>
                );

                return section ? (
                  <button
                    key={label}
                    type="button"
                    ref={isActive ? activeNavigationItemRef : undefined}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => scrollToSection(section)}
                    className={`${className} border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-amber-100`}
                  >
                    {content}
                  </button>
                ) : (
                  <div key={label} aria-disabled="true" className={className}>
                    {content}
                  </div>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </main>
  );
}

export default App;
