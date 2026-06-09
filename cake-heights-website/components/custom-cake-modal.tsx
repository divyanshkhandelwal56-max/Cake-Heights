'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Upload,
  Calendar,
  ChevronDown,
  Phone,
  User,
  MessageSquare,
  Cake,
  ImageIcon,
  CheckCircle2,
} from 'lucide-react'

interface CustomCakeModalProps {
  isOpen: boolean
  onClose: () => void
}

const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Baby Shower',
  'Engagement',
  'Graduation',
  'Corporate Event',
  'Kids Theme Party',
  'Retirement',
  'Other',
]

const FLAVORS = [
  'Classic Vanilla',
  'Rich Chocolate',
  'Red Velvet',
  'Black Forest',
  'Butterscotch',
  'Strawberry',
  'Pineapple',
  'Blueberry',
  'Truffle',
  'Mango',
  'Mixed Fruit',
  'Lemon Zest',
]

const WEIGHTS = [
  '0.5 Kg',
  '1 Kg',
  '1.5 Kg',
  '2 Kg',
  '2.5 Kg',
  '3 Kg',
  '4 Kg',
  '5 Kg',
  '5+ Kg (Custom)',
]

export default function CustomCakeModal({ isOpen, onClose }: CustomCakeModalProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    occasion: '',
    deliveryDate: '',
    weight: '',
    flavor: '',
    description: '',
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleImageDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }, [])

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const buildWhatsAppMessage = () => {
    const lines = [
      `🎂 *Custom Cake Inquiry — Cake Heights*`,
      ``,
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone}`,
      `🎉 *Occasion:* ${form.occasion}`,
      `📅 *Delivery Date:* ${form.deliveryDate}`,
      `⚖️ *Cake Weight:* ${form.weight}`,
      `🍰 *Flavor:* ${form.flavor}`,
      `📝 *Description:* ${form.description || 'Not provided'}`,
    ]
    return encodeURIComponent(lines.join('\n'))
  }

  const handleGetQuote = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage()
    window.open(`https://wa.me/917877519941?text=${msg}`, '_blank')
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm({ name: '', phone: '', occasion: '', deliveryDate: '', weight: '', flavor: '', description: '' })
    setImageFile(null)
    setImagePreview(null)
  }

  const isFormValid =
    form.name && form.phone && form.occasion && form.deliveryDate && form.weight && form.flavor

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#2B2B2B]/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto relative w-full max-w-2xl max-h-[92vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col"
              style={{ background: '#FFF8F3' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gold accent top bar */}
              <div className="h-1 w-full flex-shrink-0" style={{ background: 'linear-gradient(90deg, #D4A373 0%, #e8c9a6 50%, #D4A373 100%)' }} />

              {/* Header */}
              <div className="flex items-start justify-between px-8 pt-7 pb-5 flex-shrink-0 border-b border-[#E8D5C8]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A373] mb-1">
                    Cake Heights Studio
                  </p>
                  <h2
                    id="modal-title"
                    className="text-2xl md:text-3xl font-serif text-[#2B2B2B] leading-tight text-balance"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    Design Your Dream Cake
                  </h2>
                  <p className="text-sm text-[#5C4033]/70 mt-1 font-sans">
                    Tell us your vision — we&apos;ll craft the perfect quote for you.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="ml-4 flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-[#E8D5C8] text-[#5C4033] hover:bg-[#F7E6E0] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto flex-1 px-8 py-6">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#F7E6E0] flex items-center justify-center mb-5">
                        <CheckCircle2 size={32} className="text-[#D4A373]" />
                      </div>
                      <h3 className="text-2xl font-serif text-[#2B2B2B] mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                        Inquiry Received!
                      </h3>
                      <p className="text-[#5C4033]/70 text-sm max-w-xs leading-relaxed mb-8">
                        Thank you, <strong>{form.name}</strong>. Our team will reach out within a few hours. You can also connect with us directly on WhatsApp.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                        <button
                          onClick={handleWhatsApp}
                          className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 active:scale-[0.98]"
                          style={{ background: '#25D366' }}
                        >
                          <WhatsAppIcon />
                          Chat on WhatsApp
                        </button>
                        <button
                          onClick={handleReset}
                          className="flex-1 px-5 py-3 rounded-xl border border-[#E8D5C8] text-[#5C4033] font-medium text-sm hover:bg-[#F7E6E0] transition-colors"
                        >
                          New Inquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleGetQuote}
                      className="space-y-5"
                    >
                      {/* Row 1: Name + Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Your Name"
                          icon={<User size={15} />}
                          required
                        >
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="e.g. Priya Sharma"
                            required
                            className="w-full bg-transparent text-[#2B2B2B] placeholder-[#B5A29A] text-sm outline-none"
                          />
                        </FormField>

                        <FormField
                          label="Phone Number"
                          icon={<Phone size={15} />}
                          required
                        >
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            required
                            className="w-full bg-transparent text-[#2B2B2B] placeholder-[#B5A29A] text-sm outline-none"
                          />
                        </FormField>
                      </div>

                      {/* Row 2: Occasion + Delivery Date */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Occasion"
                          icon={<Cake size={15} />}
                          required
                        >
                          <div className="relative flex-1">
                            <select
                              name="occasion"
                              value={form.occasion}
                              onChange={handleChange}
                              required
                              className="w-full bg-transparent text-sm appearance-none pr-6 outline-none cursor-pointer"
                              style={{ color: form.occasion ? '#2B2B2B' : '#B5A29A' }}
                            >
                              <option value="" disabled>Select occasion</option>
                              {OCCASIONS.map((o) => (
                                <option key={o} value={o} style={{ color: '#2B2B2B' }}>{o}</option>
                              ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4A373] pointer-events-none" />
                          </div>
                        </FormField>

                        <FormField
                          label="Delivery Date"
                          icon={<Calendar size={15} />}
                          required
                        >
                          <input
                            type="date"
                            name="deliveryDate"
                            value={form.deliveryDate}
                            onChange={handleChange}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full bg-transparent text-[#2B2B2B] text-sm outline-none cursor-pointer"
                          />
                        </FormField>
                      </div>

                      {/* Row 3: Weight + Flavor */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Cake Weight"
                          icon={<span className="text-[#D4A373] font-bold text-xs">KG</span>}
                          required
                        >
                          <div className="relative flex-1">
                            <select
                              name="weight"
                              value={form.weight}
                              onChange={handleChange}
                              required
                              className="w-full bg-transparent text-sm appearance-none pr-6 outline-none cursor-pointer"
                              style={{ color: form.weight ? '#2B2B2B' : '#B5A29A' }}
                            >
                              <option value="" disabled>Select weight</option>
                              {WEIGHTS.map((w) => (
                                <option key={w} value={w} style={{ color: '#2B2B2B' }}>{w}</option>
                              ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4A373] pointer-events-none" />
                          </div>
                        </FormField>

                        <FormField
                          label="Cake Flavor"
                          icon={<span className="text-[#D4A373]">✦</span>}
                          required
                        >
                          <div className="relative flex-1">
                            <select
                              name="flavor"
                              value={form.flavor}
                              onChange={handleChange}
                              required
                              className="w-full bg-transparent text-sm appearance-none pr-6 outline-none cursor-pointer"
                              style={{ color: form.flavor ? '#2B2B2B' : '#B5A29A' }}
                            >
                              <option value="" disabled>Select flavor</option>
                              {FLAVORS.map((f) => (
                                <option key={f} value={f} style={{ color: '#2B2B2B' }}>{f}</option>
                              ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4A373] pointer-events-none" />
                          </div>
                        </FormField>
                      </div>

                      {/* Reference Image Upload */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C4033] mb-2">
                          Reference Image <span className="text-[#B5A29A] normal-case font-normal tracking-normal">(optional)</span>
                        </label>
                        <div
                          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={handleImageDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className="relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden"
                          style={{
                            borderColor: isDragging ? '#D4A373' : '#E8D5C8',
                            background: isDragging ? '#F7E6E0' : '#FDFAF7',
                          }}
                        >
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageSelect}
                            className="sr-only"
                            aria-label="Upload reference image"
                          />

                          {imagePreview ? (
                            <div className="relative">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imagePreview}
                                alt="Reference cake preview"
                                className="w-full h-40 object-cover"
                              />
                              <div className="absolute inset-0 bg-[#2B2B2B]/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-medium bg-[#2B2B2B]/60 px-3 py-1.5 rounded-full">
                                  Click to change
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setImageFile(null)
                                  setImagePreview(null)
                                }}
                                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-[#5C4033] hover:bg-white transition-colors shadow-sm"
                                aria-label="Remove image"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                              <div className="w-10 h-10 rounded-full bg-[#F7E6E0] flex items-center justify-center mb-3">
                                <ImageIcon size={18} className="text-[#D4A373]" />
                              </div>
                              <p className="text-sm font-medium text-[#5C4033]">
                                Drop your reference image here
                              </p>
                              <p className="text-xs text-[#B5A29A] mt-1">
                                or <span className="text-[#D4A373] underline underline-offset-2">browse to upload</span> — JPG, PNG, WEBP
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <FormField
                        label="Describe Your Cake"
                        icon={<MessageSquare size={15} />}
                      >
                        <textarea
                          name="description"
                          value={form.description}
                          onChange={handleChange}
                          placeholder="Describe the theme, colours, tiers, decorations, or any special details you'd like on your cake..."
                          rows={3}
                          className="w-full bg-transparent text-[#2B2B2B] placeholder-[#B5A29A] text-sm outline-none resize-none leading-relaxed"
                        />
                      </FormField>

                      {/* CTAs */}
                      <div className="flex flex-col sm:flex-row gap-3 pt-2 pb-1">
                        <button
                          type="submit"
                          disabled={!isFormValid}
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                          style={{ background: '#D4A373' }}
                        >
                          <Cake size={16} />
                          Get My Custom Cake Quote
                        </button>

                        <button
                          type="button"
                          onClick={handleWhatsApp}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 active:scale-[0.98] shadow-md"
                          style={{ background: '#25D366' }}
                        >
                          <WhatsAppIcon />
                          Order On WhatsApp
                        </button>
                      </div>

                      {/* Trust note */}
                      <p className="text-center text-xs text-[#B5A29A] pb-1">
                        ✓ Free delivery above ₹1500 &nbsp;·&nbsp; ✓ Fresh baked to order &nbsp;·&nbsp; ✓ Jaipur only
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ---- Sub-components ---- */

function FormField({
  label,
  icon,
  required,
  children,
}: {
  label: string
  icon: React.ReactNode
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C4033]">
        {label}
        {required && <span className="text-[#D4A373] ml-0.5">*</span>}
      </label>
      <div
        className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl border border-[#E8D5C8] bg-white/60 focus-within:border-[#D4A373] focus-within:bg-white transition-all"
      >
        <span className="text-[#D4A373] flex-shrink-0">{icon}</span>
        {children}
      </div>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      role="img"
      aria-label="WhatsApp"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
