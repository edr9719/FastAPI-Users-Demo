import { useState, useEffect } from 'react';
import '@mantine/core/styles.css';
import { Table } from '@mantine/core';
import { Button } from '@mantine/core';

import { MantineProvider } from '@mantine/core';

function App() {
  type User = {
    id: string;
    name: string;
    website: string;
    age: number;
    role: string;
  };
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:8000/users');
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        const data = await res.json();
        console.log(data);
        setUsers(data);
      } catch (err) {
        console.log(err, 'Unable to get users');
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId: string) => {
    try {
      const res = await fetch(`http://localhost:8000/users/${userId}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

      // Remove user from state after successful deletion
      setUsers(users.filter((user) => user.id !== userId));
      console.log('User deleted successfully');
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
  };

  const rows = users.map((user) => (
    <Table.Tr key={user.name}>
      <Table.Td>{user.name}</Table.Td>
      <Table.Td>{user.website}</Table.Td>
      <Table.Td>{user.age}</Table.Td>
      <Table.Td>{user.role}</Table.Td>
      <Table.Td>
        <Button
          onClick={() => handleDelete(user.id)}
          size='xs'
          variant='filled'
          color='red'
        >
          Delete
        </Button>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <MantineProvider>
      <h1 style={{ textAlign: 'center' }}>Table of users</h1>
      <Table
        striped='odd'
        stripedColor='gray.5'
        highlightOnHover
        withTableBorder
        style={{
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          borderRadius: '8px',
        }}
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Website</Table.Th>
            <Table.Th>Age</Table.Th>
            <Table.Th>Role</Table.Th>
            <Table.Th>Delete</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p style={{ display: 'inline', marginRight: '0.5rem' }}>
          Create a new user
        </p>
        <Button variant='filled' color='green' size='xs'>
          Add User
        </Button>
      </div>
    </MantineProvider>
  );
}

export default App;
