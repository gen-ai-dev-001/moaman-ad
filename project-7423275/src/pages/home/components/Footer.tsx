interface FooterProps {
  scrollToSection: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  return (
    <footer className="bg-[#091410] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img 
              src="https://static.readdy.ai/image/f443d39fe1449f55afd1ce3b19bfa9c0/b09dcbd85d62a32aa0d31fc2a50627ee.png" 
              alt="모아만의원" 
              className="h-10 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-sm text-gray-400 leading-relaxed">
              2013년부터 오직 모발이식에만<br />집중해온 전문의원
            </p>
          </div>

          {/* Links - 이식센터 */}
          <div>
            <h4 className="font-bold text-[#00A86B] mb-4">이식센터</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  남성 모발이식
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  여성 모발이식
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('technology')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  헤어라인 교정
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('technology')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  정수리 이식
                </button>
              </li>
            </ul>
          </div>

          {/* Links - 케어센터 */}
          <div>
            <h4 className="font-bold text-[#00A86B] mb-4">케어센터</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('scalp-care')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  셀라피 케어
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('scalp-care')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  메디컬 케어
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('scalp-care')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  디톡스 케어
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('scalp-care')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  맞춤 프로그램
                </button>
              </li>
            </ul>
          </div>

          {/* Links - 병원안내 */}
          <div>
            <h4 className="font-bold text-[#00A86B] mb-4">병원안내</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  원장 소개
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  시설 안내
                </button>
              </li>
              <li>
                <a 
                  href="https://www.moaman.kr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  홈페이지 방문
                </a>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  온라인 상담
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025 모아만의원. All rights reserved.
          </p>
          <a 
            href="https://readdy.ai/?ref=logo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-400 transition-colors cursor-pointer"
          >
            Powered by Readdy
          </a>
        </div>
      </div>
    </footer>
  );
}
