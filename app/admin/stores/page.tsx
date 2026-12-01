'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ImageOff, Pencil, Plus, Search, Store as StoreIcon, Trash2 } from 'lucide-react';
import StoreService, { type Store } from '@/services/store.service';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { numeroLocal } from '@/lib/utils';

type Filtro = 'todos' | 'tiendas' | 'servicios';

/** Tiendas y servicios del directorio: crear, editar y eliminar. */
export default function StoresPage() {
  const [tiendas, setTiendas] = useState<Store[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [porEliminar, setPorEliminar] = useState<Store | null>(null);
  const [eliminando, setEliminando] = useState(false);

  const cargar = async () => {
    try {
      setCargando(true);
      setError(null);
      // El directorio es pequeño: se trae completo y se filtra aquí.
      const r = await StoreService.getAllStores(1, 200);
      setTiendas([...r.data].sort((a, b) => a.name.localeCompare(b.name, 'es')));
    } catch {
      setError('No se pudieron cargar los locales. Revisa la conexión e inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return tiendas.filter((t) => {
      if (filtro === 'tiendas' && t.isService) return false;
      if (filtro === 'servicios' && !t.isService) return false;
      if (!q) return true;
      return [t.name, t.category, numeroLocal(t.storeNumber)].some((v) => v?.toLowerCase().includes(q));
    });
  }, [tiendas, busqueda, filtro]);

  const eliminar = async () => {
    if (!porEliminar) return;
    try {
      setEliminando(true);
      await StoreService.deleteStore(porEliminar.id);
      setTiendas((p) => p.filter((t) => t.id !== porEliminar.id));
      setPorEliminar(null);
    } catch {
      setError(`No se pudo eliminar «${porEliminar.name}». Inténtalo de nuevo.`);
      setPorEliminar(null);
    } finally {
      setEliminando(false);
    }
  };

  const nTiendas = tiendas.filter((t) => !t.isService).length;
  const nServicios = tiendas.length - nTiendas;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Tiendas y servicios</h1>
          <p className="text-neutral-600">Lo que publiques aquí aparece en el directorio y en la portada del sitio.</p>
        </div>
        <Link href="/admin/stores/new" className="btn btn-primary">
          <Plus size={18} className="mr-2" aria-hidden="true" /> Nuevo local
        </Link>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Buscar</span>
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
          <input className="input w-full pl-10" placeholder="Buscar por nombre, categoría o número" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </label>
        <div className="flex gap-2" role="tablist" aria-label="Tipo">
          {(
            [
              ['todos', `Todos (${tiendas.length})`],
              ['tiendas', `Tiendas (${nTiendas})`],
              ['servicios', `Servicios (${nServicios})`],
            ] as const
          ).map(([v, t]) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={filtro === v}
              onClick={() => setFiltro(v)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-medium transition ${filtro === v ? 'bg-secondary-500 text-white' : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-50'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button type="button" className="font-medium underline" onClick={cargar}>
            Reintentar
          </button>
        </div>
      )}

      {cargando ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i} className="h-40 animate-pulse rounded-xl bg-neutral-100" />
          ))}
        </ul>
      ) : visibles.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center">
          <StoreIcon size={28} className="mx-auto mb-3 text-neutral-400" aria-hidden="true" />
          <p className="font-medium text-neutral-900">{tiendas.length === 0 ? 'Aún no hay locales publicados' : 'Ningún local coincide con la búsqueda'}</p>
          {tiendas.length === 0 && (
            <Link href="/admin/stores/new" className="btn btn-primary mt-4 inline-flex">
              <Plus size={18} className="mr-2" aria-hidden="true" /> Crear el primero
            </Link>
          )}
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((t) => {
            const portada = t.images?.[0];
            const n = numeroLocal(t.storeNumber);
            return (
              <li key={t.id} className="flex overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-soft">
                <div className="w-28 shrink-0 bg-neutral-100 sm:w-32">
                  {portada ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={portada} alt="" className="size-full object-cover" loading="lazy" />
                  ) : (
                    <div className="flex size-full items-center justify-center text-neutral-400">
                      <ImageOff size={22} aria-label="Sin foto" />
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col p-4">
                  <p className="truncate font-semibold text-neutral-900">{t.name}</p>
                  <p className="truncate text-sm text-neutral-600">
                    {[t.isService ? 'Servicio' : 'Tienda', t.category, n ? `Local ${n}` : null].filter(Boolean).join(' · ')}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {t.images?.length ?? 0} {t.images?.length === 1 ? 'foto' : 'fotos'}
                    {!t.phone && ' · sin teléfono'}
                    {!n && ' · sin número de local'}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-3">
                    <Link href={`/admin/stores/${t.id}/edit`} className="btn btn-outline btn-sm">
                      <Pencil size={14} className="mr-1.5" aria-hidden="true" /> Editar
                    </Link>
                    <Link href={t.isService ? `/servicios/${t.id}` : `/tiendas/${t.id}`} target="_blank" className="btn btn-ghost btn-sm" aria-label={`Ver ${t.name} en el sitio`}>
                      <ExternalLink size={14} aria-hidden="true" />
                    </Link>
                    <button type="button" onClick={() => setPorEliminar(t)} className="btn btn-ghost btn-sm text-red-600 hover:bg-red-50" aria-label={`Eliminar ${t.name}`}>
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        isOpen={porEliminar !== null}
        title="Eliminar local"
        message={`«${porEliminar?.name ?? ''}» dejará de aparecer en el directorio y en la portada. Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={eliminar}
        onCancel={() => setPorEliminar(null)}
        onClose={() => setPorEliminar(null)}
        loading={eliminando}
        variant="danger"
      />
    </div>
  );
}
