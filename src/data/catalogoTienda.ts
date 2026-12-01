import type { ItemTienda } from '../interfaces/itemTienda'

export const catalogoTienda: ItemTienda[] = [
  {
    id: 1,
    nombre: 'Cyberpunk 2077',
    precio: 899,
    imagen: 'https://image.api.playstation.com/vulcan/ap/rnd/202008/0416/6Bo40lnWU0BhgrOUm7Cb6by3.png?w=780&thumb=false',
    stock: 'Disponible'
  },
  {
    id: 2,
    nombre: 'The Witcher 3: Wild Hunt',
    precio: 649,
    imagen: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/97cca1147b256f450331044255b1dbd2d57d609e/header_alt_assets_4.jpg?t=1788333513',
    stock: 'Disponible'
  },
  {
    id: 3,
    nombre: 'Elden Ring: Nightreign',
    precio: 1199,
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmUwvT8nZPLwHi7ltLTeJJYJ1NQLYfqNSjn7DmYHDW3ZLNQw6DriFkQbw&s=10',
    preventa: true,
    fechaPreventa: '2026-12-10',
    stock: 'Próximamente'
  },
  {
    id: 4,
    nombre: 'Hollow Knight: Silksong',
    precio: 499,
    imagen: 'https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch2/70010000105851/8787627be7f26ae7984456ffd9af17bea845032cebbf59fe6eeb596dea6bb20e',
    preventa: true,
    fechaPreventa: '2026-12-18',
    stock: 'Próximamente'
  },
  {
    id: 5,
    nombre: 'Forza Horizon 5',
    precio: 1099,
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjrngYM3YPrnmq9HdVbXxJIQVxqZb7EG-cKbFG15oYV8ap4q0dGI-q4QQj&s=10',
    stock: 'Últimas unidades'
  },
  {
    id: 6,
    nombre: 'Baldur’s Gate 3',
    precio: 1299,
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1Rbs5NX2Xy3iLxkCepE_7VT3XCaKbvmJXsyhuZEy7NBMaUHISzlhaHnW&s=10',
    stock: 'Disponible'
  }
]
