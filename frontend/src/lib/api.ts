import type { Restaurant } from "@/types/models";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function fetchRestaurants(): Promise<Restaurant[]> {
  const res = await fetch(`${API_BASE}/api/v1/restaurants`);
  if (!res.ok) throw new Error("Failed to fetch restaurants");
  const data = await res.json();
  const list = Array.isArray(data) ? data : data.restaurants ?? [];
  const restaurants = list.map(transformRestaurant);
  const withMenus = await Promise.all(
    restaurants.map(async (r) => {
      const menus = await fetchRestaurantMenus(r.id);
      return { ...r, menus };
    })
  );
  return withMenus;
}

export async function fetchRestaurant(id: string): Promise<Restaurant | null> {
  const [restaurantRes, menusRes] = await Promise.all([
    fetch(`${API_BASE}/api/v1/restaurants/${id}`),
    fetch(`${API_BASE}/api/v1/restaurants/${id}/menus`),
  ]);
  if (restaurantRes.status === 404) return null;
  if (!restaurantRes.ok) throw new Error("Failed to fetch restaurant");
  const restaurantData = await restaurantRes.json();
  const raw = restaurantData.restaurant ?? restaurantData;
  const restaurant = transformRestaurant(raw);
  const menus = await parseMenusResponse(menusRes);
  return { ...restaurant, menus };
}

export async function fetchRestaurantMenus(restaurantId: string): Promise<Restaurant["menus"]> {
  const res = await fetch(`${API_BASE}/api/v1/restaurants/${restaurantId}/menus`);
  if (!res.ok) throw new Error("Failed to fetch menus");
  return parseMenusResponse(res);
}

async function parseMenusResponse(res: Response): Promise<Restaurant["menus"]> {
  const data = await res.json();
  const list = Array.isArray(data) ? data : data.menus ?? [];
  return list.map(transformMenu);
}

function transformMenu(raw: ApiMenu): Restaurant["menus"][0] {
  return {
    id: String(raw.id),
    name: raw.name,
    description: "",
    menuItems: (raw.menu_items ?? []).map((i) => ({
      id: String(i.id),
      name: i.name,
      description: i.description ?? "",
      price: (i.price_in_cents ?? 0) / 100,
      category: "Items",
      available: true,
    })),
  };
}

function transformRestaurant(raw: ApiRestaurant): Restaurant {
  return {
    id: String(raw.id),
    name: raw.name,
    address: "",
    cuisine: "",
    menus: (raw.menus ?? []).map((m) => ({
      id: String(m.id),
      name: m.name,
      description: "",
      menuItems: (m.menu_items ?? []).map((i) => ({
        id: String(i.id),
        name: i.name,
        description: i.description ?? "",
        price: (i.price_in_cents ?? 0) / 100,
        category: "Items",
        available: true,
      })),
    })),
  };
}

interface ApiRestaurant {
  id: number;
  name: string;
  menus?: ApiMenu[];
}

interface ApiMenu {
  id: number;
  name: string;
  menu_items?: { id: number; name: string; description?: string; price_in_cents?: number }[];
}

export async function importRestaurantsFromFile(file: File): Promise<ImportApiResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/api/v1/imports/restaurants`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new ImportApiError(data.message ?? "Import failed", data, res.status);
  }

  return data;
}

export class ImportApiError extends Error {
  constructor(
    message: string,
    public data: ImportApiResponse,
    public status: number
  ) {
    super(message);
    this.name = "ImportApiError";
  }
}

export interface ImportApiResponse {
  success: boolean;
  message: string;
  summary?: {
    restaurants: number;
    menus: number;
    menu_items: number;
    assignments: number;
  };
  results?: RestaurantImportResult[];
  logs?: { level: string; message: string }[];
  validation_errors?: string[];
  adapter_errors?: unknown[];
}

interface RestaurantImportResult {
  restaurant_name: string;
  status: string;
  menus: {
    menu_name: string;
    status: string;
    menu_items: {
      item_name: string;
      status: string;
      errors?: string[];
    }[];
  }[];
}

import type { ImportLogEntry } from "@/types/models";

export function toImportLogEntries(data: ImportApiResponse): ImportLogEntry[] {
  const entries: ImportLogEntry[] = [];

  if (data.results) {
    for (const restaurant of data.results) {
      for (const menu of restaurant.menus ?? []) {
        for (const item of menu.menu_items ?? []) {
          entries.push({
            menuItemName: item.item_name,
            status: item.status === "success" ? "success" : "fail",
            message: item.errors?.join(", ") ?? "Successfully imported",
          });
        }
      }
    }
  }

  if (entries.length === 0 && data.logs) {
    for (const log of data.logs) {
      entries.push({
        menuItemName: log.level === "error" ? "Error" : "Info",
        status: log.level === "error" ? "fail" : "success",
        message: log.message,
      });
    }
  }

  if (data.validation_errors?.length) {
    for (const err of data.validation_errors) {
      entries.push({ menuItemName: "Validation", status: "fail", message: err });
    }
  }

  return entries;
}
