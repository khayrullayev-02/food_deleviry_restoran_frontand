"use client"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"
import { useCartStore } from "../../stores/cartStore"
import { orderAPI } from "../../api/endpoints"

const CartCheckout = () => {
  const { items, total, updateQuantity, removeItem, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: "",
    city: "",
    zipCode: "",
    instructions: "",
  })
  const [paymentMethod, setPaymentMethod] = useState("card")
  const navigate = useNavigate()

  const deliveryFee = 2.99
  const tax = total * 0.08
  const finalTotal = total + deliveryFee + tax - discount

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(itemId)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  const handleApplyPromo = () => {
    // Mock promo code logic
    if (promoCode.toLowerCase() === "neon20") {
      setDiscount(total * 0.2)
    } else if (promoCode.toLowerCase() === "first10") {
      setDiscount(10)
    } else {
      alert("Invalid promo code")
    }
  }

  const handleCheckout = async () => {
    if (items.length === 0) return

    setLoading(true)
    try {
      const orderData = {
        items: items.map((item) => ({
          menuItemId: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        restaurantId: items[0].restaurantId,
        deliveryAddress,
        paymentMethod,
        promoCode,
        total: finalTotal,
      }

      const order = await orderAPI.create(orderData)
      clearCart()
      navigate(`/orders/${order.id}`)
    } catch (error) {
      console.error("Checkout failed:", error)
      alert("Checkout failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="w-32 h-32 mx-auto mb-8 bg-cyber-dark rounded-full flex items-center justify-center border-2 border-neon-blue/30">
              <svg className="w-16 h-16 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-neon-blue neon-text mb-4">Your Cart is Empty</h2>
            <p className="text-gray-400 mb-8">Add some delicious items to get started!</p>
            <NeonButton onClick={() => navigate("/")} size="lg">
              Browse Restaurants
            </NeonButton>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-neon-blue neon-text mb-8 text-center"
          >
            Checkout
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Items */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Your Order</h2>
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-4 p-4 bg-cyber-black/50 rounded-xl"
                      >
                        <img
                          src={item.image || `/placeholder.svg?height=80&width=80&query=${item.name} food`}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{item.name}</h3>
                          <p className="text-gray-400 text-sm">{item.restaurantName}</p>
                          <p className="text-neon-blue font-bold">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-neon-purple/20 border border-neon-purple rounded-full 
                                     flex items-center justify-center text-neon-purple hover:bg-neon-purple/30"
                          >
                            -
                          </motion.button>
                          <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-neon-blue/20 border border-neon-blue rounded-full 
                                     flex items-center justify-center text-neon-blue hover:bg-neon-blue/30"
                          >
                            +
                          </motion.button>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeItem(item.id)}
                          className="text-red-400 hover:text-red-300 p-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </motion.button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Delivery Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={deliveryAddress.street}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                    className="col-span-2 px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                             text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                             focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={deliveryAddress.city}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
                    className="px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                             text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                             focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={deliveryAddress.zipCode}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, zipCode: e.target.value })}
                    className="px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                             text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                             focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                  />
                  <textarea
                    placeholder="Delivery Instructions (Optional)"
                    value={deliveryAddress.instructions}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, instructions: e.target.value })}
                    rows={3}
                    className="col-span-2 px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                             text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                             focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300 resize-none"
                  />
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-pink/30 rounded-2xl p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Payment Method</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {["card", "paypal", "cash"].map((method) => (
                    <motion.button
                      key={method}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPaymentMethod(method)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        paymentMethod === method
                          ? "border-neon-pink bg-neon-pink/20 text-neon-pink"
                          : "border-gray-600 bg-cyber-black/50 text-gray-300 hover:border-neon-pink/50"
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">
                          {method === "card" && "💳"}
                          {method === "paypal" && "🅿️"}
                          {method === "cash" && "💵"}
                        </div>
                        <span className="font-semibold capitalize">{method}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6 h-fit sticky top-24"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-3 bg-cyber-black/50 border border-neon-blue/30 rounded-lg 
                             text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none 
                             focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300"
                  />
                  <NeonButton onClick={handleApplyPromo} size="sm">
                    Apply
                  </NeonButton>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-neon-green">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-600 pt-3">
                  <div className="flex justify-between text-xl font-bold text-neon-blue">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <NeonButton
                onClick={handleCheckout}
                disabled={loading || !deliveryAddress.street || !deliveryAddress.city}
                className="w-full"
                size="lg"
              >
                {loading ? <LoadingSpinner size="sm" /> : `Place Order - $${finalTotal.toFixed(2)}`}
              </NeonButton>

              <p className="text-gray-400 text-sm text-center mt-4">
                By placing this order, you agree to our terms and conditions.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartCheckout
