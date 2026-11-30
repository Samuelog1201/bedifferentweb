"use client";

import Image from "next/image";
import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

type EditorialPhoto = {
  src: string;
  alt: string;
  caption: string;
};

type LightboxEntry = EditorialPhoto & { closing: boolean };
type OpenLightbox = (photo: EditorialPhoto, trigger: HTMLButtonElement) => void;

const EditorialLightboxContext = createContext<OpenLightbox | null>(null);

export function EditorialLightboxProvider({ children }: { children: ReactNode }) {
  const [entry, setEntry] = useState<LightboxEntry | null>(null);
  const isOpen = entry !== null;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = useCallback<OpenLightbox>((photo, trigger) => {
    triggerRef.current = trigger;
    setEntry({ ...photo, closing: false });
  }, []);

  const closeLightbox = useCallback(() => {
    setEntry((current) => current && !current.closing ? { ...current, closing: true } : current);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeLightbox]);

  useEffect(() => {
    if (!entry?.closing) return;

    const timeout = window.setTimeout(() => {
      setEntry(null);
      triggerRef.current?.focus();
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [entry?.closing]);

  function closeOnBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) closeLightbox();
  }

  return (
    <EditorialLightboxContext.Provider value={openLightbox}>
      {children}
      {entry && (
        <div
          aria-describedby="editorial-lightbox-caption"
          aria-label="Fotografía ampliada"
          aria-modal="true"
          className={`editorial-lightbox${entry.closing ? " is-closing" : ""}`}
          onClick={closeOnBackdrop}
          role="dialog"
        >
          <button
            aria-label="Cerrar fotografía ampliada"
            className="editorial-lightbox-close"
            onClick={closeLightbox}
            ref={closeRef}
            type="button"
          >
            <X aria-hidden="true" size={22} />
          </button>
          <div className="editorial-lightbox-content">
            <div className="editorial-lightbox-frame">
              <Image
                alt={entry.alt}
                className="editorial-lightbox-image"
                fill
                quality={95}
                sizes="100vw"
                src={entry.src}
              />
            </div>
            <p className="editorial-lightbox-caption" id="editorial-lightbox-caption">{entry.caption}</p>
          </div>
        </div>
      )}
    </EditorialLightboxContext.Provider>
  );
}

export function EditorialLightboxTrigger({
  alt,
  caption,
  children,
  className,
  src,
}: EditorialPhoto & { children: ReactNode; className?: string }) {
  const openLightbox = useContext(EditorialLightboxContext);

  if (!openLightbox) {
    throw new Error("EditorialLightboxTrigger must be rendered inside EditorialLightboxProvider.");
  }

  return (
    <button
      aria-label={`Ampliar fotografía: ${caption}`}
      className={`editorial-lightbox-trigger${className ? ` ${className}` : ""}`}
      onClick={(event) => openLightbox({ src, alt, caption }, event.currentTarget)}
      type="button"
    >
      {children}
    </button>
  );
}
