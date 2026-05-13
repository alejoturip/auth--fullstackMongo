import { Link } from 'react-router-dom';

export const ForgotPassword = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F9FA]">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mt-4">Recuperar Contraseña</h2>
          <p className="text-gray-500 mt-2 text-sm">Ingresa tu correo y te enviaremos un enlace para resetear tu contraseña.</p>
        </div>
        
        <form className="flex flex-col gap-4">
          <input 
            type="email" placeholder="Correo electrónico" required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#00E56A] focus:ring-1 focus:ring-[#00E56A]"
          />
          <button 
            type="button" 
            className="w-full mt-2 bg-[#00E56A] text-black font-semibold py-3 rounded-lg hover:bg-[#00c45a] transition-colors"
          >
            Enviar enlace
          </button>
        </form>

        <div className="text-center mt-6">
          <Link to="/login" className="text-sm font-bold text-gray-500 hover:text-black">Volver al Login</Link>
        </div>
      </div>
    </div>
  );
};