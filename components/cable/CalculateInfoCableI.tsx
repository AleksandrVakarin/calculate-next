import React from 'react';
import Link from 'next/link';
import { WhiteBlock } from '../WhiteBlock';

interface Props {
  className?: string;
}

export const CalculateInfoCableI: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title="1. Расчет номинального тока двигателя 380В и выше." className={className}>
        <div className="w-full text-md xl:text-xl lg:text-lg
        ">
          <p>На данной странице представлен онлайн калькулятор для расчета сечения кабеля для асинхронного двигателя. <br />

            Номинальный ток двигателя Iном указывается на шильдике двигателя или рассчитывается по формуле: <b>Iном = Pном/(√3*Uном*cos(φ)*η)</b>
            <br />
            Где
            Pном — номинальная мощность двигателя (кВт),
            Uном — номинальное напряжение сети (В),
            cos(φ) — коэффициент мощности двигателя,
            η — КПД двигателя.
          </p>
          <br />
          <p>
            cos(φ) — коэффициент мощности двигателя, η — КПД двигателя указывается на шильдике двигателя или в документации на двигатель.
            <br />
            Современные асинхронные электродвигатели имеют номинальный КПД (заявленные производителем) 0,75 - 0,95.
          </p>
          <br />
          Примеры значений cos (φ) для разных двигателей:
          <br />
          <img src="https://dailysupport.ru/Rules/rules-pictures/cosf.png" alt="cos(f)" />
          <p>
            По рассчитанному току выбирается сечение кабеля из таблиц ПУЭ, глава 1.3.
            Учитываются условия прокладки (в воздухе, в земле, в трубах) и тип изоляции кабеля (ПВХ, XLPE и т.д.).
          </p>
          <br />
          <Link href={'/PUE'} target='blanc' className='bg-primary text-white p-1 rounded'>ПУЭ-6,7</Link>
        </div>
    </WhiteBlock>
  )
}