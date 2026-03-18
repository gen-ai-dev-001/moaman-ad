interface HeroProps {
  onConsultClick: () => void;
}

export default function Hero({ onConsultClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#091410]/40 via-[#091410]/30 to-[#091410]/40"></div>
        {/* Desktop Image */}
        <img
          src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/bde4f2fbd29132acaecb0f6817ebe9c0.png"
          alt="모아만의원 시술실"
          className="hidden md:block w-full h-full object-cover object-center"
        />
        {/* Mobile Image */}
        <img
          src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/98a9b8e0b76d8e1ed728a9c6eed82f5c.jpeg"
          alt="모아만의원 시술실"
          className="block md:hidden w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:pt-32 md:pb-16 w-full md:static absolute -bottom-[130px] left-0 right-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h1 className="text-[2.5rem] md:text-[4rem] font-bold mb-[35px] text-[#FFFFFF] flex flex-col gap-0 md:gap-[3.5px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              <span>모발이식의</span>
              <span>시작부터 끝까지</span>
            </h1>
            
            <div className="space-y-2 mb-10 text-base md:text-lg text-white font-bold break-keep">
              <p>K-모발이식의 유산을 완성하다</p>
              <p>오로지 모발이식 한 길만 걸어왔습니다.</p>
              <p className="leading-[30px] md:leading-normal">모발이식만 연구하고 수술했기에 자신있게<br className="md:hidden" /> 보여드릴 수 있습니다.</p>
            </div>

            <div className="flex gap-4 -mt-[15px]">
              <button
                onClick={onConsultClick}
                className="bg-transparent border-2 md:border-[3px] border-white text-white px-6 py-3 md:px-10 md:py-4 rounded-full text-sm md:text-base font-semibold hover:bg-white/10 transition-all shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>무료 상담 신청</span>
                <i className="ri-arrow-right-line text-base md:text-lg leading-none"></i>
              </button>
            </div>
          </div>

          {/* Right Visual - Empty Space */}
          <div className="relative">
          </div>
        </div>
      </div>
    </section>
  );
}
