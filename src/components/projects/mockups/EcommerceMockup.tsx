import { useState } from 'react';
import { Package, Truck, CheckCircle2, ShieldCheck, Layers } from 'lucide-react';

export const EcommerceMockup = () => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'pricing' | 'inventory'>('pipeline');
  const [selectedProduct, setSelectedProduct] = useState(0);

  const sampleProducts = [
    {
      name: "TWS Wireless Earbuds Pro",
      cny: 38.5,
      exchangeRate: 180, // estimated RMB to NGN conversion demo
      landedNgn: 11500,
      retailNgn: 18500,
      stock: 45,
      status: "Sourced (Guangzhou)",
      supplierRating: "4.9 / 5.0"
    },
    {
      name: "Smart Watch Ultra Fit",
      cny: 72.0,
      exchangeRate: 180,
      landedNgn: 21800,
      retailNgn: 34000,
      stock: 30,
      status: "In Transit (Air Cargo)",
      supplierRating: "4.8 / 5.0"
    },
    {
      name: "Portable LED Ring Light 12in",
      cny: 24.0,
      exchangeRate: 180,
      landedNgn: 7500,
      retailNgn: 14000,
      stock: 80,
      status: "Lagos Warehouse",
      supplierRating: "5.0 / 5.0"
    }
  ];

  const currentProd = sampleProducts[selectedProduct];

  return (
    <div className="w-full rounded-xl bg-[#0e1614] border border-[#1d332b] overflow-hidden text-xs text-[#A3ADA7] shadow-2xl">
      {/* Top Browser/Dashboard Header */}
      <div className="bg-[#13221d] px-4 py-2.5 border-b border-[#1d332b] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-[11px] font-mono text-[#7e968c] ml-2 flex items-center gap-1.5">
            <span className="text-emerald-400 font-semibold">1688-Bridge</span>
            <span>::</span>
            <span>admin.codenationz.store/sourcing</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#173F35] text-emerald-400 px-2 py-0.5 rounded text-[10px] font-mono font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            PHP & MySQL Backend
          </span>
        </div>
      </div>

      {/* Internal Navigation Tabs */}
      <div className="border-b border-[#1d332b] px-4 py-2 bg-[#0b1210] flex gap-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`px-2.5 py-1 rounded transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'pipeline'
              ? 'bg-[#173F35] text-emerald-300'
              : 'text-[#7e968c] hover:text-[#F5F7F5]'
          }`}
        >
          <Truck className="w-3.5 h-3.5 text-emerald-400" />
          Sourcing & Order Flow
        </button>
        <button
          onClick={() => setActiveTab('pricing')}
          className={`px-2.5 py-1 rounded transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'pricing'
              ? 'bg-[#173F35] text-emerald-300'
              : 'text-[#7e968c] hover:text-[#F5F7F5]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          RMB-to-NGN Cost Engine
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-2.5 py-1 rounded transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'inventory'
              ? 'bg-[#173F35] text-emerald-300'
              : 'text-[#7e968c] hover:text-[#F5F7F5]'
          }`}
        >
          <Package className="w-3.5 h-3.5 text-emerald-400" />
          Cloudinary Catalog
        </button>
      </div>

      {/* Main Content Body */}
      <div className="p-4 space-y-4">
        {activeTab === 'pipeline' && (
          <div className="space-y-4">
            {/* Visual Tracking Progress */}
            <div className="bg-[#121c18] p-3 rounded-lg border border-[#1b2f28]">
              <div className="text-[11px] font-semibold text-[#F5F7F5] mb-2 flex items-center justify-between">
                <span>Active 1688 Sourcing Workflow</span>
                <span className="text-emerald-400 font-mono text-[10px]">ORDER ID: #CNZ-88219</span>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-1 text-center">
                <div className="bg-[#173F35]/70 p-2 rounded border border-emerald-500/30">
                  <div className="text-emerald-400 font-bold text-[10px]">1. 1688 Sourced</div>
                  <div className="text-[9px] text-[#A3ADA7]">Guangzhou Hub</div>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 mx-auto mt-1" />
                </div>
                <div className="bg-[#173F35]/70 p-2 rounded border border-emerald-500/30">
                  <div className="text-emerald-400 font-bold text-[10px]">2. Quality Check</div>
                  <div className="text-[9px] text-[#A3ADA7]">Verified by Agent</div>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 mx-auto mt-1" />
                </div>
                <div className="bg-[#173F35]/40 p-2 rounded border border-emerald-500/20">
                  <div className="text-emerald-300 font-bold text-[10px]">3. Air Transit</div>
                  <div className="text-[9px] text-emerald-200">En route to Lagos</div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mx-auto mt-1.5" />
                </div>
                <div className="bg-[#0e1614] p-2 rounded border border-[#1e322a] opacity-60">
                  <div className="text-[#A3ADA7] font-bold text-[10px]">4. Nigeria Delivery</div>
                  <div className="text-[9px] text-[#6b7c74]">Doorstep Dispatch</div>
                  <span className="text-[9px] text-[#6b7c74] block mt-1">Pending</span>
                </div>
              </div>
            </div>

            {/* Product selection preview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {sampleProducts.map((p, idx) => (
                <div
                  key={p.name}
                  onClick={() => setSelectedProduct(idx)}
                  className={`cursor-pointer p-2.5 rounded-lg border transition-all ${
                    selectedProduct === idx
                      ? 'bg-[#182923] border-emerald-500/50 shadow-md'
                      : 'bg-[#101815] border-[#1b2c26] hover:border-[#274238]'
                  }`}
                >
                  <div className="text-[11px] font-medium text-[#F5F7F5] truncate">{p.name}</div>
                  <div className="flex items-center justify-between mt-1 text-[10px]">
                    <span className="text-emerald-400 font-mono">¥{p.cny.toFixed(2)}</span>
                    <span className="text-[#A3ADA7]">₦{p.retailNgn.toLocaleString()}</span>
                  </div>
                  <div className="text-[9px] text-[#788a82] mt-0.5">{p.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="bg-[#121c18] p-3 rounded-lg border border-[#1b2f28] space-y-3">
            <div className="flex items-center justify-between border-b border-[#1b2f28] pb-2">
              <div>
                <span className="text-[#F5F7F5] font-semibold text-[11px] block">{currentProd.name}</span>
                <span className="text-[10px] text-[#7e968c]">1688 Sourced SKU Calculation Formula</span>
              </div>
              <span className="bg-[#173F35] text-emerald-300 font-mono text-[10px] px-2 py-0.5 rounded">
                FX: 1 RMB = ₦180.00
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="bg-[#0b1210] p-2 rounded border border-[#1b2f28]">
                <div className="text-[10px] text-[#7e968c]">Supplier Cost</div>
                <div className="text-xs font-mono font-bold text-emerald-400">¥{currentProd.cny.toFixed(2)}</div>
                <div className="text-[9px] text-[#556760]">~₦{(currentProd.cny * 180).toLocaleString()}</div>
              </div>
              <div className="bg-[#0b1210] p-2 rounded border border-[#1b2f28]">
                <div className="text-[10px] text-[#7e968c]">Freight & Clearing</div>
                <div className="text-xs font-mono font-bold text-[#F5F7F5]">
                  ₦{(currentProd.landedNgn - currentProd.cny * 180).toLocaleString()}
                </div>
                <div className="text-[9px] text-[#556760]">Shipping Est.</div>
              </div>
              <div className="bg-[#0b1210] p-2 rounded border border-[#1b2f28]">
                <div className="text-[10px] text-[#7e968c]">Landed Cost</div>
                <div className="text-xs font-mono font-bold text-[#F5F7F5]">₦{currentProd.landedNgn.toLocaleString()}</div>
                <div className="text-[9px] text-amber-400/80">Threshold</div>
              </div>
              <div className="bg-[#173F35] p-2 rounded border border-emerald-500/40">
                <div className="text-[10px] text-emerald-200">Target Retail (NGN)</div>
                <div className="text-xs font-mono font-bold text-white">₦{currentProd.retailNgn.toLocaleString()}</div>
                <div className="text-[9px] text-emerald-300 font-semibold">
                  +₦{(currentProd.retailNgn - currentProd.landedNgn).toLocaleString()} Margin
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#A3ADA7] mb-1">
              <span>Cloudinary CDN Integration & Asset Management</span>
              <span className="text-emerald-400 font-mono text-[10px]">res.cloudinary.com/codenationz/...</span>
            </div>
            <div className="bg-[#121c18] p-3 rounded-lg border border-[#1b2f28] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#173F35] flex items-center justify-center text-emerald-300 font-mono font-bold">
                  IMG
                </div>
                <div>
                  <div className="text-[#F5F7F5] font-medium text-[11px]">{currentProd.name}</div>
                  <div className="text-[10px] text-[#7e968c]">Optimized WebP • Auto-compress • 320x320 & HD thumbnails</div>
                </div>
              </div>
              <div className="text-right">
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[10px] font-mono">
                  Cloudinary API: Connected
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Footer info pill */}
        <div className="flex items-center justify-between pt-2 border-t border-[#172722] text-[10px] text-[#697d74]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Security: PHP Prepared Statements • Session Guard • Role Validation
          </span>
          <span className="font-mono text-emerald-400/90 font-medium">Status: In Active Development</span>
        </div>
      </div>
    </div>
  );
};
