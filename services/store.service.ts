import apiClient from './api-client';

export interface StoreSchedule {
  day: string;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

export interface Store {
  id: number;
  storeNumber: string;
  name: string;
  phone: string;
  description?: string;
  images?: string[];
  videos?: string[];
  schedule?: StoreSchedule[];
  category?: string;
  floor?: string;
  monthlyRent?: number;
  isActive: boolean;
  isService?: boolean;
  ownerId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// Definimos los campos requeridos para la creación
export interface CreateStoreDto {
  storeNumber: string;
  name: string;
  phone?: string;
  description?: string;
  images?: string[];
  videos?: string[];
  /** null = horario del centro comercial. */
  schedule?: StoreSchedule[] | null;
  category?: string;
  floor?: string;
  isService?: boolean;
}

// La actualización permite campos opcionales
export interface UpdateStoreDto {
  storeNumber?: string;
  name?: string;
  phone?: string;
  description?: string;
  images?: string[];
  videos?: string[];
  schedule?: any;
  category?: string;
  floor?: string;
  monthlyRent?: number;
  isActive?: boolean;
  isService?: boolean;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

const StoreService = {
  async getAllStores(page = 1, limit = 10): Promise<PaginatedResponse<Store>> {
    try {
      const response = await apiClient.get<PaginatedResponse<Store>>('/stores', {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      // Sin datos de ejemplo: el panel debe mostrar el error, no tiendas inventadas.
      console.error("Error fetching stores:", error);
      throw error;
    }
  },

  async getStores(page = 1, limit = 10): Promise<PaginatedResponse<Store>> {
    try {
      const response = await apiClient.get<PaginatedResponse<Store>>('/stores/tiendas', {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching stores:", error);
      throw error;
    }
  },

  async getServices(page = 1, limit = 10): Promise<PaginatedResponse<Store>> {
    try {
      const response = await apiClient.get<PaginatedResponse<Store>>('/stores/servicios', {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching services:", error);
      throw error;
    }
  },

  async getStoreById(id: number): Promise<Store> {
    try {
      const response = await apiClient.get<Store>(`/stores/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching store:", error);
      throw error;
    }
  },

  async createStore(storeData: CreateStoreDto): Promise<Store> {
    try {
      const response = await apiClient.post<Store>('/stores', storeData);
      return response.data;
    } catch (error) {
      console.error("Error creating store:", error);
      throw error;
    }
  },

  async updateStore(id: number, storeData: UpdateStoreDto): Promise<Store> {
    try {
      const response = await apiClient.put<Store>(`/stores/${id}`, storeData);
      return response.data;
    } catch (error) {
      console.error("Error updating store:", error);
      throw error;
    }
  },

  async deleteStore(id: number): Promise<void> {
    try {
      await apiClient.delete(`/stores/${id}`);
    } catch (error) {
      console.error("Error deleting store:", error);
      throw error;
    }
  }
};

export default StoreService;

/** Mensaje en español para los errores del backend al guardar una tienda. */
export function mensajeErrorTienda(err: any, accion: 'crear' | 'actualizar'): string {
  const m = err?.response?.data?.message;
  const texto = Array.isArray(m) ? m.join(' ') : String(m ?? '');
  if (/already exists/i.test(texto)) return 'Ya hay un local con ese número. Revisa el número de local.';
  if (err?.response?.status === 401 || err?.response?.status === 403) return 'Tu sesión expiró o no tienes permiso. Vuelve a iniciar sesión.';
  return `No se pudo ${accion} el local. Inténtalo de nuevo.`;
}
