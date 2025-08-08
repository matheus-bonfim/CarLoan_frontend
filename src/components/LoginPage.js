import React, { useState } from "react";
import axios from "axios";
import { logIn } from "../Api";
import { jwtDecode } from "jwt-decode";

export default function LoginPage({ onLogin }) {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await logIn({username, password});
      console.log(res);
      const token = res.data.token;
      const decoded = jwtDecode(token); 
      const role = decoded.role;
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      onLogin();
    } catch (err) {
      alert("Usuário ou senha inválidos.");
    }
    return null;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Usuário" value={username} onChange={(e) => setUser(e.target.value)} />
      <input type="password" placeholder="Senha" value={password} onChange={(e) => setPass(e.target.value)} />
      <button type="submit">Entrar</button>
    </form>
  );
}
