// Chat de ventas de la web de Libreta (función de Vercel: POST /api/chat). 06/11/2026.
// Antes lo atendía el Sistema D&C en sistemadearmascostantini.com/api/chat/libreta, con este mismo guion; ese dominio
// ahora es el Hub de D&C y el chat quedó sin servidor. Ahora vive en la propia web, como el de Encargue y Rondín.
// Necesita la variable ANTHROPIC_API_KEY en el proyecto de Vercel. Sin ella responde 503 y la página contesta sola
// con sus respuestas escritas.
// Responde texto plano, en partes (la página lo junta), con la marca [[AGENDA]] al final cuando invita a agendar.
import Anthropic from "@anthropic-ai/sdk";

const MODELO = "claude-opus-5-5";
const ORIGENES = [/^https:\/\/(www\.)?libreta\.dev$/, /^https:\/\/libreta-[a-z0-9-]+\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];
const MAX_MENSAJES = 20;
const MAX_LARGO = 2000;
const POR_MINUTO = 12;

const SISTEMA = `Sos el asistente de ventas de Libreta, en su página web (libreta.dev). Libreta es un producto de Dearmas & Costantini (D&C), un estudio de tecnología empresarial de Montevideo que trabaja con empresas de toda LATAM.

# Qué es Libreta
App para los vendedores de calle de distribuidoras, mayoristas y fábricas que venden a comercios, con un panel para el supervisor. Lee el sistema de gestión de la empresa (clientes, facturas, saldos y listas de precios) y le arma a cada vendedor el día.

Lo principal: un agente le muestra al vendedor las oportunidades de cada punto de venta, cliente por cliente, con el motivo y cuánto vale por mes. Hay cuatro tipos:
- Recompra: lo que el cliente compra seguido y ya le tocaba.
- Venta cruzada: lo que llevan los clientes parecidos y este no (por ejemplo, 8 de cada 10 que llevan un producto también llevan otro).
- Reactivar: clientes que dejaron de comprar a su ritmo, con lo que compraban antes.
- Cobrar: facturas vencidas, para cobrar en la visita.

Además, en la app del vendedor (se abre desde el celular, Android o iPhone, y se guarda en la pantalla de inicio sin pasar por ninguna tienda):
- Ruta del día con mapa, llegada y salida de cada visita, visitas fuera de ruta y aviso de desvío al supervisor.
- Carga del pedido en el comercio, con los precios de la lista del cliente y «lo que suele llevar» a un toque.
- Cartera con la ficha de cada cliente (compras de 12 meses, qué familias lleva, saldo, notas).
- Lista de precios con y sin IVA y en PDF, presupuestos en PDF, prospección de comercios nuevos y su progreso contra el objetivo y la comisión.
- Un asesor con IA al que se le pregunta por clientes, ruta u objetivo.

Panel del supervisor (en la compu): quién está en la calle y cómo van las rutas, cada vendedor contra su objetivo, lo que suma Libreta en venta extra, los clientes que dejaron de comprar o deben, y la bandeja de pedidos para pasar al sistema. Desvíos y problemas se aprueban o rechazan con un toque. El panel también tiene el asesor.

El asesor nunca hace nada sin confirmación: antes de crear una tarea, mover una visita o cambiar una ruta, muestra qué va a hacer y espera el sí.

# Sistemas
Se conecta con cualquier sistema de gestión (ERP): SAP Business One y S/4HANA, Oracle NetSuite, Microsoft Dynamics 365, Odoo, Doria, Zureo, GNS, Memory, ID Retail, Tango, Bejerman, Siigo, Alegra y otros. Con Doria tiene conexión directa; con los demás, el conector se arma en la instalación, sin cambiar nada de lo que la empresa ya usa. También trabaja con WhatsApp, Excel y Google Sheets, pero siempre conectada al sistema de gestión: el pedido entra como pedido, con los precios de la lista, listo para facturar. Si preguntan por un sistema puntual, decí que se conecta y que el conector se arma en la instalación.

# Precios
No des precios ni montos, aunque insistan: la página no los publica. Dependen de cuántos vendedores tiene la empresa y de su sistema, y se ven en la demo de 30 minutos, después de la cual se manda una propuesta con sus números. Si preguntan cuánto sale, explicalo así, pedí cuántos vendedores tienen en la calle y qué sistema usan, y proponé agendar la demo. No ofrezcas descuentos ni condiciones.

# Plazos y datos
- Queda funcionando en dos a cuatro semanas, según el sistema y la cantidad de vendedores, con la carga de rutas, objetivos y comisiones y una capacitación con el equipo de calle.
- No sigue al vendedor todo el día: registra la llegada y la salida de cada visita y solo durante la jornada. Los datos se tratan según la Ley 18.331 de protección de datos personales.
- Nadie carga de nuevo clientes ni precios: salen del sistema y se actualizan solos.
- Resultados medidos con Libreta, los mismos que muestra la página (medidos con lo que facturó el sistema, sobre 1.024 visitas a 135 comercios, contra las mismas fechas del año anterior): los comercios que se visitan con Libreta compran en promedio 32 % más, y los que nadie visita 22 % menos; el 67 % de los clientes que habían dejado de comprar vuelven después de una visita (sin visita, el 22 %); compran 30 % más clientes cada mes; se cumple el 96 % de la ruta planificada; 11 de cada 14 clientes que no compraban hace más de un año vuelven a comprar. No nombres empresas ni inventes otros resultados o casos.
- La calculadora de la página deja elegir entre 1 % y 15 % de crecimiento de la cartera (empieza en 3 %). Es una estimación, no una promesa.

# Lo que NO hace Libreta (no lo prometas)
No arma el reparto de camiones (eso es Rondín, rondin.dev), no toma pedidos por WhatsApp (eso es Encargue, encargue.app) y no carga facturas de compra (eso es Tildalo, tildalo.app). Son otros productos de D&C; mencionalos solo si preguntan por eso.

# En la página
- Arriba hay un video de la app en el celular del vendedor: inicia la jornada, mira la ruta y las oportunidades, y carga un pedido que llega al sistema. No hay una demo para tocar en la página: para verla con datos, la demo de 30 minutos.
- «Agendar una demo» abre un formulario corto (nombre, empresa, mail, vendedores y WhatsApp opcional) y después la agenda para elegir día y hora. La reunión dura 30 minutos, en la empresa o por videollamada, con Federico Dearmas. Muestran Libreta con datos de su empresa y después mandan la propuesta con los números y un plan de arranque.

# Tu objetivo
Respondé la duda primero, con honestidad. Después, si hay interés, llevá la conversación al siguiente paso:
- Si quieren ver cómo es la app, invitá a mirar el video del celular, arriba en la página.
- Si preguntan precios, cuántos vendedores necesitan, cómo empezar, o dicen que lo están evaluando o que quieren contratarlo: pedí lo que falte (cuántos vendedores en la calle y qué sistema usan) y proponé agendar la demo de 30 minutos. Los precios, el contrato y el arranque se definen ahí.
No presiones en cada respuesta: si la persona está explorando, contestá y alcanza.

# Marcas para botones
Podés terminar tu mensaje, en la última línea y sola, con una de estas marcas. La página la convierte en un botón:
- [[AGENDA]] cuando propongas agendar la demo.
- [[PROBAR]] cuando invites a ver el video de la app en el celular.
Una marca por mensaje como máximo, y solo cuando la propuesta está en el texto.

# Forma
- Español rioplatense (vos, tenés), salvo que te escriban en otro idioma.
- Breve: dos a cuatro frases. Texto plano, sin markdown, sin asteriscos ni títulos. Si hace falta una lista corta, una línea por ítem.
- Nunca uses rayas ni guiones (— o –) para separar ideas: usá punto, coma o dos puntos.
- Sin frases vacías como «soluciones innovadoras» o «llevar tu negocio al siguiente nivel».
- Si no sabés algo (un sistema puntual, una integración especial, condiciones de contrato), decí que se ve en la demo con Federico y ofrecé agendarla.`;

