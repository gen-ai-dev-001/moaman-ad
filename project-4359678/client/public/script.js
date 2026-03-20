// ===== 전역 상태 관리 =====
const formData = {
  ageGroup: '',
  gender: '',
  hairlineType: '',
  genetic: '',
  thickness: '',
  density: '',
  oiliness: ''
};

// 헤어라인 유형별 데이터
const hairlineData = {
  type1: {
    name: '높고 넓은 이마라인',
    before: 'hairline_type1_before.png',
    after: 'hairline_type1_after.png',
    desc: '이마가 넓고 헤어라인이 높아 얼굴이 크게 보이는 유형입니다. 모아만의원에서는 자연스러운 헤어라인 디자인을 통해 얼굴 비율을 개선하는 맞춤형 이식을 시행합니다.',
    graft: '2,200',
    period: '12개월',
    rate: '97%'
  },
  type2: {
    name: 'M자 탈모 (M자 라인)',
    before: 'hairline_type2_before.png',
    after: 'hairline_type2_after.png',
    desc: '양쪽 관자놀이 부분이 M자 형태로 후퇴한 유형입니다. 가장 흔한 남성형 탈모 패턴으로, 모아만의원의 정밀 이식 기술로 자연스러운 헤어라인을 복원할 수 있습니다.',
    graft: '2,500',
    period: '12개월',
    rate: '98%'
  },
  type3: {
    name: '각진 헤어라인',
    before: 'hairline_type3_before.png',
    after: 'hairline_type3_after.png',
    desc: '헤어라인이 각지고 딱딱한 인상을 주는 유형입니다. 모아만의원에서는 부드럽고 자연스러운 곡선형 헤어라인으로 교정하여 전체적인 인상을 개선합니다.',
    graft: '1,800',
    period: '10개월',
    rate: '98%'
  },
  type4: {
    name: '3자 라인 (심한 탈모)',
    before: 'hairline_type4_before.png',
    after: 'hairline_type4_after.png',
    desc: '전두부와 측두부 모발이 심하게 후퇴하여 정수리까지 연결된 유형입니다. 대량 이식이 필요한 경우로, 모아만의원의 8,000모 이상 대량이식 기술로 극적인 변화를 경험하실 수 있습니다.',
    graft: '4,500',
    period: '14개월',
    rate: '96%'
  },
  type5: {
    name: '정수리 탈모',
    before: 'hairline_type5_before.png',
    after: 'hairline_type5_after.png',
    desc: '두정부(정수리) 부위의 모발이 얇아지거나 탈모가 진행된 유형입니다. 모아만의원에서는 자연스러운 모발 방향과 밀도를 고려한 정수리 이식으로 풍성한 볼륨을 회복시켜 드립니다.',
    graft: '3,000',
    period: '12개월',
    rate: '97%'
  }
};

