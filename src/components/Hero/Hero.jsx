import { useMediaQuery } from 'react-responsive';

function Hero() {
  const isTablet = useMediaQuery({
    query: '(min-width: 768px) (max-width: 1279px)',
  });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const isPC = useMediaQuery({ query: '(min-width: 1280px)' });

  return (
    <div
      id="hero"
      className="w-[375px] pt-[16px] pr-[22px] pb-[22px] pl-[22px]
       mb-[67px] md:w-[768px] md:px-[32px] md:mb-[120px]
       xl:w-[1278px] xl:px-[84px] xl:mb-[146px]"
    >
      {isMobile && (
        <div>
          <h1 className="font-[--font-family] font-semibold text-[58px] leading-[110%] mb-[14px]">
            The yield-backed stablecoin protocol boosting DeFi
            <svg className="w-[59px] h-[59px] inline-block align-middle">
              <use href="/big-leave-mob.svg"></use>
            </svg>
            liquidity
          </h1>
        </div>
      )}

      {isTablet && (
        <div className="flex gap-[18px] mb-[16px]">
          <h1 className="font-[--font-family] font-semibold text-[50px] leading-[110%] max-w-[506px]">
            The yield-backed stablecoin protocol boosting DeFi liquidity
          </h1>
          <svg className="w-[152px] h-[152px] inline-block align-middle xl:w-[212px] xl:h-[212px]">
            <use className="" href="/big-leave-tablet.svg"></use>
          </svg>
        </div>
      )}

      {isPC && (
        <div className="flex justify-between mb-[16px]">
          <h1 className="font-[--font-family] font-semibold text-[72px] leading-[110%] max-w-[706px]">
            The yield-backed stablecoin protocol boosting DeFi liquidity
          </h1>
          <svg className="w-[212px] h-[212px] inline-block align-middle">
            <use className="" href="/big-leave-PC.svg"></use>
          </svg>
        </div>
      )}

      <p className="text-[16px] text-[#2626268C] mb-[33px] xl:text-[20px] xl:mb-[70px]">
        Keep your yield working for you — we keep your liquidity accessible
      </p>
      <div className="flex gap-[8px]">
        <button
          className="w-[164px] h-[57px] rounded-[38px] bg-[#2d2d2d] backdrop-blur-[4px] font-[--font-family] font-[600] text-[16px] leading-[140%] text-[#f7f7f7]
          md:w-[329px]"
          type="button"
        >
          Join Whitelist
        </button>
        <button
          className="w-[144px] h-[57px] rounded-[38px] 
          bg-[#e6e8ec] backdrop-blur-[4px] font-[--font-family] 
          font-[600] text-[16px] leading-[140%] 
          text-[#2e2e2e] flex items-center justify-center gap-[10px] md:w-[208px]"
          type="button"
        >
          {isMobile && 'Learn more'}
          {isTablet && 'Read Docs'}
          {isPC && 'Read Docs'}
          {isMobile && (
            <svg className="w-[11px] h-[10px]">
              <use href="/sprite.svg#arrow-left"></use>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

export default Hero;
