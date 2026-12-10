import {useState, useContext} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'
import './index.css'

const PAYMENT_METHODS = [
  {id: 'CARD', label: 'Card', disabled: true},
  {id: 'NET_BANKING', label: 'Net Banking', disabled: true},
  {id: 'UPI', label: 'UPI', disabled: true},
  {id: 'WALLET', label: 'Wallet', disabled: true},
  {id: 'COD', label: 'Cash on Delivery', disabled: false},
]

const PaymentPopup = () => {
  const {cartList} = useContext(CartContext)
  const [selectedMethod, setSelectedMethod] = useState('')
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)

  const totalItems = cartList.reduce(
    (acc, eachCartItem) => acc + eachCartItem.quantity,
    0,
  )
  const totalPrice = cartList.reduce(
    (acc, eachCartItem) => acc + eachCartItem.price * eachCartItem.quantity,
    0,
  )

  const handlePaymentChange = event => {
    setSelectedMethod(event.target.value)
    setIsOrderPlaced(false)
  }

  const handleConfirmOrder = () => {
    if (selectedMethod === 'COD') {
      setIsOrderPlaced(true)
    }
  }

  const handleClosePopup = () => {
    setSelectedMethod('')
    setIsOrderPlaced(false)
  }

  const isConfirmDisabled = selectedMethod !== 'COD'

  return (
    <div className="payment-popup-container">
      <Popup
        modal
        onClose={handleClosePopup}
        trigger={
          <button type="button" className="checkout-button">
            Checkout
          </button>
        }
      >
        {close => (
          <div className="payment-modal-content">
            <div className="payment-modal-header">
              <h1 className="payment-modal-title">Payment Summary</h1>
              <button
                type="button"
                className="close-modal-button"
                onClick={() => close()}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className="order-summary-box">
              <p className="summary-text">
                Number of items: <span>{totalItems}</span>
              </p>
              <p className="summary-text">
                Total price: <span>Rs {totalPrice}/-</span>
              </p>
            </div>

            <ul className="payment-options-list">
              {PAYMENT_METHODS.map(eachMethod => (
                <li key={eachMethod.id} className="payment-option-item">
                  <input
                    type="radio"
                    id={eachMethod.id}
                    name="paymentMethod"
                    value={eachMethod.id}
                    disabled={eachMethod.disabled}
                    checked={selectedMethod === eachMethod.id}
                    onChange={handlePaymentChange}
                    className="payment-radio"
                  />
                  <label
                    htmlFor={eachMethod.id}
                    className={`payment-label ${
                      eachMethod.disabled ? 'disabled-label' : ''
                    }`}
                  >
                    {eachMethod.label}
                  </label>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="confirm-order-button"
              disabled={isConfirmDisabled}
              onClick={handleConfirmOrder}
            >
              Confirm Order
            </button>

            {isOrderPlaced && (
              <p className="order-confirmation-message">
                Your order has been placed successfully
              </p>
            )}
          </div>
        )}
      </Popup>
    </div>
  )
}

export default PaymentPopup
