import { Head } from '@inertiajs/react';
import { create as productsCreate } from '@/routes/products';

export default function ProductForm() {
    return (
        <>
            <Head title="Agregar producto" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
            </div>
        </>
    );
}

ProductForm.layout = {
    breadcrumbs: [
        {
            title: 'Crear producto',
            href: productsCreate(),
        },
    ],
};
