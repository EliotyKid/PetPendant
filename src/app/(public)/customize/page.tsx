"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

// --- CONFIGURAÇÕES E DADOS ---

type Material = "gold" | "silver" | "rose"
type Shape = "circle" | "heart" | "rectangle"
type Chain = "rope" | "box" | "figaro"

const MATERIALS: Record<Material, { name: string; color: string; gradient: string }> = {
  gold: { 
    name: "18k Gold", 
    color: "#E6C200",
    gradient: "linear-gradient(135deg, #FFD700 0%, #FDB931 50%, #FFD700 100%)" 
  },
  silver: { 
    name: "Sterling Silver", 
    color: "#C0C0C0",
    gradient: "linear-gradient(135deg, #E0E0E0 0%, #B0B0B0 50%, #E0E0E0 100%)"
  },
  rose: { 
    name: "Rose Gold", 
    color: "#B76E79",
    gradient: "linear-gradient(135deg, #F5C0B7 0%, #D18E84 50%, #F5C0B7 100%)"
  },
}

const SHAPES: Record<Shape, { name: string; aspectRatio: string; borderRadius: string }> = {
  circle: { name: "Circle", aspectRatio: "1/1", borderRadius: "50%" },
  heart: { name: "Heart", aspectRatio: "1/1", borderRadius: "0%" }, // Mask especial
  rectangle: { name: "Vertical Bar", aspectRatio: "3/4", borderRadius: "4px" },
}

const CHAINS: Record<Chain, { name: string }> = {
  rope: { name: "Rope Chain" },
  box: { name: "Box Chain" },
  figaro: { name: "Figaro Chain" },
}

