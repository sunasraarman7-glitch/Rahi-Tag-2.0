import React, { useState } from 'react';
import { 
  DollarSign, FileText, Plus, Save, Tags, Mail, Image as ImageIcon, HelpCircle, LayoutGrid, Trash2
} from 'lucide-react';
import { useAdminStore, type Coupon, type FAQData, type FeatureData } from '../../store/useAdminStore';

export const PricingCMS: React.FC = () => {
  const { 
    simulatedRole, pricingRules, cmsContent, coupons, 
    updatePricing, updateCMS, addCoupon, toggleCoupon, addToast 
  } = useAdminStore() as any;

  // Active Tab: 'pricing' | 'copy' | 'faq' | 'features'
  const [activeTab, setActiveTab] = useState<'pricing' | 'copy' | 'faq' | 'features'>('pricing');

  // Tab 1: Pricing Rules
  const [basePrice, setBasePrice] = useState(pricingRules.stickerBasePrice);
  const [repPrice, setRepPrice] = useState(pricingRules.replacementStickerPrice);
  const [shipCharges, setShipCharges] = useState(pricingRules.shippingCharges);
  const [taxPct, setTaxPct] = useState(pricingRules.taxPercent);
  const [codChg, setCodChg] = useState(pricingRules.codCharges);

  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState<'percent' | 'fixed'>('percent');
  const [couponValue, setCouponValue] = useState(10);
  const couponMin = 299;

  // Tab 2: Main Copy & Contact
  const [heroTitle, setHeroTitle] = useState(cmsContent.heroTitle || '');
  const [heroSub, setHeroSub] = useState(cmsContent.heroSub || '');
  const [annText, setAnnText] = useState(cmsContent.announcementText || '');
  const [promoText, setPromoText] = useState(cmsContent.promoBannerText || '');
  
  const [contactEmail, setContactEmail] = useState(cmsContent.contactEmail || '');
  const [contactPhone, setContactPhone] = useState(cmsContent.contactPhone || '');
  const [contactAddress, setContactAddress] = useState(cmsContent.contactAddress || '');

  const [stickerImg, setStickerImg] = useState(cmsContent.stickerImageUrl || '');
  const [mockupImg, setMockupImg] = useState(cmsContent.mockupImageUrl || '');

  // Tab 3: FAQs lists local edits
  const [faqGen, setFaqGen] = useState<FAQData[]>(cmsContent.faqGeneral || []);
  const [faqStk, setFaqStk] = useState<FAQData[]>(cmsContent.faqStickers || []);
  const [faqPrv, setFaqPrv] = useState<FAQData[]>(cmsContent.faqPrivacy || []);

  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');
  const [newFaqCat, setNewFaqCat] = useState<'general' | 'stickers' | 'privacy'>('general');

  // Tab 4: Features local edits
  const [featuresList, setFeaturesList] = useState<FeatureData[]>(cmsContent.featuresList || []);

  const handleSavePricing = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot update pricing rules.', 'error');
      return;
    }
    updatePricing({
      stickerBasePrice: Number(basePrice),
      replacementStickerPrice: Number(repPrice),
      shippingCharges: Number(shipCharges),
      taxPercent: Number(taxPct),
      codCharges: Number(codChg)
    });
    addToast?.('Dynamic pricing parameters updated successfully.', 'success');
  };

  const handleSaveCMSCopy = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot update homepage CMS.', 'error');
      return;
    }
    updateCMS({
      heroTitle,
      heroSub,
      announcementText: annText,
      promoBannerText: promoText,
      contactEmail,
      contactPhone,
      contactAddress,
      stickerImageUrl: stickerImg,
      mockupImageUrl: mockupImg
    });
    addToast?.('Homepage layout CMS details updated.', 'success');
  };

  const handleSaveFAQs = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot update FAQ lists.', 'error');
      return;
    }
    updateCMS({
      faqGeneral: faqGen,
      faqStickers: faqStk,
      faqPrivacy: faqPrv
    });
    addToast?.('FAQ registry logs published successfully.', 'success');
  };

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    const item = { q: newFaqQ, a: newFaqA };
    if (newFaqCat === 'general') setFaqGen(prev => [...prev, item]);
    else if (newFaqCat === 'stickers') setFaqStk(prev => [...prev, item]);
    else setFaqPrv(prev => [...prev, item]);
    setNewFaqQ('');
    setNewFaqA('');
    addToast?.('Added new FAQ item to local draft list. Remember to publish.', 'info');
  };

  const handleRemoveFaq = (category: 'general' | 'stickers' | 'privacy', index: number) => {
    if (category === 'general') setFaqGen(prev => prev.filter((_, i) => i !== index));
    else if (category === 'stickers') setFaqStk(prev => prev.filter((_, i) => i !== index));
    else setFaqPrv(prev => prev.filter((_, i) => i !== index));
  };

  const handleFeatureChange = (index: number, field: keyof FeatureData, val: string) => {
    const list = [...featuresList];
    list[index] = { ...list[index], [field]: val };
    setFeaturesList(list);
  };

  const handleSaveFeatures = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot update Features list.', 'error');
      return;
    }
    updateCMS({ featuresList });
    addToast?.('Homepage Bento Features published successfully.', 'success');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot create coupons.', 'error');
      return;
    }
    if (!couponCode) return;
    const newCoupon: Coupon = {
      code: couponCode.toUpperCase().replace(/\s+/g, ''),
      type: couponType,
      value: Number(couponValue),
      active: true,
      minOrder: Number(couponMin)
    };
    addCoupon(newCoupon);
    setCouponCode('');
    addToast?.(`Coupon code ${newCoupon.code} is now active.`, 'success');
  };

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen pb-16 bg-black">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Enterprise Pricing & CMS Control</h1>
          <p className="text-xs text-slate-400">
            Edit landing page text copy, configure support contacts, upload visual asset links, manage FAQs, and update pricing.
          </p>
        </div>
      </div>

      {/* Tabs Selectors */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-5">
        <button
          onClick={() => setActiveTab('pricing')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
            activeTab === 'pricing' 
              ? 'border-brand-blue/30 bg-brand-blue/15 text-brand-blue-glow shadow-indigo' 
              : 'border-white/5 bg-zinc-900 text-zinc-400 hover:text-white'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Pricing & Coupons</span>
        </button>

        <button
          onClick={() => setActiveTab('copy')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
            activeTab === 'copy' 
              ? 'border-brand-blue/30 bg-brand-blue/15 text-brand-blue-glow shadow-indigo' 
              : 'border-white/5 bg-zinc-900 text-zinc-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Homepage Copy & Contacts</span>
        </button>

        <button
          onClick={() => setActiveTab('faq')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
            activeTab === 'faq' 
              ? 'border-brand-blue/30 bg-brand-blue/15 text-brand-blue-glow shadow-indigo' 
              : 'border-white/5 bg-zinc-900 text-zinc-400 hover:text-white'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Interactive FAQ Manager</span>
        </button>

        <button
          onClick={() => setActiveTab('features')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
            activeTab === 'features' 
              ? 'border-brand-blue/30 bg-brand-blue/15 text-brand-blue-glow shadow-indigo' 
              : 'border-white/5 bg-zinc-900 text-zinc-400 hover:text-white'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Bento Features Copy</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Tab 1: Pricing Controls */}
          {activeTab === 'pricing' && (
            <div className="glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 text-left">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-white/5 pb-3 flex items-center gap-2">
                <DollarSign className="w-4.5 h-4.5 text-[#e5c158]" />
                <span>Dynamic Pricing Constants</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Base Sticker Price (₹)</label>
                  <input
                    type="number"
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Replacement Sticker (₹)</label>
                  <input
                    type="number"
                    value={repPrice}
                    onChange={(e) => setRepPrice(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">COD Surcharge Fee (₹)</label>
                  <input
                    type="number"
                    value={codChg}
                    onChange={(e) => setCodChg(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">GST Tax Rate (%)</label>
                  <input
                    type="number"
                    value={taxPct}
                    onChange={(e) => setTaxPct(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Standard Shipping (₹)</label>
                  <input
                    type="number"
                    value={shipCharges}
                    onChange={(e) => setShipCharges(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>
              </div>

              <button
                onClick={handleSavePricing}
                className="py-3 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform w-full sm:max-w-xs mt-2"
              >
                <Save className="w-4 h-4" />
                <span>Apply Pricing Rules</span>
              </button>
            </div>
          )}

          {/* Tab 2: Copy & Contact Controls */}
          {activeTab === 'copy' && (
            <div className="glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 text-left">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-white/5 pb-3 flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-brand-blue-glow" />
                <span>Headline Copy & Assets</span>
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase">Announcement Banner Text</label>
                  <input
                    type="text"
                    value={annText}
                    onChange={(e) => setAnnText(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase">Hero Headline Title</label>
                  <input
                    type="text"
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase">Hero Subtitle Summary</label>
                  <textarea
                    value={heroSub}
                    onChange={(e) => setHeroSub(e.target.value)}
                    rows={3}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50 font-sans leading-relaxed text-left"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase">Promo Fleet Package Message</label>
                  <input
                    type="text"
                    value={promoText}
                    onChange={(e) => setPromoText(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                  />
                </div>

                {/* Contact Channels */}
                <div className="border-t border-white/5 pt-4 mt-2 flex flex-col gap-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-brand-blue-glow" />
                    <span>Support Contact Channels</span>
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Support Email</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Support Phone</label>
                      <input
                        type="text"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Office Corporate Address</label>
                    <input
                      type="text"
                      value={contactAddress}
                      onChange={(e) => setContactAddress(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                    />
                  </div>
                </div>

                {/* Media assets */}
                <div className="border-t border-white/5 pt-4 mt-2 flex flex-col gap-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-brand-purple" />
                    <span>Homepage Asset Paths</span>
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Sticker Pack Image Path</label>
                      <input
                        type="text"
                        value={stickerImg}
                        onChange={(e) => setStickerImg(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Car windshield mockup Path</label>
                      <input
                        type="text"
                        value={mockupImg}
                        onChange={(e) => setMockupImg(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSaveCMSCopy}
                className="py-3 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-xs font-bold text-white rounded-xl shadow-indigo flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform w-full sm:max-w-xs mt-2"
              >
                <Save className="w-4 h-4" />
                <span>Publish CMS Versions</span>
              </button>
            </div>
          )}

          {/* Tab 3: FAQ Items Manager */}
          {activeTab === 'faq' && (
            <div className="flex flex-col gap-6">
              {/* Add FAQ form */}
              <div className="glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-4 text-left">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Create New FAQ Item</span>
                <form onSubmit={handleAddFaq} className="flex flex-col gap-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Question</label>
                      <input
                        type="text"
                        value={newFaqQ}
                        onChange={(e) => setNewFaqQ(e.target.value)}
                        placeholder="e.g. Is payment secure?"
                        className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Category Tab</label>
                      <select
                        value={newFaqCat}
                        onChange={(e) => setNewFaqCat(e.target.value as any)}
                        className="bg-zinc-900 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      >
                        <option value="general">General</option>
                        <option value="stickers">Stickers & Delivery</option>
                        <option value="privacy">Privacy & Security</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Answer Description</label>
                    <textarea
                      value={newFaqA}
                      onChange={(e) => setNewFaqA(e.target.value)}
                      placeholder="Answer details..."
                      rows={3}
                      className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50 resize-none font-sans leading-relaxed text-left"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors self-start px-5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Item to Draft</span>
                  </button>
                </form>
              </div>

              {/* FAQs Draft listing */}
              <div className="glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 text-left">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">FAQs Draft Lists</h3>
                  <button
                    onClick={handleSaveFAQs}
                    className="px-4 py-2 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-[10px] font-bold rounded-xl shadow-indigo flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Publish FAQ Registry</span>
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {/* General */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-brand-blue-glow uppercase tracking-wider">General FAQs ({faqGen.length})</span>
                    <div className="flex flex-col gap-2.5">
                      {faqGen.map((f, i) => (
                        <div key={i} className="bg-zinc-900 border border-white/5 p-3.5 rounded-xl flex justify-between items-start gap-4">
                          <div className="flex flex-col gap-1.5 text-xs text-left">
                            <span className="font-extrabold text-white">{f.q}</span>
                            <p className="text-slate-400 text-[10px] font-sans leading-relaxed text-left">{f.a}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveFaq('general', i)}
                            className="p-1.5 text-slate-500 hover:text-red-400 bg-zinc-950 rounded-lg shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stickers */}
                  <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
                    <span className="text-[10px] font-bold text-[#e5c158] uppercase tracking-wider">Stickers & Shipping FAQs ({faqStk.length})</span>
                    <div className="flex flex-col gap-2.5">
                      {faqStk.map((f, i) => (
                        <div key={i} className="bg-zinc-900 border border-white/5 p-3.5 rounded-xl flex justify-between items-start gap-4">
                          <div className="flex flex-col gap-1.5 text-xs text-left">
                            <span className="font-extrabold text-white">{f.q}</span>
                            <p className="text-slate-400 text-[10px] font-sans leading-relaxed text-left">{f.a}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveFaq('stickers', i)}
                            className="p-1.5 text-slate-500 hover:text-red-400 bg-zinc-950 rounded-lg shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Privacy */}
                  <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
                    <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-wider">Privacy & Security FAQs ({faqPrv.length})</span>
                    <div className="flex flex-col gap-2.5">
                      {faqPrv.map((f, i) => (
                        <div key={i} className="bg-zinc-900 border border-white/5 p-3.5 rounded-xl flex justify-between items-start gap-4">
                          <div className="flex flex-col gap-1.5 text-xs text-left">
                            <span className="font-extrabold text-white">{f.q}</span>
                            <p className="text-slate-400 text-[10px] font-sans leading-relaxed text-left">{f.a}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveFaq('privacy', i)}
                            className="p-1.5 text-slate-500 hover:text-red-400 bg-zinc-950 rounded-lg shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Bento Features Copy */}
          {activeTab === 'features' && (
            <div className="glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-6 text-left">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Bento Features Parameterization</h3>
                <button
                  onClick={handleSaveFeatures}
                  className="px-4 py-2 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white text-[10px] font-bold rounded-xl shadow-indigo flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Publish Features</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {featuresList.map((item, index) => (
                  <div key={item.id} className="bg-zinc-900 p-4 border border-white/5 rounded-2xl flex flex-col gap-3">
                    <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-500 uppercase">
                      <span>Feature #{item.id}</span>
                      <span className="text-brand-blue-glow bg-brand-blue/10 px-2 py-0.5 rounded border border-brand-blue/20">
                        Icon: {item.icon}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-left">
                      <label className="text-[9px] font-bold text-slate-500 uppercase">Title</label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => handleFeatureChange(index, 'title', e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-left">
                      <label className="text-[9px] font-bold text-slate-500 uppercase">Description</label>
                      <textarea
                        value={item.description}
                        onChange={(e) => handleFeatureChange(index, 'description', e.target.value)}
                        rows={2}
                        className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50 font-sans resize-none leading-relaxed text-left"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right column: Coupon Registry (Always visible side panel) */}
        <div className="lg:col-span-4 glass-card border-white/5 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between h-fit">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Coupons Registry</h3>
              <Tags className="w-4.5 h-4.5 text-[#e5c158]" />
            </div>

            {/* List active coupons */}
            <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
              {coupons.map((c: Coupon) => (
                <div key={c.code} className="flex justify-between items-center bg-zinc-900 p-3 rounded-xl border border-white/5 text-left font-sans text-xs">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono font-black text-[#60a5fa] uppercase tracking-wider">{c.code}</span>
                    <span className="text-[9px] text-slate-500 font-medium">
                      {c.type === 'percent' ? `${c.value}% Off` : `₹${c.value} Off`} &bull; Min: ₹{c.minOrder}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (simulatedRole === 'readonly') {
                        addToast?.('Access Denied: Read-only role cannot toggle coupon codes.', 'error');
                        return;
                      }
                      toggleCoupon(c.code);
                      addToast?.(`Promo ${c.code} status updated.`, 'success');
                    }}
                    className={`text-[8px] font-extrabold uppercase px-2 py-0.5 rounded border transition-all ${
                      c.active 
                        ? 'bg-brand-emerald/10 border-brand-emerald/20 text-brand-emerald hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20' 
                        : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:bg-brand-emerald/10 hover:text-brand-emerald hover:border-brand-emerald/20'
                    }`}
                  >
                    {c.active ? 'Active' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>

            {/* Create Coupon form */}
            <form onSubmit={handleCreateCoupon} className="flex flex-col gap-3.5 border-t border-white/5 pt-4 text-left">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Create Promotion Code</span>
                <input
                  type="text"
                  placeholder="e.g. SAVEMORE"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50 uppercase font-mono font-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Type</span>
                  <select
                    value={couponType}
                    onChange={(e) => setCouponType(e.target.value as any)}
                    className="bg-zinc-900 border border-white/10 rounded-xl py-2 px-3 focus:outline-none text-white text-xs"
                  >
                    <option value="percent">Percentage</option>
                    <option value="fixed">Fixed Flat</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Value</span>
                  <input
                    type="number"
                    value={couponValue}
                    onChange={(e) => setCouponValue(Number(e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 focus:outline-none text-white text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors mt-2"
              >
                <Plus className="w-4 h-4" />
                <span>Create Coupon Code</span>
              </button>
            </form>
          </div>

          <div className="border-t border-white/5 pt-4 mt-6 text-[8.5px] text-slate-500 leading-normal text-left font-sans">
            * Promotional coupon codes are evaluated dynamically by checkout forms in OrderNow and Portal logs.
          </div>
        </div>

      </div>

    </div>
  );
};
