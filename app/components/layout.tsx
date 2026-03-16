import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SidebarMenuItem } from './SidebarMenuItem';

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex h-screen">
      {/* Боковая панель */}
      <aside className="bg-white w-50 p-4 border-r shadow-md flex flex-col justify-between">
        <Link href="/dashboard">
          <Image src='/logo.svg' width={40} height={40} alt='Logo'/>
        </Link>

        <nav className="mt-4 text-sm font-medium">
          <ul className="space-y-2">
            <SidebarMenuItem icon="💼" label="Мой аккаунт" link="/dashboard"/>
            <SidebarMenuItem icon="💳" label="Аккаунты" link="/accounts"/>
            <SidebarMenuItem icon="📱" label="Телефоны" link="/mobile"/>
            <SidebarMenuItem icon="💸" label="Оплаты" link="/payments"/>
            <SidebarMenuItem icon="⚠️" label="Лайблы" link="/complaints"/>
            <SidebarMenuItem icon="🛡️" label="Помощь" link="/support"/>
          </ul>
        </nav>
      </aside>

      {/* Основная область */}
      <main className="w-full overflow-auto px-8 py-6 bg-gray-50">
        <header className="mb-6 flex items-center justify-end">
          <span className="mr-4">Привет Данила!</span>
          <Image src='/avatar2.png' width={40} height={40} alt='Avatar'/>
        </header>

        {children}
      </main>
    </div>
  );
};

export default Layout;