import { useMediaQuery } from 'react-responsive';

function HowItWorks() {
  const isTablet = useMediaQuery({
    query: '(min-width: 768px) and (max-width-1279px)',
  });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const isPC = useMediaQuery({ query: '(min-width: 1280px)' });
  return (
    <div
      id="HowItWorks"
      className="px-[22px] mb-[67px] md:px-[32px] md:mb-[119px]
       xl:px-[84px] xl:flex xl:gap-[11px] xl:mb-[146px]"
    >
      <div
        className=" w-full rounded-[31px] py-[20px] px-[21px] bg-[#292829] 
      md:p-[36px] md:mb-[17px]
       xl:w-[364px] xl:mb-[0]"
      >
        <div className="md:flex md:gap-[93px] xl:w-[364px] xl:flex-col xl:gap-[163px] justify-between ">
          <div className="md:w-[277px] ">
            <div className="flex items-center justify-between mb-[12px]">
              <h2 className="font[--font-family] font-[700] text-[28px] leading-[110%] text-[#fff] md:text-[42px]">
                HowItWorks
              </h2>
              {isMobile && (
                <div className="w-[40px] h-[40px] rounded-[100%] border bg-[rgba(239,239,241,0.23)] border-[rgba(222,222,222,0.35)] flex items-center justify-center">
                  <svg className="w-[18px] h-[18px]">
                    <use href="/sprite.svg#play"></use>
                  </svg>
                </div>
              )}
            </div>
            <p
              className="font-[--third-family] text-[16px] text-[#787878] max-w-[277px] font-[400] mb-[35px]
            md:mb-[0px]"
            >
              See how BYD and YARD work <br /> together to unlock yield and
              stability
            </p>
          </div>

          <div className="md:flex md:flex-col md:gap-[27px] items-end xl:items-center xl:w-[300px] ">
            <div className="flex gap-[21px] mb-[2px] md:mb-[0] xl:mb-[33px]">
              <svg className="w-[19px] h-[19px]">
                <use href="/sprite.svg#Telegram"></use>
              </svg>

              <svg className="w-[19px] h-[19px]">
                <use href="/sprite.svg#Discord"></use>
              </svg>

              <svg className="w-[19px] h-[19px]">
                <use href="/sprite.svg#x"></use>
              </svg>

              <svg className="w-[19px] h-[19px]">
                <use href="/sprite.svg#linedkin"></use>
              </svg>
            </div>

            <button
              className="font-[--font-family] font-[600] text-[16px] leading-[140%] text-[#2e2e2e] w-[269px] h-[57px] rounded-[38px] bg-[#e6e8ec]"
              type="button"
            >
              Join Whitelist
            </button>
          </div>
        </div>
      </div>

      {isTablet && (
        <div className="border rounded-[49px] bg-[#292829] pt-[48px] pr-[59px] pb-[38px] pl-[44px]">
          <img src="/img/schema-tablet.png" alt="schema" />
        </div>
      )}

      {isPC && (
        <div className=" xl:h-[477px] border rounded-[28px] bg-[#292829] pt-[54px] pr-[59px] pb-[42px] pl-[57px]">
          <img src="/img/PC/schema-PC.png" alt="schema" />
        </div>
      )}
    </div>
  );
}

export default HowItWorks;
