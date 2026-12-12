import CVContent from "@/components/cv/CVContent";
import { bitter } from "@/fonts";

const CVPrintPage = () => {
  return (
    <div
      className={`${bitter.className} w-full max-w-204 mx-auto bg-white px-24`}
    >
      <CVContent />
    </div>
  );
};

export default CVPrintPage;
