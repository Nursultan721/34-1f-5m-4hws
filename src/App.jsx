import React, { useEffect } from 'react';

export default function App() {
    let a = 0
    const [num, setNum] = React.useState(0); //useState это хук где принимает массив двуз значений первое это составяние второе это функция чтобы изменить сосотояние
    const [data, setData] = React.useState([]);
    const [img, setImg] = React.useState(null);
    const handlerMinus = () => {
        if (num > 0){

            a = a - 1
            setNum(num - 1) //функция которая изменяет состояние
        }
    }

    const handlerPlus = () => {
            if (num < 15){
            
                a = a + 1
                setNum(num + 1) //функция которая изменяет состояние
                // console.log(num + 1);
        }
        
    }
    const handlerClear = () => {
        setNum(0)
    }
    const handlerPlus5 = () => {
        if (num < 11){
        
            a = a + 5
            setNum(num + 5) //функция которая изменяет состояние
            // console.log(num + 1);
    }
}
    const handlerMinus5 = () => {
        if (num > 4){
            a = a - 5
            setNum(num - 5)
        }
    }

useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((resolve) => resolve.json())
    .then((data) => setData(data))
    .catch((er) => console.log(er)
    )
}, [])

    const getImg = (event) => {
        const file = event.target.files[0];
        if(file) {
            setImg(URL.createObjectURL(file));
        }
        

    }




  return (
    <div>
        <h1>Переменная</h1>
        <h2>
            {num}
        </h2>
        <button onClick={handlerPlus}>Plus</button>
        <button onClick={handlerMinus}>Minus</button>
        <button onClick={handlerClear}>Clear</button>
        <button onClick={handlerPlus5}>+5</button>
        <button onClick={handlerMinus5}>-5</button>

    <input type="file" accept='image/*' onChange={getImg}/>

    {
        data && 
        data.map(user => (
            <div key={user.id}>
                <h1>{user.name}</h1>
            </div>
        ))
    }
{
    img && (
    <img src={img} alt="" />
    )
}


    </div>
  )
}
