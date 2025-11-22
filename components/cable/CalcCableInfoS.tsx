import React from 'react';
import { WhiteBlock } from '../WhiteBlock';

interface Props {
  className?: string;
}

export const CalculateInfoCableS: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title="2. Определение сечения по допустимым потерям напряжения." className={className}>
        <div className="w-full text-md xl:text-xl lg:text-lg
        ">
          <p>
            Согласно ПУЭ, потери напряжения в кабеле не должны превышать 5% от номинального напряжения.<br />
            Формула:<br />
            <b>ΔU = (2 * Iном * L * cos(φ))/(γ * S)</b><br />
            из формулы выше выражается S:<br />
            <b>S = (2 * Iном * L * cos(φ)/(γ * ΔU))</b>
            <br />
            Допустимые потери напряжения (ΔU) пример расчета:
            <br />
            <b>ΔU = 5% × 380В = 19В</b>,
            <br />
            Удельная проводимость материала кабеля (для меди γ=57м/Ом*мм², для аллюминия γ=34м/Ом*мм²).
            <br />
            Полученное значение сечения округляется в большую сторону до ближайшего стандартного значения.
          </p>
          <br />
          {/* <img src="https://dailysupport.ru/Rules/rules-pictures/pue-table-1.3.4.png" alt="table-1.3.4" /> */}
        </div>
    </WhiteBlock>
  )
}