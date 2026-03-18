import { useState, useEffect, useRef } from 'react';

export default function Technology() {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const targetNumber = 1000000;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCountAnimation();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const startCountAnimation = () => {
    const duration = 2000;
    const steps = 60;
    const increment = targetNumber / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
        
        // 5초 후 다시 반복
        setTimeout(() => {
          setCount(0);
          startCountAnimation();
        }, 5000);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
  };

  const features = [
    {
      icon: 'ri-award-line',
      title: '경북대 정통 라인',
      description: '세계 최초 모낭군이식술을 개발한 경북대학교 김정철교수님의 유지를 잇는 모아만의원의 원장단',
      color: 'green'
    },
    {
      icon: 'ri-flashlight-line',
      title: '고밀도 대량이식',
      description: '모발이식에 필요한 최적의 이식밀도를 알기에 밀도 높은 대량이식이 가능합니다.',
      color: 'darkgreen'
    },
    {
      icon: 'ri-focus-3-line',
      title: '빠른 이식 속도',
      description: '양손을 활용한 급속이식을 통해 모낭의 높은 생착과 자연스러운 결과를 이끌어 냅니다.',
      color: 'green'
    },
    {
      icon: 'ri-stack-line',
      title: '고밀도 이식',
      description: '자연스럽고 풍성한 밀도 구현',
      color: 'darkgreen'
    }
  ];

  const formatNumberWithBoxes = (num: number) => {
    const formatted = num.toLocaleString();
    return formatted.split('').map((char, index) => (
      char === ',' 
        ? <span
            key={index}
            className="text-[#091410] text-3xl md:text-4xl font-bold mx-1 font-gmarket"
          >
            {char}
          </span>
        : <span
            key={index}
            className="relative inline-flex items-center justify-center w-10 h-12 md:w-14 md:h-16 rounded-lg font-gmarket"
          >
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00A86B] to-[#091410] p-[2px]">
              <span className="absolute inset-[2px] rounded-[6px] bg-gradient-to-br from-[#00A86B] to-[#091410] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]"></span>
            </span>
            <span className="relative z-10 text-3xl md:text-4xl font-bold text-white">{char}</span>
          </span>
    ));
  };

  return (
    <section ref={sectionRef} className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[1.8rem] md:text-5xl font-bold text-[#00A86B] mb-6">
            <span className="md:hidden">
              모아만만의<br />차별화된 기술력
            </span>
            <span className="hidden md:inline">모아만만의 차별화된 기술력</span>
          </h2>
          <p className="text-sm md:text-2xl text-[#091410] flex items-center justify-center gap-2 flex-wrap">
            <span>최단 기간</span>
            <span className="inline-flex items-center gap-1">
              {formatNumberWithBoxes(count)}
            </span>
            <span>모 이식 달성</span>
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#F5F5F5] p-8 rounded-2xl hover:shadow-xl transition-all cursor-pointer"
            >
              <div className={`w-14 h-14 ${feature.color === 'green' ? 'bg-[#00A86B]' : 'bg-[#091410]'} rounded-full flex items-center justify-center mb-6`}>
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-[#091410] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed break-keep">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
