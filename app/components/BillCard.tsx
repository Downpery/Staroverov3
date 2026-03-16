const BillCard = () => {
  return (
    <section className="rounded-lg shadow-md p-6 mb-6">
      <h2 className="font-semibold text-base mb-4">Мои счета</h2>
      <div className="grid grid-flow-row auto-rows-min gap-4">
        <div className="flex justify-between items-center">
          <span><span className="text-green-500 mr-2">●</span>Телефон</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 transition-colors duration-200">Добавлен</button>
        </div>
        <div className="flex justify-between items-center">
          <span><span className="text-red-500 mr-2">●</span>Интернет</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-red-500 hover:bg-red-600 transition-colors duration-200">Не добавлен</button>
        </div>
        <div className="flex justify-between items-center">
          <span><span className="text-green-500 mr-2">●</span>Адрес</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 transition-colors duration-200">Добавлен</button>
        </div>
        <div className="flex justify-between items-center">
          <span><span className="text-green-500 mr-2">●</span>Другие данные</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 transition-colors duration-200">Добавлен</button>
        </div>
      </div>
    </section>
  );
};

export default BillCard;