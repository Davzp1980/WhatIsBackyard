import { useMediaQuery } from 'react-responsive';

function HeaderLinks() {
  const isPC = useMediaQuery({ query: '(min-width: 1440px)' });
  return (
    <div className="flex items-center">
      <div className="border border-[#E1E1E275] p-[3px] bg-[#f2f3f5] rounded-[100px] mr-[51px]">
        <nav>
          <ul className="flex gap-[1px]">
            <li className="rounded-[100px] w-[53px] h-[31px] p-[9px] bg-[#303030] flex items-center justify-center">
              <a
                className="font-[--second-family] font-medium  text-[11px] text-[#fbfbfc]"
                href="/"
              >
                Home
              </a>
            </li>
            <li className="rounded-[100px] w-[53px] h-[31px] p-[9px] flex items-center justify-center">
              <a
                className="font-[--second-family] font-medium  text-[11px] text-[#aeb0b1]"
                href="#about"
              >
                About
              </a>
            </li>
            <li className="rounded-[100px] w-[80px] h-[31px] p-[9px] flex items-center justify-center">
              <a
                className="font-[--second-family] font-medium  text-[11px] text-[#aeb0b1]"
                href="#HowItWorks"
              >
                How it works
              </a>
            </li>
            <li className="rounded-[100px] w-[80px] h-[31px] p-[9px] flex items-center justify-center">
              <a
                className="font-[--second-family] font-medium  text-[11px] text-[#aeb0b1]"
                href="#tokenDesign"
              >
                Token design
              </a>
            </li>
            <li className="rounded-[100px] w-[90px] h-[31px] p-[9px] flex items-center justify-center">
              <a
                className="font-[--second-family] font-medium  text-[11px] text-[#aeb0b1]"
                href="#YARD"
              >
                YARD flywheel
              </a>
            </li>
          </ul>
        </nav>
      </div>
      {!isPC && (
        <button
          className="rounded-[100px] w-[75px] h-[31px] bg-[#303030] font-[--second-family] font-medium text-[11px] text-[#fbfbfc]"
          type="button"
        >
          Connect
        </button>
      )}
    </div>
  );
}

export default HeaderLinks;
