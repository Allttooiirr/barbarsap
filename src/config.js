// Replace these demo details with the barbershop's real contacts and links.
export const shop = {
  name: 'NOIR', city: 'Актобе', address: 'ул. Абая, 00 · Актобе',
  phone: '+7 (700) 000-00-00', whatsapp: '77000000000',
  instagram: 'https://instagram.com/', maps: 'https://2gis.kz/',
  hours: 'Ежедневно · 10:00–22:00',
}
export const whatsappLink = (message = 'Здравствуйте! Хочу записаться в NOIR.') =>
  `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`
export const services = [
  { name: 'Мужская стрижка', desc: 'Форма, текстура и чистый финиш.', price: 'от 6 000 ₸', time: '45–60 мин' },
  { name: 'Стрижка машинкой', desc: 'Чёткие линии и идеальный переход.', price: 'от 4 000 ₸', time: '30 мин' },
  { name: 'Моделирование бороды', desc: 'Контур, длина и уход.', price: 'от 3 500 ₸', time: '30 мин' },
  { name: 'Стрижка + борода', desc: 'Полный образ в руках мастера.', price: 'от 8 500 ₸', time: '75 мин' },
  { name: 'Королевское бритьё', desc: 'Горячее полотенце и классический ритуал.', price: 'от 5 000 ₸', time: '40 мин' },
  { name: 'Детская стрижка', desc: 'Комфортно, спокойно, аккуратно.', price: 'от 4 000 ₸', time: '35 мин' },
]
export const barbers = [
  { name: 'Арман', role: 'Старший барбер', exp: '7 лет опыта', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=85' },
  { name: 'Данияр', role: 'Барбер', exp: '5 лет опыта', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=85' },
  { name: 'Тимур', role: 'Барбер', exp: '4 года опыта', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85' },
]
export const gallery = [
  'photo-1621605815971-fbc98d665033','photo-1599351431202-1e0f0137899a','photo- barber',
  'photo- barber'
].filter(x => x !== 'photo- barber')
