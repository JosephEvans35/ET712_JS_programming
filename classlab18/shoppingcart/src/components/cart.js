import '../App.css';

const Cart = ({ cart, updateQuantity, removeFromCart, resetCart }) => {
    return (
        <div className='cartpage'>
            <h1 className='apptitle'>Joe's Shopping Cart</h1>
            <button
                type='button'
                className='resetbtn'
                onClick={resetCart}
                disabled={cart.length === 0}
            >
                Reset Cart
            </button>
            <section className='cardcontainer'>
                {cart.length === 0 && <p className='emptymsg quantity-text'>Your cart is empty.</p>}
                {cart.map((item) => (
                    <div key={item.id} className='cartitem'>
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <p className='cartitemname'>{item.name}</p>
                        <p className='cartitemprice'>Price: ${item.price}</p>
                        <div className='quantity-controls'>
                            <span className='quantity-label'>Quantity:</span>
                            <button
                                type='button'
                                className='quantitybtn'
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={item.quantity === 0}
                                aria-label={`Decrease ${item.name} quantity`}
                            >
                                Decrease
                            </button>
                            <span
                                key={item.quantity}
                                className={`quantity-value quantity-text ${
                                    item.quantity === 0 ? 'quantity-empty' :
                                    item.quantity >= 7 ? 'quantity-high' : 'quantity-normal'
                                }`}
                                aria-live='polite'
                            >
                                {item.quantity}
                            </span>
                            <button
                                type='button'
                                className='quantitybtn'
                                onClick={() => updateQuantity(item.id, 1)}
                                disabled={item.quantity === 9}
                                aria-label={`Increase ${item.name} quantity`}
                            >
                                Increase
                            </button>
                        </div>
                        <p className='cartitemtotal'>Total: ${ (item.price * item.quantity).toFixed(2) }</p>
                        <button onClick={() => removeFromCart(item.id)} className='removebtn'>Remove</button>
                    </div>
                ))}

                <p className='carttotal'>
                    Total: ${cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                </p>
            </section>
        </div> 
    );

};

export default Cart;