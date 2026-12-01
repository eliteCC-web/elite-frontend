/* eslint-disable */
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Store, Users, ShoppingBag, CalendarDays, ArrowRight, Clock, TrendingUp, Activity } from 'lucide-react';
import Link from 'next/link';
import StoreService from '@/services/store.service';
import UserService from '@/services/user.service';
import EventService from '@/services/event.service';
import { ScheduleService } from '@/services/schedule.service';
import { TURNOS_ACTIVOS } from '@/lib/funciones';

interface DashboardStats {
  stores: { total: number; change: string };
  users: { total: number; change: string };
  events: { total: number; change: string };
  schedules: { total: number; change: string };
}

interface RecentActivity {
  id: number;
  type: 'store' | 'user' | 'event' | 'schedule';
  action: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  iconColor: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<DashboardStats>({
    stores: { total: 0, change: '+0' },
    users: { total: 0, change: '+0' },
    events: { total: 0, change: '+0' },
    schedules: { total: 0, change: '+0' }
  });

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Iniciando fetch de datos del dashboard...');
      
      // Verificar si el backend está disponible
      console.log('🔍 Verificando conectividad con el backend...');
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:3001/api';
      try {
        await fetch(`${backendUrl}/stores?page=1&limit=1`);
        console.log('✅ Backend está disponible');
      } catch (backendError) {
        console.error('❌ Backend no está disponible:', backendError);
        setError(`El backend no está disponible. Verifica que esté ejecutándose en ${backendUrl}`);
        return;
      }
      
      // Obtener datos de tiendas
      console.log('📊 Obteniendo datos de tiendas...');
      const storesResponse = await StoreService.getAllStores(1, 1);
      console.log('✅ Datos de tiendas obtenidos:', storesResponse);
      const storesTotal = storesResponse.meta.total;
      
      // Obtener datos de usuarios
      console.log('👥 Obteniendo datos de usuarios...');
      const users = await UserService.getAllUsers();
      console.log('✅ Datos de usuarios obtenidos:', users);
      const usersTotal = users.length;
      
      // Obtener datos de eventos
      console.log('📅 Obteniendo datos de eventos...');
      const eventsResponse = await EventService.getAllEvents(1, 1);
      console.log('✅ Datos de eventos obtenidos:', eventsResponse);
      const eventsTotal = eventsResponse.meta.total;
      
      // Obtener datos de horarios (colaboradores)
      console.log('⏰ Obteniendo datos de colaboradores...');
      const colaboradores = TURNOS_ACTIVOS ? await ScheduleService.getColaboradores() : [];
      console.log('✅ Datos de colaboradores obtenidos:', colaboradores);
      const schedulesTotal = colaboradores.length;
      
      console.log('📈 Resumen de datos obtenidos:', {
        stores: storesTotal,
        users: usersTotal,
        events: eventsTotal,
        schedules: schedulesTotal
      });
      
      
      setStats({
        stores: { total: storesTotal, change: '+0' },
        users: { total: usersTotal, change: '+0' },
        events: { total: eventsTotal, change: '+0' },
        schedules: { total: schedulesTotal, change: '+0' }
      });

      // Generar actividad reciente basada en datos reales
      
    } catch (error: any) {
      console.error('❌ Error fetching dashboard data:', error);
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        response: error.response?.data
      });
      
      setError(`Error al cargar los datos: ${error.message}`);
      
      // En caso de error, usar datos por defecto
      setStats({
        stores: { total: 0, change: '+0' },
        users: { total: 0, change: '+0' },
        events: { total: 0, change: '+0' },
        schedules: { total: 0, change: '+0' }
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // En una aplicación real, estos valores vendrían de una API
  const statsData = [
    {
      id: 1,
      name: 'Locales',
      value: stats.stores.total.toString(),
      icon: <Store size={24} />,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      link: '/admin/stores',
      change: stats.stores.change,
      changeType: stats.stores.change.startsWith('+') ? 'positive' : 'negative'
    },
    {
      id: 2,
      name: 'Usuarios',
      value: stats.users.total.toString(),
      icon: <Users size={24} />,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      link: '/admin/users',
      change: stats.users.change,
      changeType: stats.users.change.startsWith('+') ? 'positive' : 'negative'
    },
    {
      id: 3,
      name: 'Eventos',
      value: stats.events.total.toString(),
      icon: <CalendarDays size={24} />,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      link: '/admin/events',
      change: stats.events.change,
      changeType: stats.events.change.startsWith('+') ? 'positive' : 'negative'
    },
    {
      id: 4,
      name: 'Turnos Activos',
      value: stats.schedules.total.toString(),
      icon: <Clock size={24} />,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      link: '/admin/schedules',
      change: stats.schedules.change,
      changeType: stats.schedules.change.startsWith('+') ? 'positive' : 'negative'
    },
  ].filter((s) => TURNOS_ACTIVOS || s.id !== 4);

  return (
    <div>
      <div className="mb-6">
        <h1 className="t-h1">Panel de administración</h1>
        <p className="t-small mt-1">Resumen de lo publicado en el sitio.</p>
      </div>

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="loading-skeleton h-32 rounded-xl" />
          ))}
        </div>
      )}

      {error && (
        <div role="alert" className="alert alert-error mb-6 flex flex-wrap items-center justify-between gap-3">
          <span>{error}</span>
          <button onClick={fetchDashboardData} className="btn-outline btn-sm">Reintentar</button>
        </div>
      )}

      {!loading && !error && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statsData.map((stat) => (
            <Link key={stat.id} href={stat.link} className="card block p-5">
              <div className={`mb-4 inline-flex rounded-lg p-2.5 ${stat.iconBg} ${stat.iconColor}`}>{stat.icon}</div>
              <p className="text-sm text-neutral-600">{stat.name}</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{stat.value}</p>
            </Link>
          ))}
        </div>
      )}

      <section aria-labelledby="acciones">
        <h2 id="acciones" className="t-h3 mb-3">Acciones rápidas</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: '/admin/stores/new', texto: 'Crear local', icono: Store },
            { href: '/admin/events/new', texto: 'Crear evento', icono: CalendarDays },
            { href: '/admin/schedules', texto: 'Gestionar turnos', icono: Clock },
            { href: '/admin/users/new', texto: 'Crear usuario', icono: Users },
          ].filter((a) => TURNOS_ACTIVOS || a.href !== '/admin/schedules').map(({ href, texto, icono: Icono }) => (
            <Link key={href} href={href} className="btn-outline justify-start gap-3">
              <Icono size={20} aria-hidden="true" />
              {texto}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
