import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:2001';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validação básica
    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    // Fazer requisição para a API real
    const response = await fetch(`${API_URL}/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // Login bem-sucedido - retornar os dados da API real
      return NextResponse.json(data);
    } else {
      // Erro no login - retornar erro da API real
      return NextResponse.json(
        { message: data.message || 'Erro ao fazer login' },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error('Erro ao conectar com a API de gamificação:', error);
    
    // Verificar se é erro de conexão
    if (error.code === 'ECONNREFUSED' || error.message.includes('fetch')) {
      return NextResponse.json(
        { message: `Erro de conexão. Verifique se a API está rodando em ${API_URL}.` },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
