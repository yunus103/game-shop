import { useLoaderData } from "react-router-dom"

export default function ShopPage() {
  const data = useLoaderData();

  return <>
    <div>ShopPage</div>
    <p>Showing results for {data.genre} {data.page}</p>
  </>
}