import { useMediaQuery } from 'react-responsive';

export default function HowYardDrives() {
  const isTablet = useMediaQuery({ query: '(min-width: 768px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  return (
    <div
      id="YARD"
      className="px-[22px] mb-[76px] md:px-[32px] md:mb-[93px] xl:px-[84px] xl:mb-[146px]"
    >
      <h2
        className="font-[--font-family] font-bold text-[28px] leading-[110%] text-[#303030] mb-[14px]
      md:text-[42px] md;mb-[12px]"
      >
        How YARD Drives Everything
      </h2>
      <p
        className="font-[--font3] font-semibold text-[16px] text-[#2626268C] mb-[19px]
      md:w-[466px] md:mb-[37px] xl:text-[20px] xl:w-full"
      >
        A self-reinforcing incentive loop that drives liquidity, boosts yield,
        and amplifies governance power
      </p>

      {isMobile && (
        <div className="bg-[url(/img/bg-2leaves-mob.png)] bg-no-repeat bg-top-right border border-[#e1e1e1] px-[22px] pt-[20px] pb-[26px] rounded-[31px] bg-[#fbfbfc] relative">
          <p className="font-[--font-family] font-extrabold text-[18px] text-[#454a47]">
            Borrowing fuels the system
          </p>
          <p className="font-[--third-family] font-normal text-[12px] text-[#787878] max-w-[200px] mb-[30px]">
            Choose multiple stablecoin strategies, diversify in seconds, and
            optimize your yield without complexity
          </p>
          <img src="img/slider-mob-6.png" alt="" />
          <button
            type="bottom"
            className=" absolute flex items-center justify-center bottom-[28px] right-[22px] border border-[#dedede] rounded-[78px] w-[35px] h-[35px] bg-[#efeff1]"
          >
            <svg className="w-[17px] h-[17px]">
              <use href="/sprite.svg#chevron-right"></use>
            </svg>
          </button>
        </div>
      )}

      {isTablet && (
        <div>
          <div className="flex gap-[11px] mb-[34px] xl:gap-[16px]">
            <div
              className="bg-[url(/img/bg-2leaves-tablet.png)] bg-no-repeat bg-top-right border border-[#e1e1e1] pt-[23px] pr-[18px] pb-[15px] pl-[25px] rounded-[31px] bg-[#fbfbfc]
            flex flex-col items-start w-[298px] 
            xl:w-[408px]"
            >
              <p className="font-[--font-family] font-extrabold text-[18px] text-[#454a47] mb-[24px]">
                Borrowing fuels the system
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[250px]
              xl:max-w-[300px] "
              >
                Choose multiple stablecoin strategies, diversify in seconds, and
                optimize your yield without complexity
              </p>
            </div>

            <div
              className="border border-[#e1e1e1] px-[25px] py-[24px] rounded-[31px] bg-[#fbfbfc]
            flex flex-col items-start xl:w-[259px]"
            >
              <p
                className="font-[--font-family] font-extrabold text-[18px] text-[#7e7e7e] mb-[9px] max-w-[110px] leading-5
              xl:max-w-[250px]"
              >
                Revenue drives value
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[110px] leading-5
              xl:max-w-[250px]"
              >
                Fees from BYD usage fund the protocol treasury
              </p>
            </div>

            <div
              className=" pt-[23px] pr-[31px] pb-[28] pl-[25px] rounded-[31px] bg-[#fbfbfc]
            xl:w-[274px]"
            >
              <p
                className="font-[--font-family] font-extrabold text-[18px] text-[#7e7e7e] mb-[9px] max-w-[163px] leading-5
              "
              >
                YARD gets burned
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[163px] leading-5
              xl:max-w-[200px]"
              >
                Treasury revenue is used to buy and burn YARD, reducing supply
              </p>
            </div>
          </div>

          <div className="flex gap-[11px] xl:gap-[16px]">
            <div
              className=" pt-[23px] pr-[24px] pb-[48px] pl-[25px] rounded-[31px] bg-[#fbfbfc]
            xl:w-[315px] "
            >
              <p className="font-[--font-family] font-extrabold text-[18px] text-[#7e7e7e] mb-[9px] max-w-[217px] leading-5">
                Scarcity boosts demand
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[217px] leading-5
              xl:max-w-[220px]"
              >
                Fewer tokens + protocol utility (veYARD) = increased YARD demand
              </p>
            </div>
            <div className=" pt-[23px] pr-[11px] pb-[28px] pl-[25px] rounded-[31px] bg-[#fbfbfc] xl:w-[345px] ">
              <p
                className="font-[--font-family] font-extrabold text-[18px] text-[#7e7e7e] mb-[11px] max-w-[161px] leading-5
              xl:max-w-[240px]"
              >
                Governance controls emissions
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[161px] leading-5
              xl:max-w-[240px]"
              >
                Choose multiple stablecoin strategies, diversify in seconds, and
                optimize your yield without complexity
              </p>
            </div>
            <div className=" pt-[23px] pr-[2px] pb-[28px] pl-[25px] rounded-[31px] bg-[#fbfbfc] xl:w-[279px]">
              <p
                className="font-[--font-family] font-extrabold text-[18px] text-[#7e7e7e] mb-[11px] max-w-[162px] leading-5
              xl:max-w-[220px]"
              >
                Incentives grow liquidity
              </p>
              <p
                className="font-[--third-family] font-normal text-[14px] text-[#787878] max-w-[140px] leading-5
              xl:max-w-[180px]"
              >
                Emissions drive TVL, attracting more borrowers
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
