"use client";

import { useRef } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

type CategoryOption = { name: string; slug: string };

export function CatalogFilters({
  basePath,
  categories,
  showCategory = true,
  initial,
}: {
  basePath: string;
  categories: CategoryOption[];
  showCategory?: boolean;
  initial: {
    q?: string;
    categoria?: string;
    precio?: string;
    orden?: string;
    disponible?: string;
  };
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={basePath}
      method="get"
      className="rounded-[1.4rem] border border-line bg-white p-4 shadow-sm"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label htmlFor="catalog-q" className="field-label">
            Buscar
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              id="catalog-q"
              name="q"
              type="search"
              defaultValue={initial.q ?? ""}
              placeholder="Nombre o principio activo"
              className="field-input pl-10"
            />
          </div>
        </div>

        {showCategory ? (
          <div className="lg:w-48">
            <label htmlFor="catalog-category" className="field-label">
              Categoría
            </label>
            <select
              id="catalog-category"
              name="categoria"
              defaultValue={initial.categoria ?? ""}
              onChange={() => formRef.current?.requestSubmit()}
              className="field-input"
            >
              <option value="">Todas</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="lg:w-40">
          <label htmlFor="catalog-price" className="field-label">
            Precio máximo
          </label>
          <select
            id="catalog-price"
            name="precio"
            defaultValue={initial.precio ?? ""}
            onChange={() => formRef.current?.requestSubmit()}
            className="field-input"
          >
            <option value="">Todos los precios</option>
            {[40, 50, 60, 75, 100].map((price) => (
              <option key={price} value={price}>
                Hasta {price} €
              </option>
            ))}
          </select>
        </div>

        <div className="lg:w-52">
          <label htmlFor="catalog-sort" className="field-label">
            Ordenar por
          </label>
          <select
            id="catalog-sort"
            name="orden"
            defaultValue={initial.orden ?? ""}
            onChange={() => formRef.current?.requestSubmit()}
            className="field-input"
          >
            <option value="">Relevancia</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="nombre">Nombre</option>
          </select>
        </div>

        <label className="flex h-12 items-center gap-2.5 rounded-xl border border-line bg-canvas px-3 text-sm font-semibold text-navy-900 lg:w-auto">
          <input
            type="checkbox"
            name="disponible"
            value="1"
            defaultChecked={initial.disponible === "1"}
            onChange={() => formRef.current?.requestSubmit()}
            className="size-4 accent-green-600"
          />
          Solo disponibles
        </label>

        <button type="submit" className="button-primary lg:min-h-12">
          <SlidersHorizontal className="size-4" aria-hidden />
          Aplicar
        </button>
      </div>
    </form>
  );
}
