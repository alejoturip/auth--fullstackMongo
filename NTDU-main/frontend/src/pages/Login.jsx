import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ error: null, loading: false });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus({ error: null, loading: true });

    try {
      await authService.login(formData);
      // CAMBIAR AQUÍ: Si quieres llevarlo a un Dashboard en vez del Home
      navigate('/'); 
    } catch (err) {
      setStatus({ 
        error: err.response?.data?.msg || 'Error al iniciar sesión.', 
        loading: false 
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F9FA]">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <span className="text-4xl">💸</span>
          <h2 className="text-2xl font-bold mt-4">Ingresa a tu cuenta</h2>
        </div>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input 
            type="email" name="email" placeholder="Correo electrónico" 
            value={formData.email} onChange={handleChange} required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
          />
          <input 
            type="password" name="password" placeholder="Contraseña" 
            value={formData.password} onChange={handleChange} required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
          />

          {status.error && <p className="text-red-500 text-sm text-center font-medium">{status.error}</p>}

          <button 
            type="submit" disabled={status.loading}
            className={`w-full mt-2 text-white font-semibold py-3 rounded-lg transition-colors ${status.loading ? 'bg-gray-400' : 'bg-black hover:bg-gray-800'}`}
          >
            {status.loading ? 'Entrando...' : 'Entrar de Una'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          ¿No tienes cuenta? <Link to="/register" className="text-[#00E56A] font-bold hover:underline">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};