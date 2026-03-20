/**
 * 모아만의원 모발이식 변화 예측 랜딩페이지
 * Hair Matching Pro 솔루션
 */
export default function Home() {
  return (
    <>
      {/* ===== STEP 1: 메인 히어로 페이지 ===== */}
      <section className="step-page active" id="step-1">
        <div className="step-header hero-header">
          <img src="/moaman_logo_official.png" alt="모아만의원 로고" className="logo logo-official" />
        </div>
        <div className="hero-container">
          <div className="hero-image-wrap">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hero_banner_aee03a75.png" alt="모발이식 변화 예측" className="hero-img" />
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-chart-bar" style={{color:'#a8e6b0', fontSize:'0.85rem'}}></i>
              <span className="badge-number">122,843</span>
              <span className="badge-text">건 모발이식 사례 실제 데이터</span>
            </div>
            <h2 className="hero-subtitle">모발이식 변화 예측 솔루션</h2>
            <p className="hero-tagline">Hair Matching Pro</p>
            <h1 className="hero-title">
              모발이식 후<br />
              <span className="highlight">어떻게 변화할까?</span>
            </h1>
            <p className="hero-desc">Hair Matching Pro로 나의 변화를 예측해 보세요!</p>
            <button className="btn-start" onClick={() => goToStep(2)}>
              <i className="fas fa-play"></i>&nbsp; START
            </button>
          </div>
        </div>
        {/* 진행 표시 */}
        <div className="progress-dots hero-dots">
          <span className="dot active" data-step="1"></span>
          <span className="dot" data-step="2"></span>
          <span className="dot" data-step="3"></span>
          <span className="dot" data-step="4"></span>
          <span className="dot" data-step="5"></span>
        </div>
      </section>

      {/* ===== STEP 2: 기본정보 입력 ===== */}
      <section className="step-page" id="step-2">
        <div className="step-header">
          <img src="/moaman_logo_official.png" alt="모아만의원 로고" className="logo logo-official" />
        </div>
        <div className="step-content">
          <div className="step-progress-bar">
            <div className="progress-fill" style={{width: '25%'}}></div>
          </div>

          <h2 className="step-title">기본정보 입력</h2>
          <p className="step-desc">정확한 예측을 위해 기본 정보를 입력해 주세요.</p>

          {/* 연령대 */}
          <div className="form-group">
            <label className="form-label">
              연령대
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">연령대에 따라 탈모 진행 속도와 이식 모발의 생착률이 달라집니다. 정확한 연령대를 선택해 주세요.</span>
              </span>
            </label>
            <select id="age-group" className="form-select">
              <option value="">연령대 선택</option>
              <option value="20s">20대</option>
              <option value="30s">30대</option>
              <option value="40s">40대</option>
              <option value="50s">50대</option>
              <option value="60s">60대 이상</option>
            </select>
          </div>

          {/* 성별 */}
          <div className="form-group">
            <label className="form-label">
              성별
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">남성과 여성의 탈모 패턴이 다르므로 성별에 맞는 맞춤형 분석을 제공합니다.</span>
              </span>
            </label>
            <div className="gender-buttons">
              <button className="gender-btn" data-value="male" onClick={(e) => selectGender(e.currentTarget)}>
                <i className="fas fa-mars"></i>&nbsp; 남성
              </button>
              <button className="gender-btn" data-value="female" onClick={(e) => selectGender(e.currentTarget)}>
                <i className="fas fa-venus"></i>&nbsp; 여성
              </button>
            </div>
          </div>


        </div>

        <div className="step-nav">
          <button className="btn-prev" onClick={() => goToStep(1)}>
            <i className="fas fa-chevron-left"></i>&nbsp; 이전
          </button>
          <button className="btn-next" onClick={() => validateStep2()}>
            다음 &nbsp;<i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="progress-dots">
          <span className="dot" data-step="1"></span>
          <span className="dot active" data-step="2"></span>
          <span className="dot" data-step="3"></span>
          <span className="dot" data-step="4"></span>
          <span className="dot" data-step="5"></span>
        </div>
      </section>

      {/* ===== STEP 3: 헤어라인 유형 선택 (비포만) ===== */}
      <section className="step-page" id="step-3">
        <div className="step-header">
          <img src="/moaman_logo_official.png" alt="모아만의원 로고" className="logo logo-official" />
        </div>
        <div className="step-content">
          <div className="step-progress-bar">
            <div className="progress-fill" style={{width: '50%'}}></div>
          </div>

          <h2 className="step-title">
            나의 헤어라인 유형은?
            <span className="tooltip-wrap">
              <i className="fas fa-info-circle tooltip-icon" style={{fontSize:'1rem'}}></i>
              <span className="tooltip-text">현재 본인의 헤어라인 유형을 선택하세요. 모아만의원에서 맞춤형 상담을 제공합니다.</span>
            </span>
          </h2>
          <p className="step-desc">현재 본인의 헤어라인 유형을 선택해 주세요.</p>

          <div className="hairline-grid">
            {/* 유형 1: 높고 넓은 이마라인 */}
            <div className="hairline-card" data-type="type1" onClick={(e) => selectHairline(e.currentTarget, 'type1')}>
              <div className="hairline-img-wrap">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type1_before_54c04603.png" alt="높고 넓은 이마라인" className="hairline-thumb" />

              </div>
              <p className="hairline-label">높고 넓은<br />이마라인</p>
            </div>

            {/* 유형 2: M자 라인 */}
            <div className="hairline-card" data-type="type2" onClick={(e) => selectHairline(e.currentTarget, 'type2')}>
              <div className="hairline-img-wrap">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type2_before_1e0c6023.png" alt="M자 라인" className="hairline-thumb" />

              </div>
              <p className="hairline-label">M자 라인</p>
            </div>

            {/* 유형 3: 각진 라인 */}
            <div className="hairline-card" data-type="type3" onClick={(e) => selectHairline(e.currentTarget, 'type3')}>
              <div className="hairline-img-wrap">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type3_before_fda909ca.png" alt="각진 라인" className="hairline-thumb" />

              </div>
              <p className="hairline-label">각진 라인</p>
            </div>

            {/* 유형 4: 3자 라인 */}
            <div className="hairline-card" data-type="type4" onClick={(e) => selectHairline(e.currentTarget, 'type4')}>
              <div className="hairline-img-wrap">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type4_before_b5ed0f2c.png" alt="3자 라인" className="hairline-thumb" />

              </div>
              <p className="hairline-label">3자 라인</p>
            </div>

            {/* 유형 5: 정수리 */}
            <div className="hairline-card" data-type="type5" onClick={(e) => selectHairline(e.currentTarget, 'type5')}>
              <div className="hairline-img-wrap">
                <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type5_before_412619bd.png" alt="정수리" className="hairline-thumb" />

              </div>
              <p className="hairline-label">정수리</p>
            </div>
          </div>

          {/* 팁 박스 */}
          <div className="tip-box">
            <i className="fas fa-lightbulb tip-icon"></i>
            <p className="tip-text">
              <strong>헤어라인 유형 선택!</strong> 현재 본인의 헤어라인 유형을 선택하면 모아만의원에서 맞춤형 상담을 제공합니다.
            </p>
          </div>
        </div>

        <div className="step-nav">
          <button className="btn-prev" onClick={() => goToStep(2)}>
            <i className="fas fa-chevron-left"></i>&nbsp; 이전
          </button>
          <button className="btn-next" onClick={() => validateStep3()}>
            다음 &nbsp;<i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="progress-dots">
          <span className="dot" data-step="1"></span>
          <span className="dot" data-step="2"></span>
          <span className="dot active" data-step="3"></span>
          <span className="dot" data-step="4"></span>
          <span className="dot" data-step="5"></span>
        </div>
      </section>

      {/* ===== STEP 4: 기타정보 선택 ===== */}
      <section className="step-page" id="step-4">
        <div className="step-header">
          <img src="/moaman_logo_official.png" alt="모아만의원 로고" className="logo logo-official" />
        </div>
        <div className="step-content">
          <div className="step-progress-bar">
            <div className="progress-fill" style={{width: '75%'}}></div>
          </div>

          <h2 className="step-title">기타정보 선택</h2>
          <p className="step-desc">더 정확한 예측을 위해 추가 정보를 선택해 주세요.</p>

          {/* 탈모유전 */}
          <div className="option-group">
            <label className="option-label">
              탈모유전
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">가족 중 탈모가 있는 경우 유전적 탈모일 가능성이 높습니다. 유전성 탈모는 진행 속도를 예측하는 데 중요한 지표입니다.</span>
              </span>
            </label>
            <div className="option-buttons">
              <button className="opt-btn" data-group="genetic" data-value="yes" onClick={(e) => selectOption(e.currentTarget)}>있다</button>
              <button className="opt-btn" data-group="genetic" data-value="no" onClick={(e) => selectOption(e.currentTarget)}>없다</button>
            </div>
          </div>

          {/* 모발의 굵기 */}
          <div className="option-group">
            <label className="option-label">
              모발의 굵기
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">모발이 굵을수록 이식 후 자연스러운 볼륨감을 얻기 쉽습니다. 가는 모발도 충분한 밀도로 이식하면 좋은 결과를 얻을 수 있습니다.</span>
              </span>
            </label>
            <div className="option-buttons">
              <button className="opt-btn" data-group="thickness" data-value="thin" onClick={(e) => selectOption(e.currentTarget)}>가늘다</button>
              <button className="opt-btn" data-group="thickness" data-value="thick" onClick={(e) => selectOption(e.currentTarget)}>굵다</button>
            </div>
          </div>

          {/* 후두부 밀도 */}
          <div className="option-group">
            <label className="option-label">
              후두부 밀도
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">후두부(뒷머리)의 모발 밀도가 높을수록 이식에 사용할 수 있는 모낭 수가 많아져 더 많은 부위에 이식이 가능합니다.</span>
              </span>
            </label>
            <div className="option-buttons">
              <button className="opt-btn" data-group="density" data-value="low" onClick={(e) => selectOption(e.currentTarget)}>낮다</button>
              <button className="opt-btn" data-group="density" data-value="high" onClick={(e) => selectOption(e.currentTarget)}>높다</button>
            </div>
          </div>

          {/* 두피의 번들거림 */}
          <div className="option-group">
            <label className="option-label">
              두피의 번들거림
              <span className="tooltip-wrap">
                <i className="fas fa-info-circle tooltip-icon"></i>
                <span className="tooltip-text">두피가 번들거리는 것은 피지 분비가 활발하다는 신호입니다. 이는 탈모 진행 속도와 관련이 있을 수 있습니다.</span>
              </span>
            </label>
            <div className="option-buttons">
              <button className="opt-btn" data-group="oiliness" data-value="yes" onClick={(e) => selectOption(e.currentTarget)}>있다</button>
              <button className="opt-btn" data-group="oiliness" data-value="no" onClick={(e) => selectOption(e.currentTarget)}>없다</button>
            </div>
          </div>

          {/* 팁 박스 */}
          <div className="tip-box">
            <i className="fas fa-lightbulb tip-icon"></i>
            <p className="tip-text">
              <strong>정확한 예측을 위해!</strong> 후두부 밀도와 모발 굵기는 이식 가능한 모낭 수를 결정하는 허실 요소입니다.
            </p>
          </div>
        </div>

        <div className="step-nav">
          <button className="btn-prev" onClick={() => goToStep(3)}>
            <i className="fas fa-chevron-left"></i>&nbsp; 이전
          </button>
          <button className="btn-next" onClick={() => validateStep4()}>
            다음 &nbsp;<i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="progress-dots">
          <span className="dot" data-step="1"></span>
          <span className="dot" data-step="2"></span>
          <span className="dot" data-step="3"></span>
          <span className="dot active" data-step="4"></span>
          <span className="dot" data-step="5"></span>
        </div>
      </section>

      {/* ===== STEP 5: 결과 및 상담 신청 ===== */}
      <section className="step-page" id="step-5">
        <div className="step-header result-header">
          <img src="/moaman_logo_official.png" alt="모아만의원 로고" className="logo logo-official" />
        </div>
        <div className="result-container">

          {/* 카운터 영역 */}
          <div className="result-count-wrap">
            <div className="result-dots">
              <span className="rdot active"></span>
              <span className="rdot active"></span>
              <span className="rdot active"></span>
            </div>
            <div className="result-number">
              <span className="count-number" id="count-display">0</span>
              <span className="count-unit">건</span>
            </div>
            <p className="result-sub">
              12만 건 데이터 머신러닝 기반으로<br />
              고객님과 상태가 유사한 사례를 분석 중입니다.
            </p>
          </div>

          {/* 상담 신청 폼 */}
          <div className="result-form">
            <h3 className="result-form-title">맞춤 결과 확인하기</h3>
            <p className="result-form-desc">
              이름과 연락처를 남겨주시면 전문 상담사가<br />개인 맞춤 분석 결과를 안내해 드립니다.
            </p>

            <div className="input-group">
              <label className="input-label">이름</label>
              <input type="text" id="result-name" className="form-input" placeholder="성함을 입력해주세요" />
            </div>

            <div className="input-group">
              <label className="input-label">휴대폰</label>
              <div className="phone-wrap">
                <select className="phone-prefix">
                  <option>010</option>
                  <option>011</option>
                  <option>016</option>
                  <option>017</option>
                  <option>019</option>
                </select>
                <input type="tel" id="result-phone" className="form-input phone-input" placeholder="번호를 입력해주세요" maxLength={8} />
              </div>
            </div>

            <div className="privacy-check">
              <input type="checkbox" id="privacy-agree" />
              <label htmlFor="privacy-agree">개인정보 수집 및 이용에 동의합니다</label>
            </div>
            <p className="privacy-note">
              수집된 개인정보는 모발이식 상담 목적으로만 활용됩니다.
            </p>

            <button className="btn-result" onClick={() => submitForm()}>
              <i className="fas fa-search"></i>&nbsp; 결과보기
            </button>
          </div>

        </div>

        <div className="step-nav">
          <button className="btn-prev" onClick={() => goToStep(4)}>
            <i className="fas fa-chevron-left"></i>&nbsp; 이전
          </button>
          <button className="btn-next" onClick={() => submitForm()} style={{visibility:'hidden'}}>
            다음 &nbsp;<i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <div className="progress-dots result-progress-dots">
          <span className="dot" data-step="1"></span>
          <span className="dot" data-step="2"></span>
          <span className="dot" data-step="3"></span>
          <span className="dot" data-step="4"></span>
          <span className="dot active" data-step="5"></span>
        </div>
      </section>

      {/* ===== 알림 토스트 ===== */}
      <div className="toast" id="toast-msg"></div>

      {/* ===== 완료 화면 ===== */}
      <div className="complete-overlay" id="complete-screen" style={{display:'none'}}>
        <div className="complete-content">
          <div className="complete-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h2 className="complete-title">상담 신청이 완료되었습니다!</h2>
          <p className="complete-desc">
            모아만의원 전문 상담사가<br />
            영업일 기준 1일 이내로 연락드리겠습니다.
          </p>
          <div className="complete-info">
            <p><i className="fas fa-phone"></i>&nbsp; 02-543-0033</p>
            <p><i className="fas fa-clock"></i>&nbsp; 월, 수, 금 : AM 10:00 - PM 07:00</p>
            <p><i className="fas fa-clock"></i>&nbsp; 화, 목(야간진료) : AM 10:00 - PM 09:00</p>
            <p><i className="fas fa-clock"></i>&nbsp; 토 요 일 : AM 10:00 - PM 04:00</p>
            <p><i className="fas fa-ban"></i>&nbsp; 일 요 일 : 휴진 (상담/진료 불가)</p>
            <p><i className="fas fa-map-marker-alt"></i>&nbsp; 서울특별시 강남구 신사동</p>
          </div>
          <button className="btn-restart" onClick={() => restartForm()}>
            <i className="fas fa-redo"></i>&nbsp; 처음부터 다시 하기
          </button>
        </div>
      </div>
    </>
  );
}

// 전역 함수 선언
declare global {
  function goToStep(step: number): void;
  function validateStep2(): void;
  function validateStep3(): void;
  function validateStep4(): void;
  function selectGender(el: HTMLElement): void;
  function selectHairline(el: HTMLElement, type: string): void;
  function selectOption(el: HTMLElement): void;
  function submitForm(): void;
  function restartForm(): void;
}
