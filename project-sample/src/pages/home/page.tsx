import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: '',
  });
  const [bottomFormData, setBottomFormData] = useState({
    name: '',
    phone: '',
    interest: '',
  });
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [marketingAgreed, setMarketingAgreed] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [marketingModalOpen, setMarketingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBottomSubmitting, setIsBottomSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [bottomSubmitStatus, setBottomSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/moaman-ad', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project: '01',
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

  const handleBottomChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBottomFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBottomSubmit = async () => {
    if (!bottomFormData.name || !bottomFormData.phone || !bottomFormData.interest) {
      alert('이름, 연락처, 상담선택을 모두 입력해주세요.');
      return;
    }
    if (!privacyAgreed) {
      alert('개인정보 수집 · 이용에 동의해주세요.');
      return;
    }
    setIsBottomSubmitting(true);
    setBottomSubmitStatus('idle');
    try {
      const response = await fetch('/api/moaman-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: '01',
          name: bottomFormData.name,
          phone: bottomFormData.phone,
          interest: bottomFormData.interest,
          privacyAgreed,
          marketingAgreed,
          source: 'ad-landing-bottom',
        }),
      });
      if (response.ok) {
        setBottomSubmitStatus('success');
        setBottomFormData({ name: '', phone: '', interest: '' });
        setPrivacyAgreed(false);
        setMarketingAgreed(false);
      } else {
        setBottomSubmitStatus('error');
      }
    } catch {
      setBottomSubmitStatus('error');
    } finally {
      setIsBottomSubmitting(false);
    }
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

      {/* 개인정보 수집 모달 */}
      {privacyModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center px-4" onClick={() => setPrivacyModalOpen(false)}>
          <div className="bg-pink-50 rounded-lg max-w-lg w-full max-h-[70vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">개인정보 수집 · 이용 동의</h3>
              <button onClick={() => setPrivacyModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
            </div>
            <div className="text-sm text-gray-700 space-y-4 leading-relaxed">
              <p>짱한의원 (이하 '본원')은 회원가입, 원활한 고객 상담, 각종 서비스 제공을 위해 아래와 같이 이용자의 개인정보를 수집 · 이용하기 위하여 이용자의 동의를 받고자 합니다.</p>
              <p>귀하는 개인정보의 선택적인 수집, 이용, 제공에 대한 동의를 거부할 수 있습니다.</p>
              <p><strong>1. 개인정보의 수집 및 이용 목적</strong><br />병원 상담 서비스 제공, 병원 진료 서비스 제공, 회원관리, 신규 서비스 안내 및 마케팅, 광고에의 활용</p>
              <p><strong>2. 수집하는 개인정보의 항목</strong><br />이름, 연락처</p>
              <p><strong>3. 보유 및 이용기간</strong><br />고객 동의 철회 시 지체없이 파기</p>
              <p><strong>동의를 거부할 권리 및 거부하는 경우의 불이익</strong></p>
              <p>회원은 이 개인정보 수집 · 이용 동의를 거부할 수 있습니다. 이 동의는 의료기관 상담신청 서비스 제공에 필수적이므로 동의하지 않을 경우 병원 상담을 받으실 수 없습니다.</p>
              <p className="text-xs text-gray-500">* '본원'이 제공하는 서비스와 관련된 개인정보처리방침에 관련된 사항은 '본원'의 개인정보처리방침에 따릅니다.</p>
            </div>
          </div>
        </div>
      )}

      {/* 마케팅 활용 모달 */}
      {marketingModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center px-4" onClick={() => setMarketingModalOpen(false)}>
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[70vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">마케팅 활용 및 수신 동의</h3>
              <button onClick={() => setMarketingModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
            </div>
            <div className="text-sm text-gray-700 space-y-3">
              <p><strong>1. 수집 목적:</strong> 이벤트, 프로모션 안내 및 마케팅 정보 제공</p>
              <p><strong>2. 수집 항목:</strong> 이름, 연락처</p>
              <p><strong>3. 보유 기간:</strong> 동의 철회 시까지</p>
              <p><strong>4. 수신 방법:</strong> SMS, 전화</p>
              <p><strong>5. 동의 거부 권리:</strong> 동의를 거부할 수 있으며, 거부 시에도 상담 신청은 가능합니다.</p>
            </div>
          </div>
        </div>
      )}

      {/* 하단 고정 간편문의 바 */}
      <div className="pb-40" />
      <div className="fixed bottom-0 left-0 right-0 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.15)] bg-pink-50 border-t border-pink-200">
        <div className="px-4 py-3 space-y-3">
          {/* 입력 필드 행 */}
          <div className="flex gap-2">
            <input
              type="text"
              name="name"
              value={bottomFormData.name}
              onChange={handleBottomChange}
              placeholder="이름"
              className="flex-1 min-w-0 px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-pink-500"
            />
            <input
              type="tel"
              name="phone"
              value={bottomFormData.phone}
              onChange={handleBottomChange}
              placeholder="연락처(-없이입력)"
              className="flex-[2] min-w-0 px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-pink-500"
            />
            <select
              name="interest"
              value={bottomFormData.interest}
              onChange={handleBottomChange}
              className="flex-1 min-w-0 px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-pink-500 cursor-pointer"
            >
              <option value="">상담선택</option>
              <option value="한방 다이어트 라인">한방 다이어트 라인</option>
              <option value="시그니처 라인">시그니처 라인</option>
              <option value="갱년기 프로그램">갱년기 프로그램</option>
              <option value="기타 상담">기타 상담</option>
            </select>
          </div>
          {/* 동의 체크박스 + 신청 버튼 행 */}
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1">
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAgreed}
                    onChange={(e) => setPrivacyAgreed(e.target.checked)}
                    className="w-4 h-4 accent-pink-600"
                  />
                  개인정보 수집 · 이용 동의(필수)
                </label>
                <button
                  onClick={() => setPrivacyModalOpen(true)}
                  className="text-gray-400 hover:text-pink-600 ml-1"
                  title="자세히 보기"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-1">
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={marketingAgreed}
                    onChange={(e) => setMarketingAgreed(e.target.checked)}
                    className="w-4 h-4 accent-pink-600"
                  />
                  마케팅 활용 및 수신 동의(선택)
                </label>
                <button
                  onClick={() => setMarketingModalOpen(true)}
                  className="text-gray-400 hover:text-pink-600 ml-1"
                  title="자세히 보기"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
            <button
              onClick={handleBottomSubmit}
              disabled={isBottomSubmitting}
              className="bg-pink-600 text-white font-bold px-6 py-2.5 rounded text-sm hover:bg-pink-700 transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {isBottomSubmitting ? '전송 중...' : '상담 신청하기'}
            </button>
          </div>
          {/* 상태 메시지 */}
          {bottomSubmitStatus === 'success' && (
            <div className="text-green-600 text-xs text-center">상담 신청이 완료되었습니다.</div>
          )}
          {bottomSubmitStatus === 'error' && (
            <div className="text-red-600 text-xs text-center">오류가 발생했습니다. 다시 시도해주세요.</div>
          )}
        </div>
      </div>
    </div>
  );
}
