import { useState } from 'react';

interface ServicesProps {
  onConsultClick: () => void;
}

export default function Services({ onConsultClick }: ServicesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const hairServices = [
    {
      title: '남성 모발이식',
      description: '풍성한 볼륨과 자연스러운 헤어라인',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/c8b6e1ca330ffd248c6c1b5a77d7423e.jpeg',
      link: 'https://www.moaman.co.kr/06/01/'
    },
    {
      title: '여성 모발이식',
      description: '섬세한 디자인으로 자연스러운 결과',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/a307665f19bd0a5d23a8364d7549a19a.jpeg',
      link: 'https://www.moaman.co.kr/07/04/'
    },
    {
      title: '정수리 이식',
      description: '특화된 기술로 높은 생착률 보장',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/e4912d0d94bda20e42457e4df716ff9e.jpeg',
      link: 'https://www.moaman.co.kr/02/04/'
    }
  ];

  const scalpServices = [
    {
      icon: 'ri-syringe-line',
      title: '두피 스케일링',
      description: '모발손상 및 탈모의 원인이 되는 각종 두피질환을 완화하고 두피에 쌓인 각질, 피지 및 각종 노폐물을 제거하여 두피를 청결하고 건강하게 개선시켜 모발의 성장을 도와줍니다.',
      color: 'green'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: '성장인자 주사치료',
      description: '세포성장을 촉진하는 성장인자 영양성분을 활용해 모근 주위의 혈액공급을 원활하게 하는 순환 촉진을 일으켜 염증을 해소하고 모발의 성장과 얇아진 모발을 건강하게 개선해주는 치료방법 입니다.',
      color: 'black'
    },
    {
      icon: 'ri-leaf-line',
      title: '모낭 재생치료',
      description: '탈모방지, 모낭 성장 촉진, 염증질환의 완화 등 다양한 목적의 치료가 가능하며 재생레이저 치료를 통해 미세혈류를 증가시켜 모발의 두께를 증진되도록 합니다.',
      color: 'green'
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? hairServices.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === hairServices.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Hair Transplant Services */}
      <section id="services" className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[1.8rem] md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#091410] via-[#00A86B] to-[#091410] bg-clip-text text-transparent">
              모발이식센터
            </h2>
            <p className="text-lg text-[#091410]">
              개인 맞춤형 모발이식 솔루션
            </p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {hairServices.map((service, index) => (
              <a
                key={index}
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#091410] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <span className="text-[#00A86B] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all whitespace-nowrap">
                    자세히 보기
                    <i className="ri-arrow-right-line"></i>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Mobile Slider */}
          <div className="md:hidden relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {hairServices.map((service, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <a
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white rounded-3xl overflow-hidden shadow-lg"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#091410] mb-2">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 mb-4 text-sm">
                          {service.description}
                        </p>
                        <span className="text-[#00A86B] font-semibold flex items-center gap-2 whitespace-nowrap text-sm">
                          자세히 보기
                          <i className="ri-arrow-right-line"></i>
                        </span>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-[#091410] hover:bg-[#00A86B] hover:text-white transition-colors cursor-pointer z-10"
            >
              <i className="ri-arrow-left-s-line text-xl"></i>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-[#091410] hover:bg-[#00A86B] hover:text-white transition-colors cursor-pointer z-10"
            >
              <i className="ri-arrow-right-s-line text-xl"></i>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {hairServices.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    index === currentIndex ? 'bg-[#00A86B] w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scalp Care Services */}
      <section id="scalp-care" className="bg-[#091410] py-20 md:py-28 relative overflow-hidden">
        {/* 오른쪽 하단 녹색 그라데이션 */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-[#00A86B]/30 via-[#00A86B]/10 to-transparent rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-[1.8rem] md:text-5xl font-bold text-[#00A86B] mb-4">
              <span className="md:hidden">모아만<br />두피 케어 프로그램</span>
              <span className="hidden md:inline">모아만 두피 케어 프로그램</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed">
              <span className="md:hidden">
                모아만 두피 케어 프로그램은 <br />
                탈모 초기 예방 효과와<br />
                모발이식 이후 모발이 잘 성장할 수 있도록 이상적인 두피 환경을 만드는데 <br />
                목적을 두고 있습니다.<br /><br />
                탈모의 원인이 되는 각종 두피질환을 치료하고 두피를 청결하고 건강하게 <br />
                개선시켜 발모를 촉진하는 <br />
                관리 프로그램 입니다.
              </span>
              <span className="hidden md:inline">
                모아만 두피 케어 프로그램은 탈모 초기 예방 효과와 모발이식 이후 모발이 잘 성장할 수 있도록 이상적인 두피 환경을 만드는데 목적을 두고 있습니다. 탈모의 원인이 되는 각종 두피질환을 치료하고 두피를 청결하고 건강하게 개선시켜 발모를 촉진하는 관리 프로그램 입니다.
              </span>
            </p>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            <div className="grid md:grid-cols-3">
              {scalpServices.map((service, index) => (
                <div
                  key={index}
                  className={`p-6 md:p-10 hover:bg-gray-50 transition-all relative ${index !== scalpServices.length - 1 ? 'border-b md:border-b-0' : ''}`}
                >
                  {/* 세로 구분선 - 데스크톱에서만 표시 */}
                  {index !== scalpServices.length - 1 && (
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-1/2 w-px bg-gray-200"></div>
                  )}
                  {/* 가로 구분선 - 모바일에서만 표시 */}
                  {index !== scalpServices.length - 1 && (
                    <div className="md:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-px bg-gray-200"></div>
                  )}
                  <div className={`w-16 h-16 ${service.color === 'green' ? 'bg-[#00A86B]' : 'bg-[#091410]'} rounded-full flex items-center justify-center mb-6`}>
                    <i className={`${service.icon} text-white text-3xl`}></i>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#091410] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