export default function CustomizePage() {
  // --- STATE ---
  const [material, setMaterial] = useState<Material>("gold")
  const [shape, setShape] = useState<Shape>("circle")
  const [chain, setChain] = useState<Chain>("rope")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  // Input Ref
  const fileInputRef = useRef<HTMLInputElement>(null)

  // --- HANDLERS ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // --- RENDER HELPERS ---
  
  // Função para gerar o estilo da borda/frame baseado no material
  const getFrameStyle = () => ({
    background: MATERIALS[material].gradient,
    boxShadow: `0 10px 30px -10px ${MATERIALS[material].color}80` // Glow colorido
  })

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col md:flex-row">
      
      {/* --------------------------------------------------------- */}
      {/* LADO ESQUERDO: PREVIEW (STICKY) */}
      {/* --------------------------------------------------------- */}
      <section className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 bg-[#0f0f0f] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-neutral-800 z-10">
        
        {/* Background Grid Sutil */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

        {/* O PINGENTE */}
        <div className="relative w-64 md:w-96 flex flex-col items-center">
          
          {/* A Corrente (Simulada visualmente) */}
          <div 
            className="w-1 h-32 md:h-48 absolute -top-32 md:-top-48 z-0"
            style={{ background: MATERIALS[material].gradient }}
          />
          
          {/* O Loop da Corrente */}
          <div 
            className="w-4 h-4 rounded-full border-4 relative z-10 mb-1"
            style={{ 
              borderColor: MATERIALS[material].color,
              background: MATERIALS[material].gradient
            }} 
          />

          {/* A Moldura do Pingente */}
          <motion.div
            layout // Animação suave entre trocas de formato
            className="relative p-1.5 md:p-2 z-20 flex items-center justify-center"
            style={{
              width: shape === 'rectangle' ? '180px' : '280px',
              aspectRatio: SHAPES[shape].aspectRatio,
              ...getFrameStyle(),
              borderRadius: shape === 'circle' ? '50%' : shape === 'rectangle' ? '12px' : '0%'
            }}
          >
             {/* Renderização condicional para o formato de Coração (Clip Path) */}
             {shape === 'heart' && (
                <div className="absolute inset-0 bg-black" style={{ clipPath: "path('M140 250 C 20 150, 0 50, 70 20 C 110 0, 140 40, 140 40 C 140 40, 170 0, 210 20 C 280 50, 260 150, 140 250 Z')" }} />
             )}

            {/* Container da Imagem Interna */}
            <div 
              className="relative w-full h-full overflow-hidden bg-neutral-900 flex items-center justify-center"
              style={{
                borderRadius: shape === 'circle' ? '50%' : shape === 'rectangle' ? '8px' : '0%',
                // Se for coração, usamos clip-path, senão border-radius
                clipPath: shape === 'heart' ? "path('M136 242 C 24 146, 6 52, 72 24 C 110 6, 136 44, 136 44 C 136 44, 162 6, 200 24 C 266 52, 248 146, 136 242 Z')" : "none"
              }}
            >
              <AnimatePresence mode="wait">
                {uploadedImage ? (
                  <motion.div 
                    key="image"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative w-full h-full"
                  >
                    <Image 
                      src={uploadedImage} 
                      alt="Uploaded memory" 
                      fill 
                      className="object-cover" 
                    />
                    
                    {/* Botão de remover imagem (Overlay) */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedImage(null);
                      }}
                      className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-red-500/80 transition-colors z-30"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-2 text-neutral-600 p-6 text-center"
                  >
                    <Upload className="w-8 h-8 opacity-50" />
                    <span className="text-xs uppercase tracking-widest">No Image</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Efeito de Brilho/Reflexo sobre o metal (Glassmorphism) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none opacity-50" 
                 style={{ 
                   borderRadius: shape === 'circle' ? '50%' : shape === 'rectangle' ? '12px' : '0%',
                   clipPath: shape === 'heart' ? "path('M140 250 C 20 150, 0 50, 70 20 C 110 0, 140 40, 140 40 C 140 40, 170 0, 210 20 C 280 50, 260 150, 140 250 Z')" : "none"
                 }} 
            />
          </motion.div>
        </div>

      </section>

      {/* --------------------------------------------------------- */}
      {/* LADO DIREITO: CONTROLES (SCROLL) */}
      {/* --------------------------------------------------------- */}
      <section className="w-full md:w-1/2 min-h-screen py-20 px-6 md:px-20 bg-[#0a0a0a]">
        
        <div className="max-w-md mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div>
            <span className="text-indigo-500 text-xs font-bold uppercase tracking-widest mb-2 block">Step 1 of 4</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Design your piece.</h1>
            <p className="text-neutral-400">Craft a unique pendant that tells your story perfectly.</p>
          </div>

          {/* 1. UPLOAD DE IMAGEM */}
          <div className="flex flex-col gap-4">
            <label className="text-sm font-bold uppercase tracking-widest text-neutral-500">
              1. Upload Photo
            </label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-xl h-32 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300
                ${uploadedImage ? "border-indigo-500/50 bg-indigo-500/10" : "border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900"}
              `}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
              {uploadedImage ? (
                 <div className="flex items-center gap-2 text-indigo-400">
                   <Check className="w-5 h-5" />
                   <span className="text-sm font-medium">Photo added successfully</span>
                 </div>
              ) : (
                <>
                  <Upload className="w-6 h-6 text-neutral-400" />
                  <span className="text-sm text-neutral-400">Click to upload image</span>
                </>
              )}
            </div>
          </div>

          {/* 2. MATERIAL */}
          <div className="flex flex-col gap-4">
            <label className="text-sm font-bold uppercase tracking-widest text-neutral-500">
              2. Select Material
            </label>
            <div className="grid grid-cols-3 gap-4">
              {(Object.keys(MATERIALS) as Material[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setMaterial(key)}
                  className={`
                    relative p-4 rounded-xl border flex flex-col items-center gap-3 transition-all duration-300
                    ${material === key ? "border-white bg-neutral-900" : "border-neutral-800 hover:border-neutral-700"}
                  `}
                >
                  <div 
                    className="w-8 h-8 rounded-full shadow-lg"
                    style={{ background: MATERIALS[key].gradient }}
                  />
                  <span className="text-xs font-medium">{MATERIALS[key].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. SHAPE */}
          <div className="flex flex-col gap-4">
            <label className="text-sm font-bold uppercase tracking-widest text-neutral-500">
              3. Pendant Shape
            </label>
            <div className="grid grid-cols-3 gap-4">
              {(Object.keys(SHAPES) as Shape[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setShape(key)}
                  className={`
                    p-4 rounded-xl border flex flex-col items-center gap-3 transition-all duration-300
                    ${shape === key ? "border-white bg-neutral-900" : "border-neutral-800 hover:border-neutral-700"}
                  `}
                >
                  {/* Ícones Simples representando as formas */}
                  <div className={`w-8 h-8 border-2 border-neutral-400 ${key === 'circle' ? 'rounded-full' : key === 'rectangle' ? 'rounded-sm aspect-[3/4]' : ''}`}>
                    {key === 'heart' && (
                       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full text-neutral-400">
                         <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                       </svg>
                    )}
                  </div>
                  <span className="text-xs font-medium">{SHAPES[key].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. CHAIN */}
          <div className="flex flex-col gap-4">
            <label className="text-sm font-bold uppercase tracking-widest text-neutral-500">
              4. Chain Style
            </label>
            <div className="flex flex-col gap-2">
              {(Object.keys(CHAINS) as Chain[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setChain(key)}
                  className={`
                    w-full p-4 rounded-xl border flex items-center justify-between transition-all duration-300
                    ${chain === key ? "border-white bg-neutral-900" : "border-neutral-800 hover:border-neutral-700"}
                  `}
                >
                  <span className="text-sm font-medium">{CHAINS[key].name}</span>
                  {chain === key && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                </button>
              ))}
            </div>
          </div>

          {/* CHECKOUT / SUMMARY */}
          <div className="pt-8 border-t border-neutral-800 flex flex-col gap-6">
            <div className="flex justify-between items-end">
               <div>
                 <span className="text-neutral-500 text-sm">Total</span>
                 <h3 className="text-3xl font-bold">$149.00</h3>
               </div>
            </div>
            
            <Button 
              size="lg" 
              className="w-full h-16 rounded-full text-lg bg-white text-black hover:bg-neutral-200"
              disabled={!uploadedImage}
            >
              {uploadedImage ? "Add to Cart" : "Upload Image to Continue"}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            
            {!uploadedImage && (
                <p className="text-xs text-center text-neutral-500">
                    Please upload a photo to proceed with your order.
                </p>
            )}
          </div>

        </div>
      </section>

    </main>
  )
}