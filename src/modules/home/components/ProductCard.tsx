import { Link } from 'react-router-dom';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Product = {
    id: string;
    name: string;
    price: number;
    categoryId: string;
    images: string[];
};

type Props = {
    product: Product;
};

export function ProductCard({ product }: Props) {
    return (
        <Card className="overflow-hidden py-0 transition-shadow hover:shadow-md">
            {/*──1. Product Image──────────────────────────────────*/}
            <Link to={`/products/${product.id}`}>
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="aspect-4/3 w-full object-cover"
                />
            </Link>

            {/*──2. Product Information────────────────────────────*/}
            <CardContent className="space-y-2 p-2.5 pt-0">
                <Badge
                    variant="default"
                    className="w-fit text-xs"
                >
                    {product.categoryId}
                </Badge>

                <Link to={`/products/${product.id}`}>
                    <h3 className="line-clamp-1 text-sm font-medium leading-5 hover:text-primary">
                        {product.name}
                    </h3>
                </Link>

                <p className="text-base font-semibold">
                    ${product.price}
                </p>

                {/*──3. Action────────────────────────────────────────*/}
                <Button
                    size="sm"
                    className="h-8 w-full"
                >
                    <Link to={`/products/${product.id}`}>
                        View Details
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
}