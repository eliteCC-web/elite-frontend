/* eslint-disable */
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import AuthService from '@/services/auth.service';
import { RegisterData } from '@/interfaces/auth.interface';
import AuthLayout from '@/components/ui/AuthLayout';
import Campo from '@/components/ui/Campo';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Limpiar error específico al editar
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es requerido';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es requerido';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El correo electrónico no es válido';
    }
    
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña';
    } else if (formData.password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'El teléfono debe tener 10 dígitos';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await AuthService.register(formData);
      setSuccess('Cuenta creada. Revisa tu correo electrónico para verificarla antes de iniciar sesión.');
      
      // Redirigir después de 3 segundos para dar tiempo a leer el mensaje
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    } catch (err: any) {
      console.error('Register error:', err);
      setError(
        err.response?.data?.message || 
        'Ocurrió un error al registrarte. Inténtalo de nuevo.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout titulo="Crear cuenta" descripcion="Regístrate para inscribirte en los eventos del centro comercial." ancho="max-w-lg">
      {error && (
        <div role="alert" className="alert alert-error mb-5 flex items-start gap-2">
          <AlertCircle size={20} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div role="status" className="alert alert-success mb-5 flex items-start gap-2">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo id="firstName" etiqueta="Nombre" type="text" autoComplete="given-name" required value={formData.firstName} onChange={handleChange} error={errors.firstName} />
          <Campo id="lastName" etiqueta="Apellido" type="text" autoComplete="family-name" required value={formData.lastName} onChange={handleChange} error={errors.lastName} />
        </div>
        <Campo id="email" etiqueta="Correo electrónico" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} error={errors.email} placeholder="tucorreo@ejemplo.com" />
        <Campo id="phone" etiqueta="Teléfono" type="tel" inputMode="numeric" autoComplete="tel" required value={formData.phone} onChange={handleChange} error={errors.phone} placeholder="10 dígitos" />
        <Campo id="password" etiqueta="Contraseña" type="password" autoComplete="new-password" required value={formData.password} onChange={handleChange} error={errors.password} placeholder="Mínimo 6 caracteres" />
        <Campo id="confirmPassword" etiqueta="Confirmar contraseña" type="password" autoComplete="new-password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} error={errors.confirmPassword} />

        <button type="submit" disabled={loading} className="btn-primary btn-block btn-lg">
          {loading && <Loader2 size={20} className="animate-spin" aria-hidden="true" />}
          {loading ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>

      <p className="t-small mt-6 text-center">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-secondary-500 hover:underline">Inicia sesión</Link>
      </p>
    </AuthLayout>
  );
}
