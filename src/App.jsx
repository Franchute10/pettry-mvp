import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// --- Configuración Global de Firebase ---
const firebaseConfig = {
  apiKey: "AIzaSyCf9c0Iz_1yyb4D8joNWMenbCAKZrKj-9E",
  authDomain: "pettry-mvp.firebaseapp.com",
  projectId: "pettry-mvp",
  storageBucket: "pettry-mvp.firebasestorage.app",
  messagingSenderId: "1057051124425",
  appId: "1:1057051124425:web:1afdbf85f720afb2cc2318",
  measurementId: "G-762X0E3MP4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [totalPrice, setTotalPrice] = useState(450);
  const [calcParams, setCalcParams] = useState({ days: 30, rate: 15 });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const handleCalc = (days, rate) => {
    const newParams = { ...calcParams };
    if (days !== undefined) newParams.days = days;
    if (rate !== undefined) newParams.rate = rate;
    setCalcParams(newParams);
    setTotalPrice(newParams.days * newParams.rate);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setFeedback({ type: 'error', text: 'Conectando con el servidor... Reintenta en un segundo.' });
      return;
    }

    setLoading(true);
    const formData = new FormData(e.target);
    const data = {
      nombre: formData.get('nombre'),
      whatsapp: formData.get('whatsapp'),
      correo: formData.get('correo'),
      perfil: formData.get('perfil'),
      dispuesto_pago: formData.get('dispuesto_pago'),
      acepta_deposito: formData.get('acepta_deposito'),
      plazo_inicio: formData.get('plazo_inicio'),
      preocupacion_principal: formData.get('preocupacion'),
      acepta_entrevista: formData.get('acepta_entrevista'),
      valor_calculadora: totalPrice,
      timestamp: serverTimestamp(),
      userId: user.uid
    };

    try {
      // RULE 1: Ruta estricta para almacenamiento público
      const leadsRef = collection(db, 'artifacts', appId, 'public', 'data', 'leads');
      await addDoc(leadsRef, data);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'Error al enviar. Por favor, revisa tu conexión.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] font-sans text-[#1C1917] selection:bg-[#F59E0B] selection:text-white">
      {/* Header / Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-orange-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
          <span className="text-3xl">🐶</span>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-[#F59E0B] leading-none">PetTry</span>
            <span className="text-[9px] uppercase tracking-tighter font-bold text-[#14B8A6]">Amigo para siempre, decisión consciente</span>
          </div>
        </div>
        <button
          onClick={() => document.getElementById('validation-form').scrollIntoView({ behavior: 'smooth' })}
          className="bg-[#F59E0B] text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:scale-105 transition"
        >
          Unirme al Piloto
        </button>
      </nav>

      {/* Hero Section */}
      <header className="pt-16 pb-20 px-6 text-center max-w-5xl mx-auto">
        <span className="inline-block bg-orange-100 text-[#D97706] px-4 py-1 rounded-full text-[10px] font-bold mb-6 uppercase tracking-[0.2em] border border-orange-200">
          Validación de Mercado • Lima 2025
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Vive la experiencia real de <br />
          <span className="text-[#14B8A6]">sumar un amigo de cuatro patas</span>
        </h1>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          PetTry te acompaña en un periodo de convivencia temporal para que valides la conexión, el tiempo y la rutina antes del compromiso definitivo.
        </p>
        <button
          onClick={() => document.getElementById('validation-form').scrollIntoView({ behavior: 'smooth' })}
          className="bg-[#1C1917] text-white px-10 py-5 rounded-2xl font-bold shadow-2xl hover:bg-black transition text-lg"
        >
          ❤️ Quiero Probar la Experiencia
        </button>
      </header>

      {/* Value Context (Pre-pago) */}
      <section className="py-20 bg-white border-y border-orange-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12 italic">¿Qué incluye tu experiencia PetTry?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-[#FFFBEB]/40 rounded-3xl border border-orange-50 text-center">
              <div className="text-4xl mb-4">🍖</div>
              <h3 className="font-bold text-lg mb-2">Nutrición Premium</h3>
              <p className="text-sm text-gray-500">Alimento de alta gama seleccionado para su etapa de crecimiento.</p>
            </div>
            <div className="p-8 bg-[#FFFBEB]/40 rounded-3xl border border-orange-50 text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-bold text-lg mb-2">Seguro Veterinario</h3>
              <p className="text-sm text-gray-500">Cobertura de salud y asistencia profesional 24/7 en casa.</p>
            </div>
            <div className="p-8 bg-[#FFFBEB]/40 rounded-3xl border border-orange-50 text-center">
              <div className="text-4xl mb-4">👨‍🏫</div>
              <h3 className="font-bold text-lg mb-2">Acompañamiento</h3>
              <p className="text-sm text-gray-500">Guía personalizada de un entrenador para una adaptación feliz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculadora de Transparencia */}
      <section className="py-20 bg-[#FFFBEB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Simula tu Inversión Consciente</h2>
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col md:flex-row gap-12">
            <div className="flex-1 space-y-8">
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Periodo de convivencia</label>
                <select
                  defaultValue="30"
                  onChange={(e) => handleCalc(parseInt(e.target.value), undefined)}
                  className="w-full mt-3 p-4 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-[#F59E0B] cursor-pointer font-bold"
                >
                  <option value="3">3 Días (Familiarización)</option>
                  <option value="7">7 Días (Vínculo Inicial)</option>
                  <option value="30">30 Días (Periodo PetTry Completo)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Tamaño sugerido</label>
                <div className="flex gap-3 mt-3">
                  {['Pequeño', 'Mediano', 'Grande'].map((size, idx) => (
                    <button
                      key={size}
                      onClick={() => handleCalc(undefined, 15 + idx * 10)}
                      className={`flex-1 py-4 rounded-xl border-2 font-bold transition text-xs ${calcParams.rate === (15 + idx * 10) ? 'border-[#14B8A6] bg-[#14B8A6]/5 text-[#14B8A6]' : 'border-gray-100 text-gray-400 hover:border-[#14B8A6]'}`}
                    >
                      {size.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-[#1C1917] rounded-3xl p-10 text-white flex flex-col justify-center items-center text-center shadow-xl">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Inversión Total</span>
              <span className="text-7xl font-black text-[#F59E0B]">S/ {totalPrice}</span>
              <p className="text-[10px] text-gray-400 mt-6 leading-relaxed max-w-[200px]">
                *Este monto se abona al precio final si decides sumar al amigo permanentemente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULARIO DE VALIDACIÓN ESTRATÉGICA */}
      <section id="validation-form" className="py-24 bg-[#14B8A6] text-white">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Registro de Interés Real</h2>
            <p className="text-teal-50">Ayúdanos a validar la viabilidad del piloto en Lima respondiendo con total honestidad.</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input type="text" name="nombre" placeholder="Nombre completo" className="w-full p-4 rounded-xl text-black outline-none border-none shadow-inner" required />
                <input type="tel" name="whatsapp" placeholder="WhatsApp (9 dígitos)" className="w-full p-4 rounded-xl text-black outline-none border-none shadow-inner" required />
              </div>
              <input type="email" name="correo" placeholder="Correo electrónico" className="w-full p-4 rounded-xl text-black outline-none border-none shadow-inner" required />

              <div className="bg-white/10 p-8 rounded-3xl border border-white/20 space-y-8">
                <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-teal-200 border-b border-white/10 pb-3">Validación de Negocio</h4>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-teal-50 leading-relaxed">
                    Teniendo en cuenta que incluye alimento premium, seguro veterinario y acompañamiento profesional: ¿Estarías dispuesto a invertir S/ 450 por 1 mes de experiencia?
                  </label>
                  <select name="dispuesto_pago" defaultValue="" className="w-full p-4 rounded-xl text-black outline-none cursor-pointer" required>
                    <option value="" disabled>Selecciona una respuesta</option>
                    <option value="si">Sí, es un valor justo por lo que incluye</option>
                    <option value="rango_bajo">Solo si el costo fuera menor a S/ 300</option>
                    <option value="rango_alto">Invertiría incluso más por una raza específica</option>
                    <option value="no">No estoy dispuesto a invertir en una prueba</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-teal-50 leading-relaxed">¿Aceptarías un depósito reembolsable de S/ 500 por seguridad de la mascota?</label>
                  <select name="acepta_deposito" defaultValue="" className="w-full p-4 rounded-xl text-black outline-none cursor-pointer" required>
                    <option value="" disabled>Selecciona una respuesta</option>
                    <option value="si">Sí, entiendo que es por seguridad</option>
                    <option value="depende">Depende de las facilidades de pago</option>
                    <option value="no">No estoy dispuesto a dejar una garantía</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-teal-50">¿En qué plazo te gustaría iniciar esta experiencia?</label>
                  <select name="plazo_inicio" defaultValue="" className="w-full p-4 rounded-xl text-black outline-none cursor-pointer" required>
                    <option value="" disabled>Selecciona una respuesta</option>
                    <option value="inmediato">Este mismo mes</option>
                    <option value="1_3_meses">En los próximos 3 meses</option>
                    <option value="solo_mirando">Solo estoy explorando por ahora</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-teal-50">¿Qué es lo que más te preocupa al sumar una mascota a tu hogar?</label>
                  <textarea
                    name="preocupacion"
                    placeholder="Ej. El tiempo, mis hijos, la limpieza, que el perrito no se adapte..."
                    className="w-full p-4 rounded-xl text-black outline-none text-sm h-28 shadow-inner"
                    required
                  ></textarea>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-teal-100 italic">¿Aceptarías una llamada breve de validación (5 min) esta semana?</label>
                  <select name="acepta_entrevista" defaultValue="" className="w-full p-4 rounded-xl text-black font-bold outline-none cursor-pointer border-2 border-yellow-400" required>
                    <option value="" disabled>Selecciona una opción</option>
                    <option value="si">¡Sí, me interesa!</option>
                    <option value="no">No por ahora</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#F59E0B] hover:bg-orange-600 text-white font-black py-6 rounded-2xl shadow-2xl transition transform hover:scale-[1.01] uppercase tracking-[0.2em] text-sm"
              >
                {loading ? 'Validando...' : 'Registrar mi Interés Real'}
              </button>
            </form>
          ) : (
            <div className="bg-white p-12 rounded-[3rem] text-center shadow-2xl animate-in fade-in zoom-in duration-700">
              <div className="text-7xl mb-6">🐾</div>
              <h3 className="text-2xl font-bold text-black mb-4">¡Validación en Proceso!</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Tus respuestas son el motor de este piloto. <strong>Nuestro equipo de validación</strong> analizará tu perfil y te contactaremos vía WhatsApp en las próximas 48 horas.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-[#14B8A6] font-bold underline hover:text-[#0F766E]"
              >
                Volver al inicio
              </button>
            </div>
          )}

          {feedback.text && (
            <div className={`mt-8 p-4 rounded-2xl text-center text-sm font-bold shadow-lg ${feedback.type === 'error' ? 'bg-red-500' : 'bg-teal-700'}`}>
              {feedback.text}
            </div>
          )}
        </div>
      </section>

      <footer className="py-16 bg-white text-center border-t border-gray-100">
        <p className="text-[11px] text-gray-400 uppercase tracking-[0.4em] font-bold">PetTry 2025 • Lima, Perú • Propiedad Intelectual de Frank Espinoza</p>
      </footer>
    </div>
  );
};

export default App;