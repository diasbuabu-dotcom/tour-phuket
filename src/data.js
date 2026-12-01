import { CalendarDays, HandHeart, Leaf, MapPin, Pill, ShoppingBag, Sparkles } from 'lucide-react';

export const services = [
  {
    id: 'pharmacist', title: 'Консультация фармацевта', icon: HandHeart, image: 'consultation.webp',
    alt: 'Фармацевт беседует с посетителем в аптеке',
    description: 'Уточним наличие аптечных товаров и поможем разобраться в маркировке и условиях хранения.',
    duration: 15, price: 'Бесплатно', staff: ['anna', 'maria'],
  },
  {
    id: 'pickup', title: 'Самовывоз из аптеки', icon: ShoppingBag, image: 'pickup.webp',
    alt: 'Бумажный пакет для выдачи заказа на стойке',
    description: 'Выберите удобное время визита, чтобы забрать заранее согласованный с аптекой заказ.',
    duration: 10, price: 'Бесплатно', staff: [],
  },
  {
    id: 'skincare', title: 'Подбор аптечного ухода', icon: Sparkles, image: 'skincare.webp',
    alt: 'Флаконы аптечной косметики на светлой поверхности',
    description: 'Сравним составы, форматы и текстуры средств для вашей повседневной рутины.',
    duration: 25, price: '490 ₽', staff: ['maria', 'anna'],
  },
];

export const staff = {
  anna: { name: 'Анна Волкова', role: 'Фармацевт', image: 'anna.webp', initials: 'АВ' },
  maria: { name: 'Мария Соколова', role: 'Консультант по уходу', image: 'maria.webp', initials: 'МС' },
};

export const benefits = [
  { icon: Pill, title: 'Проверенный ассортимент', text: 'Товары от официальных поставщиков' },
  { icon: HandHeart, title: 'Внимательные фармацевты', text: 'Объясняем просто и по делу' },
  { icon: CalendarDays, title: 'Запись за пару минут', text: 'Вы сами выбираете время визита' },
];

export const reviews = [
  { name: 'Елена М.', initials: 'ЕМ', color: 'mint', service: 'Консультация фармацевта', text: 'Зашла с вопросами по хранению аптечных товаров. Анна всё объяснила простыми словами, без спешки. Очень приятное место.' },
  { name: 'Артём К.', initials: 'АК', color: 'peach', service: 'Самовывоз из аптеки', text: 'Выбрал время после работы и забрал заказ по дороге домой. Понравилось, что заняло всего несколько минут.' },
  { name: 'Дарья Л.', initials: 'ДЛ', color: 'lilac', service: 'Подбор аптечного ухода', text: 'Мария помогла сравнить несколько средств и объяснила разницу в текстурах. Ушла с понятным планом и без лишних покупок.' },
];

export const nav = [
  { title: 'Услуги', href: '#services' }, { title: 'О нас', href: '#about' },
  { title: 'Отзывы', href: '#reviews' }, { title: 'Контакты', href: '#contacts' },
];

export const points = [
  { icon: Leaf, title: 'Практичные советы', text: 'Помогаем сориентироваться в аптечном ассортименте.' },
  { icon: MapPin, title: 'Удобно зайти', text: 'Работаем ежедневно, включая выходные.' },
];
