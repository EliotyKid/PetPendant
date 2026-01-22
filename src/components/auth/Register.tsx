'use client'

import { useActionState } from 'react';
import { registerAction } from '@/actions/register';
import Link from 'next/link';

export function RegisterForm() {
  const [state, action, isPending] = useActionState(registerAction, undefined);

  return (
    <form action={action} className="space-y-4 max-w-sm mx-auto p-6 border rounded-lg shadow-md bg-white">
      <h2 className="text-2xl font-bold text-center mb-6">Criar Conta</h2>

      {state?.errors?.form && (
        <div className="bg-red-50 text-red-500 p-3 rounded text-sm">
          {state.errors.form[0]}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nome</label>
          <input name="firstName" type="text" required className="mt-1 block w-full rounded border border-gray-300 p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Sobrenome</label>
          <input name="lastName" type="text" className="mt-1 block w-full rounded border border-gray-300 p-2" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">E-mail</label>
        <input name="email" type="email" required className="mt-1 block w-full rounded border border-gray-300 p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Senha</label>
        <input name="password" type="password" required className="mt-1 block w-full rounded border border-gray-300 p-2" />
        <p className="text-xs text-gray-400 mt-1">Mínimo de 5 caracteres</p>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={`w-full py-2 px-4 rounded text-white font-medium 
          ${isPending ? 'bg-gray-400' : 'bg-black hover:bg-gray-800'}`}
      >
        {isPending ? 'Criando conta...' : 'Cadastrar'}
      </button>

      <p className="text-center text-xs text-gray-500 mt-4">
        Já tem conta? <Link href="/login" className="underline">Faça login</Link>
      </p>
    </form>
  );
}