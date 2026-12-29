
import { useRef, useState } from "react";
import { ImagePlus, X, UploadCloud } from "lucide-react";
import { compressImage } from "../../../utils/imageUtils";

function ImageUploader({ value, onChange, onError }) {
    const fileInputRef = useRef(null);
    const [preview, setPreview] = useState(value || "");
    const [loading, setLoading] = useState(false);

    const handleFileChange = async (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setLoading(true);
        onError?.("");

        try {
            const compressedImage = await compressImage(file);

            setPreview(compressedImage);
            onChange(compressedImage);
        } catch (error) {
            onError?.(error.message);
        } finally {
            setLoading(false);
            event.target.value = "";
        }
    };

    const removeImage = () => {
        setPreview("");
        onChange("");
        onError?.("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="space-y-3">
            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleFileChange}
                className="hidden"
            />

            {preview ? (
                <div className="relative max-w-md overflow-hidden rounded-2xl border border-slate-200">
                    <img
                        src={preview}
                        alt="Complaint preview"
                        className="h-56 w-full object-cover"
                    />

                    <button
                        type="button"
                        onClick={removeImage}
                        disabled={loading}
                        className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50"
                        aria-label="Remove image"
                    >
                        <X size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={loading}
                        className="absolute bottom-3 right-3 rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow"
                    >
                        Replace image
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                    className="flex min-h-44 w-full max-w-md flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-blue-500 hover:bg-blue-50"
                >
                    <UploadCloud size={32} className="mb-3 text-blue-600" />

                    <span className="font-semibold text-slate-800">
                        {loading ? "Processing image..." : "Upload complaint photo"}
                    </span>

                    <span className="mt-1 text-sm text-slate-500">
                        JPG, JPEG or PNG. Maximum 5 MB.
                    </span>
                </button>
            )}

            {loading && (
                <p className="text-sm text-blue-600">Compressing image...</p>
            )}
        </div>
    );
}

export default ImageUploader;
