// Sample data for phase 1 (front-end only). Names and prices are fictional.
// In phase 2 this will be replaced by an API + database.
export const areas = ['Beirut', 'Tripoli', 'Sidon', 'Zahle', 'Jounieh', 'Tyre', 'Baalbek', 'Nabatieh']

const reviews = [
  { user: 'Rima K.', stars: 5, text: 'Reliable service and the bill is always clear.' },
  { user: 'Hadi M.', stars: 4, text: 'Fast response when the power drops, fair price.' },
  { user: 'Nadine S.', stars: 3, text: 'Good supply but prices went up this season.' },
]

const make = (id, name, area, pricePerAmp, rating, hours, phone, about) => ({
  id, name, area, pricePerAmp, rating, hours, phone, about,
  amps: [5, 10, 15, 20],
  reviews: reviews.slice(id % 2, (id % 2) + 2),
})

export const providers = [
  make(1, 'Al Nour Power', 'Beirut', 12, 4.6, '24/7', '+961 01 000 001', 'Neighborhood generator with a stable 24-hour supply and monthly metered billing.'),
  make(2, 'Cedar Electric', 'Jounieh', 10, 4.2, '24/7', '+961 09 000 002', 'Family-run provider covering several buildings with flat monthly plans.'),
  make(3, 'Bekaa Volt', 'Zahle', 9, 3.9, '20 hrs/day', '+961 08 000 003', 'Affordable plans with short scheduled breaks for maintenance.'),
  make(4, 'Sidon Spark', 'Sidon', 11, 4.4, '24/7', '+961 07 000 004', 'Metered billing and quick technical support across the old city.'),
  make(5, 'North Grid', 'Tripoli', 8.5, 4.0, '22 hrs/day', '+961 06 000 005', 'Lowest price in the area, with simple subscription plans.'),
  make(6, 'Tyre Power Co.', 'Tyre', 10.5, 4.1, '24/7', '+961 07 000 006', 'Coastal provider with prepaid and monthly subscription options.'),
  make(7, 'Baalbek Amp', 'Baalbek', 9.5, 3.8, '20 hrs/day', '+961 08 000 007', 'Serves homes and small shops with flexible ampere plans.'),
  make(8, 'South Light', 'Nabatieh', 10, 4.3, '24/7', '+961 07 000 008', 'Dependable supply with clear printed receipts every month.'),
]
