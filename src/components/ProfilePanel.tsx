"use client";

import { useState } from "react";
import NavTabs from "./NavTabs";
import SubOptionsBar from "./SubOptionsBar";
import InfoCard, { Field } from "./InfoCard";
import DocumentTabs from "./DocumentTabs";
import UploadZone from "./UploadZone";
import TextosPreView from "./subviews/TextosPreView";
import SubirRetencionesView from "./subviews/SubirRetencionesView";
import DescargasView from "./subviews/DescargasView";
import TicketsView from "./subviews/TicketsView";
import CalculoView from "./subviews/CalculoView";
import AnualesView from "./subviews/AnualesView";
import CalculoAnualView from "./subviews/CalculoAnualView";
import ActivosFijosView from "./subviews/ActivosFijosView";

const subViewComponents: Record<string, React.FC> = {
  "Textos Pre.": TextosPreView,
  "Subir Retenciones": SubirRetencionesView,
  "Descargas": DescargasView,
  "Tickets": TicketsView,
  "Cálculo": CalculoView,
  "Anuales": AnualesView,
  "Cálculo Anual": CalculoAnualView,
  "Activos Fijos": ActivosFijosView,
};

export default function ProfilePanel() {
  const [activeSubView, setActiveSubView] = useState("");

  const SubViewComponent = activeSubView ? subViewComponents[activeSubView] : null;

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5 space-y-4">
        <NavTabs />
        <SubOptionsBar activeSubView={activeSubView} onSubViewChange={setActiveSubView} />

        {SubViewComponent ? (
          <SubViewComponent />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <InfoCard title="Datos de Contacto" icon="📞">
                <Field label="Celular" value="2211865757" />
                <Field label="Correo electrónico" value="lorenzo.galvan@example.com" />
                <Field label="Nombre(s)" value="Lorenzo Galván López" />
              </InfoCard>
              <InfoCard title="Datos Fiscales" icon="📋">
                <Field label="RFC" value="GALL831127UE8" />
                <Field label="Clave SAT" placeholder="Clave de identificación SAT" />
                <Field label="Origen" type="select" />
              </InfoCard>
              <InfoCard title="Estado de la Gestión" icon="📊">
                <Field label="Asesor" value="Francisco Arellano" />
                <Field label="Estatus" type="select" />
                <Field label="Embudo" type="select" />
              </InfoCard>
            </div>

            <DocumentTabs />

            <div className="flex gap-4">
              <UploadZone title="CER" icon="🔓" hint="Archivo de clave pública (.cer)" accepted=".cer,.crt,.pem" />
              <UploadZone title="KEY" icon="🔑" hint="Archivo de clave privada (.key)" accepted=".key,.pem" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
