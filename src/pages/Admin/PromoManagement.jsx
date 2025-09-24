"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const PromoManagement = () => {
  const [promos, setPromos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingPromo, setEditingPromo] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    code: "",
    discount_type: "percentage",
    discount_value: "",
    min_order_amount: "",
    max_discount: "",
    usage_limit: "",
    start_date: "",
    end_date: "",
    is_active: true,
  })

  useEffect(() => {
    fetchPromos()
  }, [])

  const fetchPromos = async () => {
    try {
      setLoading(true)
      const response = await api.get("/admin/promos")
      setPromos(response.data)
    } catch (error) {
      console.error("Error fetching promos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingPromo) {
        await api.put(`/admin/promos/${editingPromo.id}`, formData)
      } else {
        await api.post("/admin/promos", formData)
      }
      fetchPromos()
      setShowModal(false)
      resetForm()
    } catch (error) {
      console.error("Error saving promo:", error)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      code: "",
      discount_type: "percentage",
      discount_value: "",
      min_order_amount: "",
      max_discount: "",
      usage_limit: "",
      start_date: "",
      end_date: "",
      is_active: true,
    })
    setEditingPromo(null)
  }

  const handleEdit = (promo) => {
    setEditingPromo(promo)
    setFormData({
      title: promo.title,
      description: promo.description,
      code: promo.code,
      discount_type: promo.discount_type,
      discount_value: promo.discount_value,
      min_order_amount: promo.min_order_amount,
      max_discount: promo.max_discount,
      usage_limit: promo.usage_limit,
      start_date: promo.start_date,
      end_date: promo.end_date,
      is_active: promo.is_active,
    })
    setShowModal(true)
  }

  const handleDelete = async (promoId) => {
    if (confirm("Bu promokodni o'chirishni xohlaysizmi?")) {
      try {
        await api.delete(`/admin/promos/${promoId}`)
        fetchPromos()
      } catch (error) {
        console.error("Error deleting promo:", error)
      }
    }
  }

  const togglePromoStatus = async (promoId, currentStatus) => {
    try {
      await api.patch(`/admin/promos/${promoId}/toggle`, {
        is_active: !currentStatus,
      })
      fetchPromos()
    } catch (error) {
      console.error("Error toggling promo status:", error)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Promokodlar Boshqaruvi
            </h1>
            <button
              onClick={() => {
                resetForm()
                setShowModal(true)
              }}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            >
              + Yangi Promokod
            </button>
          </div>

          {/* Promos List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            </div>
          ) : promos.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="text-6xl mb-4">🎫</div>
              <h3 className="text-xl text-gray-400 mb-2">Promokodlar topilmadi</h3>
              <p className="text-gray-500">Birinchi promokodni yarating</p>
            </motion.div>
          ) : (
            <div className="grid gap-6">
              {promos.map((promo, index) => (
                <motion.div
                  key={promo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${
                    promo.is_active ? "border-green-500/30 hover:border-green-500/50" : "border-gray-700/50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg p-3 text-2xl">🎫</div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-1">{promo.title}</h3>
                          <p className="text-gray-400">{promo.description}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Promokod</p>
                          <p className="text-cyan-400 font-mono font-bold text-lg">{promo.code}</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Chegirma</p>
                          <p className="text-white font-semibold">
                            {promo.discount_type === "percentage"
                              ? `${promo.discount_value}%`
                              : `${promo.discount_value?.toLocaleString()} so'm`}
                          </p>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Foydalanish</p>
                          <p className="text-white font-semibold">
                            {promo.used_count || 0} / {promo.usage_limit || "∞"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 text-sm text-gray-400">
                        <span>
                          📅 {promo.start_date} - {promo.end_date}
                        </span>
                        <span>💰 Min: {promo.min_order_amount?.toLocaleString()} so'm</span>
                        {promo.max_discount && <span>🔝 Max: {promo.max_discount?.toLocaleString()} so'm</span>}
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          promo.is_active ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-400"
                        }`}
                      >
                        {promo.is_active ? "Faol" : "Nofaol"}
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(promo)}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs transition-colors"
                        >
                          Tahrirlash
                        </button>
                        <button
                          onClick={() => togglePromoStatus(promo.id, promo.is_active)}
                          className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                            promo.is_active ? "bg-yellow-600 hover:bg-yellow-700" : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {promo.is_active ? "To'xtatish" : "Faollashtirish"}
                        </button>
                        <button
                          onClick={() => handleDelete(promo.id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-xs transition-colors"
                        >
                          O'chirish
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Modal */}
          {showModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-900 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {editingPromo ? "Promokodni Tahrirlash" : "Yangi Promokod"}
                  </h2>
                  <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white text-2xl">
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Sarlavha</label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Promokod</label>
                      <input
                        type="text"
                        name="code"
                        value={formData.code}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white font-mono focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tavsif</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Chegirma turi</label>
                      <select
                        name="discount_type"
                        value={formData.discount_type}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="percentage">Foiz (%)</option>
                        <option value="fixed">Qat'iy summa</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Chegirma miqdori</label>
                      <input
                        type="number"
                        name="discount_value"
                        value={formData.discount_value}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Minimal buyurtma</label>
                      <input
                        type="number"
                        name="min_order_amount"
                        value={formData.min_order_amount}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Maksimal chegirma</label>
                      <input
                        type="number"
                        name="max_discount"
                        value={formData.max_discount}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Foydalanish limiti</label>
                      <input
                        type="number"
                        name="usage_limit"
                        value={formData.usage_limit}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Boshlanish sanasi</label>
                      <input
                        type="date"
                        name="start_date"
                        value={formData.start_date}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Tugash sanasi</label>
                      <input
                        type="date"
                        name="end_date"
                        value={formData.end_date}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={formData.is_active}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <label className="text-sm text-gray-300">Faol</label>
                  </div>

                  <div className="flex justify-end space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-6 py-2 border border-gray-600 rounded-lg text-gray-300 hover:border-gray-500 transition-colors"
                    >
                      Bekor qilish
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                    >
                      {editingPromo ? "Yangilash" : "Yaratish"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default PromoManagement
