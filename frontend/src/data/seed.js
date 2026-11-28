import { Building2, CalendarCheck, Gem, Home, Hotel, Search, Sun, TreePine, Umbrella } from 'lucide-react'
import { MdAcUnit, MdFireplace, MdKitchen, MdLocalParking, MdPool, MdTv, MdWifi } from 'react-icons/md'

// Fixed content used around the site. Listings, users and bookings all come from the backend.

export const unsplash = (id, width = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`

export const propertyTypes = [
  { value: 'APARTMENT', label: 'Apartment', icon: Building2, image: unsplash('1502672260266-1c1ef2d93688', 700) },
  { value: 'HOUSE', label: 'House', icon: Home, image: unsplash('1564013799919-ab600027ffc6', 700) },
  { value: 'VILLA', label: 'Villa', icon: Gem, image: unsplash('1600596542815-ffad4c1539a9', 700) },
  { value: 'HOTEL', label: 'Hotel', icon: Hotel, image: unsplash('1522708323590-d24dbb6b0267', 700) },
  { value: 'RESORT', label: 'Resort', icon: Umbrella, image: unsplash('1542718610-a1d656d1884c', 700) },
  { value: 'CABIN', label: 'Cabin', icon: TreePine, image: unsplash('1449158743715-0a90ebb6d2d8', 700) },
]

export const amenityList = [
  { value: 'wifi', label: 'Wifi', icon: MdWifi },
  { value: 'ac', label: 'Air conditioning', icon: MdAcUnit },
  { value: 'pool', label: 'Pool', icon: MdPool },
  { value: 'kitchen', label: 'Kitchen', icon: MdKitchen },
  { value: 'parking', label: 'Free parking', icon: MdLocalParking },
  { value: 'fireplace', label: 'Fireplace', icon: MdFireplace },
  { value: 'tv', label: 'TV', icon: MdTv },
]

export const bookingSteps = [
  { icon: Search, title: 'Find a place', text: 'Filter by city, price and type, or browse everything on the map.' },
  { icon: CalendarCheck, title: 'Send a request', text: 'Pick your dates and the host replies. You are not charged until they accept.' },
  { icon: Sun, title: 'Enjoy the stay', text: 'Leave a review when you are back so the next guest knows what to expect.' },
]

export const hostPerks = [
  { title: 'You stay in control', text: 'Accept or decline every request. Nobody checks in without your yes.' },
  { title: 'Free to list', text: 'Add your place in a few minutes. We review it, then it goes live.' },
  { title: 'See your earnings', text: 'The dashboard shows requests, confirmed stays and what you have earned.' },
]
