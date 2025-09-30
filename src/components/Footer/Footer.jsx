import { useMediaQuery } from 'react-responsive';

export default function Footer() {
  const isTablet = useMediaQuery({
    query: '(min-width: 768px) and (max-width: 1279px)',
  });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const isPC = useMediaQuery({ query: '(min-width: 1280px)' });
  return (
    <div className="px-[22px] md:px-[32px] md:pb-[27px] xl:px-[84px]">
      <div className="flex items-center justify-between xl:justify-normal">
        <p className="font-[--font3, sans-serif] text-[11px] leading-[218%] text-[#313131] md:mr-[29px]">
          © 2025 Backyard
        </p>

        {isTablet && (
          <div className="flex ">
            <div className="flex  gap-[9px] mr-[90px]">
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#"
              >
                Terms
              </a>
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#"
              >
                Privacy Policy
              </a>
            </div>

            <nav className="flex gap-[27px]">
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9] inline-block"
                href="#hero"
              >
                Home
              </a>
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#HowItWorks"
              >
                How it works
              </a>
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#about"
              >
                About
              </a>
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#tokenDesign"
              >
                Token design
              </a>
              <a
                className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
                href="#YARD"
              >
                YARD
              </a>
            </nav>
          </div>
        )}

        {isMobile && (
          <div className="flex gap-[11px]">
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#telegram-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#discord-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#x-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#linedkin-black"></use>
            </svg>
          </div>
        )}

        {isPC && (
          <div className="flex items-center">
            <div className="flex  gap-[9px] mr-[184px]">
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#"
              >
                Terms
              </a>
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#"
              >
                Privacy Policy
              </a>
            </div>

            <nav className="flex gap-[27px] mr-[184px]">
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9] inline-block"
                href="#hero"
              >
                Home
              </a>
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#HowItWorks"
              >
                How it works
              </a>
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#about"
              >
                About
              </a>
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#tokenDesign"
              >
                Token design
              </a>
              <a
                className="font-[--font3, sans-serif] text-[12px] leading-none text-[#a9a9a9]"
                href="#YARD"
              >
                YARD
              </a>
            </nav>
            <div className="flex">
              <div className="flex gap-[11px] items-center">
                <svg className="w-[18px] h-[18px] fill-[black]">
                  <use href="/sprite.svg#telegram-black"></use>
                </svg>
                <svg className="w-[20px] h-[15px] fill-[black]">
                  <use href="/sprite.svg#discord-black"></use>
                </svg>
                <svg className="w-[15px] h-[15px] fill-[black]">
                  <use href="/sprite.svg#x-black"></use>
                </svg>
                <svg className="w-[16px] h-[16px] fill-[black]">
                  <use href="/sprite.svg#linedkin-black"></use>
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>

      {isTablet && (
        <div className="flex justify-end">
          <div className="flex gap-[11px]">
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#telegram-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#discord-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#x-black"></use>
            </svg>
            <svg className="w-[14px] h-[14px] fill-[black]">
              <use href="/sprite.svg#linedkin-black"></use>
            </svg>
          </div>
        </div>
      )}

      {isMobile && (
        <div className="flex justify-between">
          <nav className="flex flex-col gap-[2px]">
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9] inline-block"
              href="#hero"
            >
              Home
            </a>
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#HowItWorks"
            >
              How it works
            </a>
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#about"
            >
              About
            </a>
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#tokenDesign"
            >
              Token design
            </a>
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#YARD"
            >
              YARD
            </a>
          </nav>

          <div className="flex flex-col gap-[2px] items-end">
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#"
            >
              Terms
            </a>
            <a
              className="font-[--font3, sans-serif] text-[9px] leading-none text-[#a9a9a9]"
              href="#"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
