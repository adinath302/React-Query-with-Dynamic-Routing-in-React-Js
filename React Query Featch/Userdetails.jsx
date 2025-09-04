import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import anime from '../../assets/anime.gif'

const Userdetails = () => {
    const { userId } = useParams();
    const [product, setproduct] = useState(null);

    useEffect(() => {
        const fetchproduct = async () => {
            try {
                const responce = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
                const data = await responce.json();
                setproduct(data);
            }
            catch (error) {
                console.log(`Error fetching product` + "error");
            }
        }
        fetchproduct();
    }, [userId]);

    console.log(product);

    if (!product) {
        return (
            <img src={anime} alt="anime" />
        )
    }

    return (
        <div className='flex items-center justify-center'>
            {
                product &&
                <div key={product.id}>
                    <h1>User details</h1>
                    <div>Username - {product.username}</div>
                    <div> name -{product.name}</div>
                    <div>City -{product.address?.city}</div>
                    <div>street -{product.address?.street}</div>
                    <div>zipcode -{product.address?.zipcode}</div>
                </div>
            }
        </div>
    )
}

export default Userdetails