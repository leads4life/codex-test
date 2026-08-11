const toggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.querySelector('span').textContent = open ? '☰' : '×';
  mobileMenu.classList.toggle('hidden', open);
});
mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mobileMenu.classList.add('hidden'); toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('span').textContent = '☰';
}));

const header = document.querySelector('#header');
window.addEventListener('scroll', () => header.classList.toggle('shadow-xl', scrollY > 24), { passive: true });

const menu = {
  pizza: [
    ['Rosie’s Classic', 'Tomato sauce, whole-milk mozzarella, pepperoni, Italian sausage, mushrooms', 'House favorite'],
    ['Margherita', 'Crushed tomato, fresh mozzarella, basil, pecorino, extra virgin olive oil', 'Simply perfect'],
    ['The Garden', 'Roasted peppers, mushrooms, onions, black olives, spinach, mozzarella', 'Veggie'],
    ['Hot Honey Pepperoni', 'Cup-and-char pepperoni, mozzarella, chili, local honey, parmesan', 'Sweet heat'],
    ['White Pie', 'Ricotta, mozzarella, roasted garlic, spinach, parmesan, cracked pepper', 'No red sauce'],
    ['Build Your Own', 'Start with Rosie’s cheese pizza and make it exactly the way you like it', 'Your rules']
  ],
  italian: [
    ['Chicken Parmigiana', 'Breaded chicken, Rosie’s tomato sauce, mozzarella, spaghetti', 'Comfort classic'],
    ['Baked Ziti', 'Rigatoni, house sauce, ricotta, mozzarella, pecorino', 'Oven baked'],
    ['Spaghetti & Meatballs', 'Slow-simmered tomato sauce, house meatballs, parmesan', 'Family recipe'],
    ['Italian Sub', 'Ham, salami, provolone, lettuce, tomato, onion, vinaigrette', 'Toasted'],
    ['Eggplant Parmigiana', 'Crisp eggplant, tomato sauce, mozzarella, spaghetti', 'Vegetarian'],
    ['Rosie’s Calzone', 'Ricotta and mozzarella folded into our dough, sauce on the side', 'Add your favorites']
  ],
  sides: [
    ['Garlic Knots', 'Baked dough knots, garlic butter, parsley, pecorino, tomato sauce', 'Must order'],
    ['Antipasto Salad', 'Greens, salami, provolone, olives, tomatoes, peppers, vinaigrette', 'Shareable'],
    ['Crispy Mozzarella', 'Breaded mozzarella, herbs, warm Rosie’s sauce', 'Golden & gooey'],
    ['Caesar Salad', 'Romaine, parmesan, garlic croutons, creamy Caesar dressing', 'Crisp'],
    ['Cannoli', 'Sweet ricotta, chocolate, crisp pastry shell, powdered sugar', 'Save room'],
    ['Chocolate Layer Cake', 'Deep chocolate cake with silky chocolate frosting', 'One more fork']
  ]
};
const grid = document.querySelector('#menu-grid');
function renderMenu(category) {
  grid.innerHTML = menu[category].map(([name, desc, note]) => `<article class="group border-b border-charcoal/15 pb-7"><div class="flex items-baseline gap-3"><h3 class="font-display text-2xl font-bold group-hover:text-tomato">${name}</h3><span class="h-px flex-1 border-t border-dotted border-charcoal/25"></span><span class="text-[10px] font-bold uppercase tracking-widest text-tomato">${note}</span></div><p class="mt-2 max-w-lg text-sm leading-6 text-charcoal/55">${desc}</p></article>`).join('');
}
renderMenu('pizza');
document.querySelectorAll('.menu-tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.menu-tab').forEach((item) => item.setAttribute('aria-selected', 'false'));
  tab.setAttribute('aria-selected', 'true'); renderMenu(tab.dataset.category);
}));

const track = document.querySelector('#gallery-track');
document.querySelector('#gallery-next')?.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .72, behavior: 'smooth' }));
document.querySelector('#gallery-prev')?.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .72, behavior: 'smooth' }));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

document.querySelector('#newsletter')?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#newsletter-status').textContent = 'Thanks! You’re on Rosie’s list.';
  event.currentTarget.reset();
});
