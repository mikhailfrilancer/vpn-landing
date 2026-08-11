export default function Pricing() {
  const plans = [
    {
      title: 'Бесплатный',
      img: 'images/Free.png',
      features: ['Безлимитный трафик', 'Зашифрованное соединение', 'Без журналов трафика', 'Работает на всех устройствах'],
      price: '0 ₽'
    },
    {
      title: 'Стандартный',
      img: 'images/Standard.png',
      features: ['Безлимитный трафик', 'Зашифрованное соединение', 'Да, журналы трафика', 'Работает на всех устройствах', 'Подключайтесь где угодно'],
      price: '299 ₽'
    },
    {
      title: 'Премиум',
      img: 'images/Premium.png',
      features: ['Безлимитный трафик', 'Зашифрованное соединение', 'Да, журналы трафика', 'Работает на всех устройствах', 'Подключайтесь где угодно', 'Получите новые функции'],
      price: '599 ₽'
    }
  ];

  return (
    <section id="pricing" className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-center text-4xl font-bold mb-2.5">Выберите свой тариф</h2>
        <p className="text-center text-lg text-gray-500 mb-[60px]">Давайте выберем наиболее подходящий для вас пакет</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white p-10 rounded-xl border-2 border-gray-200 text-center flex flex-col transition-all duration-300 hover:border-rose-600 hover:-translate-y-2.5 hover:shadow-xl hover:shadow-rose-600/15">
              <img src={plan.img} alt={plan.title} className="w-full h-[200px] object-contain mb-5" />
              <h3 className="text-2xl font-bold mb-6 text-gray-800">{plan.title}</h3>
              
              <ul className="list-none p-0 text-left mb-7 flex-grow">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 py-2.5 text-sm text-gray-700">
                    <img src="icons/check icon.png" alt="✓" className="w-5 h-5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto pt-5 border-t-2 border-gray-150">
                <h2 className="text-4xl font-bold text-rose-600 mb-5">{plan.price}</h2>
                <button className="bg-transparent text-rose-600 border-2 border-rose-600 px-8 py-3 font-semibold rounded-md transition-all duration-300 hover:bg-rose-600 hover:text-white">
                  Выбрать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}