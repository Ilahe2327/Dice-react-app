import React, { useEffect, useState } from 'react'

function Dice() {
    const [number, setNumber] = useState(1)
    const [number2, setNumber2] = useState(1)
    const handleChange = () => {
        let num = Math.floor(Math.random() * 6) + 1
        setNumber(num)
    }
    const handleChange2=()=>{
        let num2 = Math.floor(Math.random() * 6) + 1
        setNumber2(num2)
    }
    // const handleChangeTwoZer=()=>{
    //     handleChange()
    //     handleChange2()
    // }
    useEffect(()=>{
        const handleChangeTwoZer=()=>{
        handleChange()
        handleChange2()
     }
     window.addEventListener('click' , handleChangeTwoZer)
     return()=> window.removeEventListener('click' , handleChangeTwoZer)
    },[])


    const diceMap = {
        1: [4],
        2: [2, 6],
        3: [2, 4, 6],
        4: [1, 2, 6, 7],
        5: [1, 2, 4, 6, 7],
        6: [1, 2, 3, 5, 6, 7]
    }
    const positions = [1, 2, 3, 4, 5, 6, 7]
   
    return (
         <div className='container'  >
            <div className='firstZer' onClick={e=>{ handleChange() ; e.stopPropagation()}}>
                <div className='dice'>
                {
                    positions.map(pos=>(
                    <div key={pos} className={`dot pos${pos} ${diceMap[number].includes(pos) ? 'visible' : ''}`}></div>
                    ))
                }
                </div>
            </div>
             <div className='secondZer' onClick={e => { handleChange2(); e.stopPropagation(); }}>
                <div className='dice'>
                {
                    positions.map(pos=>(
                    <div key={pos} className={`dot pos${pos} ${diceMap[number2].includes(pos) ? 'visible' : ''}`}></div>
                    ))
                }
                </div>
            </div>
        </div>
    )
}

export default Dice