import { useMediaQuery } from 'react-responsive';

function WhatIsBackyard() {
  const isTablet = useMediaQuery({
    query: '(min-width: 768px)',
  });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });

  const isPC = useMediaQuery({ query: '(min-width: 1280px)' });
  return (
    <div
      id="about"
      className=" w-[375px] pt-[16px] pr-[22px] pb-[22px] pl-[22px] md:w-[768px] xl:w-[1280px] xl:px-[84px] xl:mb-[146px] "
    >
      <h2 className="font-[--font-family] font-[700] text-[28px] leading-[110%] md:text-[42px] md:mb-[36px] xl:text-[42px]">
        What is Backyard?
      </h2>
      <div className="relative">
        {isMobile && (
          <div className="w-[316px] mb-[15px] ">
            <img src="/img/ground-drop-mob.png" alt="ground" />
          </div>
        )}
        {!isPC && (
          <div className="md:flex md:gap-[58px] md:mb-[126px]">
            <div className="md:w-[388px]">
              <div
                className="absolute top-[160px] m-auto pl-[12px] rounded-[45px] flex items-center gap-[34px] mb-[31px] bg-[#f4f6f7] w-full h-[57px]
              md:static"
              >
                <img src="/img/one.png" alt="img" />
                <p className=" font-[--font3] text-[20px] text-[#303030]">
                  Yield Aggregator
                </p>
              </div>

              <div className="w-full bg-[#f4f6f7] rounded-[31px] py-[30px] px-[32px] mb-[21px]">
                <div className="max-w-[245px]">
                  <p className="font-[--font-family] font-[800] text-[18px] mb-[11px]">
                    One-click yield aggregation
                  </p>
                  <p className="font-[--third-family] text-[14px] text-[#787878]">
                    Choose multiple stablecoin strategies, diversify in seconds,
                    and optimize your yield without complexity
                  </p>
                </div>
              </div>
              <div className="flex gap-[6px] ml-[31px] mb-[65px]">
                <div className="w-[28px] h-[4px] bg-[#5d625f] rounded-[148px]"></div>
                <div className="w-[28px] h-[4px] bg-[#979797] rounded-[148px]"></div>
                <div className="w-[28px] h-[4px] bg-[#979797] rounded-[148px]"></div>
              </div>
            </div>
            {isTablet && (
              <div className="w-[258px]">
                <img src="/img/ground-drop-tablet.png" alt="ground" />
              </div>
            )}
          </div>
        )}

        {isPC && (
          <div className="flex gap-[78px]">
            <div className="flex flex-col">
              <div
                className="relative w-[310px] h-[216px] bg-[url(img/PC/ground-drop-tablet.png)]
               bg-no-repeat bg-center mb-[16px]"
              >
                <div
                  className="absolute top-[160px] pl-[12px] rounded-[45px] flex items-center gap-[34px]
                   bg-[#f4f6f7] w-[310px] h-[57px] 
              "
                >
                  <img src="/img/one.png" alt="img" />
                  <p className=" font-[--font3] text-[20px] text-[#303030]">
                    Yield Aggregator
                  </p>
                </div>
              </div>
              <div className="rounded-[31px] bg-[#f4f6f7] px-[32px] py-[30px] w-[310px] box-border">
                <h2 className="font-[--font-family] font-extrabold text-[18px] text-[#2d322f] mb-[11px]">
                  One-click yield aggregation
                </h2>
                <p className="font-[--third-family] text-[14px] text-[#787878] max-w-[261px]">
                  Choose multiple stablecoin strategies, diversify in seconds,
                  and optimize your yield without complexity
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <div
                className="relative w-[310px] h-[216px] bg-[url(img/PC/ground-leaves-PC.png)]
               bg-no-repeat  bg-top mb-[16px] "
              >
                <div
                  className="absolute top-[160px] m-auto pl-[12px] rounded-[45px] flex items-center gap-[34px]
                   bg-[#f4f6f7] w-full h-[57px]
              "
                >
                  <img src="/img/2.png" alt="img" />
                  <p className=" font-[--font3] text-[20px] text-[#303030]">
                    Yield-backed Stablecoin
                  </p>
                </div>
              </div>
              <div className="rounded-[31px] bg-[#f4f6f7] px-[33px] py-[32px] w-[310px]">
                <h2 className="font-[--font-family] font-extrabold text-[18px] text-[#2d322f] mb-[11px]">
                  Unlock liquidity with BYD
                </h2>
                <p className="font-[--third-family] text-[14px] text-[#787878] max-w-[230px]">
                  Mint BYD against your yield-generating LP tokens to stay
                  liquid and productive at the same time
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <div
                className="relative w-[310px] h-[216px] bg-[url(img/PC/ground-leaves-money-PC.png)]
               bg-no-repeat  bg-top mb-[16px] "
              >
                <div
                  className="absolute top-[160px] m-auto pl-[12px] rounded-[45px] flex items-center gap-[34px]
                   bg-[#f4f6f7] w-full h-[57px]
              "
                >
                  <img src="/img/3.png" alt="img" />
                  <p className=" font-[--font3] text-[20px] text-[#303030]">
                    Boost DeFi Liquidity
                  </p>
                </div>
              </div>
              <div className="rounded-[31px] bg-[#f4f6f7] px-[33px] py-[32px] w-[310px]">
                <h2 className="font-[--font-family] font-extrabold text-[18px] text-[#2d322f] mb-[11px]">
                  Boost protocols, earn more
                </h2>
                <p className="font-[--third-family] text-[14px] text-[#787878] max-w-[230px]">
                  Your liquidity empowers DeFi — vote for pools, earn bribes,
                  and maximize your rewards.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WhatIsBackyard;
