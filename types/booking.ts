export type Booking = {
  check_in_date: string;
  check_out_date: string;
  created_at: string;
  guests_count: number;
  id: string;
  room_id: string;
  room_type_id: string;
  special_requests: string | null;
  status: string;
  total_price: number;
  user_id: string;
};