import ProductDetailLayout from "@/components/layout/ProductDetailLayout";
import { getSolutionMetadata } from "@/lib/solutionMetadata";

export const generateMetadata = () => getSolutionMetadata("blockchainProducts");

export default function Page() {
  return <ProductDetailLayout productKey="blockchainProducts" />;
}
