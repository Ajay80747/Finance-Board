import React from 'react';
import { useRole } from './RoleContext';

const RoleSwitcher = () => {
  const { role, switchRole } = useRole();

  return (
    <div className="role-switcher">
      <label>
        Role:
        <select value={role} onChange={(e) => switchRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <p>Current: <strong>{role.toUpperCase()}</strong></p>
    </div>
  );
};

export default RoleSwitcher;
