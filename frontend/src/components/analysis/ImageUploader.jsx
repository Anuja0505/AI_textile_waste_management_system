import { useRef } from "react";
import { Upload, X } from "lucide-react";

function ImageUploader({
    previews,
    onChange,
    onClear
}) {
    const fileInputRef = useRef(null);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    return (
        <div className="space-y-6 relative">
            <label
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="
                    border-2
                    border-dashed
                    border-border-custom
                    rounded-2xl
                    h-80
                    flex
                    flex-col
                    justify-center
                    items-center
                    cursor-pointer
                    bg-slate-50/50
                    hover:bg-slate-50
                    hover:border-primary/50
                    focus:outline-none
                    focus:ring-2
                    focus:ring-primary/20
                    focus:border-primary
                    transition-all
                    duration-200
                    w-full
                    relative
                    select-none
                "
            >
                {previews.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 w-full h-full overflow-auto">
                        {previews.map((preview, index) => (
                            <img
                                key={index}
                                src={preview}
                                alt={`Textile fabric sample upload preview ${index + 1}`}
                                className="rounded-xl h-32 w-full object-cover border border-slate-200 shadow-sm"
                            />
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="w-12 h-12 rounded-xl bg-primary/5 border border-primary/10 text-primary flex items-center justify-center mb-4">
                            <Upload size={22} />
                        </div>

                        <p className="font-semibold text-text-primary text-sm">
                            Upload Fabric Images
                        </p>

                        <p className="text-xs text-text-secondary mt-1">
                            Drag & drop or click to select files (JPG, PNG, JPEG)
                        </p>

                        <p className="text-[10px] text-text-secondary/50 mt-1">
                            You can select multiple images
                        </p>
                    </>
                )}
                
                <input
                    ref={fileInputRef}
                    hidden
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={onChange}
                />
            </label>

            {/* Clear Button */}
            {previews.length > 0 && onClear && (
                <button
                    type="button"
                    onClick={onClear}
                    className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-danger hover:bg-red-50 hover:text-red-700 shadow-sm hover:border-red-200/50 transition cursor-pointer z-10"
                >
                    <X size={14} />
                    Clear All
                </button>
            )}
        </div>
    );
}

export default ImageUploader;