import { CardProduct } from "@/components/card-product"
import { getCookie } from "@/lib/helper"
import Link from "next/link"


export interface AllProductResponse {
  status: boolean
  message: string
  data: Product[]
}

export interface Product {
  id: number
  nama_barang: string
  deskripsi: string
  stok: number
  harga: number
  image: string
}
//*create function loading data product*//
async function getProducts(): Promise<Product[]>{
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`  
      const respone = await fetch(url, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${await getCookie("token")}`
        }
      })

      const responseData = await respone.json() 
      if(!respone.ok){
        return[]
      }
      return responseData?.data as Product[]

    } catch (error) {
        console.log(error);
        return []
    }
}

export default async function ProductPage() {
    const products = await getProducts()
    return (
        <div className="w-full p-3">
        <div className="flex justify-end mb-4">
            <Link
          href="/admin/product/add"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
            Tambah Barang
        </Link>
        </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4">
                {products.map(product =>(
                    <CardProduct key={`product-${product.id}`}
                        name={product.nama_barang}
                        description={product.deskripsi}
                        image={product.image}
                        price={product.harga}
                        >
                    </CardProduct>
                ))
                }
            </div>
        </div>
    )
}