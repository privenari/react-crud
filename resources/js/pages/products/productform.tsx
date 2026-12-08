import { Head, Link, useForm } from '@inertiajs/react';
import { create as productsCreate } from '@/routes/products';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { index as productsIndex } from '@/routes/products';
import { store as ProductsStore } from '@/routes/products';
import InputError from '@/components/input-error';

export default function ProductForm() {

    const {data, setData, post, processing, errors} = useForm({
        name: '',
        description: '',
        price: '',
        featured_image: null as File | null,
    });

    // Función para manejar el envío del formulario
    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(ProductsStore().url, {
            onSuccess: () => {
                console.log('Producto creado con éxito');
                // Redirigir a la página de gestión de productos después de crear el producto
                //window.location.href = productsIndex().url;
            },
            onError: (errors) => {
                console.error('Errores de validación:', errors);
            },
        });
        console.log(data); // Veremos si podemos ver los datos de entrada en la consola del navegador
    };

    // Función para manejar la carga de archivos
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        //console.log('Archivo seleccionado:', e.target.files);
        if (e.target.files && e.target.files.length > 0) {
            setData('featured_image', e.target.files[0]);
        }
    };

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
                        <form onSubmit={submit} className="space-y-4 flex flex-col" autoComplete="off">
                            <div className="grid flex flex-col gap-6"> {/* Contenedor para todos los campos de entrada */}

                                {/* Campo de entrada para el nombre del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="name">Nombre del producto</label> {/* En React se utiliza el for como htmlFor*/}
                                    <input
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Ingrese el nombre del producto"
                                        autoFocus
                                        tabIndex={1}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <InputError message={errors.name} className="mt-2 text-sm text-red-600" />
                                </div>

                                {/* Campo de entrada para la descripción del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="description">Descripción del producto</label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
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
                                    <InputError message={errors.description} className="mt-2 text-sm text-red-600" />
                                </div>

                                {/* Campo de entrada para el precio del producto */}
                                <div className="grid gap-2">
                                    <label htmlFor="price">Precio del producto</label>
                                    <input
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        id="price"
                                        name="price"
                                        type="text"
                                        placeholder="Ingrese el precio del producto"
                                        tabIndex={3}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <InputError message={errors.price} className="mt-2 text-sm text-red-600" />
                                </div>

                                {/* Campo para imagen destacada */}
                                <div className="grid gap-2">
                                    <label htmlFor="featured_image">Imagen destacada</label>
                                    <input
                                        id="featured_image"
                                        onChange={handleFileUpload}
                                        name="featured_image"
                                        type="file"
                                        tabIndex={4}
                                        className="w-full rounded border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <InputError message={errors.featured_image} className="mt-2 text-sm text-red-600" />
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
