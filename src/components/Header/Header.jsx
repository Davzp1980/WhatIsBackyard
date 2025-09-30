import { useMediaQuery } from 'react-responsive';
import HeaderLinks from '../HeaderLinks';

function Header() {
  const isTablet = useMediaQuery({ query: '(min-width: 768px)' });

  return (
    <div
      className="w-[375px] pt-[16px] pr-[22px] pb-[22px] pl-[22px]
       md:w-[768px] md:px-[32px]
     xl:w-[1280px] xl:pt-[20px] xl:px-[84px] xl:mb-[64px]"
    >
      <header>
        <div
          className="flex items-center justify-between 
        xl:justify-normal xl:gap-[281px]"
        >
          <div className="flex gap-[7px]">
            <svg className="w-[25px] h-[25px]">
              <use href="/leaves.svg"></use>
            </svg>
            <p className="text-[16px] font-[400] font-[--font3] text-[rgba(51, 51, 51, 0.95)] md:mr-[51px]">
              Backyard
            </p>
          </div>
          {!isTablet && (
            <div
              className="border border-[rgba(222,222,227,0.45)]
           rounded-[11px] w-[40px] h-[40px]
            flex items-center justify-center"
            >
              <svg className="w-[17px] h-[14px]">
                <use href="/sprite.svg#burger"></use>
              </svg>
            </div>
          )}

          {isTablet && <HeaderLinks />}
        </div>
      </header>
    </div>
  );
}

export default Header;
