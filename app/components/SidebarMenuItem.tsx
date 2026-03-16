import Link from 'next/link';

interface MenuItemProps {
  icon?: string,
  label: string,
  link: string
}

export const SidebarMenuItem = ({icon, label, link}: MenuItemProps) => {
  return (
    <li>
      <Link href={link}>
        <button className="group flex gap-2 items-center rounded-lg hover:bg-slate-100 transition-colors duration-200 p-2">
          <span className="text-xl">{icon}</span>
          <span className="capitalize group-hover:text-blue-600 whitespace-nowrap">{label}</span>
        </button>
      </Link>
    </li>
  );
};