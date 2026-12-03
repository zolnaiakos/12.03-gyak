import { useState } from "react"

export default function CheckboxInput() {
    const[kedvenc, setKedvenc] = useState([])

    const handleKedvencChange = (e) =>{
        const {value, checked} = e.target; // az esemény célja checkbox, így az e.target a checkbox
        setKedvenc(prev => {
            console.log('Previous state:', prev)
            console.log('New value', value) //console log nem kötelező, de érdemes kitenni
            if (checked) {
                return [...prev, value];
            } else {
                return prev.filter(item => item !== value);
            }
        });
    };


    return(
        <section>
            <h2>Jelölőnégyzet</h2>
            <p>Kedvenc gyümölcs kiválasztása:</p>
            {["Alma","Banán", "Cseresznye", "Dinnye", "Málna"].map((gyumolcs) => (
                <label key={gyumolcs}>
                <input type="checkbox" 
                name="gyumolcs" 
                value={gyumolcs}
                checked = {kedvenc.includes(gyumolcs)}
                onChange={handleKedvencChange} />
                {gyumolcs}
            </label>
            ))}
        </section>
    )
}