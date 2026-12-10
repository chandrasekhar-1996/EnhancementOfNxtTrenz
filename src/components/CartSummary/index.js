import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'
import './index.css'

const CartSummary = () => {
  const {cartList} = useContext(CartContext)

  const totalItems = cartList.length
  const totalAmount = cartList.reduce(
    (acc, eachCartItem) => acc + eachCartItem.price * eachCartItem.quantity,
    0,
  )

  return (
    <div className='cart-summary-container'>
      <h1 className='order-total-heading'>
        Order Total:{' '}
        <span className='order-total-amount'>Rs {totalAmount}/-</span>
      </h1>
      <p className='cart-items-count'>{totalItems} Items in cart</p>
      <PaymentPopup />
    </div>
  )
}

export default CartSummary
