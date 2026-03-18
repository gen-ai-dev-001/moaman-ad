import { useState } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      text: '벌써 모발이식 12개월차라니 믿기지가 않아요. 수술이 너무 잘 된 덕분에 불편함 없이 지내다보니 이렇게 시간이 흐른 줄도 몰랐네요. 얼마나 자연스러운지 주변에서도 수술한 줄 모르고, 저조차 잊고 살다가 달력 보고 깜짝 놀랐네요. 예전에 헤어라인으로 스트레스 받던 시절이 기억이 안 날 정도에요.ㅎㅎ',
      name: '김○○',
      info: '30대 직장인',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/408b08b241fcd054f8a695b57df0a17d.png',
      color: 'green'
    },
    {
      text: '최근에는 모자 없이 밖에 나가는 날들이 많아졌습니다. 헤어 스타일까지 고민할 정도면 말 다했죠?ㅎ 머리가 빠지기 시작한 이후 부터는 모자를 벗을 일은 없다..라고 생각했었는데 이제 모자도 벗고 그에 맞춰서 멋있는 옷도 입을 수 있게 되었습니다. 정말 감사합니다.',
      name: '이○○',
      info: '40대 사업가',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/a29439453fde8424cfeb00ad28b84cb3.png',
      color: 'darkgreen'
    },
    {
      text: '모발이식 수술 하고 인생이 달라졌습니다. 1개월차에는 거울 볼때 걱정만 들었는데, 3개월, 6개월이 지나면 지날수록 안정되고 맘에 들기 시작했네요. 이식한지 얼마 안되신분들 너무 걱정하지 마시고 기다리세요!! 좋은 미래가 올거에요! 화이팅입니다.',
      name: '박○○',
      info: '20대 직장인',
      image: 'https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/a6efd757d6016360053d4eed3cc34148.png',
      color: 'green'
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="bg-white py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[1.8rem] md:text-5xl font-bold text-[#00A86B] mb-4">
            실제 고객 후기
          </h2>
          <p className="text-sm md:text-xl text-[#091410]">
            모아만의원에서 새로운 시작을 경험한 고객들의 이야기
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-[#091410] hover:bg-[#E8F5E9] rounded-3xl overflow-hidden opacity-50 grayscale hover:opacity-100 hover:grayscale-0 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative w-full h-64 bg-gray-200">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name} 후기`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="text-6xl text-white/30 group-hover:text-[#091410]/30 mb-4 transition-colors duration-300">"</div>
                <p className="text-white group-hover:text-[#091410] text-lg leading-relaxed mb-6 transition-colors duration-300">
                  {testimonial.text}
                </p>
                <div className="border-t border-white/20 group-hover:border-[#091410]/20 pt-4 transition-colors duration-300">
                  <div className="text-white group-hover:text-[#091410] font-semibold transition-colors duration-300">{testimonial.name} 님</div>
                  <div className="text-white/60 group-hover:text-[#091410]/60 text-sm transition-colors duration-300">{testimonial.info}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-[#E8F5E9] rounded-3xl overflow-hidden shadow-xl">
                    {/* Image */}
                    <div className="relative w-full h-56 bg-gray-200">
                      <img
                        src={testimonial.image}
                        alt={`${testimonial.name} 후기`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="text-5xl text-[#091410]/30 mb-3">"</div>
                      <p className="text-[#091410] text-base leading-relaxed mb-5 break-keep">
                        {testimonial.text}
                      </p>
                      <div className="border-t border-[#091410]/20 pt-4">
                        <div className="text-[#091410] font-semibold">{testimonial.name} 님</div>
                        <div className="text-[#091410]/60 text-sm">{testimonial.info}</div>
                      </div>
                    </div>
                  </div>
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
            {testimonials.map((_, index) => (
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
  );
}
