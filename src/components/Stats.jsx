export default function Stats() {
  const items = [
    { number: '100+', label: 'пользователей' },
    { number: '30+', label: 'локаций' },
    { number: '50+', label: 'серверов' },
  ];

  return (
    <section className="bg-white py-15">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-center items-center gap-[30px] md:gap-[60px]">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-center gap-[30px] md:gap-[60px]">
              <div className="text-center">
                <h3 className="text-5xl font-bold text-rose-600 mb-2">{item.number}</h3>
                <p className="text-base text-gray-500">{item.label}</p>
              </div>
              {idx < items.length - 1 && (
                <div className="w-[50px] md:w-[2px] h-[2px] md:h-[50px] bg-gray-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}