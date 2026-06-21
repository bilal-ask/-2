import React from "react";
import { Link } from "react-router-dom";


function Card() {
  return (
    <div className="mt-20 grid grid-cols-4 justify-center px-10 gap-6 items-center">
      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img
            src="https://itline.kg/upload/resize_cache/iblock/5a6/500_500_140cd750bba9870f18aada2478b24840a/ud6es8qpnfsmltw9o8segmmxm3jazhtv.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">№4708 Игровой компьютер и для работы</h2>
          <p>
            Комплектации данного пк:Core i5-14400F 2.5/4.7GHz 10/16, Asus RTX 5060 8gb, Gigabyte B760M K V2 LGA1700, DDR4 32gb 3200MHz, SSD 1TB, Jungle Leopard TK1 240P A-RGB, Segotep 650Watt 80+, WJCoolman Dreamer 6F
          </p>
          <h2>Цена:102 600 сом</h2>
          <div className="card-actions justify-end">
            <Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
            
          </div>
        </div>
      </div>

      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img
            src="https://itline.kg/upload/resize_cache/iblock/dd6/500_500_140cd750bba9870f18aada2478b24840a/76aa9k4pn4ceffbt33hu35oxl71z0782.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">№4642 для игры и для работы</h2>
          <p>
            Комплектации данного пк:Core i5-12400F 6/12 2.5/4.4GHz, MSI Ventus RTX2060 6gb, MSI PRO H610M S, DDR4 16gb 3200MHz, M.2 NVME 512gb, S40 FRGB, Segotep 650Watt 80+, Thermaltake S240 3F A-RGB
          </p>
          <h2>Цена:60 800 сом</h2>
          <div className="card-actions justify-end">
            <Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
            
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img
            src="https://itline.kg/upload/resize_cache/iblock/dc6/500_500_140cd750bba9870f18aada2478b24840a/xbf9htykqfzxjstl1kgju0tp2r7jpqk6.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">№4646 для монтажа,для дизайна,игровой</h2>
          <p>
            Комплектации данного пк:Ryzen 5 7500F 3.7/5.0GHz 6/12, RTX 3070 8GB, Gigabyte B650M H AM5, DDR5 XPG 32GB 6000MHz, M.2 NVMe 512GB, Deepcool AG400 A-RGB, Thermaltake 650Watt 80+, Panda 4FA-RGB
          </p>
          <h2>Цена:100 000 сом</h2>
          <div className="card-actions justify-end">
            <Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
          </div>
        </div>
      </div>
      
      <div className="card bg-base-100  shadow-sm">
  <figure>
    <img
      src="https://itline.kg/upload/resize_cache/iblock/0ee/500_500_140cd750bba9870f18aada2478b24840a/m0seesiyui2ylsuu72aei4h5sqtwh3of.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">№4679 Игровой, Работа</h2>
    <p>Комплектации данного пк:Core i5-12400F 2.5/4.4GHz 6/12, iGAME RTX 3060 12gb, MSI H610M-S LGA1700, DDR4 16gb 3200MHz, M.2 NVME 512gb, Darkflash F4 PRO A-RGB, Jungle Leopard 600Watt 80+, WJCoolman Mini 3F A-RGB</p>
    <h2>Цена:70 400 сом</h2>
    <div className="card-actions justify-end">
      <Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
      
    </div>
  </div>
</div>

  <div className="card bg-base-100  shadow-sm">
  <figure>
    <img
      src="https://itline.kg/upload/resize_cache/iblock/be4/500_500_140cd750bba9870f18aada2478b24840a/7w336mbs1auvnd273i1ptvn5ho1966u1.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">№4703 Игровой, Монтаж</h2>
    <p>Комплектации данного пк:Core i5-14400F 2.5/4.7GHz 10/16, Gigabyte Eagle RTX 3060 12gb, Gigabyte B760M K V2 LGA1700, DDR4 16gb 3200MHz, M.2 NVME 512gb, HDD: 500gb, Deepcool AG400 V5 A-RGB, Segotep 650Watt 80+, WJCoolman Mini 3F A-RGB</p>
    <h2>Цена:77 600 сом</h2>
    <div className="card-actions justify-end">
<Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
    </div>
  </div>
</div>

<div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="https://itline.kg/upload/resize_cache/iblock/afc/500_500_140cd750bba9870f18aada2478b24840a/03f0vw3g2f5u9zj8ii5ntxujkuqfgtx3.png"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">№4700 </h2>
    <p>Комплектации данного пк:Ryzen 5 9600X 6/12 GHz, Gigabyte ICE RTX 5070 12gb, Asus B850 Max Gaming WiFi, DDR5 XPG 32gb 6000MHz, M.2 NVME Kingston NV3 1TB 6000/5000mb, Deepcool LQ240 A-RGB, Segotep 850Watt 80+ Gold, NZXT H5 Elite 3F A-RGB</p>
    <h2>Цена:173 700 сом</h2>
    <div className="card-actions justify-end">
      <Link to="/Chelout" className="btn btn-primary">оформить заказ</Link>
    </div>
  </div>
</div>





</div>
 
  
  );
}

export default Card;
