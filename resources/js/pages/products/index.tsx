import { Head, Link } from '@inertiajs/react';
import { index as productsIndex, create as productsCreate } from '@/routes/products';

//table className="w-full border-collapse border border-slate-400"

export default function Index() {
    return (
        <>
            <Head title="Gestionar" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                {/* Botón para agregar producto */}
                <div className="ml-auto">
                    <Link className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:opacity-80" as="button" href={productsCreate()}>
                        Agregar producto
                    </Link>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-300">
                    <table className="w-full table-auto">
                        <thead>
                            <tr className='bg-white text-black'>
                                <th className="border border-slate-300 px-4 py-2">#</th>
                                <th className="border border-slate-300 px-4 py-2">Nombre</th>
                                <th className="border border-slate-300 px-4 py-2">Imagen destacada</th>
                                <th className="border border-slate-300 px-4 py-2">Descripción</th>
                                <th className="border border-slate-300 px-4 py-2">Precio</th>
                                <th className="border border-slate-300 px-4 py-2">Acciones</th>
                                <th className="border border-slate-300 px-4 py-2">Fecha de creación</th>
                            </tr>
                        </thead>
                        <tbody>
                            <td className="border border-slate-300 px-4 py-2 text-center">1</td>
                            <td className="border border-slate-300 px-4 py-2 text-center">Telefono</td>
                            <td className="border border-slate-300 px-4 py-2">
                                <img src="https://via.placeholder.com/150" alt="Imagen destacada" className="w-16 h-16 object-cover mx-auto" />
                            </td>
                            <td className="border border-slate-300 px-4 py-2 text-center">Descripción del producto 1</td>
                            <td className="border border-slate-300 px-4 py-2 text-center">$10.00</td>
                            <td className="border border-slate-300 px-4 py-2 text-center">
                                <button className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Editar</button>
                                <button className="bg-red-500 text-white px-4 py-2 rounded">Eliminar</button>
                            </td>
                            <td className="border border-slate-300 px-4 py-2 text-center">2023-01-01</td>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Gestionar productos',
            href: productsIndex(),
        },
    ],
};
