import React from 'react'
import data from "../restApi.json";

const Menu = () => {
    return (
        <section className='menu' id='menu'>
            <div className='container'>
                <div className='heading_section'>
                    <h1 className='heading'>POPULAR DISHES</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum autem voluptatem a incidunt. Minima reiciendis magni cumque obcaecati officiis atque?</p>
                </div>
                <div className='dishes_container'>
                    {data.data[0].dishes.map((element) => {
                        return (
                            <div className='card' key={element.id}>
                                <img src={element.image} alt={element.title}/>
                                <h3>{element.title}</h3>
                                <button>{element.category}</button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Menu;