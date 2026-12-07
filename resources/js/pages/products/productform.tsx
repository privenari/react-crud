import { Head, Link } from '@inertiajs/react';
import { create as productsCreate } from '@/routes/products';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { index as productsIndex } from '@/routes/products';

export default function ProductForm() {
    return (
        <>
            <Head title="Agregar producto" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='ml-auto'> {/* Contenedor para el botón de volver a productos alineado a la derecha */}
                    <Link
                        as='button'
                        className="w-fit bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:opacity-80"
                        href={productsIndex()}
                    >
                        Volver a productos
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Formulario de creación de producto</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <form className="space-y-4 flex flex-col" autoComplete="off">
                            <div className="grid flex flex-col gap-6"> {/* Contenedor para todos los campos de entrada */}
                                {/* Campo de entrada para el nombre del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="name">Nombre del producto</label> {/* En React se utiliza el for como htmlFor*/}
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Ingrese el nombre del producto"
                                        autoFocus
                                        tabIndex={1}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {/* Campo de entrada para la descripción del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="description">Descripción del producto</label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        placeholder="Ingrese la descripción del producto"
                                        tabIndex={2}
                                        rows={3}
                                        onInput={(e) => {
                                            e.currentTarget.style.height = 'auto';
                                            e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
                                        }}
                                        className="min-h-24 w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {/* Campo de entrada para el precio del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="price">Precio del producto</label>
                                    <input
                                        id="price"
                                        name="price"
                                        type="text"
                                        placeholder="Ingrese el precio del producto"
                                        autoFocus
                                        tabIndex={3}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                {/* Campo para imagen destacada */}
                                <div className="grid gap-2">
                                    <label htmlFor="featured_image">Imagen destacada</label>
                                    <input
                                        id="featured_image"
                                        name="featured_image"
                                        type="file"
                                        autoFocus
                                        tabIndex={4}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Botón para enviar el formulario */}
                                <Button type="submit" className="mt-4 w-fit cursor-pointer" tabIndex={4}>
                                    {/*processing && <Spinner />*/}
                                    Guardar producto
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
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
