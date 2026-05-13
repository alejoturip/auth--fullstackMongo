import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authService } from '../services/authService';

export const VerifyAccount = () => {
  const { token } = useParams();
  const [status, setStatus] = useState({ loading: true, success: false, msg: '' });

  useEffect(() => {
    const verifyUserEmail = async () => {
      try {
        const res = await authService.verifyEmail(token);
        setStatus({ loading: false, success: true, msg: res.msg });
      } catch (err) {
        setStatus({ 
          loading: false, 
          success: false, 
          msg: err.response?.data?.msg || 'Error al verificar la cuenta.' 
        });
      }
    };

    if (token) verifyUserEmail();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F9FA]">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
        <span className="text-5xl mb-4 block">
          {status.loading ? '⏳' : status.success ? '✅' : '❌'}
        </span>
        <h2 className="text-2xl font-bold mb-4">Verificación de Cuenta</h2>
        
        {status.loading ? (
          <p className="text-gray-600">Verificando tu token, espera un momento...</p>
        ) : (
          <div>
            <p className={`mb-6 font-medium ${status.success ? 'text-green-600' : 'text-red-600'}`}>
              {status.msg}
            </p>
            <Link 
              to="/login" 
              className="inline-block bg-black text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Ir a Iniciar Sesión
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};