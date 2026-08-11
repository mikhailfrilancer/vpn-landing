export default function Testimonials() {
  const reviews = [
    { name: 'Алексей К.', country: 'Россия', text: '«Отличный сервис! Скорость соединения прекрасная, а настройка заняла всего 5 минут. Рекомендую всем друзьям.»' },
    { name: 'Мария С.', country: 'Казахстан', text: '«Наконец-то могу смотреть любимый контент из любой точки мира. Стабильное соединение и отличная поддержка.»' },
    { name: 'Дмитрий В.', country: 'Беларусь', text: '«Безопасность и приватность на высшем уровне. Пользуюсь уже больше года и ни разу не пожалел о выборе.»' },
  ];

  return (
    <section id="testimonials" className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-center text-4xl font-bold mb-2.5">Нам доверяют тысячи довольных клиентов.</h2>
        <p className="text-center text-lg text-gray-500 mb-[60px]">Это отзывы наших клиентов, которые очень довольны использованием нашего VPN.</p>
        
        <div className="flex gap-[30px] overflow-x-auto py-5 snap-x snap-mandatory">
          {reviews.map((rev, idx) => (
            <div key={idx} className="min-w-full md:min-w-[350px] bg-white p-7 rounded-xl shadow-sm snap-start border border-gray-100">
              <div className="flex justify-between items-center mb-5">
                <div className="w-[60px] h-[60px]">
                  <img src="icons/user.png" alt={rev.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="text-amber-400 text-xl tracking-[2px]">★★★★★</div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{rev.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{rev.country}</p>
              <p className="text-sm italic text-gray-600 leading-relaxed">{rev.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}