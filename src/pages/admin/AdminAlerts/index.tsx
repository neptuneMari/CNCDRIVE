import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AlertCircle, ArrowLeft, Check, MessageCircle, RotateCcw, Trash2 } from "lucide-react";

import { Button } from "../../../components/ui/Button";
import { deleteStockAlert, fetchStockAlerts, setAlertContacted } from "../../../services/alertsApi";
import type { StockAlert } from "../../../services/alertsApi";
import { Alert, PageHeader, Panel, StatusPill } from "../styles";
import { AlertList } from "./styles";

const formatPhone = (phone: string) =>
    phone.length === 11 ? `(${phone.slice(0, 2)}) ${phone.slice(2, 7)}-${phone.slice(7)}` : `(${phone.slice(0, 2)}) ${phone.slice(2, 6)}-${phone.slice(6)}`;

// Lista de clientes que pediram "Me avise quando chegar".
export const AdminAlerts = () => {
    const [alerts, setAlerts] = useState<StockAlert[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        fetchStockAlerts()
            .then((data) => !cancelled && setAlerts(data))
            .catch((caught: unknown) => !cancelled && setError(caught instanceof Error ? caught.message : "Erro ao carregar."))
            .finally(() => !cancelled && setLoading(false));
        return () => {
            cancelled = true;
        };
    }, []);

    const run = async (action: () => Promise<void>, apply: (list: StockAlert[]) => StockAlert[]) => {
        try {
            await action();
            setAlerts(apply);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Não foi possível salvar.");
        }
    };

    const toggleContacted = (alert: StockAlert) =>
        run(
            () => setAlertContacted(alert.id, !alert.contacted),
            (list) => list.map((item) => (item.id === alert.id ? { ...item, contacted: !alert.contacted } : item))
        );

    const remove = (alert: StockAlert) => {
        if (!window.confirm(`Apagar o pedido de ${alert.customer_name}?`)) return;
        void run(() => deleteStockAlert(alert.id), (list) => list.filter((item) => item.id !== alert.id));
    };

    const pending = alerts.filter((item) => !item.contacted).length;

    return (
        <>
            <PageHeader>
                <div>
                    <Button as={Link} to="/admin" $variant="ghost">
                        <ArrowLeft size={17} aria-hidden="true" />
                        Voltar para os produtos
                    </Button>
                    <h1>Avisos de chegada</h1>
                    <p>
                        Clientes que pediram para ser avisados quando uma peça esgotada voltar.{" "}
                        {pending > 0 && <strong>{pending} esperando contato.</strong>}
                    </p>
                </div>
            </PageHeader>

            {error && (
                <Alert $tone="error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    {error}
                </Alert>
            )}

            <Panel>
                {loading ? (
                    <p role="status">Carregando…</p>
                ) : alerts.length === 0 ? (
                    <p>
                        Ninguém pediu aviso ainda. Quando uma peça estiver com estoque <strong>0</strong>, o site mostra o botão
                        "Me avise quando chegar" e os pedidos aparecem aqui.
                    </p>
                ) : (
                    <AlertList>
                        {alerts.map((alert) => {
                            const message = `Olá, ${alert.customer_name.split(" ")[0]}! Aqui é da CNCDRIVE. A peça ${alert.product_code} — ${alert.product_name} que você pediu chegou. Quer que eu separe para você?`;
                            const whatsapp = `https://wa.me/55${alert.phone}?text=${encodeURIComponent(message)}`;
                            return (
                                <li key={alert.id} data-done={alert.contacted || undefined}>
                                    <div>
                                        <strong>{alert.customer_name}</strong>
                                        <span>{formatPhone(alert.phone)}</span>
                                        <small>
                                            {alert.product_code} · {alert.product_name} · pedido em{" "}
                                            {new Date(alert.created_at).toLocaleDateString("pt-BR")}
                                        </small>
                                    </div>
                                    <StatusPill $active={!alert.contacted}>{alert.contacted ? "Avisado" : "Esperando"}</StatusPill>
                                    <div>
                                        <Button as="a" href={whatsapp} target="_blank" rel="noopener noreferrer" $variant="whatsapp">
                                            <MessageCircle size={16} aria-hidden="true" />
                                            Avisar
                                        </Button>
                                        <button
                                            type="button"
                                            onClick={() => void toggleContacted(alert)}
                                            title={alert.contacted ? "Voltar para esperando" : "Marcar como avisado"}
                                            aria-label={alert.contacted ? "Voltar para esperando" : "Marcar como avisado"}
                                        >
                                            {alert.contacted ? <RotateCcw size={17} /> : <Check size={17} />}
                                        </button>
                                        <button type="button" onClick={() => remove(alert)} title="Apagar" aria-label="Apagar pedido">
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </AlertList>
                )}
            </Panel>
        </>
    );
};
