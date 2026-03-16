import Image from 'next/image';

const ProfileCard = () => {
  return (
    <section className="rounded-lg shadow-md p-6 mb-6 relative z-10">
      <h2 className="font-semibold text-base mb-4">Мой профиль</h2>
      <div className="flex items-start gap-4">
        <Image src='/avatar.png' width={120} height={120} alt='User photo' className="rounded-lg object-cover"/>
        <div>
          <p className="text-lg font-medium">Данил Ягодкин</p>
          <p className="text-xs text-gray-500">Зарегестрирован Aug 01, 2026</p>
          <p className="text-xs mt-2">+7 999 999 99 99</p>
          <p className="text-xs break-all">daniilpopoiyagodidavil@gmail.com</p>
          <div className="flex items-center gap-2 text-xs mt-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            Уведомления включены
          </div>
        </div>
      </div>
      <button className="block w-max mx-auto mt-4 px-4 py-2 rounded-md text-white bg-red-500 hover:bg-red-600 transition-colors duration-200">Сохранить</button>
    </section>
  );
};

export default ProfileCard;