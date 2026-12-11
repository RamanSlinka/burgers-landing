export type OrderField = 'order' | 'name' | 'phone';
export type OrderRequest = Record<OrderField, string>;

export interface OrderResponse {
  success: boolean;
}

export interface OrderResult extends OrderRequest {
  success: boolean;
}
