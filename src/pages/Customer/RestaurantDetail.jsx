"use client"
import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"
import { restaurantAPI } from "../../api/endpoints"
import { useCartStore } from "../../stores/cartStore"

const RestaurantDetail = () => {
  const { id } = useParams()
  const [restaurant, setRestaurant] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedItem, setSelectedItem] = useState(null)

  const { addItem } = useCartStore()

  useEffect(() => {
    fetchRestaurantData()
  }, [id])

  const fetchRestaurantData = async () => {
    try {
      const [restaurantData, menuData] = await Promise.all([restaurantAPI.getById(id), restaurantAPI.getMenu(id)])
      setRestaurant(restaurantData)
      setMenu(menuData.results || menuData)
    } catch (error) {
      console.error("Error fetching restaurant data:", error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ["all", ...new Set(menu.map((item) => item.category))]
  const filteredMenu = selectedCategory === "all" ? menu : menu.filter((item) => item.category === selectedCategory)

  const handleAddToCart = (item) => {
    addItem({
      ...item,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    })
    setSelectedItem(item)
    setTimeout(() => setSelectedItem(null), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="xl" />
        </div>
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-neon-blue mb-4">Restaurant Not Found</h2>
            <Link to="/">
              <NeonButton>Back to Home</NeonButton>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Restaurant Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative pt-20 pb-8 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={
              restaurant.coverImage ||
              `/placeholder.svg?height=400&width=1200&query=${restaurant.name} restaurant interior`
            }
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-black/90 via-cyber-black/70 to-cyber-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Restaurant Logo */}
            <motion.div
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex-shrink-0"
            >
              <div className="w-32 h-32 bg-cyber-dark border-2 border-neon-blue rounded-2xl overflow-hidden neon-glow">
                <img
                  src={restaurant.logo || `/placeholder.svg?height=128&width=128&query=${restaurant.name} logo`}
                  alt={`${restaurant.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Restaurant Info */}
            <div className="flex-1">
              <motion.h1
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl md:text-6xl font-bold text-neon-blue neon-text mb-4"
              >
                {restaurant.name}
              </motion.h1>

              <motion.p
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl text-gray-300 mb-6 max-w-2xl"
              >
                {restaurant.description}
              </motion.p>

              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap gap-6 text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="text-neon-purple">⭐</span>
                  <span className="text-white font-semibold">{restaurant.rating || "4.5"}</span>
                  <span className="text-gray-400">({restaurant.reviewCount || "150"} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-neon-blue">🕒</span>
                  <span className="text-white">{restaurant.deliveryTime || "25-35"} min</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-neon-pink">💰</span>
                  <span className="text-white">${restaurant.deliveryFee || "2.99"} delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-neon-green">📍</span>
                  <span className="text-white">{restaurant.distance || "1.2"} km away</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Menu Categories */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="py-8 bg-cyber-dark/50 sticky top-16 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-neon-blue text-cyber-black neon-glow"
                    : "bg-cyber-gray/50 text-gray-300 hover:bg-neon-blue/20 hover:text-neon-blue"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenu.map((item, index) => (
              <MenuItem
                key={item.id}
                item={item}
                index={index}
                onAddToCart={handleAddToCart}
                isSelected={selectedItem?.id === item.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Add to Cart Success Animation */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed bottom-8 right-8 z-50 bg-neon-green/20 border border-neon-green 
                     rounded-xl p-4 backdrop-blur-lg neon-glow"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-neon-green rounded-full flex items-center justify-center">
                <span className="text-cyber-black font-bold">✓</span>
              </div>
              <div>
                <p className="text-white font-semibold">Added to cart!</p>
                <p className="text-gray-300 text-sm">{selectedItem.name}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const MenuItem = ({ item, index, onAddToCart, isSelected }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{
        scale: 1.02,
        rotateY: 2,
        rotateX: 2,
      }}
      className={`group relative bg-cyber-dark/80 backdrop-blur-lg border rounded-2xl overflow-hidden 
               transition-all duration-500 transform-3d hover-3d ${
                 isSelected
                   ? "border-neon-green neon-glow scale-105"
                   : "border-neon-purple/20 hover:border-neon-purple/50"
               }`}
    >
      {/* Item Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image || `/placeholder.svg?height=200&width=300&query=${item.name} food`}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/80 to-transparent" />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-neon-blue/80 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-white font-bold">${item.price}</span>
        </div>

        {/* Popular Badge */}
        {item.isPopular && (
          <div className="absolute top-4 left-4 bg-neon-pink/80 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white text-sm font-semibold">🔥 Popular</span>
          </div>
        )}
      </div>

      {/* Item Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {item.isVegetarian && <span className="text-neon-green text-sm">🌱</span>}
            {item.isSpicy && <span className="text-neon-orange text-sm">🌶️</span>}
            <span className="text-gray-400 text-sm">{item.calories || "350"} cal</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-neon-purple">⭐</span>
            <span className="text-white text-sm">{item.rating || "4.3"}</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <NeonButton
            onClick={() => onAddToCart(item)}
            className="w-full"
            size="sm"
            variant={isSelected ? "accent" : "primary"}
          >
            {isSelected ? "Added! ✓" : "Add to Cart"}
          </NeonButton>
        </motion.div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 via-neon-blue/5 to-neon-pink/5 rounded-2xl" />
      </div>
    </motion.div>
  )
}

export default RestaurantDetail
