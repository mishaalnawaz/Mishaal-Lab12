import Image from "next/image";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export default function Logo() {
  return (
    <div className="flex items-center gap-0 -ml-1">
      <div className="relative h-12 w-12 shrink-0">
        <Image
          src="/logo.png"
          alt="EndoVision AI Logo"
          fill
          priority
          sizes="40px"
          className="object-contain"
        />
      </div>

      <h1
        className={`${montserrat.className} text-[21px] font-extrabold tracking-[-0.5px] leading-none text-white`}
      >
        <span>Endo</span>
        <span className="text-[#246BFF]">Vision</span>
        <span className="ml-[4px] text-white">AI</span>
      </h1>
    </div>
  );
}