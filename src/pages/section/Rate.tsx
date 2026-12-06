import { useState } from "react";
import moveTo from "@/utils/moveTo";
import cardsService from "@data/cardsService.json";
import cardsReate from "@data/cardsReate.json";
import { FaBone } from "react-icons/fa6";
import { PiFlowerLotusFill } from "react-icons/pi";
import { MdSportsGymnastics } from "react-icons/md";
import { GiBowlSpiral } from "react-icons/gi";
import { TbTruckDelivery } from "react-icons/tb";
import { GiFamilyHouse } from "react-icons/gi";
import type { IconType } from "react-icons";

interface Service {
  idService: number;
  iconService: string;
  typeService: string;
  nameService: string;
  descriptionService: string;
  activeControl: boolean;
}

interface Rate {
  idRtae: number;
  typeService: string;
  nameService: string;
  descriptionService: string;
  priceServiceN: string;
  priceServiceD: string;
  activeControl: boolean;
}

export default function Rate() {
  const [activeService, setActiveService] = useState("consultorio");

  const services: Service[] = cardsService;
  const rates: Rate[] = cardsReate;

  const icons: Record<string, IconType> = {
    FaBone,
    PiFlowerLotusFill,
    MdSportsGymnastics,
    GiBowlSpiral,
  };

  return (
    <section
      id="rate"
      className="relative flex flex-col items-center pt-10 xl:pt-30 after:absolute after:-z-10 after:w-300 after:bg-transparent after:top-0 after:right-0 after:border-white after:border-t-200 after:border-b-transparent after:border-b-100 after:rounded-b-lg after:border-r-transparent after:border-r-500 after:border-l-100 after:border-l-transparent md:after:border-r-850 xl:after:border-l-2000 xl:after:border-r-1100 2xl:after:border-l-1000 2xl:after:border-r-1500">
      <h3 className="softEntry w-90 p-1 text-(--cl1) bg-cyan-500/20 border border-cyan-300 text-center uppercase rounded-full font-bold self-center text-lg mb-2 md:w-60">
        Tratamientos
      </h3>
      <h2 className="fadeEntry text-(--cl0) text-center font-fnt2 text-3xl lg:mt-5 xl:text-8xl">
        SERVICIOS <br /> ESPECIALIZADOS
      </h2>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:w-12/12 2xl:w-10/12 lg:grid-cols-4 mt-5 p-3 gap-3">
        {services.map((i) => {
          const Icon = icons[i.iconService];

          return (
            <article
              key={i.idService}
              className="softEntry relative flex flex-col justify-start p-3 border border-white/10 gap-3 rounded-4xl bg-white/10 before:content-[''] before:absolute before:inset-0 before:rounded-4xl before:border before:border-white/20 before:pointer-events-none backdrop-blur-[2px] lg:transition lg:duration-300 lg:ease-in-out lg:hover:-translate-y-1.5 lg:hover:border-(--cl1)">
              <figure className="grid place-content-center bg-(--cl1) w-15 h-15 rounded-xl">
                {Icon && <Icon size={42} color="var(--cl2)" />}
              </figure>
              <span className="text-md text-(--cl1)">{i.typeService}</span>
              <h2 className="text-4xl font-bold font-fnt6 lg:text-3xl 2xl:text-4xl">
                {i.nameService}
              </h2>
              <p className="text-(--cl6) text-justify w-70 lg:w-full">
                {i.descriptionService}
              </p>
              <button
                onClick={() => moveTo("reserve")}
                className={`${i.activeControl ? "bg-(--cl1)" : "bg-(--cl4)/30"} self-center w-75 rounded-lg p-3 text-lg lg:w-50 lg:transition-colors lg:duration-700 lg:hover:bg-(--cl1) cursor-pointer`}>
                Seleccionar Servicio
              </button>
            </article>
          );
        })}
      </div>

      <h3 className="softEntry w-90 p-1 mt-5 text-(--cl1) bg-cyan-500/20 border border-cyan-300 text-center uppercase rounded-full font-bold self-center text-lg mb-2 md:w-60">
        TARIFAS CLARAS
      </h3>
      <h2 className="fadeEntry text-(--cl0) text-center font-fnt2 text-3xl lg:mt-5 xl:text-8xl">
        PLANES y TARIFAS
      </h2>

      <div className="flex justify-center w-full d-flex flex-col mt-5">
        <div className="w-90 mt-8 inline-flex items-center justify-center bg-navy-950 p-1.5 rounded-full border border-white/10 shadow-2xl gap-2 self-center md:w-xl">
          <button
            id="btn-pricing-clinic"
            onClick={() => setActiveService("consultorio")}
            className={`flex flex-row items-center rounded-full p-3 gap-2 justify-center ${activeService === "consultorio" ? "bg-(--cl1) text-(--cl2)" : "bg-transparent text-(--cl6)"} md:w-1/2 cursor-pointer`}>
            <GiFamilyHouse size={24} /> En Consultorio (Naranjo)
          </button>
          <button
            id="btn-pricing-home"
            onClick={() => setActiveService("domicilio")}
            className={`flex flex-row items-center rounded-full p-3 gap-2 justify-center ${activeService === "domicilio" ? "bg-(--cl1) text-(--cl2)" : "bg-transparent text-(--cl6)"} md:w-1/2 cursor-pointer`}>
            <TbTruckDelivery size={24} /> A Domicilio (Corredores)
          </button>
        </div>
        <div className="w-full grid grid-cols-1 self-center  mt-5 p-3 gap-5 md:grid-cols-2 md:gap-3 lg:w-12/12 2xl:w-10/12 lg:grid-cols-3">
          {rates.map((i) => {
            const serviceName = i.nameService.toLowerCase();

            const buttonText = serviceName.includes("masaje")
              ? "Elegir Plan"
              : serviceName.includes("pack")
                ? "Elegir Paquete"
                : serviceName.includes("terapia")
                  ? "Elegir Plan VIP"
                  : "Ver Servicio";
            return (
              <article
                key={i.idRtae}
                className={`${i.activeControl ? "border-(--cl1)" : "border-white/10"} softEntry relative flex flex-col justify-between p-3 border gap-3 rounded-2xl bg-white/10 h-12/12 before:content-[''] before:absolute before:inset-0 before:rounded-2xl before:border before:border-white/20 before:pointer-events-none backdrop-blur-[2px] lg:transition lg:duration-300 lg:ease-in-out lg:hover:-translate-y-1.5 lg:hover:border-(--cl1)`}>
                {i.activeControl && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 uppercase tracking-widest bg-(--cl1) p-0.5 px-2 rounded-full ">
                    Recomendado
                  </div>
                )}

                <span className="text-md text-(--cl0)">{i.typeService}</span>
                <h2 className="text-4xl font-bold font-fnt6 lg:text-3xl 2xl:text-4xl">
                  {i.nameService}
                </h2>
                <p className="text-(--cl6) text-justify w-70 lg:w-full">
                  {i.descriptionService}
                </p>
                <span className="text-(--cl1) text-4xl font-bold font-fnt5">
                  ₡{" "}
                  {activeService === "consultorio"
                    ? i.priceServiceN
                    : i.priceServiceD}
                </span>

                <button
                  onClick={() => moveTo("reserve")}
                  className={`${i.activeControl ? "bg-(--cl1)" : "bg-(--cl4)/30"} self-center w-75 rounded-lg p-3 text-lg cursor-pointer lg:w-50 lg:transition-colors lg:duration-700 lg:hover:bg-(--cl1)`}>
                  {buttonText}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
