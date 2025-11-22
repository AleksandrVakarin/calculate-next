// 'use client'
// import React, { useState } from "react"
// import { CalcInput } from "../calculate/CalcInput"
// import { CalcButton } from "../calculate/CalcButton"
// import { WhiteBlock } from "../WhiteBlock";
// import { Skeleton } from "../ui/Skeleton";

// // Таблица ПУЭ для медных кабелей (пример)
// const pueTable = [
//     { section: 1.5, current: 19 },
//     { section: 2.5, current: 27 },
//     { section: 4, current: 38 },
//     { section: 6, current: 50 },
//     { section: 10, current: 70 },
//     { section: 16, current: 90 },
//     { section: 25, current: 115 },
//     { section: 35, current: 140 },
//     { section: 50, current: 175 },
//     { section: 70, current: 215 },
//     { section: 95, current: 260 },
//     { section: 120, current: 300 },
// ];

// interface Props {
//     loading?: boolean
//     className?: string
// }

// export const Experemental: React.FC<Props> = ({ loading, className }) => {
//     const [nominalCurrent, setNominalCurrent] = useState(''); // Iном (номинальный ток)
//     const [length, setLength] = useState(''); // L (длина кабеля)
//     const [powerFactor, setPowerFactor] = useState(''); // cos φ (коэффициент мощности)
//     const [conductivity, setConductivity] = useState('57'); // γ (удельная проводимость, по умолчанию для меди)
//     const [delta, setDelta] = useState('3'); // Δ, % (потери напряжения в процентах)
//     const [voltage, setVoltage] = useState(''); // U (напряжение)
//     const [efficiency, setEfficiency] = useState(''); // η (КПД двигателя)

//     const [result, setResult] = useState(''); // Результат (сечение кабеля)
//     const [selectedSection, setSelectedSection] = useState(''); // Выбранное сечение из таблицы ПУЭ
//     const [error, setError] = useState(''); // Ошибка

//     const calculateCableSection = () => {
//         // Проверка на пустые значения
//         if (
//             nominalCurrent.trim() === '' ||
//             length.trim() === '' ||
//             powerFactor.trim() === '' ||
//             conductivity.trim() === '' ||
//             delta.trim() === '' ||
//             voltage.trim() === '' ||
//             efficiency.trim() === ''
//         ) {
//             setError('Пожалуйста, заполните все поля.');
//             setResult('');
//             return;
//         }

//         // Преобразуем введенные значения в числа
//         const nominalCurrentNumeric = parseFloat(nominalCurrent.replace(/,/g, '.'));
//         const lengthNumeric = parseFloat(length.replace(/,/g, '.'));
//         const powerFactorNumeric = parseFloat(powerFactor.replace(/,/g, '.'));
//         const conductivityNumeric = parseFloat(conductivity.replace(/,/g, '.'));
//         const deltaNumeric = parseFloat(delta.replace(/,/g, '.'));
//         const voltageNumeric = parseFloat(voltage.replace(/,/g, '.'));
//         const efficiencyNumeric = parseFloat(efficiency.replace(/,/g, '.'));

//         // Проверка корректности введенных данных
//         if (
//             !isNaN(nominalCurrentNumeric) &&
//             !isNaN(lengthNumeric) &&
//             !isNaN(powerFactorNumeric) &&
//             !isNaN(conductivityNumeric) &&
//             !isNaN(deltaNumeric) &&
//             !isNaN(voltageNumeric) &&
//             !isNaN(efficiencyNumeric)
//         ) {
//             // Рассчитываем сечение кабеля (S)
//             const deltaU = (deltaNumeric * voltageNumeric) / 100; // ΔU в вольтах
//             const cableSection = (2 * nominalCurrentNumeric * lengthNumeric * powerFactorNumeric) / (conductivityNumeric * deltaU);

//             // Форматируем результат
//             const resultValue = `${cableSection.toFixed(2)} мм²`;
//             setResult(resultValue);
//             setError('');

//             // Выбор сечения из таблицы ПУЭ
//             const selected = selectCableSection(cableSection);
//             setSelectedSection(selected ? `${selected} мм²` : 'Нет подходящего сечения');
//         } else {
//             setError('Пожалуйста, введите корректные данные.');
//             setResult('');
//             setSelectedSection('');
//         }
//     };

//     // Функция для выбора сечения из таблицы ПУЭ
//     const selectCableSection = (calculatedSection: number) => {
//         const selected = pueTable.find((item) => item.section >= calculatedSection);
//         return selected ? selected.section : null;
//     };

//     return (
//         <>
//             <WhiteBlock className={`top-2 text-md px-1 xl:sticky xl:top-4 xl:w-[450px] xl:text-xl lg:sticky lg:top-4 lg:w-[450px] lg:text-lg md:relative md:w-full md:text-md ${className || ''}`}>
//                 <h1>Расчёт сечения кабеля S</h1>
//                 <br />
//                 <CalcInput
//                     lable="Номинальный ток (Iном), А:"
//                     value={nominalCurrent}
//                     onChange={(e) => setNominalCurrent(e.target.value)}
//                     name={"nominalCurrent"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="Длина кабеля (L), м:"
//                     value={length}
//                     onChange={(e) => setLength(e.target.value)}
//                     name={"length"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="Коэффициент мощности (cos φ):"
//                     value={powerFactor}
//                     onChange={(e) => setPowerFactor(e.target.value)}
//                     name={"powerFactor"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="Удельная проводимость (γ):"
//                     value={conductivity}
//                     onChange={(e) => setConductivity(e.target.value)}
//                     name={"conductivity"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="Δ, %:"
//                     value={delta}
//                     onChange={(e) => setDelta(e.target.value)}
//                     name={"delta"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="Напряжение U, В:"
//                     value={voltage}
//                     onChange={(e) => setVoltage(e.target.value)}
//                     name={"voltage"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <CalcInput
//                     lable="КПД двигателя (η), %:"
//                     value={efficiency}
//                     onChange={(e) => setEfficiency(e.target.value)}
//                     name={"efficiency"}
//                     className="h-10 text-md mb-5"
//                 />
//                 <br />
//                 <section>
//                     Сечение кабеля по допустимым потерям напряжения
//                     <br />
//                     <p className="flex flex-col gap-1">
//                         <span className="text-xl">Результат:</span>
//                         {loading ? (
//                             <Skeleton className="h-11 w-48" />
//                         ) : (
//                             <>
//                                 <span className="h-11 text-[34px] font-extrabold mb-2">{result}</span>
//                                 {error && <span className="text-red-500">{error}</span>}
//                             </>
//                         )}
//                     </p>
//                 </section>
//                 <section>
//                     Выбранное сечение кабеля по ПУЭ
//                     <br />
//                     <p className="flex flex-col gap-1">
//                         <span className="text-xl">Сечение:</span>
//                         {loading ? (
//                             <Skeleton className="h-11 w-48" />
//                         ) : (
//                             <>
//                                 <span className="h-11 text-[34px] font-extrabold mb-2">{selectedSection}</span>
//                             </>
//                         )}
//                     </p>
//                 </section>
//                 <div className="flex justify-between">
//                     <CalcButton onClick={calculateCableSection} title="Рассчет" />
//                     <CalcButton className="" title="Отчет" />
//                     <CalcButton className="" title="Выбор сечения" />
//                 </div>
//             </WhiteBlock>
//         </>
//     );
// };