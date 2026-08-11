import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { FiHelpCircle, FiHeadphones, FiBook } from 'react-icons/fi';

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
          <div className="w-full">
            <img src="images/Illustration 2.png" alt="About LaslesVPN" className="w-full h-auto" />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-5 text-gray-800">Мы предлагаем множество полезных функций.</h2>
            <p className="text-gray-500 mb-[30px]">Вы можете с удовольствием изучить предлагаемые нами функции, каждая из которых обладает своими особенностями.</p>
            <ul className="list-none p-0 flex flex-col gap-4">
              {['Мощная онлайн-защита.', 'Интернет без границ.', 'Мощный VPN.', 'Без ограничений по времени.'].map((text, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700">
                  <img src="icons/check.png" alt="✓" className="w-6 h-6 flex-shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Network() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 text-center">
        <h2 className="text-4xl font-bold mb-2.5">Огромная глобальная сеть быстрых VPN-сервисов</h2>
        <p className="text-lg text-gray-500 mb-10">Используйте LaslesVPN везде, чтобы упростить себе жизнь при переезде.</p>
        <img src="images/Huge Global.png" alt="Карта серверов" className="w-full h-auto mb-15" />
        <div className="flex justify-center items-center gap-10 flex-wrap">
          {['', '-2', '-3', '-4', '-5'].map((num, idx) => (
            <img key={idx} src={`images/Mask Group${num}.png`} alt={`Сервис ${idx + 1}`} className="w-[120px] h-auto opacity-70 transition-opacity duration-300 hover:opacity-100" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Help() {
  const cards = [
    { 
      title: 'Частые вопросы', 
      desc: 'Найдите ответы на популярные вопросы о нашем сервисе.', 
      icon: <FiHelpCircle className="w-10 h-10 text-rose-600" /> 
    },
    { 
      title: 'Техподдержка', 
      desc: 'Наша команда поддержки готова помочь вам 24/7.', 
      icon: <FiHeadphones className="w-10 h-10 text-rose-600" /> 
    },
    { 
      title: 'База знаний', 
      desc: 'Подробные инструкции по настройке и использованию.', 
      icon: <FiBook className="w-10 h-10 text-rose-600" /> 
    },
  ];

  return (
    <section id="help" className="py-24 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-center text-4xl font-bold mb-2.5">Помощь</h2>
        <p className="text-center text-lg text-gray-500 mb-[60px]">Мы всегда готовы помочь вам! Выберите удобный способ связи.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-10 rounded-xl border-2 border-gray-200 text-center transition-all duration-300 hover:border-rose-600 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-rose-600/15">
              <div className="w-20 h-20 mx-auto mb-6 bg-rose-50 rounded-full flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{card.title}</h3>
              <p className="text-gray-500 mb-5 leading-relaxed">{card.desc}</p>
              <a href="#" className="text-rose-600 font-semibold transition-colors hover:text-rose-800">Смотреть →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="bg-[#F8F8F8] text-[#0B132A] pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-[60px] mb-15">
          <div className="md:col-span-2">
            <img src="images/Logo.png" alt="LaslesVPN" className="h-10 w-auto mb-5 mx-auto md:mx-0" />
            <p className="text-[#4F5665] text-sm leading-relaxed mb-5 text-center md:text-left">
              Надёжный VPN-сервис для безопасного и свободного интернета.
            </p>
            
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-[red] transition-colors duration-350 hover:bg-rose-600 hover:text-white shadow-sm">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-[red] transition-colors duration-350 hover:bg-rose-600 hover:text-white shadow-sm">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-[red] transition-colors duration-350 hover:bg-rose-600 hover:text-white shadow-sm">
                <FaXTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-5">Продукт</h4>
            <ul className="list-none p-0 flex flex-col gap-3 text-sm text-[#4F5665]">
              <li className="hover:text-rose-600 cursor-pointer">О нас</li>
              <li className="hover:text-rose-600 cursor-pointer">Преимущества</li>
              <li className="hover:text-rose-600 cursor-pointer">Тарифы</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-5">Компания</h4>
            <ul className="list-none p-0 flex flex-col gap-3 text-sm text-[#4F5665]">
              <li className="hover:text-rose-600 cursor-pointer">Отзывы</li>
              <li className="hover:text-rose-600 cursor-pointer">Помощь</li>
              <li className="hover:text-rose-600 cursor-pointer">Контакты</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-5">Поддержка</h4>
            <ul className="list-none p-0 flex flex-col gap-3 text-sm text-[#4F5665]">
              <li className="hover:text-rose-600 cursor-pointer">FAQ</li>
              <li className="hover:text-rose-600 cursor-pointer">Документация</li>
              <li className="hover:text-rose-600 cursor-pointer">Статус серверов</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-sm text-[#4F5665]">
          <p>&copy; 2026 LaslesVPN. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}