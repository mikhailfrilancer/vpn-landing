import { useState, useEffect } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navLinks = [
    { href: '#about', text: 'О нас' },
    { href: '#pricing', text: 'Тарифы' },
    { href: '#testimonials', text: 'Отзывы' },
    { href: '#help', text: 'Помощь' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-[1000]">
      <div className="max-w-[1200px] mx-auto px-5">
        <nav className="flex justify-between items-center py-5">
          <div className="h-10">
            <img src="images/Logo.png" alt="VPN Logo" className="h-full w-auto" />
          </div>

          <ul className="hidden lg:flex list-none gap-[30px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[#333] font-medium transition-colors duration-300 hover:text-indigo-600">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>


          <div className="hidden lg:flex gap-2.5">
            <button className="px-6 py-3 bg-transparent text-rose-600 border-2 border-rose-600 font-semibold rounded-md transition-all duration-300 hover:bg-rose-600 hover:text-white">
              Войти
            </button>
            <button className="px-6 py-3 bg-rose-600 text-white font-semibold rounded-md transition-all duration-300 hover:bg-rose-700">
              Зарегистрироваться
            </button>
          </div>


          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex lg:hidden flex-col gap-1 bg-none border-none cursor-pointer p-2.5 z-[1001]"
            aria-label="Открыть меню"
          >
            <span className={`w-6 h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isOpen ? 'transform rotate-45 translate-y-[6px]' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-800 rounded-sm transition-all duration-300 ${isOpen ? 'transform -rotate-45 -translate-y-[6px]' : ''}`}></span>
          </button>
        </nav>
      </div>


      <div className={`fixed top-20 left-0 w-full bg-white p-5 shadow-lg z-[999] transition-all duration-300 lg:hidden ${isOpen ? 'opacity-100 translate-y-0 block' : 'opacity-0 -translate-y-5 hidden'}`}>
        <ul className="flex flex-col gap-5 list-none mb-[30px]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setIsOpen(false)} className="text-[#333] font-medium block">
                {link.text}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2.5">
          <button className="w-full px-6 py-3 bg-transparent text-rose-600 border-2 border-rose-600 font-semibold rounded-md">
            Войти
          </button>
          <button className="w-full px-6 py-3 bg-rose-600 text-white font-semibold rounded-md">
            Зарегистрироваться
          </button>
        </div>
      </div>
    </header>
  );
}
