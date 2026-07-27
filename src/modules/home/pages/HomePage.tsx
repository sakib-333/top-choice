import { ProductCard } from "../components/ProductCard";
import { Spinner } from "@/components/ui/spinner";
import useProducts from "../hooks/useProducts";

const HomePage = () => {
    const { products, loading } = useProducts();

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Spinner />
            </div>
        );
    }

    return (
        <div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
