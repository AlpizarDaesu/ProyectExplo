<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { ItemTienda } from '../interfaces/itemTienda'
import { catalogoTienda } from '../data/catalogoTienda'
import { currentUser } from '../stores/auth'

const router = useRouter()
const items = catalogoTienda.filter((item) => item.preventa)

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  }).format(price)

const addToCalendar = (item: ItemTienda) => {
  if (!currentUser.value) {
    void router.push('/inscribirse')
    return
  }

  if (currentUser.value.rol !== 'Usuario') {
    void router.push('/lobby')
    return
  }

  if (!item.fechaPreventa) return

  const storageKey = 'preventasUsuario'
  const stored = localStorage.getItem(storageKey)
  let preventas: Array<{ id: string; title: string; date: string; platform: string }> = []

  if (stored) {
    try {
      preventas = JSON.parse(stored)
    } catch {
      localStorage.removeItem(storageKey)
    }
  }

  if (!preventas.some((preventa) => preventa.title === item.nombre)) {
    preventas.push({
      id: `producto-${item.id}`,
      title: item.nombre,
      date: item.fechaPreventa,
      platform: 'PC'
    })
    localStorage.setItem(storageKey, JSON.stringify(preventas))
  }

  void router.push('/calendario')
}
</script>

<template>
  <main class="store">
    <section class="store-heading" aria-labelledby="preorder-title">
      <div>
        <p class="eyebrow">THE GAMERSHOP · PRÓXIMAMENTE</p>
        <h1 id="preorder-title">Juegos en preventa</h1>
        <p class="intro">Reserva tus próximos juegos y agrega su fecha de lanzamiento al calendario.</p>
      </div>
    </section>

    <section class="catalog" aria-label="Juegos en preventa">
      <article v-for="item in items" :key="item.id" class="game-card">
        <div class="game-art">
          <img :src="item.imagen" :alt="`Imagen de ${item.nombre}`" loading="lazy">
          <span class="badge preorder">Preventa</span>
        </div>
        <div class="game-info">
          <p class="platform">PC <span aria-hidden="true">·</span> Global</p>
          <h2>{{ item.nombre }}</h2>
          <p class="availability upcoming">
            <span class="status-dot" aria-hidden="true"></span>
            {{ item.stock }}
          </p>
          <div class="purchase-row">
            <p class="price">{{ formatPrice(item.precio) }}</p>
            <button
              type="button"
              class="add-button"
              @click="addToCalendar(item)"
            >
              Agregar al calendario
            </button>
          </div>
        </div>
      </article>
      <p v-if="items.length === 0" class="empty-message">
        No hay juegos disponibles en preventa por el momento.
      </p>
    </section>
  </main>
</template>

<style scoped>
.store {
  width: min(1200px, calc(100% - 3rem));
  margin: 0 auto;
  padding: 3.5rem 0 5rem;
}

.store-heading {
  margin-bottom: 2rem;
}

.eyebrow {
  margin-bottom: 0.55rem;
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.store-heading h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  letter-spacing: -0.04em;
}

.intro {
  margin-top: 0.5rem;
  color: var(--muted);
}

.catalog {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 235px), 1fr));
  gap: 1.25rem;
}

.game-card {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface);
  box-shadow: 0 10px 24px var(--shadow);
  transition: transform 180ms ease, border-color 180ms ease;
}

.game-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-strong);
}

.game-art {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: var(--surface-raised);
}

.game-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 250ms ease;
}

.game-card:hover .game-art img {
  transform: scale(1.04);
}

.badge {
  position: absolute;
  top: 0.8rem;
  left: 0.8rem;
  padding: 0.3rem 0.55rem;
  border-radius: 0.4rem;
  color: white;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
}

.preorder {
  background: var(--accent-strong);
}

.game-info {
  padding: 1rem;
}

.platform {
  margin-bottom: 0.4rem;
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.game-info h2 {
  min-height: 3.2rem;
  font-size: 1.05rem;
  line-height: 1.5;
}

.availability {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.65rem;
  font-size: 0.8rem;
}

.availability.upcoming {
  color: #c4b5fd;
}

.status-dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: currentColor;
}

.purchase-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border);
}

.price {
  color: var(--text-h);
  font-size: 1.2rem;
  font-weight: 800;
  white-space: nowrap;
}

.add-button {
  padding: 0.55rem 0.7rem;
  border: 0;
  border-radius: 0.55rem;
  background: var(--accent-strong);
  color: white;
  cursor: pointer;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  transition: background 160ms ease;
}

.add-button:hover {
  background: var(--accent);
}

.empty-message {
  color: var(--muted);
}

@media (max-width: 560px) {
  .store {
    width: min(100% - 2rem, 1200px);
    padding-top: 2rem;
  }
}
</style>
