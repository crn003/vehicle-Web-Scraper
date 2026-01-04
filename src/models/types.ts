export interface VehicleSummary {
    url: string;
    title: string;
    price: string | null;
}

export interface VehicleDetails extends VehicleSummary {
    odometer: string | null;
    stockNumber: string | null;
    images: string[];
    description: string | null;
    series: string | null;
    colour: string | null;
    transmission: string | null;
    bodyType: string | null;
    vin: string | null;
    registrationPlate: string | null;
    postcode: string | null;
}

export interface Vehicle extends VehicleSummary {
    price: string | null;
    source: string;
    baseUrl: string;
    stockNumber: string | null;
    odometer: string | null;
    imageUrl: string | null;
    series: string | null;
    colour: string | null;
    registrationPlate: string | null;
    postcode: string | null;
}