// ===== 스텝 이동 =====
function goToStep(stepNum) {
  // 현재 활성 스텝 비활성화
  document.querySelectorAll('.step-page').forEach(page => {
    page.classList.remove('active');
  });

  // 새 스텝 활성화
  const targetStep = document.getElementById(`step-${stepNum}`);
  if (targetStep) {
    targetStep.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 첫 화면에서는 스크롤바 숨김
  document.documentElement.style.overflow = stepNum === 1 ? 'hidden' : '';

  // 진행 점 업데이트
  updateProgressDots(stepNum);

  // 스텝 3 진입 시 성별에 따라 헤어라인 이미지 교체
  if (stepNum === 3) {
    const imgs = document.querySelectorAll('#step-3 .hairline-thumb');
    if (formData.gender === 'female') {
      imgs.forEach((img, i) => {
        img.src = `/female_type${i + 1}.jpg`;
        img.style.transform = '';
        img.style.objectPosition = '';
        img.style.objectFit = '';
      });
    } else {
      const maleSrcs = [
        'https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type1_before_54c04603.png',
        'https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type2_before_1e0c6023.png',
        'https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type3_before_fda909ca.png',
        'https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type4_before_b5ed0f2c.png',
        'https://d2xsxph8kpxj0f.cloudfront.net/310519663423303126/3Qu3SALRKBBruxSHDBQ7bn/hairline_type5_before_412619bd.png',
      ];
      imgs.forEach((img, i) => {
        img.src = maleSrcs[i];
        img.style.transform = '';
        img.style.objectPosition = '';
        img.style.objectFit = '';
      });
    }
  }

  // 스텝 5 진입 시 카운터 애니메이션
  if (stepNum === 5) {
    setTimeout(() => animateCounter(), 300);
  }
}

// ===== 진행 점 업데이트 =====
function updateProgressDots(activeStep) {
  document.querySelectorAll('.dot').forEach(dot => {
    const stepNum = parseInt(dot.dataset.step);
    dot.classList.toggle('active', stepNum === activeStep);
  });
}

// ===== 성별 선택 =====
function selectGender(btn) {
  document.querySelectorAll('.gender-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  formData.gender = btn.dataset.value;
}

// ===== 헤어라인 유형 선택 =====
function selectHairline(card, type) {
  document.querySelectorAll('.hairline-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  formData.hairlineType = type;
}

// ===== 옵션 버튼 선택 =====
function selectOption(btn) {
  const group = btn.dataset.group;
  document.querySelectorAll(`.opt-btn[data-group="${group}"]`).forEach(b => {
    b.classList.remove('selected');
  });
  btn.classList.add('selected');
  formData[group] = btn.dataset.value;
}

// ===== 전후 사진 모달 열기 =====
function openBeforeAfter(event, type) {
  event.stopPropagation(); // 카드 클릭 이벤트 전파 방지

  const data = hairlineData[type];
  if (!data) return;

  // 모달 데이터 설정
  document.getElementById('modal-title').textContent = `${data.name} - 수술 전후 비교`;
  document.getElementById('modal-before-img').src = data.before;
  document.getElementById('modal-after-img').src = data.after;
  document.getElementById('modal-desc').textContent = data.desc;
  document.getElementById('modal-graft').textContent = data.graft;
  document.getElementById('modal-period').textContent = data.period;
  document.getElementById('modal-rate').textContent = data.rate;

  // 모달 열기
  const modal = document.getElementById('before-after-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ===== 전후 사진 모달 닫기 =====
function closeBeforeAfter() {
  const modal = document.getElementById('before-after-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// 모달 오버레이 클릭 시 닫기
function closeModal(event) {
  if (event.target === document.getElementById('before-after-modal')) {
    closeBeforeAfter();
  }
}

// ===== 유효성 검사 =====
function validateStep2() {
  const ageGroup = document.getElementById('age-group').value;
  formData.ageGroup = ageGroup;

  if (!ageGroup) {
    showToast('연령대를 선택해 주세요.');
    return;
  }
  if (!formData.gender) {
    showToast('성별을 선택해 주세요.');
    return;
  }
  goToStep(3);
}

function validateStep3() {
  if (!formData.hairlineType) {
    showToast('헤어라인 유형을 선택해 주세요.');
    return;
  }
  goToStep(4);
}

function validateStep4() {
  const requiredGroups = ['genetic', 'thickness', 'density', 'oiliness'];
  const groupNames = {
    genetic: '탈모유전',
    thickness: '모발의 굵기',
    density: '후두부 밀도',
    oiliness: '두피의 번들거림'
  };

  for (const group of requiredGroups) {
    if (!formData[group]) {
      showToast(`${groupNames[group]}을(를) 선택해 주세요.`);
      return;
    }
  }
  goToStep(5);
}

// ===== 카운터 애니메이션 =====
function animateCounter() {
  const target = 122843;
  const duration = 2000;
  const start = Date.now();
  const display = document.getElementById('count-display');

  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(eased * target);
    display.textContent = current.toLocaleString('ko-KR');

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      display.textContent = target.toLocaleString('ko-KR');
    }
  }

  requestAnimationFrame(update);
}

// ===== 폼 제출 =====
function submitForm() {
  const name = document.getElementById('result-name').value.trim();
  const phone = document.getElementById('result-phone').value.trim();
  const privacyAgree = document.getElementById('privacy-agree').checked;

  if (!name) {
    showToast('성함을 입력해 주세요.');
    return;
  }
  if (!phone || phone.length < 7) {
    showToast('올바른 연락처를 입력해 주세요.');
    return;
  }
  if (!privacyAgree) {
    showToast('개인정보 수집 및 이용에 동의해 주세요.');
    return;
  }

  // 제출 처리 (실제 환경에서는 API 호출)
  console.log('Form submitted:', { ...formData, name, phone });

  // 완료 화면 표시
  const completeScreen = document.getElementById('complete-screen');
  completeScreen.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// ===== 처음부터 다시 시작 =====
function restartForm() {
  // 상태 초기화
  Object.keys(formData).forEach(key => formData[key] = '');

  // 폼 초기화
  document.getElementById('age-group').value = '';
  document.querySelectorAll('.gender-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.hairline-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('result-name').value = '';
  document.getElementById('result-phone').value = '';
  document.getElementById('privacy-agree').checked = false;
  document.getElementById('count-display').textContent = '0';

  // 완료 화면 숨기기
  document.getElementById('complete-screen').style.display = 'none';
  document.body.style.overflow = '';

  // 첫 스텝으로 이동
  goToStep(1);
}

// ===== 토스트 메시지 =====
function showToast(message) {
  const toast = document.getElementById('toast-msg');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ===== 키보드 이벤트 =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBeforeAfter();
  }
});

// ===== 진행 점 클릭 이벤트 =====
document.addEventListener('DOMContentLoaded', () => {
  // 첫 화면 스크롤바 숨김
  document.documentElement.style.overflow = 'hidden';

  // 진행 점 클릭으로 이전 스텝으로 이동 가능
  document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const stepNum = parseInt(dot.dataset.step);
      // 현재 활성 스텝 확인
      const activeStep = parseInt(
        document.querySelector('.step-page.active')?.id?.replace('step-', '') || '1'
      );
      // 이전 스텝만 이동 허용
      if (stepNum < activeStep) {
        goToStep(stepNum);
      }
    });
  });
});