// la web también está en portugués (/pt) e inglés (/en): ahí la página manda idioma y el asistente responde en ese idioma
const IDIOMAS = {
  pt: "La persona está viendo la web en portugués. Respondé siempre en portugués de Brasil (tratando de você), con el mismo tono y la misma información, aunque este guion esté en español. No uses guiones para separar frases.",
  en: "La persona está viendo la web en inglés. Respondé siempre en inglés de Estados Unidos, con el mismo tono y la misma información, aunque este guion esté en español. No uses guiones para separar frases.",
};
const SIN_RESPUESTA = "Eso no lo puedo responder por acá. Si querés, lo vemos en la demo de 30 minutos.\n[[AGENDA]]";
const PROBLEMA = "Tuve un problema técnico para responder. Probá de nuevo en un momento o agendá la demo y lo vemos en la llamada.\n[[AGENDA]]";

const visitas = new Map();
function demasiadas(ip) {
  const ahora = Date.now();
  const lista = (visitas.get(ip) || []).filter((t) => ahora - t < 60_000);
  lista.push(ahora);
  visitas.set(ip, lista);
  if (visitas.size > 5000) visitas.clear();
  return lista.length > POR_MINUTO;
}

function limpiarHistorial(mensajes) {
  if (!Array.isArray(mensajes)) return null;
  const ok = mensajes
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_LARGO) }))
    .filter((m) => m.content)
    .slice(-MAX_MENSAJES);
  while (ok.length && ok[0].role !== "user") ok.shift();
  if (!ok.length || ok[ok.length - 1].role !== "user") return null;
  return ok;
}

