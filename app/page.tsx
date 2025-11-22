import Contacts from "@/components/Contacts";
import Image from "next/image";
import data from "@/app/data/data.json";
import Prices from "@/components/Prices";
import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-rows-[5px_1fr_5px] items-center justify-items-center min-h-screen p-1 pb-5 gap-6 sm:p-4 font-[family-name:var(--font-geist-sans)]">
      {/* Фоновое изображение с затемнением */}
      <div className="fixed inset-0 -z-10"> {/* fixed вместо absolute для полного покрытия */}
        <Image
          src="/images/Electrical-Works.jpg"
          alt="Фоновое изображение"
          fill
          className="object-cover"
          quality={75}
          priority
        />
        <div className="absolute inset-0 bg-black/80"></div> {/* Затемнение */}
      </div>
      
      <main className="flex flex-col gap-[20px] row-start-2 items-start sm:items-center backdrop-blur-sm p-2">
        <Image
          className="invert color-yellow-400"
          src="/vercel.svg"
          alt="Логотип"
          width={60}
          height={0}
          style={{ height: 'auto', width: '12%' }}
          priority
        />
        <div className="h-1 w-20 bg-yellow-400 mx-auto rounded-full"></div>
        
        {/* Список услуг */}
        {/* {data.services.map((service, index) => (
          <h2 
            key={index}
            className="text-xl font-[family-name:var(--font-geist-mono)] mt-1"
          >
            {service}
          </h2>
        ))} */}
        <Link href={'/single-vertical-grounding'} className="hover:text-yellow-400"><h2 className="text-xl font-[family-name:var(--font-geist-mono)] mt-1">Одиночный вертикальный заземлитель</h2></Link>
        <Link href={'/single-horizontal-grounding'} className="hover:text-yellow-400"><h2 className="text-xl font-[family-name:var(--font-geist-mono)] mt-1">Одиночный горизонтальный заземлитель</h2></Link>
        <Link href={'/example'} className="hover:text-yellow-400"><h2 className="text-xl font-[family-name:var(--font-geist-mono)] mt-1">Пример расчета</h2></Link>
        <Link href={'/instalation'} className="hover:text-yellow-400"><h2 className="text-xl font-[family-name:var(--font-geist-mono)] mt-1">Установка заземлений</h2></Link>
        
        {/* <h3 className="text-lg mt-1">{data.guarantee}</h3> */}
        <div className="flex gap-4 items-center flex-col mb-2 sm:flex-row">
          <Contacts />
        </div>
        <Prices />
        <h4 className="text-lg mt-1">В случае согласования работ выезд с осмотром бесплатный!</h4>
      </main>
    </div>
  );
}