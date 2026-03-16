import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/jjang-ad-01', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          interest: formData.interest,
          source: 'ad-landing',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', interest: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 메인 이미지 섹션 */}
      <div className="w-full">
        <img 
          src={`${__BASE_PATH__}banner.jpg`}
          alt="짱한의원 1:1 맞춤형 프로그램"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* 상담 신청 폼 섹션 */}
      <div className="bg-gradient-to-b from-pink-50 to-white py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              무료 상담 신청하기
            </h2>
            <p className="text-lg text-gray-600">
              개인의 체질과 라이프스타일에 맞춘 1:1 맞춤형 프로그램을 경험해보세요
            </p>
          </div>

          <form 
            id="consultation-form"
            data-readdy-form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
          >
            <div className="space-y-6">
              {/* 이름 */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  이름 <span className="text-pink-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  placeholder="이름을 입력해주세요"
                />
              </div>

              {/* 연락처 */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  연락처 <span className="text-pink-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  placeholder="010-0000-0000"
                />
              </div>

              {/* 관심 프로그램 */}
              <div>
                <label htmlFor="interest" className="block text-sm font-semibold text-gray-700 mb-2">
                  관심 프로그램 <span className="text-pink-600">*</span>
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm cursor-pointer"
                >
                  <option value="">프로그램을 선택해주세요</option>
                  <option value="한방 다이어트 라인">한방 다이어트 라인</option>
                  <option value="시그니처 라인">시그니처 라인</option>
                  <option value="갱년기 프로그램">갱년기 프로그램</option>
                  <option value="기타 상담">기타 상담</option>
                </select>
              </div>

              {/* 제출 버튼 */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold py-4 px-6 rounded-lg hover:from-pink-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isSubmitting ? '전송 중...' : '무료 상담 신청하기'}
              </button>

              {/* 상태 메시지 */}
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-center text-sm">
                  상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-center text-sm">
                  전송 중 오류가 발생했습니다. 다시 시도해주세요.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* 하단 고정 간편문의 바 */}
      <div className="pb-16" /> {/* 고정바 높이만큼 여백 */}
      <div className="fixed bottom-0 left-0 right-0 bg-pink-600 shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
        <button
          onClick={() => {
            document.getElementById('consultation-form')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full py-4 text-white font-bold text-lg tracking-wide hover:bg-pink-700 transition-colors"
        >
          간편문의하기
        </button>
      </div>
    </div>
  );
}
