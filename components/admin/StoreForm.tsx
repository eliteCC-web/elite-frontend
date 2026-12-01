'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, Clock, ImagePlus, Loader2, Star, Trash2 } from 'lucide-react';
import type { CreateStoreDto, Store, StoreSchedule } from '@/services/store.service';
import SupabaseService from '@/services/supabase.service';
import { numeroLocal } from '@/lib/utils';

interface StoreFormProps {
  initialData?: Store;
  onSubmit: (data: CreateStoreDto) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

const DIAS = [
  { value: 'monday', label: 'Lunes' },
  { value: 'tuesday', label: 'Martes' },
  { value: 'wednesday', label: 'Miércoles' },
  { value: 'thursday', label: 'Jueves' },
  { value: 'friday', label: 'Viernes' },
  { value: 'saturday', label: 'Sábado' },
  { value: 'sunday', label: 'Domingo' },
];

const CATEGORIAS = [
  'Moda',
  'Calzado',
  'Joyería',
  'Relojes y accesorios',
  'Textiles',
  'Insumos',
  'Tecnología',
  'Belleza',
  'Comidas',
  'Hogar',
  'Banco',
  'Corresponsal',
];

const MAX_FOTOS = 15;
const MAX_MB = 5;

const horarioBase = (): StoreSchedule[] => DIAS.map((d) => ({ day: d.value, openTime: '09:00', closeTime: '18:00', isOpen: true }));

/** Número provisional para locales sin número conocido (la web no lo muestra). */
const numeroProvisional = (nombre: string) => {
  const base = nombre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 30);
  return `SN-${base || 'local'}-${Date.now().toString(36)}`;
};

type Foto = { tipo: 'guardada'; path: string } | { tipo: 'nueva'; file: File; vista: string };

/**
 * Formulario de tienda o servicio para el panel.
 * Conserva las fotos ya guardadas (se pueden quitar o elegir portada) y agrega nuevas;
 * el número de local y el teléfono son opcionales porque varios locales aún no los tienen.
 */
