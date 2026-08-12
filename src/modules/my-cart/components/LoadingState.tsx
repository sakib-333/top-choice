import { Spinner } from '@/components/ui/spinner'

const LoadingState = () => {
    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <Spinner className="text-primary" />
        </div>
    )
}

export default LoadingState