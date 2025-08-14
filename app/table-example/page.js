'use client';

import { useState, useEffect } from 'react';
import { DefaultLayout, Table } from '@/components';
import { userService } from '@/services';
import Button from '@/components/Button';
import styles from './example.module.css';

export default function TableExample() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const result = await userService.getAll();
      setUsers(result.data || result);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      // Dados de exemplo em caso de erro
      setUsers([
        { id: 1, name: 'João Silva', email: 'joao@exemplo.com', level: 3, totalPoints: 1500, isActive: true },
        { id: 2, name: 'Maria Souza', email: 'maria@exemplo.com', level: 2, totalPoints: 750, isActive: true },
        { id: 3, name: 'Pedro Santos', email: 'pedro@exemplo.com', level: 1, totalPoints: 350, isActive: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    // Você pode abrir um modal aqui ou navegar para uma página de detalhes
    console.log('Usuário selecionado:', user);
  };

  // Definição das colunas da tabela
  const columns = [
    {
      field: 'id',
      header: 'ID',
      sortable: true,
    },
    {
      field: 'name',
      header: 'Nome',
      sortable: true,
    },
    {
      field: 'email',
      header: 'E-mail',
      sortable: true,
    },
    {
      field: 'level',
      header: 'Nível',
      sortable: true,
    },
    {
      field: 'totalPoints',
      header: 'Pontos',
      sortable: true,
    },
    {
      field: 'isActive',
      header: 'Status',
      sortable: true,
      render: (row) => (
        <span className={row.isActive ? styles.statusActive : styles.statusInactive}>
          {row.isActive ? 'Ativo' : 'Inativo'}
        </span>
      )
    },
    {
      field: 'actions',
      header: 'Ações',
      sortable: false,
      render: (row) => (
        <div className={styles.actionButtons}>
          <Button 
            color="primary" 
            size="sm" 
            circle 
            icon="visibility" 
            onClick={(e) => {
              e.stopPropagation();
              console.log('Visualizar:', row);
            }} 
          />
          <Button 
            color="accent" 
            size="sm" 
            circle 
            icon="edit" 
            onClick={(e) => {
              e.stopPropagation();
              console.log('Editar:', row);
            }} 
          />
          <Button 
            color="danger" 
            size="sm" 
            circle 
            icon="delete" 
            onClick={(e) => {
              e.stopPropagation();
              console.log('Excluir:', row);
            }} 
          />
        </div>
      )
    }
  ];

  return (
    <DefaultLayout title="Exemplo de Tabela">
      <div className={styles.container}>
        <div className={styles.headerActions}>
          <h2>Lista de Usuários</h2>
          <Button color="primary" icon="add">Novo Usuário</Button>
        </div>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <Table
            data={users}
            columns={columns}
            itemsPerPage={5}
            defaultSort="name"
            defaultSortDirection={true}
            onRowClick={handleUserClick}
            striped={true}
            hoverable={true}
            bordered={true}
            compact={false}
            emptyMessage="Nenhum usuário encontrado"
          />
        )}

        {selectedUser && (
          <div className={styles.selectedUser}>
            <h3>Usuário Selecionado</h3>
            <pre>{JSON.stringify(selectedUser, null, 2)}</pre>
          </div>
        )}

        <div className={styles.configExample}>
          <h3>Exemplos de Configuração</h3>
          
          <h4>Tabela Compacta</h4>
          <Table
            data={users.slice(0, 2)}
            columns={columns.slice(0, 4)}
            itemsPerPage={5}
            showPagination={false}
            compact={true}
            striped={false}
          />
          
          <h4>Tabela Simples (sem bordas, sem listras)</h4>
          <Table
            data={users.slice(0, 2)}
            columns={columns.slice(0, 4)}
            itemsPerPage={5}
            showPagination={false}
            striped={false}
            bordered={false}
            hoverable={true}
          />
        </div>
      </div>
    </DefaultLayout>
  );
}
