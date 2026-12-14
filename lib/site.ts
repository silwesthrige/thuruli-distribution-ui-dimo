export const site = {
  name: "Thuruli Distributors",
  phone: "+94 77 555 0100",
  phoneHref: "tel:+94775550100",
  whatsapp: "94775550100",
  email: "orders@thuruli.lk",
  address: "385 Thalgahawila Rd, Ballapitiya, Horana",
  addressLine2: "Kalutara District, Sri Lanka",
  hours: "Mon - Sat, 7.00 am - 6.00 pm",
};

// Exact store location: 6°41'13.0"N 80°04'32.7"E
export const storeCoords = { lat: 6.686944, lng: 80.07575 };
const mapQuery = `${storeCoords.lat},${storeCoords.lng}`;

export const maps = {
  embed: `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  open: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
};

export const navLinks = [
  { href: "#products", label: "Products" },
  { href: "#orders", label: "Orders" },
  { href: "#delivery", label: "Delivery" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];
