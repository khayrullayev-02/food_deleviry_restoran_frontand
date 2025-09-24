"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "appetizers", "mains", "desserts", "beverages"]

  useEffect(() => {
    fetchMenuItems()
  }, [])

  const fetchMenuItems = async () => {
    // Mock data - replace with actual API call
    setTimeout(() => {
      setMenuItems([
        {
          id: 1,
          name: "Neon Burger",
          description: "Glowing beef patty with cyber sauce",
          price: 15.99,
          category: "mains",
          image: null,
          isAvailable: true,
          isPopular: true,
        },
        {
          id: 2,
          name: "Digital Pizza",
          description: "Holographic toppings on quantum crust",
          price: 18.5,
          category: "mains",
          image: null,
          isAvailable: true,
          isPopular: false,
        },
        {
          id: 3,
          name: "Cyber Fries",
          description: "Electric blue seasoning",
          price: 8.99,
          category: "appetizers",
          image: null,
          isAvailable: false,
          isPopular: true,
        },
      ])
      setLoading(false)
    }, 1000)
  }

  const filteredItems =
    selectedCategory === "all" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const handleAddItem = (newItem) => {
    const item = {
      ...newItem,
      id: Date.now(),
      isAvailable: true,
      isPopular: false,
    }
    setMenuItems([...menuItems, item])
    setShowAddModal(false)
  }

  const handleEditItem = (updatedItem) => {
    setMenuItems(menuItems.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
    setEditingItem(null)
  }

  const handleDeleteItem = (id) => {
    setMenuItems(menuItems.filter((item) => item.id !== id))
  }

  const toggleAvailability = (id) => {
    setMenuItems(menuItems.map((item) => (item.id === id ? { ...item, isAvailable: !item.isAvailable } : item)))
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
          >
            <div>
              <h1 className="text-4xl font-bold text-neon-purple neon-text mb-2">Menu Management</h1>
              <p className="text-gray-400">Manage your restaurant's digital menu</p>
            </div>

            <NeonButton onClick={() => setShowAddModal(true)} size="lg" variant="secondary">
              Add New Item
            </NeonButton>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 mb-8 overflow-x-auto pb-2"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-neon-purple text-white neon-glow"
                    : "bg-cyber-gray/50 text-gray-300 hover:bg-neon-purple/20 hover:text-neon-purple"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  index={index}
                  onEdit={setEditingItem}
                  onDelete={handleDeleteItem}
                  onToggleAvailability={toggleAvailability}
                />
              ))}
            </AnimatePresence>
          </div>

          {filteredItems.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <p className="text-xl text-gray-400">No items found in this category.</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {(showAddModal || editingItem) && (
          <MenuItemModal
            item={editingItem}
            onSave={editingItem ? handleEditItem : handleAddItem}
            onClose={() => {
              setShowAddModal(false)
              setEditingItem(null)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

const MenuItem = ({ item, index, onEdit, onDelete, onToggleAvailability }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{
        scale: 1.02,
        rotateY: 2,
        rotateX: 2,
      }}
      className={`group relative bg-cyber-dark/80 backdrop-blur-lg border rounded-2xl overflow-hidden 
               transition-all duration-500 transform-3d hover-3d ${
                 item.isAvailable
                   ? "border-neon-purple/30 hover:border-neon-purple/50"
                   : "border-gray-600/30 opacity-60"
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

        {/* Status Badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          {item.isPopular && (
            <div className="bg-neon-pink/80 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-white text-sm font-semibold">🔥 Popular</span>
            </div>
          )}
          <div
            className={`backdrop-blur-sm rounded-full px-3 py-1 ${
              item.isAvailable ? "bg-neon-green/80" : "bg-red-500/80"
            }`}
          >
            <span className="text-white text-sm font-semibold">{item.isAvailable ? "Available" : "Unavailable"}</span>
          </div>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 right-4 bg-neon-blue/80 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-white font-bold">${item.price}</span>
        </div>
      </div>

      {/* Item Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-neon-purple font-semibold capitalize">{item.category}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(item)}
            className="flex-1 px-4 py-2 bg-neon-blue/20 border border-neon-blue/50 rounded-lg 
                     text-neon-blue hover:bg-neon-blue/30 transition-all duration-300"
          >
            Edit
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggleAvailability(item.id)}
            className={`flex-1 px-4 py-2 border rounded-lg transition-all duration-300 ${
              item.isAvailable
                ? "bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30"
                : "bg-neon-green/20 border-neon-green/50 text-neon-green hover:bg-neon-green/30"
            }`}
          >
            {item.isAvailable ? "Disable" : "Enable"}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(item.id)}
            className="px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg 
                     text-red-400 hover:bg-red-500/30 transition-all duration-300"
          >
            🗑️
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

const MenuItemModal = ({ item, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: item?.name || "",
    description: item?.description || "",
    price: item?.price || "",
    category: item?.category || "mains",
    image: item?.image || "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...item,
      ...formData,
      price: Number.parseFloat(formData.price),
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-cyber-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, rotateX: -15 }}
        animate={{ scale: 1, rotateX: 0 }}
        exit={{ scale: 0.8, rotateX: -15 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-cyber-dark border border-neon-purple/50 rounded-2xl p-8 max-w-md w-full neon-border"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">
          {item ? "Edit Menu Item" : "Add New Item"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                       text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                       focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              placeholder="Item name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                       text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                       focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300 resize-none"
              placeholder="Item description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                min="0"
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                         text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                         focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                         text-white focus:border-neon-purple focus:outline-none 
                         focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              >
                <option value="appetizers">Appetizers</option>
                <option value="mains">Mains</option>
                <option value="desserts">Desserts</option>
                <option value="beverages">Beverages</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Image URL (Optional)</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                       text-white placeholder-gray-400 focus:border-neon-purple focus:outline-none 
                       focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <NeonButton type="submit" className="flex-1" variant="secondary">
              {item ? "Update Item" : "Add Item"}
            </NeonButton>
            <NeonButton type="button" onClick={onClose} className="flex-1" variant="danger">
              Cancel
            </NeonButton>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default MenuManagement
