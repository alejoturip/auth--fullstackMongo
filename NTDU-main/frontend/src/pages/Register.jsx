import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';

export const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [status, setStatus] = useState({ error: null, success: null, loading: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatus({ error: null, success: null, loading: true });

    try {
      const response = await authService.register(formData);
      setStatus({ error: null, success: response.msg, loading: false });
      setFormData({ name: '', email: '', password: '' }); // Limpiar formulario
    } catch (err) {
      setStatus({ 
        error: err.response?.data?.msg || 'Hubo un error al registrarse.', 
        success: null, 
        loading: false 
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F9FA]">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <span className="text-4xl">💸</span>
          <h2 className="text-2xl font-bold mt-4">Crea tu cuenta</h2>
        </div>
        
        {status.success ? (
          <div className="text-center bg-green-50 text-green-800 p-4 rounded-lg border border-green-200">
            <p className="font-semibold">¡Casi listos!</p>
            <p className="text-sm mt-2">{status.success}</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <input 
              type="text" name="name" placeholder="Tu Nombre" 
              value={formData.name} onChange={handleChange} required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
            />
            <input 
              type="email" name="email" placeholder="Correo electrónico" 
              value={formData.email} onChange={handleChange} required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
            />
            <input 
              type="password" name="password" placeholder="Contraseña (mínimo 6)" 
              value={formData.password} onChange={handleChange} required minLength="6"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
            />
            
            {status.error && <p className="text-red-500 text-sm text-center">{status.error}</p>}

            <button 
              type="submit" disabled={status.loading}
              className={`w-full mt-2 text-black font-semibold py-3 rounded-lg transition-colors ${status.loading ? 'bg-gray-300' : 'bg-[#00E56A] hover:bg-[#00c45a]'}`}
            >
              {status.loading ? 'Registrando...' : 'Registrarse de Una'}
            </button>
          </form>
        )}

        <p className="text-center mt-6 text-sm text-gray-600">
          ¿Ya tienes cuenta? <Link to="/login" className="text-black font-bold hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
};