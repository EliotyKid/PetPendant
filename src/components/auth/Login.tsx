'use client'

import { useActionState } from 'react';
import { loginAction } from '@/actions/login';

export function LoginForm() {
  // useActionState recebe a função do servidor e o estado inicial
  const [state, action, isPending] = useActionState(loginAction, undefined);

  return (
    <form action={action} className="space-y-4 max-w-sm mx-auto p-6 border rounded-lg shadow-md bg-white">
      <h2 className="text-2xl font-bold text-center mb-6">Acessar Conta</h2>

      {/* Exibe erro geral (ex: Senha incorreta) */}
      {state?.errors?.form && (
        <div className="bg-red-50 text-red-500 p-3 rounded text-sm">
          {state.errors.form[0]}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Senha
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
          ${isPending ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800'}`}
      >
        {isPending ? 'Entrando...' : 'Entrar'}
      </button>

      <p className="text-center text-xs text-gray-500 mt-4">
        Ainda não tem conta? A criação é feita no checkout.
      </p>
    </form>
  );
}