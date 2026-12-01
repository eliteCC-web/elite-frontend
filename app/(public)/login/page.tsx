/* eslint-disable */
// app/(public)/login/page.tsx - CORREGIDO
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Eye, EyeOff, Mail, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { EmailVerificationService } from '@/services/email-verification.service';
import AuthLayout from '@/components/ui/AuthLayout';
import Campo from '@/components/ui/Campo';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showResendButton, setShowResendButton] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar error al escribir
    if (error) setError('');
    if (showResendButton) setShowResendButton(false);
    if (resendMessage) setResendMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setShowResendButton(false);
    setResendMessage('');

    try {
      await login(formData.email, formData.password);
      // El AuthContext maneja la redirección
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err.response?.data?.message || 
        'Credenciales incorrectas. Por favor, verifica tu email y contraseña.';
      
      // Si el error es sobre email no verificado, mostrar un mensaje más específico
      if (errorMessage.includes('verify your email')) {
        setError('Tu cuenta no ha sido verificada. Por favor revisa tu correo electrónico y haz clic en el enlace de verificación antes de iniciar sesión.');
        setShowResendButton(true);
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!formData.email) {
      setResendMessage('Escribe primero tu correo electrónico.');
      return;
    }

    setResending(true);
    setResendMessage('');

    try {
      await EmailVerificationService.resendVerificationEmail(formData.email);
      setResendMessage('Reenviamos el correo de verificación. Revisa tu bandeja de entrada.');
    } catch (err: any) {
      setResendMessage(err.response?.data?.message || 'No pudimos reenviar el correo de verificación.');
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout titulo="Iniciar sesión" descripcion="Accede a tu cuenta del Centro Comercial Elite.">
      {error && (
        <div role="alert" className="alert alert-error mb-5 flex items-start gap-2">
          <AlertCircle size={20} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {showResendButton && (
        <div className="mb-5 space-y-3">
          <button type="button" onClick={handleResendVerification} disabled={resending} className="btn-outline btn-block">
            {resending ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <Mail size={20} aria-hidden="true" />}
            {resending ? 'Reenviando…' : 'Reenviar correo de verificación'}
          </button>
          {resendMessage && (
            <div role="status" className={`alert ${resendMessage.startsWith('Reenviamos') ? 'alert-success' : 'alert-error'}`}>
              {resendMessage}
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Campo
          id="email"
          etiqueta="Correo electrónico"
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="tucorreo@ejemplo.com"
          disabled={loading}
        />
        <Campo
          id="password"
          etiqueta="Contraseña"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          required
          value={formData.password}
          onChange={handleChange}
          disabled={loading}
          extremo={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              className="flex h-11 w-11 items-center justify-center text-neutral-500 hover:text-neutral-800"
            >
              {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
            </button>
          }
        />
        <button type="submit" disabled={loading} className="btn-primary btn-block btn-lg">
          {loading && <Loader2 size={20} className="animate-spin" aria-hidden="true" />}
          {loading ? 'Iniciando sesión…' : 'Iniciar sesión'}
        </button>
      </form>

      <p className="t-small mt-6 text-center">
        ¿No tienes cuenta?{' '}
        <Link href="/register" className="font-medium text-secondary-500 hover:underline">Regístrate</Link>
      </p>
    </AuthLayout>
  );
}
