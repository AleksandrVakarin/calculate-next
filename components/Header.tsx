import Image from "next/image";
import Contacts from "./Contacts";

interface Props {
  className?: string;
}

export default function Header({ className }: Props) {
  return (
    <header className={`flex items-center justify-between w-full border-b border-gray-500 p-4 ${className}`}>
        <h1 className="text-xl md:text-2xl font-bold whitespace-wrap sm:whitespace-nowrap font-[family-name:var(--font-geist-sans)]">
            Расчет Заземлений
        </h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
            className="rounded-full border border-gray-300 bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center px-4 py-2 text-sm font-medium"
            href="#prices"
            >
            <Image
                className="invert mr-2"
                src="/file.svg"
                alt="Prices"
                width={20}
                height={20}
            />
            Цены
            </a>
            <Contacts showTelegram={false} className="flex justify-end"/>
        </section>
    </header>
  );
}