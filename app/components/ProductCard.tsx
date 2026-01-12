import AddToCart from "./AddToCart"

const ProductCard = () => {
  return (
    <div className='p-5 my-5 bg-sky-400 text-xl hover:bg-sky-600'>
      <button className="btn btn-secondary">Test</button>
      <AddToCart />
    </div>
  )
}

export default ProductCard
