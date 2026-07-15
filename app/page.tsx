'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import dynamic from 'next/dynamic';

// --- DYNAMIC 3D IMPORT (SSR BYPASS) ---
const Model = dynamic(() => import('./Qtac-40s'), { ssr: false });

// --- DYNAMIC PRODUCT DATABASE ---
const PRODUCT_DATABASE = {
  utv: [
    { id: '20s', name: 'QTAC 20S', basePrice: 3895, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: '40s', name: 'QTAC 40S', basePrice: 7295, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: '85s', name: 'QTAC 85S', basePrice: 5195, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: '85hp', name: 'QTAC 85HP', basePrice: 7295, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' }, 
    { id: '75uhp', name: 'QTAC 75UHP', basePrice: 8995, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: '100hp', name: 'QTAC 100HP', basePrice: 9495, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: 'xdt', name: 'QTAC XDT TRAILER', basePrice: 12500, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIREFIGHTING' },
    { id: '85ems', name: 'QTAC 85EMS-C', basePrice: 6595, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIRE & EMS' },
    { id: 'ems-d', name: 'QTAC EMS-D', basePrice: 7200, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'FIRE & EMS' },
    { id: 'ems-r', name: 'QTAC EMS-R', basePrice: 5000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'EMS RESCUE' },
    { id: 'ems-f', name: 'QTAC EMS-F', basePrice: 5500, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'EMS RESCUE' },
    { id: 'ems-rg', name: 'QTAC EMS-RG', basePrice: 6000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'EMS RESCUE' }
  ],
  truckskids: [
    { id: 'tsunami-perf', name: 'TSUNAMI PERFORMANCE SERIES', basePrice: 18500, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'TSUNAMI SERIES' },
    { id: 'tsunami-pro', name: 'TSUNAMI PRO SERIES', basePrice: 22000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'TSUNAMI SERIES' },
    { id: 'tsunami-epro', name: 'TSUNAMI E-PRO', basePrice: 26000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'TSUNAMI SERIES' }
  ],
  litetruck: [
    { id: '125hp', name: 'QTAC 125HP', basePrice: 9500, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'LITE TRUCK SKIDS' }
  ],
  trucks: [
    { id: 'super3', name: 'SUPER 3™', basePrice: 75000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'WILDLAND' },
    { id: 'super6', name: 'SUPER 6™', basePrice: 85000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'WILDLAND' },
    { id: 'range6', name: 'RANGE 6™ WET RESCUE', basePrice: 95000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'BRUSH / RESCUE' },
    { id: 'supersar', name: 'SUPER SAR™', basePrice: 105000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'SEARCH & RESCUE' },
    { id: 'lightrescue', name: 'LIGHT RESCUE', basePrice: 115000, image: 'https://i.postimg.cc/m2zrMjrv/QTAC-85HP-NO-BG.png', group: 'SEARCH & RESCUE' }
  ]
};

// --- GLOBAL OPTIONS BLUEPRINT ---
const OPTIONS = {
  host: [
    { id: 'polaris', name: 'Polaris Ranger XP', recommended: true },
    { id: 'canam', name: 'Can-Am Defender', recommended: false },
    { id: 'honda', name: 'Honda Pioneer 1000', recommended: false },
    { id: 'kawasaki', name: 'Kawasaki Mule PRO', recommended: false },
    { id: 'johndeere', name: 'John Deere Gator', recommended: false },
    { id: 'pickup', name: 'Pickup Truck Bed', recommended: false },
    { id: 'skidonly', name: 'Skid Only (No Host)', recommended: false },
    { id: 'notsure', name: 'Not sure yet', recommended: false }
  ],
  delivery: [
    { id: 'skid', name: 'Skid Only', desc: 'Ship the skid for your own vehicle.', recommended: true, price: 0 },
    { id: 'turnkey', name: 'Turn-Key Polaris UTV', desc: 'Complete UTV + skid, ready to respond on delivery.', recommended: false, price: 38355 }
  ],
  reel: [
    { id: 'standard', name: 'Standard Handline', recommended: true, price: 0 },
    { id: 'manual', name: 'Manual Hose Reel', recommended: false, price: 450 },
    { id: 'electric', name: 'Electric Rewind Reel', recommended: false, price: 985 }
  ],
  foam: [
    { id: 'nofoam', name: 'No Foam', recommended: true, price: 0 },
    { id: 'aroundpump', name: 'Around-the-Pump Foam', recommended: false, price: 450 },
    { id: 'foampro', name: 'FoamPro Injection', recommended: false, price: 2100 }
  ],
  addons: [
    { id: 'spraybar', name: 'Front Spray Bar', price: 650, recommended: false },
    { id: 'monitor', name: 'Remote-Control Monitor', price: 1200, recommended: true },
    { id: 'nozzle', name: 'Viper Nozzle Kit', price: 150, recommended: false },
    { id: 'draft', name: 'Draft Strainer Kit', price: 220, recommended: false },
    { id: 'led', name: 'LED Scene Lighting', price: 350, recommended: false }
  ],
  finish: [
    { id: 'red', name: 'QTAC Red', recommended: true },
    { id: 'black', name: 'Tactical Black', recommended: false },
    { id: 'yellow', name: 'Safety Yellow', recommended: false }
  ]
};

export default function App() {
  // --- APP ROUTING STATE ---
  const [currentView, setCurrentView] = useState('catalog');
  const [activeCategory, setActiveCategory] = useState<keyof typeof PRODUCT_DATABASE>('utv');
  const [activeProduct, setActiveProduct] = useState(PRODUCT_DATABASE.utv[1]); // Defaults to 40S

  // --- CONFIGURATOR STATE ---
  const [step, setStep] = useState(1);
  const [selectedHost, setSelectedHost] = useState(OPTIONS.host[6]); 
  const [selectedDelivery, setSelectedDelivery] = useState(OPTIONS.delivery[0]);
  const [selectedReel, setSelectedReel] = useState(OPTIONS.reel[0]);
  const [selectedFoam, setSelectedFoam] = useState(OPTIONS.foam[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedFinish, setSelectedFinish] = useState(OPTIONS.finish[0]);

  // --- 3D ENGINE MOUNT STATE (SSR Fix) ---
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const addonsTotal = selectedAddons.reduce((sum, id) => sum + (OPTIONS.addons.find(a => a.id === id)?.price || 0), 0);
  const totalPrice = activeProduct.basePrice + selectedDelivery.price + selectedReel.price + selectedFoam.price + addonsTotal;

  const categoryTitles = {
    utv: 'UTV / ATV Skids',
    truckskids: 'Truck Skids',
    litetruck: 'Lite Truck Skids',
    trucks: 'Fire & Rescue Trucks'
  };

  // ==========================================
  // VIEW 1: THE CATALOG
  // ==========================================
  if (currentView === 'catalog') {
    const activeProducts = PRODUCT_DATABASE[activeCategory];
    const groups = [...new Set(activeProducts.map(p => p.group))];

    return (
      <div className="min-h-screen bg-[#0e0e0e] text-white font-sans p-8 lg:p-12">
        <header className="mb-10">
          <div className="flex items-center justify-between mb-8">
            <img src="https://i.postimg.cc/wvQmCVNr/logo.jpg" alt="QTAC Logo" className="h-10 w-auto rounded" />
          </div>
          <h3 className="text-red-600 text-[10px] font-bold uppercase tracking-widest mb-1">Step 1 — Choose a Model</h3>
          <h1 className="text-4xl font-black uppercase tracking-tight mb-8">Build Your QTAC</h1>
          
          <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider mb-8">
            {Object.entries(categoryTitles).map(([key, title]) => (
              <button 
                key={key}
                onClick={() => setActiveCategory(key as keyof typeof PRODUCT_DATABASE)}
                className={`px-4 py-2 border rounded transition-colors ${activeCategory === key ? 'border-red-600 text-red-500 bg-red-950/20' : 'border-[#333] text-slate-400 hover:border-[#555] bg-[#161616]'}`}
              >
                {title}
              </button>
            ))}
          </div>
        </header>

        {groups.map(group => (
          <div key={group} className="mb-12">
            <h2 className="text-xl font-bold uppercase tracking-tight text-slate-300 mb-6">{group}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeProducts.filter(p => p.group === group).map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => {
                    if (item.id === '40s') {
                      setActiveProduct(item);
                      setStep(1);
                      setCurrentView('configurator');
                    } else {
                      alert(`The 3D configuration flow for ${item.name} is not wired up yet. Please select the QTAC 40S for the 3D demo.`);
                    }
                  }}
                  className="bg-[#161616] border border-[#222] rounded-lg overflow-hidden group hover:border-[#444] hover:bg-[#1a1a1a] transition-all cursor-pointer shadow-lg hover:shadow-red-900/10"
                >
                  <div className="bg-white p-8 h-48 flex items-center justify-center relative pointer-events-none">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className={`max-h-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300 ${item.id !== '40s' && 'grayscale opacity-30'}`} 
                    />
                  </div>
                  <div className="p-4 pointer-events-none">
                    <h3 className="font-black uppercase tracking-tight text-lg mb-4 text-white group-hover:text-red-500 transition-colors">{item.name}</h3>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors flex items-center gap-2">
                      Configure 3D &rarr;
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ==========================================
  // VIEW 2: THE 3D CONFIGURATOR
  // ==========================================
  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] text-white font-sans overflow-hidden">
      
      {/* LEFT SIDE: 3D Studio Viewer */}
      <div className="hidden lg:flex flex-col flex-1 bg-white relative">
        <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-white z-10">
          <button 
            onClick={() => setCurrentView('catalog')}
            className="text-slate-500 hover:text-red-600 font-bold text-xs tracking-widest uppercase transition-colors flex items-center gap-2"
          >
            &larr; Back to Catalog
          </button>
          <span className="text-slate-400 font-bold text-xs tracking-widest uppercase">Apparatus Builder v2.0 (3D)</span>
        </div>
        
        {/* THE 3D CANVAS PORTION */}
        <div className="flex-1 w-full h-full relative cursor-grab active:cursor-grabbing bg-white flex items-center justify-center">
          {!isMounted && <div className="text-slate-400 font-bold uppercase tracking-widest text-sm animate-pulse">Initializing 3D Engine...</div>}
          
          {isMounted && (
            <Canvas shadows dpr={[1, 2]} camera={{ position: [4, 2, 4], fov: 50 }}>
              <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
              <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6}>
                  <Model 
                    delivery={selectedDelivery.id}
                    reel={selectedReel.id}
                    foam={selectedFoam.id}
                  />
                </Stage>
              </Suspense>
            </Canvas>
          )}
        </div>
        
        <div className="p-6 flex justify-between items-center border-t border-slate-200 bg-slate-50 z-10">
          <h2 className="text-black font-black text-2xl uppercase tracking-tight">{activeProduct.name}</h2>
          <button className="px-4 py-2 border border-slate-300 text-slate-600 font-semibold rounded-full text-sm hover:bg-slate-100 transition-colors">
            &#9432; Drag to Rotate
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: Configuration Panel */}
      <div className="w-full lg:w-[480px] bg-[#111111] flex flex-col border-l border-[#222] h-full overflow-y-auto">
        <div className="p-6 pb-4 border-b border-[#222]">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-black uppercase tracking-tight">
              {step === 7 ? "Request Your Quote" : `Configure ${activeProduct.name.replace('QTAC ', '')}`}
            </h1>
            {step < 7 && <span className="text-xs font-bold text-slate-500 tracking-widest">{step} / 6</span>}
          </div>
          
          {step < 7 && (
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className={`h-1 flex-1 ${step >= i ? 'bg-red-600' : 'bg-[#333]'}`}></div>
              ))}
            </div>
          )}

          {step < 7 && (
            <div>
              <div className="flex justify-between items-end mb-1">
                <h2 className="text-lg font-black uppercase tracking-tight">
                  {step === 1 && "Host Platform"}
                  {step === 2 && "Delivery Option"}
                  {step === 3 && "Hose & Reel"}
                  {step === 4 && "Foam System"}
                  {step === 5 && "Suppression Add-Ons"}
                  {step === 6 && "Finish Color"}
                </h2>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  {step === 5 ? "Select Any" : "Required"}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 flex-1 space-y-3 overflow-y-auto">
          {step === 1 && OPTIONS.host.map((h) => (
            <div key={h.id} onClick={() => setSelectedHost(h)} className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${selectedHost.id === h.id ? 'border-red-600 bg-[#2a1111]' : 'border-[#333] hover:border-[#555] bg-[#1a1a1a]'}`}>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">{h.name}</span>
                {h.recommended && <span className="bg-[#3a2010] text-[#d48c46] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Recommended</span>}
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedHost.id === h.id ? 'border-red-600' : 'border-[#555]'}`}>
                {selectedHost.id === h.id && <div className="w-2 h-2 bg-red-600 rounded-full"></div>}
              </div>
            </div>
          ))}

          {step === 2 && OPTIONS.delivery.map((d) => (
            <div key={d.id} onClick={() => setSelectedDelivery(d)} className={`p-4 rounded border cursor-pointer transition-all ${selectedDelivery.id === d.id ? 'border-red-600 bg-[#2a1111]' : 'border-[#333] hover:border-[#555] bg-[#1a1a1a]'}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">{d.name}</span>
                  {d.recommended && <span className="bg-[#3a2010] text-[#d48c46] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Recommended</span>}
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedDelivery.id === d.id ? 'border-red-600' : 'border-[#555]'}`}>
                  {selectedDelivery.id === d.id && <div className="w-2 h-2 bg-red-600 rounded-full"></div>}
                </div>
              </div>
              <div className="text-xs text-slate-400">{d.desc}</div>
            </div>
          ))}

          {[3, 4, 6].includes(step) && (step === 3 ? OPTIONS.reel : step === 4 ? OPTIONS.foam : OPTIONS.finish).map((item: any) => (
            <div key={item.id} onClick={() => step === 3 ? setSelectedReel(item) : step === 4 ? setSelectedFoam(item) : setSelectedFinish(item)} className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${(step === 3 ? selectedReel : step === 4 ? selectedFoam : selectedFinish).id === item.id ? 'border-red-600 bg-[#2a1111]' : 'border-[#333] hover:border-[#555] bg-[#1a1a1a]'}`}>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">{item.name}</span>
                {item.recommended && <span className="bg-[#3a2010] text-[#d48c46] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Recommended</span>}
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${(step === 3 ? selectedReel : step === 4 ? selectedFoam : selectedFinish).id === item.id ? 'border-red-600' : 'border-[#555]'}`}>
                {(step === 3 ? selectedReel : step === 4 ? selectedFoam : selectedFinish).id === item.id && <div className="w-2 h-2 bg-red-600 rounded-full"></div>}
              </div>
            </div>
          ))}

          {step === 5 && OPTIONS.addons.map((a) => (
             <div key={a.id} onClick={() => toggleAddon(a.id)} className={`flex items-center justify-between p-4 rounded border cursor-pointer transition-all ${selectedAddons.includes(a.id) ? 'border-red-600 bg-[#2a1111]' : 'border-[#333] hover:border-[#555] bg-[#1a1a1a]'}`}>
               <div className="flex items-center gap-3">
                 <span className="text-sm font-semibold">{a.name}</span>
                 {a.recommended && <span className="bg-[#3a2010] text-[#d48c46] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Recommended</span>}
               </div>
               <div className={`w-4 h-4 rounded border flex items-center justify-center ${selectedAddons.includes(a.id) ? 'border-red-600 bg-red-600' : 'border-[#555]'}`}>
                 {selectedAddons.includes(a.id) && <span className="text-white text-xs">✓</span>}
               </div>
             </div>
          ))}

          {step === 7 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs text-slate-400 mb-1 block">Name *</label><input type="text" className="w-full bg-[#1a1a1a] border border-[#333] p-2 rounded text-sm text-white focus:outline-none focus:border-red-600" /></div>
                <div><label className="text-xs text-slate-400 mb-1 block">Department / Organization</label><input type="text" className="w-full bg-[#1a1a1a] border border-[#333] p-2 rounded text-sm text-white focus:outline-none focus:border-red-600" /></div>
                <div><label className="text-xs text-slate-400 mb-1 block">Email *</label><input type="email" className="w-full bg-[#1a1a1a] border border-[#333] p-2 rounded text-sm text-white focus:outline-none focus:border-red-600" /></div>
                <div><label className="text-xs text-slate-400 mb-1 block">Phone *</label><input type="text" className="w-full bg-[#1a1a1a] border border-[#333] p-2 rounded text-sm text-white focus:outline-none focus:border-red-600" /></div>
              </div>
              <button onClick={() => alert(`Quote Request Sent for ${activeProduct.name}!`)} className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wider py-4 rounded mt-4 transition-colors">
                Submit Quote Request
              </button>
            </div>
          )}
        </div>

        {step < 7 && (
          <div className="p-6 bg-[#0a0a0a] border-t border-[#222]">
            <h3 className="text-red-600 text-[10px] font-bold uppercase tracking-widest mb-1">Your Build</h3>
            <h2 className="text-lg font-black uppercase mb-4">{activeProduct.name}</h2>
            <div className="mt-4 flex justify-between items-end">
              <div>
                <div className="text-slate-500 uppercase text-[10px] tracking-wider mb-1">Total MSRP</div>
                <div className="text-red-500 font-black text-xl">${totalPrice.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        <div className="p-4 bg-[#111] border-t border-[#222] flex justify-between items-center sticky bottom-0">
          <button onClick={() => setStep(prev => Math.max(1, prev - 1))} className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border border-[#333] hover:bg-[#222] ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-300'}`}>
            &larr; Back
          </button>
          {step < 7 ? (
            <button onClick={() => setStep(prev => Math.min(7, prev + 1))} className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded">
              Continue &rarr;
            </button>
          ) : (
            <button onClick={() => setStep(1)} className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white">
              Reset Build
            </button>
          )}
        </div>
      </div>
    </div>
  );
}