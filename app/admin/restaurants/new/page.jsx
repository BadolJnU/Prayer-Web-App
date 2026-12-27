import RestaurantForm from '@/components/admin/RestaurantForm';
import { createRestaurant } from '@/lib/actions/restaurants';

export default function NewRestaurantPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Add restaurant</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <RestaurantForm action={createRestaurant} />
      </div>
    </div>
  );
}
