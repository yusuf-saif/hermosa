import React, { useRef, useState } from 'react';
import { X, Eraser, CheckCircle2 } from 'lucide-react';

interface SignOffModalProps {
  open: boolean;
  onClose: () => void;
  initialName?: string;
  initialRank?: string;
  onConfirm: (data: { signedBy: string; signedRank: string; signatureDataUrl: string }) => void;
}

export const SignOffModal: React.FC<SignOffModalProps> = ({
  open,
  onClose,
  initialName = '',
  initialRank = 'Registrar',
  onConfirm,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [signedBy, setSignedBy] = useState(initialName);
  const [signedRank, setSignedRank] = useState(initialRank);

  if (!open) return null;

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0F172A';
    setDrawing(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUp = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSave = () => {
    if (!signedBy.trim()) return;
    const dataUrl = canvasRef.current?.toDataURL('image/png') || '';
    onConfirm({ signedBy: signedBy.trim(), signedRank, signatureDataUrl: dataUrl });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">In-Person Verification</p>
            <h2 className="text-lg font-bold text-slate-900">Supervisor Sign-Off</h2>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Supervisor Name</label>
            <input
              type="text"
              value={signedBy}
              onChange={(e) => setSignedBy(e.target.value)}
              placeholder="e.g. Dr. Musa Ibrahim"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">Rank / Designation</label>
            <select
              value={signedRank}
              onChange={(e) => setSignedRank(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              <option value="Medical Officer">Medical Officer</option>
              <option value="Registrar">Registrar</option>
              <option value="Senior Registrar">Senior Registrar</option>
              <option value="Consultant">Consultant</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-600">Signature</label>
              <button
                type="button"
                onClick={clearCanvas}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                <Eraser className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
            <canvas
              ref={canvasRef}
              width={360}
              height={130}
              onPointerDown={handleDown}
              onPointerMove={handleMove}
              onPointerUp={handleUp}
              className="mt-1.5 w-full touch-none rounded-2xl border border-dashed border-slate-300 bg-[#FAF9F6]"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={!signedBy.trim()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
          >
            <CheckCircle2 className="h-4 w-4" /> Confirm & Lock Verification Hash
          </button>
        </div>
      </div>
    </div>
  );
};
