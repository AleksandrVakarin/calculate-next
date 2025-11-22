import React from 'react';
import { WhiteBlock } from '../WhiteBlock';

interface Props {
  className?: string;
}

export const CalculateCableInfoSeco: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title="4. Определение экономически целесообразного сечения." className={className}>
        <div className="w-full text-md xl:text-xl lg:text-lg
        ">
          <p>
            Определение экономически целесообразного сечения: <br />
            <b>S = Iном/jэк</b> <br />
            Где jэк — экономическая плотность тока (А/мм²), зависящая от материала кабеля и числа часов использования мощности (ПУЭ, глава 1.3, таблица 1.3.36).
          </p>
          <img src="https://dailysupport.ru/Rules/rules-pictures/pue-table-1.3.36.png" alt="table-1.3.36" />
        </div>
    </WhiteBlock>
  )
}