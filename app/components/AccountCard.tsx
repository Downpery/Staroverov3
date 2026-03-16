

const AccountCard = () => {
  return (
    <section className="rounded-lg shadow-md p-6 mb-6">
      <h2 className="font-semibold text-base mb-4">Мой xPay аккаунт</h2>
      <div className="relative">
        <input placeholder="Search account..." className="border rounded-md pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-blue-500"/>
      </div>
      
      <div className="grid grid-flow-row auto-rows-min gap-4 mt-4">
        <div className="flex justify-between items-center">
          <span>Активный аккаунт:</span>
          <span className="text-red-500">**** **** **** 4253</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-red-500 hover:bg-red-600 transition-colors duration-200">Остановить</button>
        </div>
        <div className="flex justify-between items-center">
          <span>Заблокировать аккаунт:</span>
          <span className="text-green-500">**** **** **** 2543</span>
          <button className="text-xs text-white px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 transition-colors duration-200">Запустить</button>
        </div>
      </div>
    </section>
  );
};

export default AccountCard;