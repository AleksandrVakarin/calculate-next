import React from 'react';
import { WhiteBlock } from '../WhiteBlock';

interface Props {
  className?: string;
}

export const CalculateInfo: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title="1. Расчет фазного тока в сети 220 В" className={className}>
        <div className="w-full text-md xl:text-xl lg:text-lg
        ">
            <p>На данной странице представлен онлайн калькулятор для расчета тока из напряжения в однофазной сети

            Формула расчета тока в однофазной сети: <b>I = P/(U*cos φ)</b>
            <br />
            Где
            I – ток в Амперах;
            Р – мощность, кВт;
            U – фазное напряжение, согласно гост ГОСТ 32144-2013, принимается равным 220 вольт;
            cos φ – выбирается из паспорта оборудования или на основании СП 256.1325800.2016;
            </p>
            <br />
            <span>
            Значение <b>cosφ</b> принимается равным:
            от 0,95 до 1 - для бытовых электросетей
            от 0,75 до 0,85 - для промышленных электросетей
            </span>
        </div>
    </WhiteBlock>
  )
}