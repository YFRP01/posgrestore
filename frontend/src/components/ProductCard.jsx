import { Link } from 'react-router-dom'
import { EditIcon, TrashIcon } from 'lucide-react';
import React from 'react'
import { useProductStore } from '../store/useProductSTore';

const ProductCard = ({product}) => {
    const { deleteProduct } = useProductStore();    
  return (
    <div className='transition-shadow duration-300 shadow-xl card bg-base-100 hover:shadow-2xl'>
        {/* PRODUCT IMAGE */}

        <figure className='relative pt-[56.25%]'>
            <img src={product.image} alt={product.name} className='absolute top-0 left-0 object-cover w-full h-full' />
        </figure>

        <div className='card-body'>
            {/* PRODUCT INFO */}
            <h2 className='font-semibold card-title txt-lg'>{product.name}</h2>
            <p className='text-2xl font-bold text-primary'>${Number(product.price).toFixed(2)}</p>

            {/* CARD ACTIONS */}

            <div className='justify-end mt-4 card-actions'>
                <Link to={`/product/${product.id}`} className='btn btn-sm btn-info btn-outline'>
                    <EditIcon className='size-4'/>
                </Link>

                <button className='btn btn-sm btn-error btn-outline' onClick={() => deleteProduct(product?.id)}>
                    <TrashIcon className='size-4'/>
                </button>
            </div>
        </div>
      
    </div>
  )
}

export default ProductCard
