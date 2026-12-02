import { DeviceEmulator } from "@/components/deviceEmulator";
import { NotificationForm } from "@/components/notificationForm";
import { PageShell } from "@/components/pageShell";

export default function Home() {
  return (
    <PageShell
      title="Creador de notificaciones"
      form={<NotificationForm />}
      preview={<DeviceEmulator initialScreen="inbox" />}
    />
  );
}
