import api from './useApi';
import type { Empleado } from '~/types/empleado';


export function useEmpleados() {
    async function getAll(): Promise<Empleado[]> {
    const { data } = await api.get('/empleados');
    return data;
    }
    async function create(payload: Empleado): Promise<Empleado> {
    const { data } = await api.post('/empleados,create', payload);
    return data;
    }
async function update(id: string, payload: Partial<Empleado>): Promise<Empleado> {
    const { data } = await api.put(`/empleado/update/${id}`, payload);
    return data;
    }

    async function remove(id: string): Promise<{message: string}> {
    const { data } = await api.delete(`/empleado/delete/${id}`);
    return data;
    }

    return { getAll, create, update, remove };
}