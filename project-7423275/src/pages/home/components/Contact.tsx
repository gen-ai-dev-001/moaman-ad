import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      alert('필수 항목을 모두 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formBody = new URLSearchParams();
      formBody.append('name', formData.name);
      formBody.append('phone', formData.phone);
      formBody.append('service', formData.service);

      const response = await fetch('https://readdy.ai/api/form/d61a1q0omoleh5thvhcg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', service: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#091410] via-[#0a2a1a] to-[#00A86B]"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-[#000000]/60 via-transparent to-[#00A86B]/40"></div>
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-[#00A86B]/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-[#091410]/80 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-[#00A86B]/15 to-[#091410]/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Left Content */}
          <div className="md:col-span-2">
            <h2 className="text-[1.8rem] md:text-5xl font-bold text-white mb-6 leading-relaxed md:leading-relaxed">
              모발이식 상담<br />지금 시작하세요
            </h2>
            <p className="text-lg text-white/80 mb-8">
              전문 상담사가 24시간 내 연락드립니다
            </p>
            
            <div className="space-y-6 mt-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">전화 상담</div>
                  <div className="text-white/70 text-sm">평일 10:00 - 19:00</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">방문 상담</div>
                  <div className="text-white/70 text-sm">예약 후 방문 가능</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-time-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">진료 시간</div>
                  <div className="text-white/70 text-sm space-y-1">
                    <div>월, 수, 금 : AM 10:00 - PM 07:00</div>
                    <div>화, 목(야간진료) : AM 10:00 - PM 09:00</div>
                    <div>토&nbsp;&nbsp;&nbsp;요&nbsp;&nbsp;&nbsp;일 : AM 10:00 - PM 04:00</div>
                    <div>일&nbsp;&nbsp;&nbsp;요&nbsp;&nbsp;&nbsp;일 : 휴진 (상담/진료 불가)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="md:col-span-3">
            <form 
              id="consultation-form"
              data-readdy-form
              onSubmit={handleSubmit} 
              className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-[#091410] mb-6">
                무료 상담 신청
              </h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#091410] mb-2">
                    이름 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00A86B] focus:border-transparent outline-none transition-all bg-white"
                    placeholder="이름을 입력하세요"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#091410] mb-2">
                    연락처 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00A86B] focus:border-transparent outline-none transition-all bg-white"
                    placeholder="010-0000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-[#091410] mb-2">
                    관심 시술
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00A86B] focus:border-transparent outline-none transition-all cursor-pointer bg-white"
                  >
                    <option value="">선택하세요</option>
                    <option value="남성 모발이식">남성 모발이식</option>
                    <option value="여성 모발이식">여성 모발이식</option>
                    <option value="정수리 이식">정수리 이식</option>
                    <option value="헤어라인 교정">헤어라인 교정</option>
                    <option value="두피케어">두피케어</option>
                    <option value="기타">기타</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#091410] text-white py-4 rounded-full font-semibold hover:bg-[#060d0a] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-lg"
                >
                  {isSubmitting ? '전송 중...' : '상담 신청하기'}
                </button>

                {submitStatus === 'success' && (
                  <div className="bg-[#00A86B]/10 border border-[#00A86B] text-[#00A86B] px-4 py-3 rounded-lg text-sm">
                    상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                    전송 중 오류가 발생했습니다. 다시 시도해주세요.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
