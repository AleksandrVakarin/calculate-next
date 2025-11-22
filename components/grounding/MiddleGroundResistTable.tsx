"use client"
import { useState } from 'react';

export const MiddleGroundResistTable = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const soilData = [
        { id: 1, type: 'Базальт', resistance: 5000 },
        { id: 2, type: 'Валунно-галечные отложения влажные', resistance: 1000 },
        { id: 3, type: 'Валунно-галечные отложения с песчаным заполнением', resistance: 3000 },
        { id: 4, type: 'Выветренный песчаник, известняк', resistance: 400 },
        { id: 5, type: 'Галечник водоносный', resistance: 1000 },
        { id: 6, type: 'Галечник, гравий сухой', resistance: 5000 },
        { id: 7, type: 'Глина', resistance: 50 },
        { id: 8, type: 'Глина влажная', resistance: 50 },
        { id: 9, type: 'Глина с примесью щебня, известняка', resistance: 150 },
        { id: 10, type: 'Глина с примесью песка', resistance: 150 },
        { id: 11, type: 'Гранит', resistance: 5400 },
        { id: 12, type: 'Гранитное основание', resistance: 22500 },
        { id: 13, type: 'Доломит', resistance: 500 },
        { id: 14, type: 'Дресва', resistance: 5500 },
        { id: 15, type: 'Известняк плотный', resistance: 65 },
        { id: 16, type: 'Мергель', resistance: 50 },
        { id: 17, type: 'Песок влажный', resistance: 600 },
        { id: 18, type: 'Песок водоносный', resistance: 150 },
        { id: 19, type: 'Песок с агрессивными водами', resistance: 70 },
        { id: 20, type: 'Песок сухой', resistance: 1000 },
        { id: 21, type: 'Песок сухой сыпучий', resistance: 15000 },
        { id: 22, type: 'Разрушенные скальные породы', resistance: 1000 },
        { id: 23, type: 'Скальные породы (невыветренные)', resistance: 5000 },
        { id: 24, type: 'Сланец глинистый', resistance: 550 },
        { id: 25, type: 'Суглинок', resistance: 100 },
        { id: 26, type: 'Супесь', resistance: 300 },
        { id: 27, type: 'Супесь влажная', resistance: 150 },
        { id: 28, type: 'Торф', resistance: 20 },
        { id: 29, type: 'Щебень мокрый', resistance: 3000 },
        { id: 30, type: 'Щебень сухой', resistance: 5000 }
    ];

    return (
        <section className="w-full max-w-4xl mx-auto my-6">
            {/* Заголовок-кнопка */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out flex items-center justify-between group cursor-pointer"
            >
                <span className="text-lg">Усредненные значения удельных сопротивлений основных типов грунтов</span>
                <svg 
                    className={`w-5 h-5 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Раскрывающаяся таблица */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
            }`}>
                <div className="border-2 border-yellow-400 rounded-b-lg shadow-lg mt-1 bg-black">
                    <div className="max-h-[500px] overflow-y-auto">
                        <table className="w-full text-sm">
                            <thead className="sticky top-0 bg-yellow-400 text-black">
                                <tr>
                                    <th className="py-3 px-4 text-left font-bold border-r border-yellow-600">№ п/п</th>
                                    <th className="py-3 px-4 text-left font-bold border-r border-yellow-600">Тип грунта</th>
                                    <th className="py-3 px-4 text-left font-bold">Удельное сопротивление грунта, Ом·м*</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {soilData.map((item, index) => (
                                    <tr 
                                        key={item.id}
                                        className={`transition-colors duration-200 hover:bg-yellow-900 ${
                                            index % 2 === 0 ? 'bg-gray-900' : 'bg-black'
                                        }`}
                                    >
                                        <td className="py-3 px-4 border-r border-gray-700 text-yellow-300 font-medium">
                                            {item.id}
                                        </td>
                                        <td className="py-3 px-4 border-r border-gray-700 text-white">
                                            {item.type}
                                        </td>
                                        <td className="py-3 px-4 text-yellow-300 font-medium">
                                            {item.resistance.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="bg-yellow-400 text-black py-2 px-4 text-xs border-t border-yellow-600">
                        * - Усредненные значения. Фактическое сопротивление может варьироваться в зависимости от влажности и состава грунта.
                    </div>
                </div>
            </div>
        </section>
    );
}