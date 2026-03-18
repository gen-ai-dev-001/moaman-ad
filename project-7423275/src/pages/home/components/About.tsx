
export default function About() {
  return (
    <section className="relative bg-[#F5F5F5] py-20 md:py-28 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/ae9118b79145ec5ef735d201e22d10ff.jpeg"
          alt="배경"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-[#091410] to-[#00A86B] text-white px-4 py-2 md:px-5 md:py-2.5 rounded-full md:rounded-2xl text-sm font-medium shadow-md">
              경북대 모발이식센터 원장단 3인
            </div>
          </div>
          <h2 className="text-[1.8rem] md:text-5xl font-bold text-[#00A86B] mb-6">
            모발이식의 정통성을 잇다
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center mt-8 md:mt-16">
          {/* Left Content */}
          <div>
            <h2 className="text-[18px] md:text-[30px] font-bold text-[#091410] mb-6 leading-tight break-keep">
              <span className="relative inline-block">
                <span className="relative z-10 text-[#091410] font-bold">경북대 모발이식센터 출신</span>
                <span className="absolute bottom-0 left-0 w-full h-full bg-[#00A86B]/20 -z-0"></span>
              </span> 원장단을 필두로,<br />
              <span className="relative inline-block">
                <span className="relative z-10 text-[#091410] font-bold">더 정교하고 세밀하게</span>
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed font-medium break-keep">
              절개·비절개 모발이식<br />
              <strong className="text-[#00A86B]">98% 우수한 생착률</strong>과<br className="md:hidden" /> 만족스러운 결과를 만듭니다
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="text-3xl font-bold text-[#00A86B] mb-2">98%</div>
                <div className="text-sm text-[#1a1a1a]">우수한 생착률</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-[#091410] mb-2">10,000모</div>
                <div className="text-sm text-gray-600">1일 최대 이식</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/6dc6b0349469f323aafcc7fc57550f1d.jpeg"
                alt="모아만의원 의료진"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
