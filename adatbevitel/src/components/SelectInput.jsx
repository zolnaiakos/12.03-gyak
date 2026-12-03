import React, {useState}  from 'react';

export default function SelectInput (){
    const [kivalasztottvaros, setVaros] = useState("");
    const varosok = ["Budapest", "Debrecen", "Szeged"]

    return(
        <section>
            <h2>Legördülö menü</h2>
            <label htmlFor="varosSelect">Válasszon várost:</label>
            <select 
            name='varos' 
            id="varosSelect"
                value={kivalasztottvaros}
                onChange={(e) => setVaros(e.target.value)}
            >
                <option value="">-- Válasszon --</option>
                {varosok.map((varos)=> (
                    <option key={varos} value={varos}>
                        {varos}
                    </option>
                ))}
                </select>
                <p>Kiválaszott város: {kivalasztottvaros || "Nincs kiválasztva"}</p>
        </section>
    )
}