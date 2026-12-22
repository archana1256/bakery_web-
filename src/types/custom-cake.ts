export type CakeOccasion =
  | "Birthday"
  | "Wedding"
  | "Anniversary"
  | "Baby Shower"
  | "Corporate"
  | "Just Because"
  | "Other";

export type CakeFlavour =
  | "Chocolate"
  | "Vanilla"
  | "Strawberry"
  | "Red Velvet"
  | "Butterscotch"
  | "Blueberry";

export type CakeWeight =
  | "0.5 kg"
  | "1 kg"
  | "1.5 kg"
  | "2 kg"
  | "3 kg+";

export type CakeShape =
  | "Round"
  | "Heart"
  | "Square"
  | "Tiered";

export type CakeFrosting =
  | "Buttercream"
  | "Fresh Cream"
  | "Chocolate Ganache"
  | "Fondant";

export type CakePreference =
  | "Regular"
  | "Eggless";

export interface CakeConfiguration {
  occasion: CakeOccasion;
  flavour: CakeFlavour;
  weight: CakeWeight;
  shape: CakeShape;
  frosting: CakeFrosting;
  preference: CakePreference;
  message: string;
}

export interface CakeCustomerDetails {
  name: string;
  phone: string;
  email: string;
  date: string;
  instructions: string;
}

export interface CakeOccasionItem {
  id: string;
  name: string;
  occasion: CakeOccasion;
  description: string;
  image: string;
  note: string;
}

export interface CakeFlavourItem {
  name: CakeFlavour;
  image: string;
  color: string;
  background: string;
  description: string;
}