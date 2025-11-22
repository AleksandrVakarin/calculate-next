import React from 'react';
import { WhiteBlock } from '../WhiteBlock';

interface Props {
  className?: string;
}

export const CalculateInfoCableIpusk: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title="3. Учёт пускового тока двигателя." className={className}>
        <div className="w-full text-md xl:text-xl lg:text-lg
        ">
          <p>
            <b>Iпуск = k * Iном</b><br />
            где k — коэффициент пускового тока (обычно 5–7).<br />
            Точное значение коэффициента пускового тока указывается в технической документации на двигатель.
            Если документация отсутствует, используются ориентировочные значения:
            <img src="https://dailysupport.ru/Rules/rules-pictures/Kpusk.png" alt="Kpusk" />
          </p>
          <br />
          <p>
          <b>Механическая прочность:</b><br />
            минимальное сечение кабеля для силовых цепей должно быть 1,5 мм² для меди, 2,5 мм² для алюминия в условиях возможных механических воздействий.
          </p>
          {/* <img src="https://dailysupport.ru/Rules/rules-pictures/pue-table-1.3.4.png" alt="table-1.3.4" /> */}
        </div>
    </WhiteBlock>
  )
}