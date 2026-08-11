export default function Hero() {
  return (
    <section className="bg-white pt-40 pb-24">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center text-center md:text-left">
          <div className="max-w-xl mx-auto md:mx-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5 text-gray-800">
              Хотите, чтобы с LaslesVPN всё было легко?
            </h1>
            <p className="text-lg leading-relaxed text-gray-500 mb-[30px]">
              С помощью LaslesVPN вы легко и с удовольствием создадите сеть, которая удовлетворит все ваши потребности. Откройте для себя интересные функции нашего сервиса.
            </p>
            <button className="px-8 py-4 bg-rose-600 text-white text-lg font-semibold rounded-md transition-all duration-300 hover:bg-rose-700">
              Начать
            </button>
          </div>
          <div className="w-full">
            <img src="images/Illustration 1.png" alt="LaslesVPN Illustration" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}