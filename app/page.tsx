//app/page.tsx

import { PizzaBuilder } from '@/components/PizzaBuilder';

export default async function Home(){
  // Removed hydration boundary since we're using TRPC client-side queries
  // The PizzaBuilder component will fetch its data client-side
  
  return(
    <PizzaBuilder/>
  )
}
