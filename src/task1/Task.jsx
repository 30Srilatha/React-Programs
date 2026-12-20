import React, { useState } from "react";

export default function Products() {

    let [products, setProducts] = useState([]);

    async function clickButton(category) {

        let data1 = await fetch("https://fakestoreapi.com/products");
        let res1 = await data1.json();

        let filtered = [];

        for (let j = 0; j < res1.length; j++) {

            if (res1[j].category === category) {
                filtered.push(res1[j]);
            }

        }

        setProducts(filtered);
    }

    return (
        <div>
            {/* <button onClick={() => clickButton("electronics")}>
                Electronics
            </button>

            <button onClick={() => clickButton("jewelery")}>
                Jewelery
            </button>

            <button onClick={() => clickButton("men's clothing")}>
                Men's Clothing
            </button>

            <button onClick={() => clickButton("women's clothing")}>
                Women's Clothing
            </button> */}

            <select>
                <options>mens ware</options>
                <options>womens ware</options>
                <options>jewellery</options>
            </select>

            <div id="box">
                {products.map((item, index) => (
                    <div className="card" key={index}>
                        <img src={item.image} alt="" width="100" />

                        <p>CATEGORY : {item.category}</p>
                        <p>PRICE : {item.price}</p>
                        <p>RATING : {item.rating.rate}</p>

                        <button className="button">
                            ADD TO CART
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}