
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useUploadThing } from "@/lib/uploadthing";
import {
  ArrowLeft,
  Upload,
  ImagePlus,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";

const categories = [
  "Roads & Potholes",
  "Water Supply",
  "Streetlights",
  "Waste Management",
  "Drainage & Sewage",
  "Public Safety",
  "Other",
];

export default function NewComplaintPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { startUpload, isUploading } = useUploadThing(
    "complaintImage",
    {
      onClientUploadComplete: (files) => {
        if (files?.[0]?.ufsUrl) {
          setImageUrl(files[0].ufsUrl);
        }
      },
      onUploadError: (err) => {
        setError(err.message || "Image upload failed.");
        setUploading(false);
      },
    }
  );

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("Image size must be less than 4 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setImageUrl("");
    setError("");
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview);

    setSelectedFile(null);
    setPreview("");
    setImageUrl("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!title.trim() || !description.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    setSubmitting(true);

    try {
      let uploadedImageUrl = imageUrl;

      if (selectedFile && !uploadedImageUrl) {
        setUploading(true);

        const uploadResult = await startUpload([selectedFile]);

        setUploading(false);

        if (!uploadResult?.[0]?.ufsUrl) {
          throw new Error("Image upload did not return a valid URL.");
        }

        uploadedImageUrl = uploadResult[0].ufsUrl;
      }

      const response = await fetch("/api/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          category,
          description,
          location,
          imageUrl: uploadedImageUrl || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Complaint submission failed.");
      }

      router.push(
        `/dashboard/complaints/${encodeURIComponent(
          data.complaint.uniqueId
        )}`
      );

      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setSubmitting(false);
      setUploading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            CivicConnect
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Report a civic issue
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Share the details so the responsible department can take action.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Complaint title *
            </label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              minLength={5}
              maxLength={120}
              required
              placeholder="e.g. Large pothole near main road"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Category *
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              minLength={10}
              maxLength={5000}
              required
              rows={5}
              placeholder="Explain the issue, its impact and any useful details..."
              className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Location
            </label>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              maxLength={300}
              placeholder="Street, area or landmark"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Evidence photograph (optional)
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40">
              <ImagePlus size={32} className="text-emerald-700" />
              <span className="mt-3 text-sm font-semibold text-slate-800">
                Choose an image
              </span>
              <span className="mt-1 text-xs text-slate-500">
                PNG, JPG or WEBP · Maximum 4 MB
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {preview && (
              <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={preview}
                  alt="Selected complaint evidence"
                  className="max-h-72 w-full object-contain"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-700 shadow"
                  aria-label="Remove selected image"
                >
                  <X size={17} />
                </button>
                {imageUrl && (
                  <p className="flex items-center gap-2 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={15} /> Image uploaded
                  </p>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || isUploading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting || uploading || isUploading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                {uploading || isUploading
                  ? "Uploading image..."
                  : "Submitting complaint..."}
              </>
            ) : (
              <>
                <Upload size={18} />
                Submit complaint
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
