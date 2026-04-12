import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10">
          <div>
            <div className="mb-5 sm:mb-7">
              <Image
                src="/design-k-korea-logo.png"
                alt="design-k-korea logo"
                width={123}
                height={36}
                priority
              />
            </div>
            <div className="flex justify-between">
              <p className="text-gray-600 text-lg sm:text-xl font-bold">
                오직, 당신을 위한 인테리어.
              </p>

              <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm sm:text-base font-bold text-gray-600">
                <Link
                  href="/terms-of-service"
                  className="hover:text-gray-900 transition-colors">
                  이용약관
                </Link>
                <Link
                  href="/privacy-policy"
                  className="hover:text-gray-900 transition-colors">
                  개인정보처리방침
                </Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 py-8">
          <div className="flex flex-col space-y-2 text-xs sm:text-sm text-gray-500">
            <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-1 lg:space-y-0">
              <span>
                경기도 평택시 산단로16번길 26, 1304호 (모곡동, 엠에스원타워)
              </span>
            </div>
            <div className="lg:flex lg:justify-between">
              <div className="flex flex-row space-y-1 lg:space-y-0 mb-3 lg:mb-0">
                <span>대표: 김길용&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                <span>010-3323-1236&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                <span>팩스: 0504-291-1236</span>
              </div>
              <div>
                <span>
                  (주)디자인케이코리아 Copyright &copy; Design K Korea, Inc. All
                  Rights Reserved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
