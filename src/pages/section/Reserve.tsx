export default function Reserve() {
  return (
    <section
      id="reserve"
      className="bg-indigo-950/20 flex flex-column items-center lg:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="flex flex-col justify-between h-8/12 lg:col-span-5 ">
            <span className="w-55 text-xs font-bold text-emerald-300 uppercase tracking-widest px-4 py-1.5 rounded-full bg-emerald-300/10 border border-emerald-300/20">
              Gestión en Tiempo Real
            </span>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-6 leading-tight">
              Reserva y Bloqueo de Cita
            </h2>
            <p className="text-slate-300 text-sm mb-8 leading-relaxed">
              Selecciona la fecha para consultar automáticamente los horarios
              disponibles en nuestro **Google Sheets / Calendar**. Los horarios
              ocupados se deshabilitan en tiempo real.
            </p>

            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-neon"></div>
                <span>Verificación instantánea de disponibilidad.</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                <span>Horarios en gris = Ocupados o reservándose.</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <span>Generación automática de ID de cita `#QM-XXXX`.</span>
              </div>
            </div>
          </div>

          <div className="mt-10 lg:col-span-7 lg:mt-0">
            <div className="glass-panel rounded-4xl p-8 sm:p-10 border border-white/15 shadow-2xl relative">
              <h3 className="font-syne font-bold text-2xl text-white mb-6">
                Formulario de Agendamiento
              </h3>

              <form
                id="bookingForm"
                /* onsubmit="handleFormSubmit(event)" */ className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="req-name"
                      required
                      placeholder="Ej. Juan Pérez"
                      className="w-full bg-navy-950/80 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Teléfono WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="req-phone"
                      required
                      placeholder="8888-8888"
                      className="w-full bg-navy-950/80 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Modalidad *
                    </label>
                    <select
                      id="req-modality"
                      /* onchange="updateModalityState()" */ className="w-full bg-navy-950 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition">
                      <option value="En Consultorio (Naranjo de Laurel)">
                        En Consultorio (Naranjo de Laurel)
                      </option>
                      <option value="A Domicilio (Cantón de Corredores)">
                        A Domicilio (Cantón de Corredores)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Tratamiento *
                    </label>
                    <select
                      id="req-service"
                      className="w-full bg-navy-950 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition">
                      <option value="Quiromasaje Descontracturante">
                        Quiromasaje Descontracturante
                      </option>
                      <option value="Masaje Relajante & Aromaterapia">
                        Masaje Relajante & Aromaterapia
                      </option>
                      <option value="Quiromasaje Deportivo">
                        Quiromasaje Deportivo
                      </option>
                      <option value="Terapia Holística & Espiritual">
                        Terapia Holística & Espiritual
                      </option>
                      <option value="Pack 3 Sesiones">Pack 3 Sesiones</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Selecciona Fecha para Consultar Disponibilidad *
                  </label>
                  <input
                    type="date"
                    id="req-date"
                    required
                    /* onchange="fetchTimeSlots()" */ className="w-full bg-navy-950/80 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold text-slate-300">
                      Horarios Disponibles *
                    </label>
                    <span
                      id="slot-status"
                      className="text-[11px] text-slate-400 font-medium">
                      Elige fecha primero
                    </span>
                  </div>

                  <div
                    id="slots-grid"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div className="col-span-full py-6 text-center text-xs text-slate-500 bg-navy-950/40 rounded-2xl border border-dashed border-white/10">
                      <i className="fa-regular fa-calendar text-base mb-1 block"></i>
                      Selecciona una fecha arriba para consultar Google Sheets
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Notas o Dirección Exacta
                  </label>
                  <textarea
                    id="req-notes"
                    /* rows="2" */ placeholder="Áreas de dolor específico o dirección exacta para servicio a domicilio..."
                    className="w-full bg-navy-950/80 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-electric-cyan transition"></textarea>
                </div>

                <button
                  type="submit"
                  id="btn-submit"
                  className="w-full bg-linear-to-r from-electric-cyan to-electric-teal hover:from-cyan-400 hover:to-teal-400 text-navy-950 font-extrabold text-base py-4 rounded-2xl transition duration-300 shadow-neon flex items-center justify-center gap-3">
                  <i className="fa-solid fa-cloud-arrow-up text-lg"></i>{" "}
                  Confirmar y Agendar Cita
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
