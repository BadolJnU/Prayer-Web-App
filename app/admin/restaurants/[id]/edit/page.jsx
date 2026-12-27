import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import RestaurantForm from '@/components/admin/RestaurantForm';
import { updateRestaurant } from '@/lib/actions/restaurants';

export default async function EditRestaurantPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (!restaurant) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Edit restaurant</h1>
      <div className="max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <RestaurantForm restaurant={restaurant} action={updateRestaurant.bind(null, restaurant.id)} />
      </div>
    </div>
  );
}
