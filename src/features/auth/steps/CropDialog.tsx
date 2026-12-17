"use client";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";

const PREVIEW = 376;
const RING = 280;

function Shell({ title, hint, onCancel, action, children }: { title: string; hint: string; onCancel: () => void; action: ReactNode; children: ReactNode }) {
  return (
    <Modal label={title} onClose={onCancel} scrim="backdrop:bg-white/20" className="w-[440px] rounded-[20px] p-8 text-center font-inter">
      <div className="flex flex-col gap-5">
        <h2 className="text-[22px] leading-[27px] font-bold">{title}</h2>
        <p className="text-[13px] leading-4 text-body">{hint}</p>
        {children}
        <div className="flex items-center justify-between">
          <button type="button" onClick={onCancel} className="w-[157px] cursor-pointer text-sm font-medium text-body">
            Cancel
          </button>
          {action}
        </div>
      </div>
    </Modal>
  );
}

export function UploadFailed({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <Shell
      title="Upload failed"
      hint="Check your connection and try again."
      onCancel={onCancel}
      action={<Button onClick={onRetry} className="w-[206px] font-medium">Try Again</Button>}
    >
      <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-xl bg-chip text-sm font-medium">
        <Icon name="warning" size={24} />
        Upload failed
      </div>
    </Shell>
  );
}

export function CropDialog({ image, src, onCancel, onSave }: { image: HTMLImageElement; src: string; onCancel: () => void; onSave: (dataUrl: string) => void }) {
  const [zoom, setZoom] = useState(1);
  const scale = (PREVIEW / Math.min(image.naturalWidth, image.naturalHeight)) * zoom;

  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = RING;
    const side = RING / scale;
    canvas.getContext("2d")?.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, RING, RING);
    onSave(canvas.toDataURL("image/jpeg", 0.9));
  }

  return (
    <Shell
      title="Crop your photo"
      hint="For best results, use a PNG or JPG image at least 300 × 300px."
      onCancel={onCancel}
      action={<Button onClick={save} className="w-[206px] font-medium">Save Photo</Button>}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <div
          className="absolute inset-0 bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${src})`, backgroundSize: `${image.naturalWidth * scale}px ${image.naturalHeight * scale}px` }}
        />
        <div aria-hidden className="absolute top-1/2 left-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_200px_rgba(0,0,0,0.35)]" />
      </div>
      <div className="flex items-center gap-3">
        <Icon name="image" size={12} />
        <input type="range" aria-label="Zoom" min={1} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="slider flex-1" />
        <Icon name="image" size={16} />
      </div>
    </Shell>
  );
}