export default function StoreForm({ initialData, onSubmit, onCancel, isSubmitting }: StoreFormProps) {
  const [nombre, setNombre] = useState(initialData?.name ?? '');
  const [categoria, setCategoria] = useState(initialData?.category ?? '');
  const [numero, setNumero] = useState(numeroLocal(initialData?.storeNumber) ?? '');
  const [piso, setPiso] = useState(initialData?.floor ?? '');
  const [telefono, setTelefono] = useState(initialData?.phone ?? '');
  const [descripcion, setDescripcion] = useState(initialData?.description ?? '');
  const [esServicio, setEsServicio] = useState(initialData?.isService ?? false);
  const [horarioPropio, setHorarioPropio] = useState(Boolean(initialData?.schedule?.length));
  const [horario, setHorario] = useState<StoreSchedule[]>(initialData?.schedule?.length ? initialData.schedule : horarioBase());
  const [fotos, setFotos] = useState<Foto[]>((initialData?.images ?? []).map((path) => ({ tipo: 'guardada', path })));
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [subiendo, setSubiendo] = useState<{ actual: number; total: number } | null>(null);

  // Libera las vistas previas al salir.
  useEffect(
    () => () => fotos.forEach((f) => f.tipo === 'nueva' && URL.revokeObjectURL(f.vista)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const ocupado = isSubmitting || subiendo !== null;
  const nuevas = useMemo(() => fotos.filter((f) => f.tipo === 'nueva').length, [fotos]);

  const agregarFotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivos = Array.from(e.target.files ?? []);
    e.target.value = '';
    const invalida = archivos.find((f) => !['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > MAX_MB * 1024 * 1024);
    if (invalida) {
      setErrores((p) => ({ ...p, fotos: `«${invalida.name}» no es JPG, PNG o WEBP, o pesa más de ${MAX_MB} MB.` }));
      return;
    }
    if (fotos.length + archivos.length > MAX_FOTOS) {
      setErrores((p) => ({ ...p, fotos: `Máximo ${MAX_FOTOS} fotos por local.` }));
      return;
    }
    setErrores((p) => {
      const resto = { ...p };
      delete resto.fotos;
      return resto;
    });
    setFotos((p) => [...p, ...archivos.map((file) => ({ tipo: 'nueva' as const, file, vista: URL.createObjectURL(file) }))]);
  };

  const quitarFoto = (i: number) =>
    setFotos((p) => {
      const f = p[i];
      if (f?.tipo === 'nueva') URL.revokeObjectURL(f.vista);
      return p.filter((_, j) => j !== i);
    });

  const hacerPortada = (i: number) => setFotos((p) => [p[i], ...p.filter((_, j) => j !== i)]);

  const cambiarDia = (i: number, campo: keyof StoreSchedule, valor: string | boolean) =>
    setHorario((p) => p.map((d, j) => (j === i ? { ...d, [campo]: valor } : d)));

  const validar = () => {
    const e: Record<string, string> = {};
    if (!nombre.trim()) e.nombre = 'Escribe el nombre del local.';
    if (fotos.length === 0) e.fotos = 'Agrega al menos una foto: es la que se ve en el directorio.';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validar()) return;

    let paths: string[];
    try {
      const total = nuevas;
      let actual = 0;
      paths = [];
      for (const f of fotos) {
        if (f.tipo === 'guardada') {
          paths.push(f.path);
          continue;
        }
        setSubiendo({ actual: ++actual, total });
        const r = await SupabaseService.uploadImage(f.file, 'store-images');
        if (r.error || !r.path) throw new Error(r.error || 'sin ruta');
        // Mismo formato que las fotos ya guardadas: /media/<carpeta>/<archivo>.
        paths.push(`/media/${r.path}`);
      }
    } catch {
      setErrores((p) => ({ ...p, fotos: 'No se pudieron subir las fotos. Revisa la conexión e inténtalo de nuevo.' }));
      setSubiendo(null);
      return;
    }
    setSubiendo(null);

    // Si no hay número conocido se conserva el provisional que ya tenía (o se crea uno).
    const anterior = initialData?.storeNumber;
    const storeNumber = numero.trim() || (anterior && !numeroLocal(anterior) ? anterior : numeroProvisional(nombre));

    await onSubmit({
      storeNumber,
      name: nombre.trim(),
      category: categoria.trim() || undefined,
      floor: piso.trim() || undefined,
      phone: telefono.trim(),
      description: descripcion.trim(),
      images: paths,
      schedule: horarioPropio ? horario : null,
      isService: esServicio,
    });
  };

  const campo = 'input w-full';
  const etiqueta = 'mb-1 block text-sm font-medium text-neutral-800';
  const ayuda = 'mt-1 text-xs text-neutral-500';

  return (
    <form onSubmit={enviar} className="space-y-8" noValidate>
      <section className="space-y-4">
        <div>
          <label htmlFor="nombre" className={etiqueta}>
            Nombre del local *
          </label>
          <input id="nombre" className={`${campo} ${errores.nombre ? 'input-error' : ''}`} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej.: Joyería La Dinastía" />
          {errores.nombre && <p className="mt-1 text-sm text-red-600">{errores.nombre}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="categoria" className={etiqueta}>
              Categoría
            </label>
            <input id="categoria" list="categorias-tienda" className={campo} value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Ej.: Moda" />
            <datalist id="categorias-tienda">
              {CATEGORIAS.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            <p className={ayuda}>Elige una de la lista o escribe otra.</p>
          </div>
          <div>
            <span className={etiqueta}>Tipo</span>
            <div className="flex gap-2" role="radiogroup" aria-label="Tipo">
              {[
                { v: false, t: 'Tienda' },
                { v: true, t: 'Servicio' },
              ].map((o) => (
                <button
                  key={o.t}
                  type="button"
                  role="radio"
                  aria-checked={esServicio === o.v}
                  onClick={() => setEsServicio(o.v)}
                  className={`min-h-[44px] flex-1 rounded-lg border px-3 text-sm font-medium transition ${
                    esServicio === o.v ? 'border-secondary-500 bg-secondary-500 text-white' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  {o.t}
                </button>
              ))}
            </div>
            <p className={ayuda}>Servicio: bancos, corresponsales, cajeros…</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="numero" className={etiqueta}>
              Número de local
            </label>
            <input id="numero" className={campo} value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Ej.: 144A" />
            <p className={ayuda}>Opcional. Si lo dejas vacío no se muestra.</p>
          </div>
          <div>
            <label htmlFor="piso" className={etiqueta}>
              Piso
            </label>
            <input id="piso" className={campo} value={piso} onChange={(e) => setPiso(e.target.value)} placeholder="Ej.: 1" />
          </div>
          <div>
            <label htmlFor="telefono" className={etiqueta}>
              Teléfono o WhatsApp
            </label>
            <input id="telefono" type="tel" inputMode="tel" className={campo} value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Ej.: 3001234567" />
          </div>
        </div>

        <div>
          <label htmlFor="descripcion" className={etiqueta}>
            Descripción
          </label>
          <textarea id="descripcion" rows={4} className={campo} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Qué vende o qué servicio presta el local." />
        </div>
      </section>

      <section className="space-y-3 border-t border-neutral-200 pt-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="flex items-center gap-2 text-base font-semibold text-neutral-900">
            <ImagePlus size={18} aria-hidden="true" /> Fotos *
          </h3>
          <span className="text-xs text-neutral-500">
            {fotos.length}/{MAX_FOTOS}
          </span>
        </div>
        <p className="text-sm text-neutral-600">La primera es la portada que se ve en el directorio y en la portada del sitio.</p>

        {fotos.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {fotos.map((f, i) => (
              <li key={f.tipo === 'guardada' ? f.path : f.vista} className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="relative aspect-[4/3] bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.tipo === 'guardada' ? f.path : f.vista} alt={`Foto ${i + 1}`} className="size-full object-cover" />
                  {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-neutral-900">Portada</span>}
                  {f.tipo === 'nueva' && <span className="absolute right-2 top-2 rounded-full bg-secondary-500 px-2 py-0.5 text-xs font-semibold text-white">Nueva</span>}
                </div>
                <div className="flex">
                  {i > 0 && (
                    <button type="button" onClick={() => hacerPortada(i)} className="flex min-h-[40px] flex-1 items-center justify-center gap-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50">
                      <Star size={14} aria-hidden="true" /> Portada
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => quitarFoto(i)}
                    className="flex min-h-[40px] flex-1 items-center justify-center gap-1 text-xs font-medium text-red-600 hover:bg-red-50"
                    aria-label={`Quitar foto ${i + 1}`}
                  >
                    <Trash2 size={14} aria-hidden="true" /> Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {fotos.length < MAX_FOTOS && (
          <label className="flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-300 p-4 text-sm text-neutral-700 hover:border-secondary-500 hover:text-secondary-500">
            <ImagePlus size={22} aria-hidden="true" />
            Agregar fotos
            <span className="text-xs text-neutral-500">JPG, PNG o WEBP, hasta {MAX_MB} MB cada una</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={agregarFotos} />
          </label>
        )}
        {errores.fotos && (
          <p className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={16} aria-hidden="true" /> {errores.fotos}
          </p>
        )}
      </section>

      <section className="space-y-3 border-t border-neutral-200 pt-6">
        <h3 className="flex items-center gap-2 text-base font-semibold text-neutral-900">
          <Clock size={18} aria-hidden="true" /> Horario
        </h3>
        <label className="flex items-start gap-3 text-sm text-neutral-700">
          <input type="checkbox" className="mt-0.5 size-4" checked={horarioPropio} onChange={(e) => setHorarioPropio(e.target.checked)} />
          <span>
            Este local tiene un horario distinto al del centro comercial
            <span className="block text-xs text-neutral-500">Si no lo marcas, se entiende que abre en el horario del centro comercial.</span>
          </span>
        </label>
        {horarioPropio && (
          <div className="space-y-2">
            {horario.map((d, i) => (
              <div key={d.day} className="flex flex-wrap items-center gap-3 rounded-lg bg-neutral-50 p-3">
                <label className="flex min-w-[120px] items-center gap-2 text-sm font-medium">
                  <input type="checkbox" className="size-4" checked={d.isOpen} onChange={(e) => cambiarDia(i, 'isOpen', e.target.checked)} />
                  {DIAS.find((x) => x.value === d.day)?.label}
                </label>
                {d.isOpen ? (
                  <span className="flex items-center gap-2 text-sm">
                    <input type="time" aria-label="Abre" className="input py-1" value={d.openTime} onChange={(e) => cambiarDia(i, 'openTime', e.target.value)} />
                    a
                    <input type="time" aria-label="Cierra" className="input py-1" value={d.closeTime} onChange={(e) => cambiarDia(i, 'closeTime', e.target.value)} />
                  </span>
                ) : (
                  <span className="text-sm text-neutral-500">Cerrado</span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="btn btn-outline" disabled={ocupado}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={ocupado}>
          {ocupado ? (
            <>
              <Loader2 size={16} className="mr-2 animate-spin" aria-hidden="true" />
              {subiendo ? `Subiendo fotos ${subiendo.actual}/${subiendo.total}…` : 'Guardando…'}
            </>
          ) : (
            <>
              <Check size={16} className="mr-2" aria-hidden="true" />
              Guardar
            </>
          )}
        </button>
      </div>
    </form>
  );
}
