export const PARKS_URL = "https://services2.arcgis.com/tQaXW7Zb1Vphzvgd/arcgis/rest/services/Parks/FeatureServer/0/query";
export const HOME = { center: [-79.95, 32.8], zoom: 10 }; // Charleston longitude, latitude

// parks service field -> display name
export const AMENITIES = {
  BASEBALL: "Baseball",
  BASKETBALL: "Basketball",
  BOATING: "Boating",
  CYCLING: "Cycling",
  DOGPARK: "Dog park",
  FISHING: "Fishing",
  MULTIPURPOSEFIELD: "Multipurpose field",
  PICNICAREA: "Picnic area",
  PLAYGROUND: "Playground",
  RESTROOM: "Restroom",
  SKATE: "Skate park",
  SOCCER: "Soccer",
  TENNIS: "Tennis",
  ULTIMATEGOLF: "Disc golf",
};
export const PARK_FIELDS = ["OBJECTID", "NAME", "ADDRESS", "REGION", "OPERDAYS", "OPERHOURS", "URL", ...Object.keys(AMENITIES)];
