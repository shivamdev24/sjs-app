import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"


const ProductCard = () => {
  return (
    <Link href="/products">
        <Card className="w-64 h-80 bg-blue-500 shadow-md rounded-3xl  overflow-hidden">
          <CardContent className=" h-full">
          <img src="/path/to/product-image.jpg" alt="Product Image" className="w-full h-40 object-cover rounded-lg mb-4 rounded-xl bg-black" />
          </CardContent>
         
          <CardContent className=" h-full">
            <h2 className="text-2xl font-bold text-white mb-4">Product Name</h2>
            <p className="text-white text-center mb-4">

              This is a brief description of the product. It highlights key features and benefits.
            </p>
          </CardContent>
        </Card>
    </Link>
  )
}

export default ProductCard