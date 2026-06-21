import React from 'react'

export default function Hero() {
  return (
    <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://overclockers.ru/st/legacy/blog/281867/260905_O.jpg)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Добро пожаловать в PC Market </h1>
      <p className="mb-5">
        тут вы можете купить пк для игры и для монтажа и для работы
      </p>
    </div>
  </div>
</div>
  )
}
