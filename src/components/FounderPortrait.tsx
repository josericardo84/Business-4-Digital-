/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Camera, Trash2, UploadCloud } from 'lucide-react';

export default function FounderPortrait() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedPhoto = localStorage.getItem('founder_photo');
    if (savedPhoto) {
      setPhotoUrl(savedPhoto);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('founder_photo', base64String);
        setPhotoUrl(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    localStorage.removeItem('founder_photo');
    setPhotoUrl(null);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative aspect-square w-full bg-neutral-950 rounded-2xl overflow-hidden border border-neutral-900 group shadow-2xl">
      {/* Red & Blue Dramatic Backlighting (Matching the uploaded photo background) */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-blue-600/30 transition-colors duration-500"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 bg-red-650/25 rounded-full blur-[80px] pointer-events-none group-hover:bg-red-650/35 transition-colors duration-500"></div>

      {/* Decorative vector matrix lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]"></div>

      {/* Corporate portrait of the founder, José Ricardo Santana */}
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <div 
          onClick={triggerFileInput}
          className="relative w-full h-full rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 flex items-center justify-center cursor-pointer group/inner"
        >
          {/* Subtle backlights inside card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/20 via-transparent to-red-950/25 z-0"></div>
          
          {/* Portrait Image */}
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="José Ricardo Santana"
              className="w-full h-full object-cover object-top z-10 transition-transform duration-700 group-hover/inner:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
          ) : (
            /* Close likeness placeholder (bearded professional male in dark top) */
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800"
              alt="José Ricardo Santana (Placeholder)"
              className="w-full h-full object-cover object-top mix-blend-luminosity opacity-85 z-10 transition-transform duration-700 group-hover/inner:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
          )}

          {/* Interactive Upload/Hover State overlay */}
          <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover/inner:opacity-100 z-30 flex flex-col items-center justify-center gap-2 transition-opacity duration-300">
            <div className="w-12 h-12 rounded-full bg-red-650/15 border border-red-500/30 flex items-center justify-center text-red-500">
              <Camera className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-xs font-display font-bold text-white uppercase tracking-wider">
              {photoUrl ? 'Alterar Minha Foto' : 'Enviar Minha Foto Real'}
            </span>
            <span className="text-[9px] font-mono text-neutral-400 max-w-[200px] text-center px-4">
              Clique para fazer upload da foto com braços cruzados que você enviou no chat!
            </span>
          </div>
          
          {/* Creative Lighting Overlays (Blue on left, Red on right) mimicking high-contrast flash portrait */}
          {!photoUrl && (
            <>
              <div className="absolute inset-y-0 left-0 w-1/3 bg-blue-500/10 mix-blend-color-add z-20 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-1/3 bg-red-500/15 mix-blend-color-add z-20 pointer-events-none"></div>
            </>
          )}
          
          {/* Vignette border */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/10 z-30 pointer-events-none"></div>
          
          {/* Premium overlay metrics tag */}
          <div className="absolute bottom-4 left-4 right-4 bg-neutral-900/90 backdrop-blur-md border border-neutral-800 rounded-xl p-3 z-40 flex items-center justify-between shadow-xl">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 font-bold uppercase">
                ESTRATEGISTA-CHEFE
              </span>
              <span className="text-xs font-display font-black text-white tracking-wide uppercase leading-none mt-0.5">
                José Ricardo Santana
              </span>
            </div>
            <div className="text-right flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              {photoUrl ? (
                <button
                  onClick={handleRemovePhoto}
                  className="p-1 px-2 text-[9px] font-mono text-red-500 uppercase font-bold bg-red-650/10 hover:bg-red-650/20 border border-red-500/30 rounded transition-colors flex items-center gap-1"
                  title="Restaurar padrão"
                >
                  <Trash2 className="w-3 h-3" />
                  REMOVER
                </button>
              ) : (
                <span className="text-[8px] font-mono text-red-500 uppercase font-bold px-1.5 py-0.5 bg-red-650/10 border border-red-500/20 rounded">
                  CNPJ ATIVO
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Decorative bottom corner label */}
      <span className="absolute top-5 right-5 text-[7px] font-mono text-neutral-500 tracking-[0.2em] uppercase z-40 select-none">
        B4D DIGITAL © 2019
      </span>
    </div>
  );
}
