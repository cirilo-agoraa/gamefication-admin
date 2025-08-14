// Script de teste da API
const API_URL = 'http://localhost:4000';

async function testAPI() {
  try {
    // Primeiro, vamos tentar fazer login
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'ciriloadmin@email.com',
        password: '123456'
      })
    });

    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      console.log('Login bem-sucedido:', loginData);
      
      // Agora tentar buscar usuários com o token
      const usersResponse = await fetch(`${API_URL}/users`, {
        headers: {
          'Authorization': `Bearer ${loginData.access_token}`,
          'Content-Type': 'application/json',
        }
      });

      if (usersResponse.ok) {
        const usersData = await usersResponse.json();
        console.log('Usuários da API:', usersData);
      } else {
        console.log('Erro ao buscar usuários:', await usersResponse.text());
      }
    } else {
      console.log('Erro no login:', await loginResponse.text());
    }
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}

testAPI();
