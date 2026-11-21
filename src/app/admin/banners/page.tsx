"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import ImageUploadDropzone from "../../../components/admin/ImageUploadDropzone";
import {
  Plus,
  Edit2,
  Trash2,
  Sliders,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  XCircle,
  Eye,
  Link as LinkIcon,
  Layers,
  Check,
} from "lucide-react";

interface Banner {
  id: string;
  title: string;
  subtitle?: string | null;
  ctaText: string;
  ctaLink: string;
  badge?: string | null;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

const BADGE_PRESETS = [
  "30%",
  "20% OFF",
  "40% OFF",
  "50% OFF",
  "BESTSELLER",
  "NEW ARRIVAL",
  "HOT DEAL",
  "TATA SPECIAL",
];

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    ctaText: "Shop Now",
    ctaLink: "#catalog-grid",
    badge: "30%",
    imageUrl:
      "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
    sortOrder: "1",
    isActive: true,
  });

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/banners");
      const data = await res.json();
      if (data?.banners) setBanners(data.banners);
    } catch (e) {
      console.error(e);
      showToast("Failed to load banners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const openAddModal = () => {
    setEditingBanner(null);
    setForm({
      title: "Timeless Clean Energy,\nConscious Choices.",
      subtitle:
        "Sustainably designed, high-efficiency solar, EV charging, and storage solutions built to stand the test of time.",
      ctaText: "Shop Now",
      ctaLink: "#catalog-grid",
      badge: "30%",
      imageUrl:
        "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
      sortOrder: String(banners.length + 1),
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (b: Banner) => {
    setEditingBanner(b);
    setForm({
      title: b.title,
      subtitle: b.subtitle || "",
      ctaText: b.ctaText || "Shop Now",
      ctaLink: b.ctaLink || "#catalog-grid",
      badge: b.badge || "",
      imageUrl: b.imageUrl,
      sortOrder: String(b.sortOrder),
      isActive: b.isActive,
    });
    setModalOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBanner) {
        const res = await fetch(`/api/admin/banners/${editingBanner.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Failed to update banner");
        showToast("Banner updated successfully!");
      } else {
        const res = await fetch("/api/admin/banners", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Failed to create banner");
        showToast("New banner created successfully!");
      }
      setModalOpen(false);
      fetchBanners();
    } catch (e: any) {
      alert(e.message || "Failed to save banner");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this shop banner? This action cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/banners/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete banner");
      showToast("Banner deleted successfully");
      fetchBanners();
    } catch (e) {
      alert("Failed to delete banner");
    }
  };

  const toggleActive = async (b: Banner) => {
    try {
      const res = await fetch(`/api/admin/banners/${b.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...b, isActive: !b.isActive }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      showToast(b.isActive ? "Banner hidden from Shop page" : "Banner published on Shop page");
      fetchBanners();
    } catch (e) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <Sliders className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Shop Banners CMS</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Manage the hero carousel on the Shop page with full control over Headline Text, Images, Red Offer Badges, CTA Buttons, and Slide Order.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all hover:shadow-md active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Banner</span>
        </button>
      </div>

      {/* Banner Cards List */}
      {loading ? (
        <div className="p-16 text-center text-slate-400">
          <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full mx-auto mb-3" />
          <p className="text-sm font-medium">Loading shop banners...</p>
        </div>
      ) : banners.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Sliders className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No custom shop banners yet</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            The shop page is currently using standard fallback clean energy slides. Create your first custom banner below.
          </p>
          <button
            onClick={openAddModal}
            className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            Create First Banner
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              {/* Card Image Preview */}
              <div className="relative h-52 w-full bg-slate-950 overflow-hidden">
                <Image
                  src={banner.imageUrl}
                  alt={banner.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-black/30 to-black/20" />

                {/* Top Overlay Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        banner.isActive
                          ? "bg-emerald-500 text-white shadow-sm"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {banner.isActive ? "Live" : "Hidden"}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/20 text-white backdrop-blur-md">
                      Order: #{banner.sortOrder}
                    </span>
                  </div>

                  {/* Red Offer Badge preview */}
                  {banner.badge && (
                    <div className="w-9 h-9 rounded-full bg-[#E51B24] text-white font-extrabold flex items-center justify-center text-[10px] shadow-md shadow-red-600/40 shrink-0">
                      {banner.badge}
                    </div>
                  )}
                </div>

                {/* Bottom Overlay Title & Subtitle */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-sm font-bold truncate leading-snug drop-shadow-sm">
                    {banner.title.replace("\n", " ")}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-1 mt-0.5">
                    {banner.subtitle || "No subtitle"}
                  </p>
                </div>
              </div>

              {/* Card Body Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Button Label:</span>
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                      {banner.ctaText || "Shop Now"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Destination:</span>
                    <span className="text-slate-700 font-mono text-[11px] truncate max-w-[140px] bg-slate-100 px-2 py-0.5 rounded">
                      {banner.ctaLink}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => toggleActive(banner)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
                  >
                    {banner.isActive ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Active</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-slate-400" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(banner)}
                      className="p-2 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-all cursor-pointer"
                      title="Edit Banner"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(banner.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 hover:border-red-200 transition-all cursor-pointer"
                      title="Delete Banner"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Banner Modal with Live Interactive Preview */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl my-auto border border-slate-100">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingBanner ? "Edit Shop Banner" : "Add New Shop Banner"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update text, background image, red offer/discount badge, and CTA button with instant live preview.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* LIVE REALISTIC MINI-PREVIEW (MATCHES EXACT SHOP CAROUSEL STYLE) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                  <span>Real-Time Banner Preview</span>
                </span>
                <span className="text-[11px] text-slate-400">Matches 1:1 with Shop page hero</span>
              </div>

              <div className="relative w-full h-[220px] sm:h-[260px] rounded-3xl overflow-hidden bg-slate-950 text-white shadow-xl flex flex-col justify-between border border-slate-800">
                {/* Background image & vignette */}
                <div className="absolute inset-0 z-0">
                  {form.imageUrl ? (
                    <Image
                      src={form.imageUrl}
                      alt="Preview"
                      fill
                      className="object-cover object-center"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                </div>

                {/* Top-left Red Badge & Top-right 4-Point Star */}
                <div className="relative z-10 p-4 sm:p-5 flex items-start justify-between">
                  {form.badge && form.badge.trim() !== "" ? (
                    <div className="w-10 h-10 rounded-full bg-[#E51B24] text-white font-extrabold flex items-center justify-center text-xs shadow-lg shadow-red-600/40 select-none">
                      {form.badge}
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* 4-Point Sparkle Star */}
                  <div className="opacity-90">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white drop-shadow-[0_2px_6px_rgba(255,255,255,0.6)]">
                      <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
                    </svg>
                  </div>
                </div>

                {/* Center Content: Headline, Subtitle, Green Pill CTA */}
                <div className="relative z-10 px-4 sm:px-5 pb-3 max-w-lg space-y-1.5">
                  <h3 className="text-base sm:text-xl font-bold tracking-tight text-white line-clamp-2 leading-tight">
                    {form.title ? form.title.replace("\n", " ") : "Banner Headline Title"}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-white/80 line-clamp-2">
                    {form.subtitle || "Banner subtitle description paragraph"}
                  </p>
                  <div className="pt-1">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#52B747] text-white font-bold text-xs shadow-md shadow-green-900/30">
                      <span>{form.ctaText || "Shop Now"}</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* Bottom Scrubber & Minimal Arrows */}
                <div className="relative z-10 px-4 sm:px-5 pb-2.5 space-y-1">
                  <div className="relative w-full h-[1px] bg-white/40 overflow-hidden">
                    <div className="absolute top-0 bottom-0 bg-white w-1/3 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-white/80 text-xs">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* FORM INPUTS */}
            <form onSubmit={handleFormSubmit} className="space-y-5 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Headline Title */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Headline Title * <span className="text-slate-400 font-normal">(use Enter for multi-line break)</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Timeless Clean Energy,&#10;Conscious Choices."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans"
                  />
                </div>

                {/* Subtitle */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Subtitle Description Paragraph
                  </label>
                  <textarea
                    rows={2}
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    placeholder="e.g. High-efficiency solar arrays, EV fast charging, and lithium storage solutions..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Offer / Badge Field + Quick Chips */}
                <div className="space-y-1.5 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">
                      Red Circular Offer / Discount Badge
                    </label>
                    <span className="text-[11px] text-slate-400">Leave blank to hide badge</span>
                  </div>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="e.g. 30%, 40% OFF, BESTSELLER, NEW"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  {/* Preset Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase mr-1">Quick Select:</span>
                    {BADGE_PRESETS.map((preset) => (
                      <button
                        type="button"
                        key={preset}
                        onClick={() => setForm({ ...form, badge: preset })}
                        className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border transition-all cursor-pointer ${
                          form.badge === preset
                            ? "bg-red-50 text-red-600 border-red-200 shadow-xs"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, badge: "" })}
                      className="text-[11px] px-2.5 py-1 rounded-full font-semibold bg-slate-50 text-slate-400 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                    >
                      Hide Badge
                    </button>
                  </div>
                </div>

                {/* Pill CTA Text */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Green Pill CTA Button Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.ctaText}
                    onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
                    placeholder="e.g. Shop Now, Explore Fast Chargers"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* CTA Link */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    CTA Button Destination Link *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.ctaLink}
                    onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
                    placeholder="e.g. #catalog-grid, /shop?cat=ev-charging"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sort Order */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Carousel Sort Order #
                  </label>
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Active Checkbox */}
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="isActive" className="text-xs font-bold text-slate-700 cursor-pointer">
                    Live on Shop page carousel
                  </label>
                </div>
              </div>

              {/* Background Image Upload & URL input */}
              <div className="space-y-3 pt-2">
                <ImageUploadDropzone
                  folder="banners"
                  label="Background Banner Image (Upload from Local Computer/Device)"
                  aspectRatio="banner"
                  value={form.imageUrl}
                  onChange={(url) => setForm({ ...form, imageUrl: url })}
                  helperText="Upload your custom clean energy, EV charging, or lithium storage photo."
                />

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                    <LinkIcon className="w-3 h-3" />
                    <span>Or Paste Direct Image URL (Unsplash / Cloudinary / S3)</span>
                  </label>
                  <input
                    type="url"
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md transition-all cursor-pointer active:scale-95"
                >
                  {editingBanner ? "Save Changes" : "Publish Banner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
