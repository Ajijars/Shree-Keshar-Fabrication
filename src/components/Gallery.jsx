import { useState, useEffect, useCallback, useRef } from "react"
import { Link } from "react-router-dom"
import { Maximize2, X, ChevronLeft, ChevronRight, MessageCircle, FileText } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import { siteData } from "../data/siteData"
import SectionHeading from "./SectionHeading"
import SiteImage from "./SiteImage"
import { DEFAULT_GALLERY_PHOTOS } from "../data/defaultGallery"

export default function Gallery({ showHeading = true }) {
  const { lang, t } = useTranslation()
  const adminData = useAdminData()
  const [activeTab, setActiveTab] = useState("all")
  const [selectedImage, setSelectedImage] = useState(null)
  const touchStartX = useRef(null)
  const isMr = lang === "mr"

  const rawAdminPhotos = adminData?.gallery || []
  const adminPhotos = rawAdminPhotos.filter((p) => p && p.src && !p.src.includes("test.png"))

  let sourcePhotos = []
  if (adminPhotos.length >= 16) {
    sourcePhotos = adminPhotos
  } else if (adminPhotos.length > 0) {
    const customSet = new Set(adminPhotos.map((p) => p.src))
    const missingDefaults = DEFAULT_GALLERY_PHOTOS.filter((dp) => !customSet.has(dp.src))
    sourcePhotos = [...adminPhotos, ...missingDefaults]
  } else {
    sourcePhotos = DEFAULT_GALLERY_PHOTOS
  }

  const allItems = sourcePhotos.map((photo, i) => ({
    src: photo.src,
    caption: isMr ? photo.captionMr || photo.caption : photo.captionEn || photo.caption,
    alt: isMr
      ? photo.altMr || photo.captionMr || photo.alt || "श्री केशर फॅब्रिकेशन"
      : photo.altEn || photo.captionEn || photo.alt || "Shree Keshar Fabrication",
    category: photo.category || (i % 2 === 0 ? "rath" : "fabrication"),
  }))

  const countFor = (id) =>
    id === "all"
      ? allItems.length
      : allItems.filter((item) => item.category === id || item.category === "all").length

  const tabs = [
    { id: "all", label: isMr ? "सर्व" : "All" },
    { id: "rath", label: isMr ? "रथ निर्मिती" : "Raths" },
    { id: "yatra", label: isMr ? "दिंडी व यात्रा" : "Dindi & Yatra" },
    { id: "fabrication", label: isMr ? "फॅब्रिकेशन" : "Fabrication" },
  ]

  const filteredItems =
    activeTab === "all"
      ? allItems
      : allItems.filter((item) => item.category === activeTab || item.category === "all")

  const selectedIndex = selectedImage
    ? filteredItems.findIndex((it) => it.src === selectedImage.src)
    : -1

  const handlePrev = useCallback(() => {
    if (filteredItems.length === 0) return
    const nextIdx = selectedIndex > 0 ? selectedIndex - 1 : filteredItems.length - 1
    setSelectedImage(filteredItems[nextIdx])
  }, [filteredItems, selectedIndex])

  const handleNext = useCallback(() => {
    if (filteredItems.length === 0) return
    const nextIdx = selectedIndex < filteredItems.length - 1 ? selectedIndex + 1 : 0
    setSelectedImage(filteredItems[nextIdx])
  }, [filteredItems, selectedIndex])

  useEffect(() => {
    if (!selectedImage) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null)
      else if (e.key === "ArrowLeft") handlePrev()
      else if (e.key === "ArrowRight") handleNext()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedImage, handlePrev, handleNext])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    if (delta > 50) handlePrev()
    else if (delta < -50) handleNext()
    touchStartX.current = null
  }

  const categoryLabel = (cat) => {
    if (isMr) return cat === "rath" ? "रथ" : cat === "yatra" ? "यात्रा" : "फॅब्रिकेशन"
    return cat === "rath" ? "Rath" : cat === "yatra" ? "Yatra" : "Fabrication"
  }

  const whatsapp = adminData?.contact?.whatsapp || siteData.contact.whatsapp
  const serviceParam = t("contact.serviceOptions")[0] || ""

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("gallery.sectionTitle")}
            subtitle={t("gallery.sectionSubtitle")}
          />
        )}

        {/* Filter Tabs with Live Item Counts */}
        <div
          className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar sm:flex-wrap sm:justify-center"
          role="tablist"
          aria-label={isMr ? "गॅलरी श्रेणी" : "Gallery categories"}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 rounded-md border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-[#1f1916] bg-[#1f1916] text-[#faf7f2]"
                    : "border-[#d6c9b4] bg-white text-[#4a4139] hover:border-[#9a6518] hover:text-[#1f1916]"
                }`}
              >
                <span className="font-devanagari">{tab.label}</span>
                <span className={`ml-1.5 text-[11px] ${active ? "text-[#d1a34b]" : "text-[#8c7b67]"}`}>
                  ({countFor(tab.id)})
                </span>
              </button>
            )
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#d6c9b4] bg-white py-16 text-center">
            <p className="text-sm text-[#6f6459]">
              {isMr ? "या श्रेणीत सध्या फोटो उपलब्ध नाहीत." : "No photos in this category yet."}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <figure
                key={`${item.src}-${index}`}
                className="pro-card group overflow-hidden rounded-lg border border-[#e2d7c5] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  className="relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5c1d18]"
                  aria-label={`${isMr ? "मोठा फोटो पहा:" : "View fullscreen:"} ${item.caption}`}
                >
                  <div className="img-zoom-container relative bg-[#f3eee4]">
                    <SiteImage
                      src={item.src}
                      alt={item.alt}
                      label={item.caption}
                      sublabel={item.alt}
                      aspect="aspect-[4/3]"
                      variant={index % 2 === 0 ? "default" : "gold"}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#1f1916]/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#1f1916] shadow-md">
                        <Maximize2 className="h-3.5 w-3.5 text-[#5c1d18]" />
                        <span>{isMr ? "मोठा फोटो पहा" : "View photo"}</span>
                      </span>
                    </div>
                  </div>
                </button>

                <figcaption className="flex items-center justify-between gap-2 border-t border-[#ece3d4] px-4 py-3">
                  <span className="font-devanagari truncate text-sm font-medium text-[#1f1916]">
                    {item.caption}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-[#825816]">
                    {categoryLabel(item.category)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Accessible Lightbox Modal with Keyboard & Touch Swipe */}
        {selectedImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#120e0c]/92 p-3 sm:p-6"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="animate-modal-pop relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#3e322b] bg-[#1f1916] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center justify-between border-b border-[#342a24] px-4 py-2.5 text-xs text-[#d4c8b8]">
                <span className="font-semibold text-[#d1a34b]">
                  {selectedIndex >= 0 ? `${selectedIndex + 1} / ${filteredItems.length}` : ""}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#4a3730] text-[#faf7f2] transition-colors hover:bg-[#5c1d18]"
                  aria-label="Close photo viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex max-h-[62vh] w-full items-center justify-center bg-black sm:max-h-[70vh]">
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-[#1f1916]/80 text-white transition-colors hover:bg-[#b47b21] hover:text-[#1f1916] sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-[#1f1916]/80 text-white transition-colors hover:bg-[#b47b21] hover:text-[#1f1916] sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-h-[60vh] w-auto max-w-full object-contain sm:max-h-[68vh]"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-[#342a24] p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-devanagari truncate text-sm font-semibold text-white sm:text-base">
                    {selectedImage.caption}
                  </h3>
                  <p className="font-devanagari mt-0.5 truncate text-xs text-[#b8aa99]">
                    {selectedImage.alt}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    to={`/contact?service=${encodeURIComponent(serviceParam)}&message=${encodeURIComponent(
                      isMr
                        ? `मला "${selectedImage.caption}" यासारख्या रथाचे कोटेशन हवे आहे.`
                        : `I would like a quote for a Rath similar to "${selectedImage.caption}".`
                    )}`}
                    onClick={() => setSelectedImage(null)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#d1a34b]/60 px-3.5 py-2 text-xs font-semibold text-[#e6c178] transition-colors hover:bg-[#2b1e1a]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{isMr ? "अशा रथाची चौकशी" : "Request Similar"}</span>
                  </Link>
                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                      isMr
                        ? `नमस्कार, मला या फोटोमधील कामाबद्दल माहिती हवी आहे: ${selectedImage.caption}`
                        : `Hello, I would like information about this work: ${selectedImage.caption}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#15803d] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
