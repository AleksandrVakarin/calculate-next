import { CalcCableAmotorI } from '@/components/cable/CalcCableAmotorI';
import { CalcCableAmotorIpusk } from '@/components/cable/CalcCableAmotorIpusk';
import { CalcCableAmotorS } from '@/components/cable/CalcCableAmotorS';
import { CalcCableAmotorSeco } from '@/components/cable/CalcCableAmotorSeco';
import { CalculateInfoCableIpusk } from '@/components/cable/CalcCableInfoIpusk';
import { CalculateInfoCableS } from '@/components/cable/CalcCableInfoS';
import { CalculateCableInfoSeco } from '@/components/cable/CalcCableInfoSeco';
import { CalculateInfoCableI } from '@/components/cable/CalculateInfoCableI';
import Page from '@/components/cable/Page';

export default function CableCalcPage() {
    return (
        <>
            <h1
                className="
                relative px-5 top-3 font-extrabold mb-5
                text-sm uppercase
                xl:text-2xl
                lg:text-xl
                md:text-xl
                sm:text-md
                " 
            >
                Расчет сечения кабеля
            </h1>
            <article>
                <p>
                Расчёт сечения кабеля для асинхронного электродвигателя — это важный этап проектирования системы электроснабжения, который обеспечивает безопасную и надёжную работу оборудования. Сечение кабеля выбирается на основе нескольких факторов: номинального тока двигателя, условий прокладки, допустимых потерь напряжения и требований нормативных документов (ПУЭ, ГОСТ, СП). Ниже приведены основные способы расчёта сечения кабеля для асинхронного электродвигателя.
                </p> <br/>
            </article>
            
            <Page />
            
            <div 
                className="
                grid grid-cols-1 gap-10
                xl:grid-cols-2
                lg:grid-cols-2
                md:grid-cols-1
                sm:grid-cols-1
                "
            >
                {/* left side */}
                <div className="
                    flex flex-col gap-5 flex-1 mb-1
                    xl:mb-20
                    lg:min-w-[500px] lg:mb-20
                ">
                    <CalculateInfoCableI className=""/>
                </div>
                {/* right side */}
                <div className="mb-2">
                    <CalcCableAmotorI />
                </div>
            </div>
            
            <div 
                className="
                grid grid-cols-1 gap-10
                xl:grid-cols-2
                lg:grid-cols-2
                md:grid-cols-1
                sm:grid-cols-1
                "
            >
                {/* left side */}
                <div className="
                    flex flex-col gap-5 flex-1 mb-1
                    xl:mb-20
                    lg:min-w-[500px] lg:mb-20
                ">
                    <CalculateInfoCableS className=""/>
                </div>
                {/* right side */}
                <div className="mb-2">
                    <CalcCableAmotorS />
                </div>
            </div>
            
            <div 
                className="
                grid grid-cols-1 gap-10
                xl:grid-cols-2
                lg:grid-cols-2
                md:grid-cols-1
                sm:grid-cols-1
                "
            >
                {/* left side */}
                <div className="
                    flex flex-col gap-5 flex-1 mb-1
                    xl:mb-20
                    lg:min-w-[500px] lg:mb-20
                ">
                    <CalculateInfoCableIpusk className=""/>
                </div>
                {/* right side */}
                <div className="mb-2">
                    <CalcCableAmotorIpusk />
                </div>
            </div>
            
            <div 
                className="
                grid grid-cols-1 gap-10
                xl:grid-cols-2
                lg:grid-cols-2
                md:grid-cols-1
                sm:grid-cols-1
                "
            >
                {/* left side */}
                <div className="
                    flex flex-col gap-5 flex-1 mb-1
                    xl:mb-20
                    lg:min-w-[500px] lg:mb-20
                ">
                    <CalculateCableInfoSeco className=""/>
                </div>
                {/* right side */}
                <div className="mb-2">
                    <CalcCableAmotorSeco />
                </div>
            </div>
        </>
    )
}