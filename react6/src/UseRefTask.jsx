import React, { useRef } from 'react'

const UseRefTask = () => {
    const initialData = JSON.parse(localStorage.getItem("cardData")) || {
        name: "",
        number: "",
        cvc: "",
        mm: "",
        yy: ""
    };

    const cardRef = useRef(initialData);

    const handleChange = (e) => {
        const { name, value } = e.target;
        cardRef.current[name] = value;
        localStorage.setItem("cardData", JSON.stringify(cardRef.current));
    };

    return (
        <div className='form'>
            <input type="text" name="name" placeholder="name" defaultValue={initialData.name} onChange={handleChange} />
            <input type="text" name="number" placeholder="number" defaultValue={initialData.number} onChange={handleChange} />
            <input type="text" name="cvc" placeholder="cvc" defaultValue={initialData.cvc} onChange={handleChange} />
            <input type="text" name="mm" placeholder="mm" defaultValue={initialData.mm} onChange={handleChange} />
            <input type="text" name="yy" placeholder="yy" defaultValue={initialData.yy} onChange={handleChange} />
        </div>
    )
}

export default UseRefTask