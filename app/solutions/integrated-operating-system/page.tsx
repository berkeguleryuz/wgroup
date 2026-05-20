import ProductDetailLayout from "@/components/layout/ProductDetailLayout";
import { getSolutionMetadata } from "@/lib/solutionMetadata";

export const generateMetadata = () => getSolutionMetadata("operationalExcellence");

export default function Page() {
  return <ProductDetailLayout productKey="operationalExcellence" />;
}