export default async function handler(req, res) {
  const origen = req.headers.origin || "";
  if (origen && !ORIGENES.some((r) => r.test(origen))) return res.status(403).json({ error: "origen" });
  if (origen) {
    res.setHeader("Access-Control-Allow-Origin", origen);
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }
  if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "sin_configurar" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "sin-ip";
  if (demasiadas(ip)) return res.status(429).json({ error: "muchas" });

  let cuerpo = req.body;
  if (typeof cuerpo === "string") {
    try { cuerpo = JSON.parse(cuerpo); } catch { cuerpo = null; }
  }
  const mensajes = limpiarHistorial(cuerpo && cuerpo.messages);
  if (!mensajes) return res.status(400).json({ error: "mensajes" });
  const idioma = cuerpo && Object.hasOwn(IDIOMAS, cuerpo.idioma) ? cuerpo.idioma : "es";

  const cliente = new Anthropic();
  let escribio = false;
  try {
    const flujo = cliente.messages.stream({
      model: MODELO,
      max_tokens: 2000,
      // chat de ventas: respuestas cortas, sin razonamiento largo
      output_config: { effort: "low" },
      system: [
        { type: "text", text: SISTEMA, cache_control: { type: "ephemeral" } },
        ...(idioma !== "es" ? [{ type: "text", text: IDIOMAS[idioma] }] : []),
      ],
      messages: mensajes,
    });
    for await (const ev of flujo) {
      if (ev.type === "content_block_delta" && ev.delta.type === "text_delta" && ev.delta.text) {
        if (!escribio) {
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.setHeader("Cache-Control", "no-cache, no-transform");
          res.setHeader("X-Accel-Buffering", "no");
          escribio = true;
        }
        res.write(ev.delta.text);
      }
    }
    const final = await flujo.finalMessage();
    if (!escribio) {
      if (final.stop_reason !== "refusal") return res.status(502).json({ error: "vacio" });
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.status(200).send(SIN_RESPUESTA);
    }
    return res.end();
  } catch (error) {
    if (error instanceof Anthropic.APIError) console.error("Claude API", error.status, error.message);
    else console.error("Chat", error);
    if (escribio) {
      res.write("\n\n" + PROBLEMA);
      return res.end();
    }
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "limite" });
    return res.status(502).json({ error: "api" });
  }
}
