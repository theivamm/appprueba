"use client";

import MensajesView from "./views/MensajesView";
import TareasView from "./views/TareasView";
import ProfilePanel from "./ProfilePanel";
import DashboardView from "./views/DashboardView";
import CalendarioView from "./views/CalendarioView";
import ClientesView from "./views/ClientesView";
import ReportesView from "./views/ReportesView";
import HerramientasView from "./views/HerramientasView";
import ConfiguracionesView from "./views/ConfiguracionesView";

const views: Record<string, React.FC> = {
  Mensajes: MensajesView,
  Tareas: TareasView,
  Perfil: ProfilePanel,
  Dashboard: DashboardView,
  Calendario: CalendarioView,
  Clientes: ClientesView,
  Reportes: ReportesView,
  Herramientas: HerramientasView,
  Configuraciones: ConfiguracionesView,
};

export default function ViewRouter({ activeView }: { activeView: string }) {
  const ViewComponent = views[activeView];
  if (!ViewComponent) return <ProfilePanel />;
  return <ViewComponent />;
}
