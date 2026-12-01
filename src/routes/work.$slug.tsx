import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Page } from "@/components/site/Nav";
import { Reveal } from "@/components/site/Reveal";
import { AssetPlaceholder, StatusTag } from "@/components/site/Work";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { caseStudies, professionalProjects, type CaseStudy, type HandsFreeSection, type MobileAppPreview, type StepInsideSection } from "@/content/site";
import { ProfessionalWork } from "@/components/site/Work";
import figmaIcon from "@/assets/tools/figma.svg";
import photoshopIcon from "@/assets/tools/ps.svg";
import chatgptIcon from "@/assets/tools/ai.svg";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const i = caseStudies.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    const visibleStudies = caseStudies.filter((study) => study.slug !== "mobile-app-development");
    const visibleIndex = visibleStudies.findIndex((study) => study.slug === params.slug);
    const nextIndex = visibleIndex < 0 ? 0 : (visibleIndex + 1) % visibleStudies.length;
    return { p: caseStudies[i]!, next: visibleStudies[nextIndex]! };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.p.title} — Riley Hammond` : "Project — Riley Hammond";
    const d = loaderData?.p.summary ?? "Case study by Riley Hammond.";
    return {
      meta: [
        { title: t }, { name: "description", content: d },
        { property: "og:title", content: t }, { property: "og:description", content: d },
        { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <Page><div className="site-container section-space-spacious"><h1 className="font-display text-6xl">Project not found</h1><Link to="/work" className="eyebrow link-underline mt-8 inline-block pb-1">← All work</Link></div></Page>
  ),
  component: CaseStudyPage,
});

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t py-8 md:grid-cols-[1fr_2fr] md:gap-12">
      <h2 className="eyebrow text-rose">{label}</h2>
      <div className="text-lg leading-relaxed text-charcoal">{children}</div>
    </Reveal>
  );
}

function ArtifactImage({
  label,
  src,
  caption,
  secondary = false,
  imageClassName,
  figureClassName,
  buttonClassName,
  captionClassName,
}: {
  label: string;
  src?: string;
  caption?: string;
  secondary?: boolean;
  imageClassName?: string;
  figureClassName?: string;
  buttonClassName?: string;
  captionClassName?: string;
}) {
  if (!src) return <AssetPlaceholder label={`${label} — image to add`} className={secondary ? "min-h-32" : undefined} />;

  return (
    <figure className={[secondary ? "opacity-85" : "", figureClassName ?? ""].filter(Boolean).join(" ") || undefined}>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className={["block w-full cursor-zoom-in text-left", buttonClassName ?? ""].filter(Boolean).join(" ")}
            aria-label={`Enlarge ${label}`}
          >
            <img src={src} alt={label} className={imageClassName ?? "mx-auto h-auto w-auto max-w-full rounded-lg border object-contain md:mx-0 md:w-full"} />
          </button>
        </DialogTrigger>
        <DialogContent className="max-h-[95vh] max-w-[min(96vw,90rem)] overflow-auto p-4">
          <DialogTitle className="eyebrow pr-8">{label}</DialogTitle>
          <DialogDescription className="sr-only">Enlarged view of {label}</DialogDescription>
          <img src={src} alt={label} className="mx-auto h-auto max-h-[80vh] w-auto max-w-full object-contain md:mx-0 md:w-full" />
        </DialogContent>
      </Dialog>
      {caption && <figcaption className={captionClassName ?? "mt-3 text-sm leading-relaxed text-muted-foreground"}>{caption}</figcaption>}
    </figure>
  );
}

function AssetGrid({ assets, columns = "md:grid-cols-3" }: { assets: { label: string; image?: string; caption?: string }[]; columns?: string }) {
  return (
    <div className={`grid gap-8 ${columns}`}>
      {assets.map((asset) => <ArtifactImage key={asset.label} label={asset.label} src={asset.image} caption={asset.caption} />)}
    </div>
  );
}

function StepSection({ number, title, id, children }: { number: string; title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-24 scroll-mt-28 border-t pt-8">
      <div className="mb-12">
        <span className="eyebrow text-rose">{number}</span>
        <h2 className="font-display mt-3 text-4xl md:text-6xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function LivePrototypePreview({ url, screenshot }: { url: string; screenshot: string }) {
  return (
    <section className="mt-12 border-t pt-8" aria-labelledby="live-prototype-title">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h3 id="live-prototype-title" className="font-display text-3xl md:text-4xl">Live Prototype</h3>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow inline-flex rounded-full border px-5 py-3 transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Open Live Prototype ↗
        </a>
      </div>
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex min-h-12 items-center gap-4 border-b px-4 py-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
          </span>
          <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">Hands-Free Recipe Navigator — Live Prototype</span>
        </div>
        <iframe
          src={url}
          title="Hands-Free Recipe Navigator live prototype"
          allow="camera; autoplay"
          loading="lazy"
          className="block aspect-video min-h-[28rem] w-full border-0 md:min-h-0"
        />
      </div>
      <div className="mt-5 grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_18rem]">
        <p className="text-sm leading-relaxed text-muted-foreground">
          If the prototype is blocked from embedding, open it in a new tab or select the recipe-selection screenshot to open the live version.
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the live recipe-selection prototype in a new tab"
          className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img src={screenshot} alt="Recipe-selection screen from Hands-Free Recipe Navigator; select to open the live prototype." className="mx-auto h-auto w-auto max-w-full rounded-lg border object-contain md:mx-0 md:w-full" />
          <span className="mt-2 block text-sm text-muted-foreground">Recipe-selection screenshot · opens live prototype ↗</span>
        </a>
      </div>
    </section>
  );
}

function FigmaPrototypeFrame({
  url,
  title,
  device,
  className,
  showHeader = true,
}: {
  url: string;
  title: string;
  device: "browser" | "plain" | "phone";
  className?: string;
  showHeader?: boolean;
}) {
  const embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;

  return (
    <section className={className ?? "mt-10 border-t pt-8"} aria-label={`${title} preview`}>
      {showHeader && (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl md:text-4xl">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Scroll and interact with the Figma prototype here.</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-flex rounded-full border px-5 py-3 transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Open Prototype ↗
          </a>
        </div>
      )}
      {device === "browser" ? (
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <div className="flex min-h-12 items-center gap-4 border-b px-4 py-3">
            <span className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
              <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
              <span className="h-2.5 w-2.5 rounded-full border bg-secondary" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">Step Inside a Computer · Website prototype</span>
          </div>
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            allowFullScreen
            className="block h-[min(74vh,58rem)] min-h-[34rem] w-full border-0"
          />
        </div>
      ) : device === "phone" ? (
        <div className="mx-auto aspect-[9/16] w-full max-w-[24rem] overflow-hidden rounded-xl border bg-background shadow-sm">
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            allowFullScreen
            className="block h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            allowFullScreen
            className="block h-[min(74vh,58rem)] min-h-[34rem] w-full border-0"
          />
        </div>
      )}
    </section>
  );
}

function AiExplorationCarousel({ slides }: { slides: StepInsideSection["aiExplorations"] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index]!;

  return (
    <div className="grid gap-6 border-t pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow text-rose">{slide.platform}</span>
          <span className="eyebrow text-muted-foreground">{index + 1} / {slides.length}</span>
        </div>
        <p className="mt-5 leading-relaxed text-charcoal">{slide.evaluation}</p>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-auto md:pt-8">
          <button type="button" className="eyebrow rounded-full border px-4 py-2 transition-colors hover:bg-blush disabled:cursor-not-allowed disabled:opacity-40" onClick={() => setIndex((current) => current - 1)} disabled={index === 0} aria-label="Previous AI hero exploration">← Previous</button>
          <button type="button" className="eyebrow rounded-full border px-4 py-2 transition-colors hover:bg-blush disabled:cursor-not-allowed disabled:opacity-40" onClick={() => setIndex((current) => current + 1)} disabled={index === slides.length - 1} aria-label="Next AI hero exploration">Next →</button>
        </div>
      </div>
      <div>
        {slide.image ? (
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className="block w-full cursor-zoom-in text-left" aria-label={`Enlarge ${slide.platform} hero exploration ${index + 1}`}>
                <span className="block aspect-[1671/941] w-full overflow-hidden rounded-lg border bg-card">
                  <img src={slide.image} alt={`${slide.platform} generated hero exploration ${index + 1}`} className="mx-auto h-full w-auto max-w-full object-contain md:mx-0 md:w-full" />
                </span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[95vh] max-w-[min(96vw,90rem)] overflow-auto p-4">
              <DialogTitle className="eyebrow pr-8">{slide.platform} — hero exploration {index + 1}</DialogTitle>
              <DialogDescription className="sr-only">Enlarged view of the full generated image.</DialogDescription>
              <img src={slide.image} alt={`${slide.platform} generated hero exploration ${index + 1}`} className="mx-auto h-auto max-h-[80vh] w-auto max-w-full object-contain md:mx-0 md:w-full" />
            </DialogContent>
          </Dialog>
        ) : (
          <AssetPlaceholder label={`AI-generated hero exploration ${index + 1} — image to add`} className="aspect-[1671/941]" />
        )}
      </div>
    </div>
  );
}

function RemoteImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={`${alt} unavailable`} className={`flex items-center justify-center bg-secondary px-3 text-center text-xs text-muted-foreground ${className}`}>Photo unavailable</div>;
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} loading="lazy" />;
}

function PhoneAppPreview({ data, compact = false }: { data?: MobileAppPreview; compact?: boolean }) {
  return (
    <div className={`relative mx-auto w-full ${compact ? "max-w-[14rem] rounded-[2rem] border-[7px] p-1.5" : "max-w-[21rem] rounded-[2.8rem] border-[9px] p-2"} border-foreground bg-foreground shadow-xl`}>
      <div className={`flex ${compact ? "h-[27rem] rounded-[1.45rem]" : "h-[40rem] rounded-[2.1rem]"} flex-col overflow-hidden bg-background`}>
        <div className={`flex shrink-0 items-center justify-between bg-background font-semibold text-foreground ${compact ? "h-5 px-3 text-[0.55rem]" : "h-7 px-5 text-[0.65rem]"}`}>
          <span>9:41</span>
          <span aria-hidden="true">●●● ▰</span>
        </div>
        {data ? (
          <>
            <div className={`relative shrink-0 overflow-hidden bg-charcoal ${compact ? "h-36" : "h-52"}`}>
              <RemoteImage src={data.backgroundImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/40" />
              <div className={`absolute inset-x-3 text-center text-white ${compact ? "bottom-3" : "bottom-5"}`}>
                <h2 className={`font-display leading-none ${compact ? "text-xl" : "text-3xl"}`}>{data.title}</h2>
                <p className={`mt-1 ${compact ? "text-[0.65rem]" : "text-sm"}`}>{data.subtitle}</p>
                <p className={`font-medium ${compact ? "mt-2 text-[0.65rem]" : "mt-4 text-sm"}`}>{data.prompt}</p>
              </div>
            </div>
            <div className={`flex shrink-0 items-center justify-between border-b ${compact ? "gap-1 px-2 py-2" : "px-4 py-3"}`}>
              <h3 className={`font-display ${compact ? "text-sm" : "text-lg"}`}>Explore Oxford</h3>
              <span className={`eyebrow text-muted-foreground ${compact ? "text-[0.48rem]" : ""}`}>{data.places.length} places</span>
            </div>
            <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] ${compact ? "px-2 pb-3 pt-2" : "px-3 pb-5 pt-3"}`} tabIndex={0} role="region" aria-label={`Scrollable Miami Activities places${compact ? " compact preview" : ""}`}>
              <ul className={compact ? "space-y-2.5" : "space-y-4"}>
                {data.places.map((place) => (
                  <li key={place.id} className="overflow-hidden rounded-lg border bg-card">
                    {place.website ? (
                      <a href={place.website} target="_blank" rel="noreferrer" aria-label={`Visit ${place.name} website (opens in a new tab)`}>
                        <RemoteImage src={place.image} alt={`${place.name}`} className={`w-full object-cover ${compact ? "h-20" : "h-36"}`} />
                      </a>
                    ) : (
                      <RemoteImage src={place.image} alt={`${place.name}`} className={`w-full object-cover ${compact ? "h-20" : "h-36"}`} />
                    )}
                    <div className={compact ? "space-y-1 p-2" : "space-y-1.5 p-3"}>
                      <h4 className={`font-display leading-tight ${compact ? "text-base" : "text-xl"}`}>{place.name}</h4>
                      <p className={compact ? "text-[0.62rem] text-muted-foreground" : "text-xs text-muted-foreground"}>{place.type} · {place.cost}</p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}, Oxford, OH`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`font-semibold text-blue-600 hover:underline focus-visible:underline ${compact ? "text-[0.62rem]" : "text-xs"}`}
                      >
                        {place.address}
                      </a>
                      <p className={compact ? "text-[0.62rem] text-charcoal" : "text-xs text-charcoal"}>
                        <span aria-hidden="true">★ </span>{place.rating.toFixed(1)}
                        {place.rating >= 4.5 ? " · Highly Rated" : " · Decently Rated"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center p-6 text-center">
            <span className="eyebrow text-rose">App preview</span>
            <p className="mt-3 text-sm text-muted-foreground">Add this app’s screen preview here.</p>
          </div>
        )}
      </div>
      <div aria-hidden="true" className={`absolute -left-[10px] rounded-l bg-muted-foreground ${compact ? "top-16 h-8 w-[2px]" : "top-24 h-12 w-[3px]"}`} />
      <div aria-hidden="true" className={`absolute -right-[10px] rounded-r bg-muted-foreground ${compact ? "top-20 h-10 w-[2px]" : "top-28 h-16 w-[3px]"}`} />
    </div>
  );
}

function MobileAppDevelopmentCaseStudy({ p, data }: { p: CaseStudy; data: MobileAppPreview }) {
  return (
    <>
      {p.apps?.map((app, index) => {
        const hasContent = index === 0;
        const appData = hasContent ? data : undefined;
        const title = hasContent ? app.title : `App ${index + 1} — title to add`;

        return (
          <StepSection key={app.title} number={String(index + 1).padStart(2, "0")} title={title}>
            <div className="grid items-start gap-12 lg:grid-cols-[minmax(18rem,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
              <div>
                <PhoneAppPreview data={appData} />
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  {hasContent ? "Scroll inside the phone to browse the app." : "Phone-shaped preview template — add app screens here."}
                </p>
              </div>
              <div className="space-y-10">
                <div>
                  <span className="eyebrow text-rose">App overview</span>
                  {hasContent ? (
                    <>
                      <h3 className="font-display mt-3 text-3xl md:text-4xl">{app.title}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-charcoal md:text-base">{app.description}</p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal md:text-base">{p.goals}</p>
                    </>
                  ) : (
                    <p className="mt-4 text-sm text-muted-foreground">Add a short description and purpose for this app.</p>
                  )}
                </div>
                <div className="border-t pt-6">
                  <h3 className="eyebrow text-rose">Assignment highlights</h3>
                  {hasContent ? (
                    <>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal">A concise summary of the brief requirements demonstrated by this app.</p>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {data.assignmentHighlights.map((highlight) => (
                          <li key={highlight} className="border-t pt-3 text-sm leading-relaxed text-charcoal">— {highlight}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">Add the key requirements demonstrated by this app.</p>
                  )}
                </div>
                <div className="border-t pt-6">
                  <h3 className="eyebrow text-rose">Built with</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal">
                    {hasContent ? app.tech.join(" · ") : "Add tools and technologies."}
                  </p>
                  {hasContent ? (
                    <p className="mt-3 text-sm leading-relaxed text-charcoal">{app.learned}</p>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">Add a reflection or key learning.</p>
                  )}
                </div>
                {hasContent && <p className="text-xs leading-relaxed text-muted-foreground">This interactive browser preview recreates the Expo app’s scrollable screen. It is not a live native Expo build.</p>}
              </div>
            </div>
          </StepSection>
        );
      })}
    </>
  );
}

function HandsFreeCaseStudy({ p, data }: { p: CaseStudy; data: HandsFreeSection }) {
  return (
    <>
      <StepSection number="01" title="Introduction">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-[1fr_2fr]">
          <h3 className="eyebrow text-rose">The opportunity</h3>
          <div className="space-y-5 text-sm leading-relaxed text-charcoal md:text-base">
            <p>{p.problem}</p>
            <p>{p.goals}</p>
          </div>
          <h3 className="eyebrow text-rose">My role</h3>
          <div className="text-sm leading-relaxed text-charcoal md:text-base">
            <p>{p.role}</p>
            <ul className="mt-4 space-y-2">
              {p.contributions.map((contribution) => <li key={contribution}>— {contribution}</li>)}
            </ul>
          </div>
          <h3 className="eyebrow text-rose">Accessibility potential</h3>
          <p className="text-sm leading-relaxed text-charcoal md:text-base">{data.accessibilityPotential}</p>
        </div>
        <LivePrototypePreview url={data.prototypeUrl} screenshot={data.finalInterfaces[0].image} />
      </StepSection>

      <StepSection number="02" title="Brainstorming & conceptualizing">
        <div className="max-w-4xl">
          <h3 className="eyebrow text-rose">Finding the right task</h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal md:text-base">
            Our team began by brainstorming concepts that felt both interesting and achievable. Early ideas included making music through gestures and teaching American Sign Language. We wanted to find a concept that could complete a meaningful task rather than demonstrate technology for its own sake.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal md:text-base">
            After gathering feedback, we chose a cookbook because it addressed a familiar problem: navigating instructions while cooking with messy hands. We explored possible gestures and mapped them to actions, using familiar movements where possible.
          </p>
        </div>
        <div className="mt-10 border-t pt-6">
          <h3 className="eyebrow text-rose">Early layout explorations</h3>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            These were alternative concepts explored during the design process; neither is presented as a formally tested winner.
          </p>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            {data.mockups.map((mockup) => (
              <ArtifactImage key={mockup.label} label={mockup.label} src={mockup.image} caption={mockup.caption} />
            ))}
          </div>
        </div>
      </StepSection>

      <StepSection number="03" title="Prototyping & iteration">
        <div className="grid gap-8 md:grid-cols-2">
          <article className="border-t pt-5">
            <h3 className="eyebrow text-rose">From concept to prototype</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal md:text-base">
              The project began with an early implementation developed using Python and Claude-assisted development. As we explored gesture recognition, we considered factors such as hand position, movement direction, and the distance between points on the hand to help distinguish different actions. A timer was added to help detect intentional gestures.
            </p>
          </article>
          <article className="border-t pt-5">
            <h3 className="eyebrow text-rose">Collaborative implementation</h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal md:text-base">
              I contributed visual concepts, mockups, wireframes, and documentation while collaborating with a teammate on coding and technical implementation. Documented feedback raised practical questions about gesture clarity, recognition, and how the prototype would behave in a cooking context.
            </p>
          </article>
        </div>
        <div className="mt-10 border-t pt-6">
          <h3 className="eyebrow text-rose">Questions raised through feedback</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm leading-relaxed text-charcoal md:grid-cols-2">
            <li>— Could users tell which gestures were available?</li>
            <li>— Could the system distinguish intentional navigation from ordinary movement?</li>
            <li>— Would detecting both hands cause unintended actions?</li>
            <li>— Could users scroll through longer ingredient lists comfortably?</li>
            <li>— Could gesture instructions remain visible without distracting from the recipe?</li>
          </ul>
        </div>
        <div className="mt-10 border-t pt-6">
          <h3 className="eyebrow text-rose">Prototype check-in</h3>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-charcoal md:text-base">
            These photographs are included in the project document and show the team demonstrating forward and backward recipe navigation during a class check-in.
          </p>
          <div className="mt-6">
            <AssetGrid assets={data.testingPhotos} columns="md:grid-cols-2" />
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <h3 className="eyebrow text-rose">Refining the gesture language</h3>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-charcoal md:text-base">
            Early concepts explored holding a fist and moving side to side for navigation. Class and instructor feedback encouraged a more directional approach. The team moved toward pointing forward to advance and pointing backward to return to a previous step, with the goal of making the relationship between each gesture and its outcome easier to understand.
          </p>
        </div>
      </StepSection>

      <StepSection number="04" title="Refinement & final experience">
        <div className="max-w-4xl space-y-4 text-sm leading-relaxed text-charcoal md:text-base">
          <h3 className="eyebrow text-rose">A more flexible recipe experience</h3>
          <p>
            The later prototype expanded beyond a small set of manually coded recipes by connecting to recipe content from Budget Bytes through a WordPress API. Project documentation describes using Node Fetch to retrieve data, Cheerio to process recipe pages, and parsing logic to organize ingredients and instructions.
          </p>
          <p>
            The team also refined hand detection to respond to one hand at a time while allowing users to use either their left or right hand. A camera-pause control was added, and the interface gained a recipe dashboard and search. Dashboard navigation was still identified as an area to improve.
          </p>
        </div>
        <div className="mt-10 grid items-start gap-10 md:grid-cols-2">
          {data.finalInterfaces.map((screen) => (
            <article key={screen.label}>
              <h3 className="font-display mb-5 text-2xl md:text-3xl">{screen.label}</h3>
              <ArtifactImage label={screen.label} src={screen.image} caption={screen.caption} />
            </article>
          ))}
        </div>
        <div className="mt-16 border-t pt-8">
          <h3 className="font-display text-3xl md:text-4xl">Final gesture catalog</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Gesture-to-action descriptions below follow the project’s final prototype documentation.</p>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-6">
            {data.finalGestures.map((item) => (
              <article key={item.gesture} className="min-w-0 border-t pt-4">
                <ArtifactImage label={`${item.gesture} gesture`} src={item.image} />
                <h4 className="eyebrow mt-4 text-rose">{item.gesture}</h4>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{item.action}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <h3 className="eyebrow text-rose">Further refinements documented</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal md:text-base">
            <li>— The prototype was adjusted to detect one hand at a time, including when both hands are visible.</li>
            <li>— Either hand can be used, accommodating left- and right-handed users.</li>
            <li>— A camera-pause control was added.</li>
            <li>— Dashboard navigation was identified as an area to improve.</li>
          </ul>
        </div>
      </StepSection>

      <StepSection number="05" title="Reflection">
        <div className="max-w-4xl space-y-5 text-sm leading-relaxed text-charcoal md:text-base">
          <h3 className="font-display text-3xl md:text-4xl">Designing for intention, not just movement</h3>
          {p.reflection.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </StepSection>
    </>
  );
}

const wayfindingCardLayouts = [
  "lg:col-span-4 lg:row-span-6",
  "lg:col-span-4 lg:row-span-3",
  "lg:col-span-4 lg:row-span-3",
  "lg:col-span-4 lg:row-span-3",
  "lg:col-span-4 lg:row-span-6",
  "lg:col-span-4 lg:row-span-3",
  "lg:col-span-4 lg:row-span-6",
];

const appInteractionExamples = [
  { screen: "Home", title: "Choose a level", caption: "Select a museum level to begin." },
  { screen: "Inner Exhibits", title: "Browse exhibits", caption: "Choose a computer component to explore." },
  { screen: "Part Purpose", title: "Understand the part", caption: "Read what the selected component does." },
  { screen: "Error & Action", title: "Resolve an issue", caption: "Review the connection issue and complete the task." },
  { screen: "Error Cleared", title: "Continue after success", caption: "See success feedback, then continue to another exhibit or home." },
];

function StepInsideCaseStudy({ p, data }: { p: CaseStudy; data: StepInsideSection }) {
  const toolCards = [
    { name: "Figma", description: "UX/UI design, wireframes, and interactive prototypes.", icon: figmaIcon, mark: "F" },
    { name: "Adobe Photoshop", description: "Image editing and museum-context mockups.", icon: photoshopIcon, mark: "Ps" },
    { name: "Adobe Illustrator", description: "Visual assets, graphics, and design elements.", icon: undefined, mark: "Ai" },
    { name: "ChatGPT Image Generation", description: "Visual concept and hero-image exploration.", icon: chatgptIcon, mark: "AI" },
  ];

  return (
    <>
      <section className="mt-20 border-y py-6" aria-label="Case study sections">
        <p className="eyebrow text-rose">Explore the process</p>
        <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-3" aria-label="Case study phases">
          {[
            ["phase-01", "01 Overview"],
            ["phase-02", "02 Tools"],
            ["phase-03", "03 Wireframes"],
            ["phase-04", "04 Wayfinding, UI & elements"],
            ["phase-05", "05 Final website"],
            ["phase-06", "06 Final app"],
            ["phase-07", "07 Interactive product"],
            ["phase-08", "08 Creation process"],
          ].map(([id, label]) => <a key={id} className="eyebrow link-underline pb-1" href={`#${id}`}>{label}</a>)}
        </nav>
      </section>

      <StepSection number="01" title="PROJECT OVERVIEW" id="phase-01">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h3 className="eyebrow text-rose">Purpose</h3>
          <div className="space-y-3 text-charcoal">
            <p className="text-lg leading-relaxed">{p.problem}</p>
            <p className="leading-relaxed">{p.goals}</p>
          </div>
        </div>
        <dl className="mt-8 grid gap-x-6 gap-y-4 border-y py-5 sm:grid-cols-4">
          {[["Type", "Experience design concept"], ["Course", "Intermediate Interaction Design"], ["Year", "2026"], ["Role", p.role]].map(([label, value]) => (
            <div key={label}><dt className="eyebrow text-muted-foreground">{label}</dt><dd className="mt-1 text-sm text-charcoal">{value}</dd></div>
          ))}
        </dl>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow text-rose">Audience</span>
            <h3 className="font-display mt-2 text-3xl md:text-4xl">The Johnson family</h3>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            A project persona, not verified user research; a Cincinnati family with varied ages and interests.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.persona.family.map((person) => (
            <article key={person.name} className="rounded-lg border bg-card p-4">
              <h4 className="font-display text-xl">{person.name}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Age {person.age} · {person.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {data.persona.visitJourney.map((phase) => (
            <article key={phase.phase} className="border-t pt-4">
              <h4 className="eyebrow text-rose">{phase.phase} the visit</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-charcoal">
                {phase.details.slice(0, 2).map((detail) => <li key={detail}>— {detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </StepSection>

      <StepSection number="02" title="PROGRAMS & TOOLS USED" id="phase-02">
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {toolCards.map(({ name, description, icon, mark }) => (
            <article key={name} className="bg-background p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md border bg-card">
                {icon ? <img src={icon} alt="" className="h-6 w-6 object-contain" /> : <span className="font-display text-sm">{mark}</span>}
              </div>
              <h3 className="font-display mt-4 text-xl">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">{description}</p>
            </article>
          ))}
        </div>
      </StepSection>

      <StepSection number="03" title="WIREFRAMES & INFORMATION ARCHITECTURE" id="phase-03">
        <div className="border-t pt-6">
          <span className="eyebrow text-rose">Website</span>
          <div className="mt-5">
            <h3 className="font-display mb-4 text-2xl md:text-3xl">Sitemap</h3>
            <ArtifactImage label="Website sitemap" src={data.informationArchitecture.sitemap} caption="Information architecture for the exhibit website and visitor journey." />
          </div>
          <div className="mt-8">
            <h3 className="font-display mb-4 text-2xl md:text-3xl">Low-fidelity wireframes</h3>
            <AssetGrid assets={data.lowFidelity.map((screen) => ({ ...screen, label: `${screen.label} page`, caption: `${screen.label} page wireframe.` }))} columns="sm:grid-cols-2 lg:grid-cols-3" />
          </div>
          <details className="mt-8 border-t pt-4">
            <summary className="eyebrow cursor-pointer text-rose">Open annotated wireframe views</summary>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              <ArtifactImage label="Annotated low-fidelity website wireframes" src={data.lowFidelityOverview} caption="Annotation view of the low-fidelity page layouts." />
              <ArtifactImage label="Annotated high-fidelity website wireframes" src={data.highFidelityOverview} caption="Annotation view of the high-fidelity page layouts." />
            </div>
          </details>
          <div className="mt-8 rounded-lg border bg-card p-5">
            <h3 className="font-display text-2xl">High-fidelity wireframes</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              The home, about, and ticketing high-fidelity designs are shown once in <a className="link-underline text-rose" href="#phase-05">Section 05 — Final Website</a>.
            </p>
          </div>
        </div>
        <div className="mt-12 border-t pt-6">
          <span className="eyebrow text-rose">Mobile app</span>
          <h3 className="font-display mt-3 text-2xl md:text-3xl">App workflow wireframes</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            These screen studies show the visitor flow from choosing an exhibit through task feedback.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {data.appScreens.map((screen) => (
              <ArtifactImage
                key={screen.label}
                label={`${screen.label} app wireframe`}
                src={screen.image}
                caption={screen.caption}
                imageClassName="mx-auto h-96 w-full rounded-lg border bg-card object-contain xl:h-[27rem]"
                captionClassName="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-muted-foreground"
              />
            ))}
          </div>
        </div>
      </StepSection>

      <StepSection number="04" title="WAYFINDING, UI & DESIGN ELEMENTS" id="phase-04">
        <div className="border-t pt-6">
          <span className="eyebrow text-rose">A · Visual identity</span>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            <article>
              <h3 className="font-display text-2xl">Typography</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                The futuristic direction pairs Architype Ballmer’s digital character with Tomorrow for supporting text, as documented in the concept notes.
              </p>
            </article>
            <article>
              <h3 className="font-display text-2xl">Colour & graphics</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Two blues anchor the applied visual identity, paired with circuit-board patterns and component-inspired graphics.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Project color palette">
                <div className="overflow-hidden rounded-md border">
                  <span className="block h-16 bg-[#071426]" />
                  <code className="block px-3 py-2 text-sm">#071426</code>
                </div>
                <div className="overflow-hidden rounded-md border">
                  <span className="block h-16 bg-[#1677FF]" />
                  <code className="block px-3 py-2 text-sm">#1677FF</code>
                </div>
                <div className="overflow-hidden rounded-md border">
                  <span className="block h-16 bg-[#DCEBFF]" />
                  <code className="block px-3 py-2 text-sm">#DCEBFF</code>
                </div>
                <div className="overflow-hidden rounded-md border">
                  <span className="block h-16 border-b bg-[#FFFFFF]" />
                  <code className="block px-3 py-2 text-sm">#FFFFFF</code>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <span className="eyebrow text-rose">B · Digital UI</span>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="rounded-lg border bg-card p-5">
              <h3 className="font-display text-2xl">Website</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                The shared header, ticketing calls to action, and blue exhibit imagery carry a consistent visual language across pages. See the screens once in <a className="link-underline text-rose" href="#phase-05">Section 05</a>.
              </p>
            </article>
            <article className="rounded-lg border bg-card p-5">
              <h3 className="font-display text-2xl">Mobile app</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                The app screens carry the same blue, circuit-led identity into level selection and task feedback. See the wireframes in <a className="link-underline text-rose" href="#phase-03">Section 03</a>, the prototype in <a className="link-underline text-rose" href="#phase-06">Section 06</a>, and the flow in <a className="link-underline text-rose" href="#phase-07">Section 07</a>.
              </p>
            </article>
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <span className="eyebrow text-rose">C · Physical wayfinding</span>
          <h3 className="font-display mt-3 text-3xl md:text-4xl">Signage in the museum</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal">
            Photoshop mockups place the exhibit identity at arrival, junctions, and inside the museum so visitors can orient themselves and follow the two-level experience.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[5rem] lg:grid-flow-dense">
            {data.wayfinding.map((asset, index) => (
              <ArtifactImage
                key={asset.label}
                label={asset.label}
                src={asset.image}
                caption={asset.caption}
                figureClassName={`flex h-full min-h-64 flex-col overflow-hidden rounded-lg border bg-card ${wayfindingCardLayouts[index] ?? "lg:col-span-4 lg:row-span-3"}`}
                buttonClassName="flex min-h-0 flex-1"
                imageClassName="block h-full w-full object-cover"
                captionClassName="mt-0 shrink-0 px-4 py-3 text-sm leading-relaxed text-charcoal"
              />
            ))}
          </div>
          <div className="mt-8 grid gap-5 border-t pt-8 md:grid-cols-2">
            {data.walkthroughs.map((walkthrough) => (
              <ArtifactImage
                key={walkthrough.title}
                label={walkthrough.title}
                src={walkthrough.image}
                caption={walkthrough.caption}
                imageClassName="block aspect-video w-full rounded-lg border object-cover"
              />
            ))}
          </div>
        </div>
      </StepSection>

      <StepSection number="05" title="FINAL WEBSITE" id="phase-05">
        <p className="max-w-3xl leading-relaxed text-charcoal">
          The website introduces the exhibition, explains its two levels, and supports ticket planning.
        </p>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.highFidelity.map((screen, index) => (
            <div key={screen.label}>
              <ArtifactImage label={`${screen.label} final website screen`} src={screen.image} caption={`${screen.label} page`} />
            </div>
          ))}
        </div>
        {data.prototypeUrl && (
          <FigmaPrototypeFrame url={data.prototypeUrl} title="Interactive website prototype" device="browser" />
        )}
      </StepSection>

      <section id="phase-06" className="mt-24 scroll-mt-28 border-t pt-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
          <div>
            <div className="mb-8">
              <span className="eyebrow text-rose">06</span>
              <h2 className="font-display mt-3 text-4xl md:text-6xl">FINAL MOBILE APP</h2>
            </div>
            <p className="max-w-3xl leading-relaxed text-charcoal">
              The app extends the exhibit with a guided, screen-based route through computer components and activities.
            </p>
            {data.appPrototypeUrl && (
              <div className="mt-6">
                <h3 className="font-display text-xl md:text-2xl">Mobile app prototype</h3>
                <p className="mt-1 text-sm text-muted-foreground">Scroll and interact with the Figma prototype here.</p>
                <a
                  href={data.appPrototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow mt-4 inline-flex rounded-full border px-5 py-3 transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Open Prototype ↗
                </a>
              </div>
            )}
            <div className="mt-7 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {["Choose an exhibit level", "Explore computer components", "Track task completion", "Unlock screen control on completion"].map((feature, index) => (
                <article key={feature} className="border-t pt-4">
                  <span className="eyebrow text-rose">0{index + 1}</span>
                  <h3 className="font-display mt-3 text-xl leading-snug">{feature}</h3>
                </article>
              ))}
            </div>
          </div>
          {data.appPrototypeUrl && (
            <FigmaPrototypeFrame
              url={data.appPrototypeUrl}
              title="Mobile app prototype"
              device="phone"
              className="min-w-0"
              showHeader={false}
            />
          )}
        </div>
      </section>

      <StepSection number="07" title="APP AS AN INTERACTIVE PRODUCT" id="phase-07">
        <p className="max-w-3xl leading-relaxed text-charcoal">
          {data.informationArchitecture.workflowCaption}
        </p>
        <div className="mt-6">
          <ArtifactImage label="High-fidelity museum app workflow" src={data.informationArchitecture.workflow} caption="Detailed screen states, visitor paths, and the final screen-control reward." />
        </div>
        {data.informationArchitecture.lowFidelityWorkflow && (
          <details className="mt-6 border-t pt-4">
            <summary className="eyebrow cursor-pointer text-rose">View the low-fidelity workflow</summary>
            <div className="mt-5">
              <ArtifactImage label="Low-fidelity museum app workflow" src={data.informationArchitecture.lowFidelityWorkflow} caption="Earlier flow study showing the same exhibit-to-completion journey." />
            </div>
          </details>
          )}
        <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {appInteractionExamples.map((interaction) => (
            <article key={interaction.screen} className="flex min-w-0 flex-col border-t pt-4">
              <ArtifactImage
                label={`${interaction.screen} app interaction`}
                src={data.appScreens.find((screen) => screen.label === interaction.screen)?.image}
                caption={interaction.caption}
                imageClassName="mx-auto h-96 w-full rounded-lg border bg-card object-contain xl:h-[27rem]"
                captionClassName="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-muted-foreground"
              />
              <h3 className="font-display mt-4 min-h-14 text-xl leading-tight">{interaction.title}</h3>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-lg border bg-card p-5">
          <p className="text-sm leading-relaxed text-charcoal">
            The app is designed to accompany the physical exhibition: digital task prompts guide visitors through the exhibit journey, while signage and floor maps orient them in the museum.
          </p>
        </div>
      </StepSection>

      <StepSection number="08" title="MOODBOARD & CREATION PROCESS" id="phase-08">
        <div className="border-t pt-6">
          <span className="eyebrow text-rose">A · Original inspiration</span>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            {data.concepts.map((concept) => (
              <article key={concept.title}>
                <div className="mb-3">
                  <h3 className="font-display text-2xl">{concept.title}</h3>
                  <p className="text-sm text-muted-foreground">{concept.subtitle}</p>
                </div>
                <ArtifactImage label={`${concept.title} moodboard`} src={concept.image} caption={concept.summary} />
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-charcoal">{data.conceptComparison}</p>
        </div>
        <div className="mt-10 border-t pt-6">
          <span className="eyebrow text-rose">B · Experimentation</span>
          <h3 className="font-display mt-2 text-2xl md:text-3xl">AI-generated hero explorations</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-charcoal">
            I explored generated imagery as a starting point for the exhibit website’s hero direction.
          </p>
          <div className="mt-5"><AiExplorationCarousel slides={data.aiExplorations.filter((slide, index) => index === 0 || data.aiExplorations[index - 1]?.platform !== slide.platform)} /></div>
          <div className="mt-8">
            <h4 className="font-display mb-4 text-xl">Hero layout studies</h4>
            <AssetGrid assets={data.heroPrototypes.map((asset, index) => ({ ...asset, label: `Hero study ${index + 1}` }))} />
          </div>
        </div>
        <div className="mt-10 border-t pt-6">
          <span className="eyebrow text-rose">C · Wireframe Iterations & User Testing</span>
          <h3 className="font-display mt-3 text-2xl md:text-3xl">Design decisions informed by testing</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-charcoal">{data.userTesting.introduction}</p>
          <div className="mt-6 grid gap-8 xl:grid-cols-2">
            {data.wireframeIterations.map((iteration) => (
              <article key={iteration.title} className="min-w-0 border-t pt-4">
                <h4 className="font-display text-xl">{iteration.title}</h4>
                <ArtifactImage
                  label={iteration.title}
                  src={iteration.image}
                  caption={iteration.caption}
                  imageClassName="mt-4 h-auto w-full rounded-lg border bg-card object-contain"
                  captionClassName="mt-3 text-sm leading-relaxed text-muted-foreground"
                />
              </article>
            ))}
          </div>
          <div className="mt-8 border-t pt-6">
            <h4 className="font-display text-xl">What testing revealed</h4>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              {data.userTesting.findings.map((finding) => (
                <article key={finding.title} className="border-t pt-4">
                  <h5 className="font-display text-lg">{finding.title}</h5>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">{finding.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-5 border-t pt-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <h4 className="font-display text-xl">From findings to decisions</h4>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">{data.userTesting.designResponse}</p>
            </div>
            <a
              href={data.userTesting.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-foreground px-6 py-3 text-background transition-colors hover:bg-rose focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              View Full User Testing Document (PDF) ↗
            </a>
          </div>
        </div>
      </StepSection>
    </>
  );
}

function CaseStudyPage() {
  const { p, next } = Route.useLoaderData();
  const heroPreview = p.heroImage ?? p.handsFree?.finalInterfaces[0]?.image;
  return (
    <Page>
      <article className="site-container section-space-intro">
        <Link to="/work" className="eyebrow link-underline pb-1">← All work</Link>
        {p.stepInside || p.handsFree || p.mobileAppPreview ? (
          <section className={`mt-12 grid items-center gap-10 ${p.mobileAppPreview ? "lg:grid-cols-[minmax(0,1fr)_16rem]" : "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14"}`} aria-label="Project overview">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow text-rose">{p.type}</span>
                <StatusTag s={p.status} />
              </div>
              <h1 className={`font-display animate-rise mt-5 break-words text-4xl md:text-7xl ${p.mobileAppPreview ? "max-w-none" : "max-w-3xl"}`}>{p.title}</h1>
              <p className={`mt-6 text-xl leading-relaxed text-charcoal ${p.mobileAppPreview ? "max-w-none" : "max-w-2xl"}`}>{p.summary}</p>
              {!p.stepInside && (
                <dl className="mt-8 grid gap-x-6 gap-y-5 border-y py-6 sm:grid-cols-3">
                  {p.facts.map((f) => <div key={f.k}><dt className="eyebrow text-muted-foreground">{f.k}</dt><dd className="mt-1 text-sm text-charcoal">{f.v}</dd></div>)}
                </dl>
              )}
            </div>
            <div>
              {p.mobileAppPreview ? (
                <div className="ml-auto w-full max-w-[16rem]">
                  <PhoneAppPreview data={p.mobileAppPreview} compact />
                  <p className="mt-3 text-center text-xs text-muted-foreground">Interactive preview · scroll inside the phone</p>
                </div>
              ) : heroPreview ? <ArtifactImage label={`${p.title} project preview`} src={heroPreview} /> : <AssetPlaceholder label={`${p.title} — project preview image`} className="aspect-[4/3]" />}
            </div>
          </section>
        ) : (
          <>
            <div className="mt-12 flex flex-wrap items-center gap-3">
              <span className="eyebrow text-rose">{p.type}</span>
              <StatusTag s={p.status} />
            </div>
            <h1 className="font-display animate-rise mt-4 max-w-5xl break-words text-3xl sm:text-4xl md:text-7xl lg:text-8xl">{p.title}</h1>
            <p className="mt-6 max-w-2xl text-xl text-charcoal">{p.summary}</p>
            <dl className="mt-10 grid gap-6 border-y py-6 sm:grid-cols-3">
              {p.facts.map((f) => <div key={f.k}><dt className="eyebrow text-muted-foreground">{f.k}</dt><dd className="mt-1">{f.v}</dd></div>)}
            </dl>
          </>
        )}

        {p.professionalWork ? (
          <ProfessionalWork projects={professionalProjects} title="Selected Deliverables" />
        ) : p.stepInside ? <StepInsideCaseStudy p={p} data={p.stepInside} /> : p.handsFree ? <HandsFreeCaseStudy p={p} data={p.handsFree} /> : p.mobileAppPreview ? <MobileAppDevelopmentCaseStudy p={p} data={p.mobileAppPreview} /> : p.heroImage ? (
          <img src={p.heroImage} alt={`${p.title} hero`} className="mx-auto mt-12 h-auto w-auto max-w-full rounded-lg md:mx-0 md:w-full" />
        ) : (
          <AssetPlaceholder label={`${p.title} — hero image`} className="mt-12 aspect-[16/8]" />
        )}

        {!p.stepInside && !p.handsFree && !p.mobileAppPreview && !p.professionalWork && <div className="mt-16">
          <Row label="Context & problem">{p.problem}</Row>
          <Row label="Goals & audience">{p.goals}</Row>
          <Row label="My role">
            <p>{p.role}</p>
            <ul className="mt-4 space-y-2">{p.contributions.map((c) => <li key={c}>— {c}</li>)}</ul>
          </Row>
          <Row label="Tools">{p.tools.join(" · ")}</Row>
        </div>}

        {!p.stepInside && !p.handsFree && !p.mobileAppPreview && !p.professionalWork && <h2 className="font-display mt-24 text-4xl md:text-6xl">{p.chapterLabel}</h2>}

        {!p.stepInside && !p.handsFree && !p.mobileAppPreview && !p.professionalWork && (p.apps ? (
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {p.apps.map((a) => (
              <Reveal key={a.title} className="border-t pt-6">
                <AssetPlaceholder label={`${a.title} — screenshots or prototype`} className="aspect-[4/3]" />
                <h3 className="font-display mt-6 text-3xl">{a.title}</h3>
                <dl className="mt-4 space-y-3 text-charcoal">
                  <div><dt className="eyebrow text-muted-foreground">Assignment</dt><dd>{a.assignment}</dd></div>
                  <div><dt className="eyebrow text-muted-foreground">Description</dt><dd>{a.description}</dd></div>
                  <div><dt className="eyebrow text-muted-foreground">Technologies</dt><dd>{a.tech.join(" · ")}</dd></div>
                  <div><dt className="eyebrow text-muted-foreground">What I learned</dt><dd>{a.learned}</dd></div>
                </dl>
              </Reveal>
            ))}
          </div>
        ) : (
          <ol className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {p.chapters.map((c, i) => (
              <Reveal key={c.title} className={(c.assets?.length ?? 0) > 1 ? "md:col-span-2" : ""}>
                <li className="list-none border-t pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="eyebrow text-rose">{String(i + 1).padStart(2, "0")}</span>
                    {c.status && <StatusTag s={c.status} />}
                  </div>
                  <h3 className="font-display mt-3 text-2xl md:text-3xl">{c.title}</h3>
                  {c.body && <p className="mt-3 text-charcoal">{c.body}</p>}
                  {c.assets && (
                    <div className={`mt-5 grid gap-4 ${c.assets.length > 1 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                      {c.assets.map((a) => typeof a === "object" && a.src ? (
                        <img key={a.label} src={a.src} alt={a.label} className="mx-auto h-auto w-auto max-w-full rounded-lg md:mx-0 md:w-full" />
                      ) : (
                        <AssetPlaceholder key={typeof a === "string" ? a : a.label} label={typeof a === "string" ? a : a.label} />
                      ))}
                    </div>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        ))}

        {!p.stepInside && !p.handsFree && !p.mobileAppPreview && !p.professionalWork && <div className="mt-20"><Row label="Outcome & next steps">{p.reflection}</Row></div>}

        <div className="mt-16 flex flex-col gap-10 border-t pt-10 md:flex-row md:items-end md:justify-between">
          <Link to="/work/$slug" params={{ slug: next.slug }} className="group block">
            <span className="eyebrow text-muted-foreground">Next project</span>
            <span className="font-display mt-3 block break-words text-3xl transition-transform group-hover:translate-x-2 md:text-6xl">{next.title} →</span>
          </Link>
          <Link to="/work" className="eyebrow link-underline pb-1">All work</Link>
        </div>
      </article>
    </Page>
  );
}
