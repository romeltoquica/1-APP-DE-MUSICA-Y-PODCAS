// ============================================
// SEMANA 08 — PROYECTO: Gestión de Inventario
// Dominio: App de Música y Podcast
// ============================================

"use strict";

// ---- CONFIGURA TU DOMINIO ----
const DOMAIN_NAME = "App de Música y Podcast";
const VALUE_LABEL = "episodios";

// ============================================
// 1. ARRAY INICIAL — Define tu inventario
// ============================================

const items = [
  { id: 1, name: "Crónicas del Sonido",   category: "podcast",  popularity: 87, duration: 48, active: true  },
  { id: 2, name: "Historias que Suenan",  category: "podcast",  popularity: 73, duration: 35, active: true  },
  { id: 3, name: "Neon Dreams",           category: "song",     popularity: 94, duration: 4,  active: true  },
  { id: 4, name: "Lluvia de Julio",       category: "song",     popularity: 48, duration: 3,  active: false },
  { id: 5, name: "Ondas Invisibles",      category: "playlist", popularity: 79, duration: 62, active: true  },
];

// ============================================
// 2. FUNCIONES DE GESTIÓN
// ============================================

const addItem = (newItem) => {
  items.push(newItem);
  console.log(`Agregado: ${newItem.name}`);
};

const removeLastItem = () => {
  const removed = items.pop();
  console.log(`Eliminado (último): ${removed.name}`);
  return removed;
};

const addPriorityItem = (priorityItem) => {
  items.unshift(priorityItem);
  console.log(`Elemento prioritario agregado: ${priorityItem.name}`);
};

const removeByIndex = (index) => {
  const removed = items.splice(index, 1)[0];
  console.log(`Eliminado en posición ${index}: ${removed.name}`);
};

const getActiveItems = () => {
  return items.filter((episode) => episode.active === true);
};

const findByName = (name) => {
  return items.find((episode) => episode.name === name);
};

const formatItem = (item) => {
  return `[${item.id}] ${item.name} — ${item.category} — popularidad: ${item.popularity} — ${item.duration} min — ${item.active ? "Activo" : "Inactivo"}`;
};

// ============================================
// 3. REPORTE
// ============================================

console.log(`\n${"=".repeat(50)}`);
console.log(`📦 GESTIÓN DE ${DOMAIN_NAME.toUpperCase()}`);
console.log(`${"=".repeat(50)}\n`);

// Estado inicial
console.log(`📋 Inventario inicial (${items.length} ${VALUE_LABEL}):`);
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Operaciones de mutación ---\n");

// Agregar un nuevo episodio al final
addItem({ id: 6, name: "Frecuencia Libre", category: "podcast", popularity: 55, duration: 29, active: false });

// Agregar un episodio prioritario al inicio
addPriorityItem({ id: 0, name: "Especial de Lanzamiento", category: "podcast", popularity: 99, duration: 60, active: true });

// Eliminar el elemento en posición 2 (del medio)
removeByIndex(2);

// Eliminar el último elemento
removeLastItem();

console.log("\n--- Inventario después de mutaciones ---\n");
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Búsqueda y filtrado ---\n");

// Buscar por nombre
const found = findByName("Neon Dreams");
console.log(`Búsqueda "Neon Dreams": ${found ? formatItem(found) : "No encontrado"}`);

// Mostrar cuántos están activos
const activeItems = getActiveItems();
console.log(`Episodios activos: ${activeItems.length} de ${items.length}`);

// Snapshot inmutable con spread — agregar elemento extra sin modificar items
const snapshot = [...items, { id: 99, name: "Vista Previa Beta", category: "podcast", popularity: 40, duration: 10, active: false }];
console.log(`\nSnapshot (sin modificar items): ${snapshot.length} ${VALUE_LABEL}`);

console.log("\n--- Transformación con map ---\n");

// Array de solo los nombres
const names = items.map((item) => item.name);
console.log("Nombres en catálogo:", names.join(", "));

// Popularidad ajustada con boost del 10%
const boostedPopularity = items.map((item) => ({
  name: item.name,
  popularidadBoost: +(item.popularity * 1.1).toFixed(1),
}));
boostedPopularity.forEach((e) => console.log(`  ${e.name} → popularidad con boost: ${e.popularidadBoost}`));

console.log("\n--- Resumen final ---\n");
console.log(`Total en inventario: ${items.length} ${VALUE_LABEL}`);
const activeCount = getActiveItems().length;
console.log(`Activos: ${activeCount} | Inactivos: ${items.length - activeCount}`);

console.log(`\n${"=".repeat(50)}`);
console.log("✅ Reporte completado");
console.log(`${"=".repeat(50)}\n`);