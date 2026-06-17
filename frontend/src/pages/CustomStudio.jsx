import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Type, Shirt, Eye, ShoppingBag } from 'lucide-react';
import useUIStore from '../store/uiStore';
import styles from './CustomStudio.module.css';

const fabrics = [
  { id: 'cotton-300', name: 'Premium Cotton 300 GSM', price: 2500, color: '#F5F0E8' },
  { id: 'cotton-400', name: 'Heavyweight Cotton 400 GSM', price: 3200, color: '#E8E0D0' },
  { id: 'linen', name: 'Pure Linen', price: 3800, color: '#D4CFC5' },
  { id: 'french-terry', name: 'French Terry', price: 2800, color: '#C8C0B0' },
  { id: 'fleece', name: 'Premium Fleece', price: 3500, color: '#B5AEA0' },
];

const colorOptions = [
  { name: 'Midnight Black', hex: '#0A0A0A' }, { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Royal Gold', hex: '#C9A84C' }, { name: 'Cream', hex: '#F5F0E8' },
  { name: 'Navy', hex: '#1B2A4A' }, { name: 'Olive', hex: '#4A5E3C' },
  { name: 'Charcoal', hex: '#333333' }, { name: 'Burgundy', hex: '#722F37' },
];

const garments = [
  { id: 'oversized-tee', name: 'Oversized T-Shirt', basePrice: 0 },
  { id: 'hoodie', name: 'Hoodie', basePrice: 1500 },
  { id: 'joggers', name: 'Joggers', basePrice: 1200 },
  { id: 'polo', name: 'Polo Shirt', basePrice: 800 },
  { id: 'kurta', name: 'Modern Kurta', basePrice: 2000 },
];

export default function CustomStudio() {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState({ garment: null, fabric: null, color: null, embroidery: '', customText: '' });
  const addToast = useUIStore(s => s.addToast);

  const totalPrice = (config.fabric?.price || 0) + (config.garment?.basePrice || 0) + (config.embroidery ? 500 : 0) + (config.customText ? 300 : 0);

  const steps = [
    { label: 'Garment', icon: Shirt },
    { label: 'Fabric', icon: Palette },
    { label: 'Color', icon: Eye },
    { label: 'Custom', icon: Type },
    { label: 'Preview', icon: Eye },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={styles.container}>
      <header className={styles.heroHeader}>
        <div className={styles.heroContent}>
          <p className="text-xs tracking-luxury uppercase text-gold mb-3">Create Your Own</p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-midnight">Custom Design Studio</h1>
          <p className="text-sm text-gray-600 mt-3">Build a one-of-a-kind piece</p>
        </div>
      </header>

      <div className={styles.container}>
        {/* Progress */}
        <div className={styles.stepsWrapper}>
          {steps.map((s, i) => (
            <button key={i} onClick={() => setStep(i)} className={`${styles.stepButton} ${i === step ? styles.stepActive : i < step ? styles.stepPast : ''}`}>
              <s.icon size={14} /> {s.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {/* Config Panel */}
          <div className={styles.configPanel}>
            {step === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xs tracking-luxury uppercase text-gold mb-6">Choose Garment Type</h3>
                <div className="grid grid-cols-1 gap-3">
                  {garments.map(g => (
                    <button key={g.id} onClick={() => { setConfig({ ...config, garment: g }); setStep(1); }} className={`${styles.garmentButton} ${config.garment?.id === g.id ? styles.garmentSelected : 'glass'}`}>
                      <h4 className="text-midnight">{g.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">+PKR {g.basePrice.toLocaleString()}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xs tracking-luxury uppercase text-gold mb-6">Select Fabric</h3>
                <div className={styles.fabricRow}>
                  {fabrics.map(f => (
                    <button key={f.id} onClick={() => { setConfig({ ...config, fabric: f }); setStep(2); }} className={`${styles.fabricButton} ${config.fabric?.id === f.id ? styles.fabricSelected : 'glass'}`}>
                      <div className="w-10 h-10 rounded-lg border border-midnight/10" style={{ backgroundColor: f.color }} />
                      <div><h4 className="text-midnight">{f.name}</h4><p className="text-xs text-gray-600">PKR {f.price.toLocaleString()}</p></div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xs tracking-luxury uppercase text-gold mb-6">Choose Color</h3>
                <div className={styles.colorGrid}>
                  {colorOptions.map(c => (
                    <button key={c.name} onClick={() => { setConfig({ ...config, color: c }); setStep(3); }} className={`${styles.colorButton} ${config.color?.name === c.name ? styles.colorSelected : ''}`}
                    >
                      <div className="w-12 h-12 rounded-full border border-midnight/10" style={{ backgroundColor: c.hex }} />
                      <span className="text-[10px] text-gray-600">{c.name}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xs tracking-luxury uppercase text-gold mb-6">Customization</h3>
                <div className="space-y-6">
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Embroidery Design</label>
                    <select value={config.embroidery} onChange={e => setConfig({ ...config, embroidery: e.target.value })} className="input-luxury">
                      <option value="">None</option>
                      <option value="logo">LIBASÉ Logo (+PKR 500)</option>
                      <option value="floral">Floral Motif (+PKR 500)</option>
                      <option value="geometric">Geometric Pattern (+PKR 500)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Custom Text (+PKR 300)</label>
                    <input value={config.customText} onChange={e => setConfig({ ...config, customText: e.target.value })} placeholder="Your name or message" className="input-luxury" maxLength={20} />
                  </div>
                  <button onClick={() => setStep(4)} className={`btn-gold ${styles.placeButton}`}>Preview Design</button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="text-xs tracking-luxury uppercase text-gold mb-6">Order Summary</h3>
                <div className={`glass ${styles.summaryCard}`}>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Garment</span><span className="text-midnight">{config.garment?.name || '-'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Fabric</span><span className="text-midnight">{config.fabric?.name || '-'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Color</span><span className="text-midnight">{config.color?.name || '-'}</span></div>
                  {config.embroidery && <div className="flex justify-between text-sm"><span className="text-gray-600">Embroidery</span><span className="text-midnight capitalize">{config.embroidery}</span></div>}
                  {config.customText && <div className="flex justify-between text-sm"><span className="text-gray-600">Custom Text</span><span className="text-midnight">"{config.customText}"</span></div>}
                  <div className="border-t border-midnight/10 pt-4 flex justify-between"><span className="text-midnight font-medium">Total</span><span className="text-gold text-xl font-heading">PKR {totalPrice.toLocaleString()}</span></div>
                </div>
                <button onClick={() => addToast('Custom order submitted! We\'ll contact you soon.', 'success')} className={`btn-gold ${styles.placeButton} mt-6 flex items-center justify-center gap-2`}><ShoppingBag size={16} /> Place Custom Order</button>
              </motion.div>
            )}
          </div>

          {/* Live Preview */}
          <div className={styles.previewWrap}>
            <div className={styles.previewBox} style={{ backgroundColor: config.color?.hex || '#F5F0E8' }}>
              <div className={styles.previewOverlay} />
              <div className={styles.previewContent}>
                <Shirt size={80} className="mx-auto mb-4" style={{ color: config.color?.hex === '#0A0A0A' ? '#C9A84C' : '#0A0A0A', opacity: 0.6 }} />
                <p className="text-xs tracking-luxury uppercase" style={{ color: config.color?.hex === '#0A0A0A' ? '#C9A84C' : '#0A0A0A' }}>{config.garment?.name || 'Select a garment'}</p>
                {config.customText && <p className="font-heading text-2xl mt-4 italic" style={{ color: config.color?.hex === '#0A0A0A' ? '#C9A84C' : '#0A0A0A' }}>{config.customText}</p>}
                {config.embroidery && <p className="text-xs mt-2 opacity-60" style={{ color: config.color?.hex === '#0A0A0A' ? '#C9A84C' : '#0A0A0A' }}>✦ {config.embroidery} embroidery</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}