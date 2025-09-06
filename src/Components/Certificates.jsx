 import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { uploadCertificate, listCertificates, deleteCertificate } from "../firebase";

export default function Certificates() {
  const [files, setFiles] = useState([]); // { name, url }
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const fileRef = useRef(null);
  const dropRef = useRef(null);

  useEffect(() => {
    loadList();
  }, []);

  async function loadList() {
    try {
      const items = await listCertificates();
      setFiles(items);
    } catch (err) {
      console.error("listCertificates:", err);
    }
  }

  async function handleFile(file) {
    if (!file) return;
    setError("");
    setUploading(true);
    setProgress(0);
    try {
      const result = await uploadCertificate(file, (p) => setProgress(p));
      setFiles((prev) => [
        { name: result.name, url: result.url, origName: result.origName || file.name },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
      setError("Upload failed. Try again.");
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function onInputChange(e) {
    const f = e.target.files?.[0];
    handleFile(f);
  }

  // drag & drop handlers
  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    const onDragOver = (e) => {
      e.preventDefault();
      el.classList.add("ring-4", "ring-indigo-200");
    };
    const onDragLeave = (e) => {
      e.preventDefault();
      el.classList.remove("ring-4", "ring-indigo-200");
    };
    const onDrop = (e) => {
      e.preventDefault();
      el.classList.remove("ring-4", "ring-indigo-200");
      const f = e.dataTransfer?.files?.[0];
      handleFile(f);
    };

    el.addEventListener("dragover", onDragOver);
    el.addEventListener("dragleave", onDragLeave);
    el.addEventListener("drop", onDrop);
    return () => {
      el.removeEventListener("dragover", onDragOver);
      el.removeEventListener("dragleave", onDragLeave);
      el.removeEventListener("drop", onDrop);
    };
  }, []);

  async function handleDelete(itemName) {
    if (!confirm("Delete this certificate?")) return;
    try {
      await deleteCertificate(itemName);
      setFiles((prev) => prev.filter((f) => f.name !== itemName));
    } catch (err) {
      console.error(err);
      alert("Delete failed. Check Firebase rules/permissions.");
    }
  }

  return (
    <section id="certificates" className="py-16 px-6 md:px-20 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-600 mb-6">
          Certificates
        </h2>
        <p className="text-gray-600 mb-6">
          Upload your certificates here (PDF / JPG / PNG). They will be stored securely and available to download.
        </p>

        {/* Upload Card */}
        <div
          ref={dropRef}
          className="border-2 border-dashed border-gray-200 rounded-xl p-6 mb-6 bg-gray-50"
        >
          <h3 className="font-semibold text-lg mb-2">Upload Certificate</h3>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <label className="btn btn-primary cursor-pointer">
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={onInputChange}
                className="hidden"
              />
              Choose File
            </label>

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn btn-secondary"
            >
              Browse
            </button>
          </div>

          {/* Progress */}
          {uploading && (
            <div className="mt-4">
              <div className="text-sm text-gray-600 mb-2">Uploading: {progress}%</div>
              <div className="w-full bg-gray-200 rounded h-3 overflow-hidden">
                <div className="h-3 bg-indigo-600" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
          {error && <div className="text-sm text-red-600 mt-2">{error}</div>}
        </div>

        {/* Certificates grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {files.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-gray-500 col-span-full"
              >
                No certificates uploaded yet.
              </motion.div>
            )}

            {files.map((f) => (
              <motion.div
                key={f.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 border rounded-lg bg-white shadow hover:shadow-lg transition"
              >
                <div className="flex flex-col gap-2">
                  <div className="font-semibold truncate">
                    {f.origName || f.name}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm px-3 py-1 border rounded-md hover:bg-indigo-50"
                    >
                      View
                    </a>
                    <a
                      href={f.url}
                      download
                      className="text-sm px-3 py-1 border rounded-md hover:bg-green-50"
                    >
                      Download
                    </a>
                    <button
                      onClick={() => handleDelete(f.name)}
                      className="text-sm px-3 py-1 border rounded-md text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
