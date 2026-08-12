import { Card, CardContent } from '@/components/ui/card'
import { ShoppingBag } from 'lucide-react'

const EmptyState = () => {
    return (
        <Card className="border-border/70 bg-card shadow-sm">
            <CardContent className="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">
                {/*── Empty State───────────────────────*/}
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-primary">
                    <ShoppingBag className="h-8 w-8" />
                </div>

                <h2 className="mt-5 text-xl font-semibold text-foreground">
                    Your cart is empty
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    Add products to your cart and they will appear here for a quick
                    checkout review.
                </p>
            </CardContent>
        </Card>
    )
}

export default EmptyState