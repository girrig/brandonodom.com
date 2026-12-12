import CVContent from "@/components/cv/CVContent";
import DownloadButton from "@/components/resume/DownloadButton";
import ResumeContent from "@/components/resume/ResumeContent";
import { bitter } from "@/fonts";
import Link from "next/link";

const ResumePage = ({ view }: { view: "resume" | "cv" }) => {
  const isCV = view === "cv";

  const downloadButton = (
    <DownloadButton
      href={`/resume/Brandon_Odom_${isCV ? "CV" : "Resume"}.pdf`}
    />
  );

  // Styles for the Resume and CV options at the top of the page
  const currentStyle = "pb-3 border-b border-ink";
  const linkStyle = "text-muted transition-colors hover:text-ink";

  return (
    <div className="flex flex-col">
      {/* Adding overflow-y here would stop the button below from sticking */}
      <div className="flex-1 px-4 pb-6 sm:px-12 sm:pb-12">
        {/* Heading matches the sheet's width so it sits on the sheet's left edge */}
        <div className="w-full max-w-204 mx-auto pt-8 pb-5 flex flex-wrap items-end justify-between gap-4">
          {/* Resume and CV options */}
          <h1 className="flex gap-5 sm:gap-6 text-2xl sm:text-3xl">
            <Link href="/resume" className={isCV ? linkStyle : currentStyle}>
              Resume
            </Link>
            <Link href="/cv" className={isCV ? currentStyle : linkStyle}>
              CV
            </Link>
          </h1>

          {/* Below xl there is no space beside the sheet, so the button shares
              the heading's row */}
          <div className="xl:hidden">{downloadButton}</div>
        </div>

        {/* max-w-204 is 816px, US Letter width at 96dpi */}
        <div className="relative w-full max-w-204 mx-auto">
          {/* xl and up: the button floats in the space right of the sheet */}
          <div className="absolute inset-y-0 left-full ml-6 hidden xl:block pt-px">
            <div className="sticky top-8">{downloadButton}</div>
          </div>

          <div
            className={`${bitter.className} w-full bg-white border border-line shadow-xl p-5 sm:px-24 sm:py-12`}
          >
            {isCV ? <CVContent /> : <ResumeContent />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
