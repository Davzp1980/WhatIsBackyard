import { useMediaQuery } from 'react-responsive';

export default function RealYield() {
  const isTablet = useMediaQuery({ query: '(min-width: 768px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  return (
    <div className="px-[22px] mb-[106px] md:px-[32px] md:mb-[62px] xl:px-[84px] xl:mb-[64px]">
      <h2
        className="font-[--font-family, sans-serif] font-semibold text-[58px] leading-[98%] text-[#303030] mb-[18px]
       md:mb-[14px] md:text-[48px] "
      >
        Real yield starts early
      </h2>
      <p
        className="font-[--font3, sans-serif] font-normal text-[18px] text-[#2626268C] mb-[61px]
      md:text-[16px]"
      >
        Join the whitelist. Skip the points meta. Earn YARD
      </p>

      <div className="flex gap-[8px] md:gap-[21px]">
        <button
          className="rounded-[28px] bg-[#2d2d2d] w-[164px] h-[57px] font-[--font-family, sans-serif] font-semibold text-[16px] text-[#f7f7f7] leading-[140%] tracking-[0.02em]
        md:w-[329px]"
        >
          Join Whitelist
        </button>
        <button className="rounded-[28px] w-[144px] h-[57px] bg-[#e6e8ec] flex gap-[11px] items-center justify-center md:w-[208px]">
          <p className="font-[--font-family, sans-serif] font-semibold text-[16px] text-[#2e2e2e] leading-[140%] tracking-[0.02em]">
            {isMobile && 'Learn more'}
            {isTablet && 'Read Docs'}
          </p>
          {isMobile && (
            <svg className="w-[18px] h-[16px]">
              <use href="/sprite.svg#arrow-left"></use>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
