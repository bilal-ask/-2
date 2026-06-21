import React from 'react'

function Chelout() {
  return ( 
  <form className="fieldset mx-auto my-10 bg-base-200 border-base-300 rounded-box w-xs border p-4">
    <h2>Оформления заказа</h2>
  <fieldset className="fieldset">
    <label className="label">Электронная почта</label>
    <input type="email" className="input validator" placeholder="Электронная почта " required />
    <p className="validator-hint hidden">Required</p>
  </fieldset>

  <input type="text" className="input validator" required placeholder="Ваша имя фамилия и отчество" 
  pattern="[A-Za-z][A-Za-z0-9\-]*" minLength="3" maxLength="30" title="Only letters, numbers or dash" />
<p className="validator-hint">
   Длина имени должна составлять от 3 до 30 символов.
  <br/>содержащий только буквы
</p>

<input type="tel" className="input validator tabular-nums" required placeholder="Ваш номер телефона" 
  pattern="[0-12]*" minLength="13" maxLength="13" title="" />                     
<p className="validator-hint">Должно состоять из 13 цифр.</p>

  <button className="btn btn-neutral mt-4" type="submit">заказать</button>
</form>
  )
}

export default Chelout