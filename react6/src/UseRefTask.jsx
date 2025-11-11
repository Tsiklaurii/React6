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

    const nameRestrictions = (e) => {
        let val = e.target.value.replace(/[^A-Za-z\s]/g, '');
        val = val.substring(0, 30);
        e.target.value = val;
    };

    const numberRestrictions = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 16);
        val = val.match(/.{1,4}/g)?.join(' ') || '';
        e.target.value = val;
    };

    const cvcRestrictions = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 3);
        e.target.value = val;
    }

    const monthRestrictions = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 2);
        e.target.value = val;
    }

    const yearRestrictions = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 2);
        e.target.value = val;
    }

    return (
        <div className='form'>
            <h2>Card Info</h2>
            <input type="text" name="name" placeholder="name" defaultValue={initialData.name} onChange={(e) => {
                nameRestrictions(e); handleChange(e);
            }} />
            <input type="text" name="number" placeholder="number" defaultValue={initialData.number} onChange={(e) => {
                numberRestrictions(e); handleChange(e);
            }} />
            <input type="text" name="cvc" placeholder="cvc" defaultValue={initialData.cvc} onChange={(e) => {
                cvcRestrictions(e); handleChange(e);
            }} />
            <input type="text" name="mm" placeholder="mm" defaultValue={initialData.mm} onChange={(e) => {
                monthRestrictions(e); handleChange(e);
            }} />
            <input type="text" name="yy" placeholder="yy" defaultValue={initialData.yy} onChange={(e) => {
                yearRestrictions(e); handleChange(e);
            }} />
        </div>
    )
}

export default UseRefTask