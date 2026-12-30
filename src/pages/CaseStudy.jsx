import { useParams } from "react-router-dom";
import StarsBackground from "../components/layout/StarsBackground";
import Header from "../components/layout/Header";
import ScrollUpButton from "../components/layout/ScrollUpButton";
import Footer from "../components/sections/Footer";
import Interlude from "../components/sections/Interlude";
import CaseStudyHeader from "../components/case-study/CaseStudyHeader";
import CaseStudyHeading from "../components/case-study/CaseStudyHeading";
import CoreLoopDiagram from "../components/case-study/CoreLoopDiagram";
import KeyDecisions from "../components/case-study/KeyDecisions";
import Challenges from "../components/case-study/Challenges";
import LighthouseTable from "../components/case-study/LighthouseTable";
import CaseStudyFooterCta from "../components/case-study/CaseStudyFooterCta";
import { getCaseStudy } from "../data/caseStudies";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import NotFound from "./NotFound";

const proseClass = "max-w-[70ch] text-lg text-slate-300 leading-relaxed";

function CaseStudyBlock({ children }) {
  return (
    <div className="template flex flex-col gap-section-header pt-section">
      {children}
    </div>
  );
}

function CaseStudy() {
  const { slug } = useParams();
  const caseStudy = getCaseStudy(slug);

  useDocumentMeta({
    title: caseStudy?.seo.title ?? "Case study not found | Haytham Saba",
    description: caseStudy?.seo.description,
  });

  if (!caseStudy) {
    return <NotFound />;
  }

  const { meta, screenshots, keyDecisions, challenges, results, whatNext } =
    caseStudy;

  return (
    <div className="min-h-screen bg-darkBackground text-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary-400 focus:text-darkBackground focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold focus-ring"
      >
        Skip to main content
      </a>
      <StarsBackground />
      <ScrollUpButton />

      <div className="template pt-4">
        <Header />
      </div>

      <main id="main-content">
        <div className="template flex flex-col gap-section pt-8">
          <CaseStudyHeader
            title={caseStudy.title}
            summary={caseStudy.summary}
            meta={meta}
            screenshot={screenshots.dashboard}
          />
        </div>

        <CaseStudyBlock>
          <CaseStudyHeading>Why I built it</CaseStudyHeading>
          <div className="flex flex-col gap-4">
            {caseStudy.whyIBuiltIt.map((paragraph) => (
              <p key={paragraph} className={proseClass}>
                {paragraph}
              </p>
            ))}
          </div>
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>The core loop</CaseStudyHeading>
          <p className={proseClass}>{caseStudy.coreLoop.intro}</p>
          <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
            <CoreLoopDiagram />
            <img
              src={screenshots.achievements.src}
              alt={screenshots.achievements.alt}
              width={960}
              height={455}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl border border-primary-400/20 shadow-xl shadow-white/10"
            />
          </div>
          <p className={proseClass}>{caseStudy.coreLoop.outro}</p>
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>Key decisions</CaseStudyHeading>
          <KeyDecisions decisions={keyDecisions} zodNote={caseStudy.zodNote} />
        </CaseStudyBlock>

        <Interlude
          label="Pull Quote"
          quote={caseStudy.pullQuote}
          ariaLabel="Pull quote"
        />

        <CaseStudyBlock>
          <CaseStudyHeading>Challenges and fixes</CaseStudyHeading>
          <Challenges challenges={challenges} />
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>Results</CaseStudyHeading>
          <p className={proseClass}>{results.intro}</p>
          <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">
            <LighthouseTable scores={results.lighthouse} />
            <img
              src={screenshots.stats.src}
              alt={screenshots.stats.alt}
              width={960}
              height={460}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl border border-primary-400/20 shadow-xl shadow-white/10"
            />
          </div>
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>What I&apos;d do next</CaseStudyHeading>
          <ul className="flex flex-col gap-4">
            {whatNext.map((item) => (
              <li key={item.title} className={proseClass}>
                <strong className="text-slate-100">{item.title}</strong>{" "}
                {item.body}
              </li>
            ))}
          </ul>
        </CaseStudyBlock>

        <div className="template pt-section pb-section">
          <CaseStudyFooterCta
            live={caseStudy.footer.live}
            code={caseStudy.footer.code}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CaseStudy;
