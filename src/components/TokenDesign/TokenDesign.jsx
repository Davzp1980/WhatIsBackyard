function TokenDesign() {
  return (
    <div
      id="tokenDesign"
      className="px-[22px] md:px-[32px] md:mb-[119px] xl:mb-[146px] xl:px-[84px]"
    >
      <div
        className="relative bg-[url(img/tree-mob.png)] bg-no-repeat bg-position-[top_300px_center]
      md:bg-[url(img/tree-tablet.png)] md:bg-position-[top_70px_center]
      xl:bg-[url()] xl:w-full"
      >
        <img
          className="absolute left-1/2 top-0 -translate-x-1/2"
          src="img/PC/tree-PC.png"
          alt=""
        />
        <h2
          className="font-[--font-family] font-[700] text-[28px] leading-[110%] mb-[23px]
         md:text-[42px] md:mb-[149px]
         xl:mb-[42px]"
        >
          Token Design
        </h2>
        <div className="md:flex md:gap-[76px] xl:gap-[0] xl:justify-between">
          <div
            className="px-[21px] py-[24px] text-[#2d322f] w-full rounded-[31px] bg-[#fbfbfc]
           mb-[40px] md:w-[310px] md:mb-[0px]
           xl:pt-[33px] xl:pr-[31px] xl:pb-[30px] xl:pl-[27px] xl:w-[437px]"
          >
            <p
              className="font-[--font-family] font-extrabold text-[22px] mb-[12px]
            xl:text-[24px] xl:max-w-[274px] xl:mb-[25px]"
            >
              BYD Stablecoin
            </p>
            <p className="font-[--font3] font-semibold text-[14px] text-[#666] max-w-[268px] mb-[25px]">
              BYD is an over-collateralized stable debt asset minted against
              yield-generating LP tokens, designed to unlock liquidity while
              your positions keep earning yield
            </p>

            <div className="w-[249px] h-[2px] bg-[#b2b2b2] opacity-15 m-auto mb-[25px] xl:w-[355px]"></div>

            <p className="font-[--font-family] font-extrabold text-[18px] text-[#5d625f] mb-[16px]">
              Peg Stability
            </p>

            <div
              className="flex gap-[22px] items-center mb-[5px] 
            xl:mb-[27px] xl:gap-[0] xl:justify-between"
            >
              <p
                className="font-[--third-family] font-normal text-[12px] text-[#828282] max-w-[211px]
              xl:max-w-[267px]"
              >
                Dynamic mint caps, pool expansion incentives, treasury buybacks,
                and stability pool locking maintain peg resilience and price
                stability
              </p>
              <button
                type="button"
                className="flex items-center justify-center border border-[#dedede] rounded-[78px] bg-[#efeff1] w-[35px] h-[35px] "
              >
                <svg className="w-[17px] h-[17px]">
                  <use href="/sprite.svg#chevron-right"></use>
                </svg>
              </button>
            </div>
            <img src="/img/slider-mob.png" alt="slider" />
          </div>

          <div
            className="px-[21px] py-[24px] text-[#2d322f] w-full rounded-[31px] bg-[#fbfbfc]
           mb-[67px] md:w-[310px] md:mb-[0px]
           xl:pt-[33px] xl:pr-[31px] xl:pb-[30px] xl:pl-[27px] xl:w-[437px] "
          >
            <div className="xl:flex xl:flex-col xl:mb-[25px] xl:items-end ">
              <div className="xl:flex xl:flex-col xl:items-start">
                <p
                  className="font-[--font-family] font-extrabold text-[22px] text-[#2d322f] mb-[12px]
                
            "
                >
                  YARD Token
                </p>
                <p
                  className="font-[--font3] font-normal text-[14px] text-[#666] max-w-[268px] mb-[25px]
              xl:mb-0 xl:text-left"
                >
                  YARD is the core governance and incentive token powering
                  Backyard Finance, aligning incentives and driving sustainable
                  growth across the ecosystem
                </p>
              </div>
            </div>

            <div className="w-[249px] h-[2px] bg-[#b2b2b2] opacity-15 m-auto mb-[25px] xl:w-[355px]"></div>

            <div className="xl:items-end xl:mb-[25px]">
              <div className="xl:flex xl:flex-col xl:items-end">
                <p className="font-[--font-family] font-extrabold text-[18px] text-[#5d625f] mb-[16px]">
                  Governance Power
                </p>
                <div
                  className="flex gap-[22px] items-center mb-[25px] xl:mb-[0] 
                xl:flex-row-reverse xl:items-end xl:gap-[0] xl:w-[379px] xl:justify-between xl:items-center "
                >
                  <p
                    className="font-[--third-family] font-normal text-[12px] text-[#828282] max-w-[200px]
                  xl:mb-0 xl:text-left xl:max-w-[207px]"
                  >
                    Influence protocol parameters (LTVs, fees, listings),
                    emissions, and strategic updates through veYARD locking
                  </p>
                  <button
                    type="button"
                    className="flex items-center justify-center border border-[#dedede] rounded-[78px] bg-[#efeff1] w-[35px] h-[35px] "
                  >
                    <svg className="w-[17px] h-[17px] xl:rotate-180 ">
                      <use href="/sprite.svg#chevron-right"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <img
              className="xl:ml-[173px]"
              src="/img/slider-mob.png"
              alt="slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TokenDesign;
